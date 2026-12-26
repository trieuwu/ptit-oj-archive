"""PTIT OJ Local Study Web App - FastAPI Backend.

Read-only on `problems`, `problem_analysis`, `problem_judge`, `submissions`.
Writes ONLY to `user_progress`.
"""

from __future__ import annotations

import json
import mimetypes
import os
import re
import sqlite3
import unicodedata
from collections import Counter, OrderedDict
from pathlib import Path
from typing import Any, Dict, List, Literal, Optional
from urllib.parse import quote

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from app.runner.judge import evaluate_submission

# ---------------------------------------------------------------------------
# Paths & Environment Config
# ---------------------------------------------------------------------------
APP_DIR = Path(__file__).resolve().parent
ROOT_DIR = APP_DIR.parent
STATIC_DIR = APP_DIR / "static"
DB_PATH = ROOT_DIR / "data" / "ptit_oj.db"
ENV_PATH = ROOT_DIR / ".env"

DEFAULT_PTIT_BASE_URL = "http://laptrinh.ptit.edu.vn"


def load_env_file(path: Path) -> Dict[str, str]:
    """Minimal .env reader (does not mutate process env unless needed)."""
    values: Dict[str, str] = {}
    if not path.exists():
        return values
    try:
        for raw_line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, val = line.split("=", 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key:
                values[key] = val
    except Exception:
        pass
    return values


def get_ptit_config() -> Dict[str, str]:
    env_vals = load_env_file(ENV_PATH)
    base_url = (
        os.environ.get("PTIT_BASE_URL")
        or env_vals.get("PTIT_BASE_URL")
        or DEFAULT_PTIT_BASE_URL
    ).rstrip("/")
    session_id = os.environ.get("PTIT_SESSION_ID") or env_vals.get("PTIT_SESSION_ID") or ""
    csrf_token = os.environ.get("PTIT_CSRF_TOKEN") or env_vals.get("PTIT_CSRF_TOKEN") or ""
    return {
        "base_url": base_url,
        "session_id": session_id,
        "csrf_token": csrf_token,
    }


# ---------------------------------------------------------------------------
# Helpers: DB, Text Normalization, HTML Image Rewrite
# ---------------------------------------------------------------------------
LEVEL_ORDER = ["Beginner", "Easy", "Medium", "Hard"]
LEVEL_RANK_MAP = {"Beginner": 1, "Easy": 2, "Medium": 3, "Hard": 4}
VALID_STATUSES = {"todo", "doing", "done", "review"}


def get_db_connection(readonly: bool = False) -> sqlite3.Connection:
    if not DB_PATH.exists():
        raise HTTPException(status_code=500, detail=f"Database not found: {DB_PATH}")
    if readonly:
        uri = f"file:{DB_PATH.as_posix()}?mode=ro"
        conn = sqlite3.connect(uri, uri=True, timeout=10.0)
    else:
        conn = sqlite3.connect(str(DB_PATH), timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA busy_timeout = 10000")
    return conn


def safe_json_list(raw: Optional[str]) -> List[Any]:
    if not raw:
        return []
    try:
        parsed = json.loads(raw)
        return parsed if isinstance(parsed, list) else []
    except Exception:
        return []


def has_table(conn: sqlite3.Connection, table_name: str) -> bool:
    row = conn.execute(
        "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ? LIMIT 1",
        (table_name,),
    ).fetchone()
    return row is not None


def has_column(conn: sqlite3.Connection, table_name: str, col_name: str) -> bool:
    if not has_table(conn, table_name):
        return False
    cols = {r[1] for r in conn.execute(f"PRAGMA table_info({table_name})").fetchall()}
    return col_name in cols


def strip_accents(text: str) -> str:
    if not text:
        return ""
    text = text.replace("đ", "d").replace("Đ", "D")
    nfkd = unicodedata.normalize("NFKD", text)
    return "".join(ch for ch in nfkd if not unicodedata.combining(ch)).lower()


IMG_SRC_PATTERN = re.compile(
    r"""(<img\b[^>]*?\bsrc\s*=\s*)(["'])(/?public/upload/[^"']+)\2""",
    re.IGNORECASE,
)


def rewrite_html_images(html: Optional[str], base_url: str) -> str:
    """Rewrite relative /public/upload/... image URLs to proxy with direct fallback."""
    if not html:
        return ""

    def _replace(match: re.Match[str]) -> str:
        prefix, quote_char, raw_path = match.group(1), match.group(2), match.group(3)
        norm_path = raw_path if raw_path.startswith("/") else f"/{raw_path}"
        proxy_url = f"/api/image-proxy?path={quote(norm_path, safe='/')}"
        direct_url = f"{base_url}{norm_path}"
        return f'{prefix}{quote_char}{proxy_url}{quote_char} data-direct-src="{direct_url}"'

    return IMG_SRC_PATTERN.sub(_replace, html)


def calc_ac_rate(accepted: Optional[int], total: Optional[int]) -> float:
    acc = int(accepted or 0)
    tot = int(total or 0)
    if tot <= 0:
        return 0.0
    return round((acc / tot) * 100.0, 1)


def fetch_all_joined_rows(conn: sqlite3.Connection) -> List[Dict[str, Any]]:
    """Fetch all problems LEFT JOINed with problem_analysis, problem_judge, and user_progress."""
    judge_exists = has_table(conn, "problem_judge")
    has_best = has_column(conn, "user_progress", "best_score")
    has_unlock = has_column(conn, "user_progress", "hint_unlocked")

    judge_select = (
        "CASE WHEN pj.display_id IS NOT NULL THEN 1 ELSE 0 END AS has_judge"
        if judge_exists
        else "0 AS has_judge"
    )
    judge_join = (
        "LEFT JOIN problem_judge pj ON p.display_id = pj.display_id AND pj.status = 'verified'"
        if judge_exists
        else ""
    )
    best_select = "COALESCE(up.best_score, 0) AS progress_best_score" if has_best else "0 AS progress_best_score"
    unlock_select = (
        "COALESCE(up.hint_unlocked, 0) AS progress_hint_unlocked"
        if has_unlock
        else "0 AS progress_hint_unlocked"
    )

    sql = f"""
        SELECT
            p.id,
            p.display_id,
            p.title,
            p.difficulty,
            p.time_limit,
            p.memory_limit,
            p.tags_json AS old_tags_json,
            p.total_submission,
            p.accepted_number,
            pa.level,
            pa.level_rank,
            pa.main_topic,
            pa.core_pattern,
            pa.tags_json AS new_tags_json,
            pa.basic_solution,
            pa.complexity,
            pa.pitfalls,
            pa.cluster_key,
            pa.cluster_name,
            pa.is_duplicate_of,
            pa.oj_visible,
            pa.oj_checked_at,
            pa.updated_at AS analysis_updated_at,
            {judge_select},
            up.status AS progress_status,
            up.bookmarked AS progress_bookmarked,
            up.notes AS progress_notes,
            {best_select},
            {unlock_select},
            up.updated_at AS progress_updated_at
        FROM problems p
        LEFT JOIN problem_analysis pa ON p.display_id = pa.display_id
        {judge_join}
        LEFT JOIN user_progress up ON p.display_id = up.display_id
    """
    rows = conn.execute(sql).fetchall()
    result: List[Dict[str, Any]] = []
    for r in rows:
        old_tags = [str(t).strip() for t in safe_json_list(r["old_tags_json"]) if str(t).strip()]
        new_tags = [str(t).strip() for t in safe_json_list(r["new_tags_json"]) if str(t).strip()]
        analyzed = r["level"] is not None
        effective_tags = new_tags if analyzed and new_tags else old_tags
        status = r["progress_status"] if r["progress_status"] in VALID_STATUSES else "todo"
        is_dup_of = (r["is_duplicate_of"] or "").strip() or None
        level = r["level"]
        level_rank = int(r["level_rank"]) if r["level_rank"] is not None else LEVEL_RANK_MAP.get(level or "", 99)
        best_score = int(r["progress_best_score"] or 0)
        hint_unlocked = bool(r["progress_hint_unlocked"] or best_score >= 30)

        result.append(
            {
                "id": r["id"],
                "display_id": r["display_id"],
                "title": r["title"] or "",
                "difficulty": r["difficulty"] or "",
                "time_limit": r["time_limit"],
                "memory_limit": r["memory_limit"],
                "total_submission": int(r["total_submission"] or 0),
                "accepted_number": int(r["accepted_number"] or 0),
                "ac_rate": calc_ac_rate(r["accepted_number"], r["total_submission"]),
                "old_tags": old_tags,
                "new_tags": new_tags,
                "tags": effective_tags,
                "analyzed": analyzed,
                "level": level,
                "level_rank": level_rank,
                "main_topic": (r["main_topic"] or "").strip() or None,
                "core_pattern": (r["core_pattern"] or "").strip() or None,
                "basic_solution": r["basic_solution"] or "",
                "complexity": (r["complexity"] or "").strip() or None,
                "pitfalls": r["pitfalls"] or "",
                "cluster_key": (r["cluster_key"] or "").strip() or None,
                "cluster_name": (r["cluster_name"] or "").strip() or None,
                "is_duplicate_of": is_dup_of,
                "oj_visible": bool(1 if r["oj_visible"] is None else r["oj_visible"]),
                "oj_checked_at": r["oj_checked_at"],
                "analysis_updated_at": r["analysis_updated_at"],
                "has_judge": bool(r["has_judge"]),
                "status": status,
                "bookmarked": bool(r["progress_bookmarked"]),
                "notes": r["progress_notes"] or "",
                "has_notes": bool((r["progress_notes"] or "").strip()),
                "best_score": best_score,
                "hint_unlocked": hint_unlocked,
                "progress_updated_at": r["progress_updated_at"],
            }
        )
    return result


# ---------------------------------------------------------------------------
# FastAPI App
# ---------------------------------------------------------------------------
app = FastAPI(title="PTIT OJ Study App", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple bounded in-memory image cache (max 100 images)
_IMAGE_CACHE: "OrderedDict[str, tuple[bytes, str]]" = OrderedDict()
_IMAGE_CACHE_MAX = 100


class ProgressUpdateRequest(BaseModel):
    status: Optional[Literal["todo", "doing", "done", "review"]] = None
    bookmarked: Optional[bool] = None
    notes: Optional[str] = Field(default=None, max_length=50000)
    best_score: Optional[int] = Field(default=None, ge=0, le=100)
    hint_unlocked: Optional[bool] = None


class JudgeRunRequest(BaseModel):
    language: Literal["cpp17", "c", "python3"] = "cpp17"
    code: str = Field(..., min_length=1, max_length=200000)
    mode: Literal["sample", "full"] = "full"


@app.get("/api/health")
def api_health() -> Dict[str, Any]:
    cfg = get_ptit_config()
    db_exists = DB_PATH.exists()
    total_problems = 0
    analyzed_problems = 0
    if db_exists:
        conn = get_db_connection(readonly=True)
        try:
            total_problems = conn.execute("SELECT COUNT(*) FROM problems").fetchone()[0]
            analyzed_problems = conn.execute(
                "SELECT COUNT(*) FROM problems p INNER JOIN problem_analysis pa ON p.display_id = pa.display_id"
            ).fetchone()[0]
        finally:
            conn.close()
    return {
        "status": "ok",
        "db_exists": db_exists,
        "db_path": str(DB_PATH),
        "total_problems": total_problems,
        "analyzed_problems": analyzed_problems,
        "ptit_base_url": cfg["base_url"],
    }


@app.get("/api/meta")
def api_meta(
    visibility: str = Query(default="all", description="open | hidden | all"),
) -> Dict[str, Any]:
    cfg = get_ptit_config()
    conn = get_db_connection(readonly=True)
    try:
        all_rows = fetch_all_joined_rows(conn)
    finally:
        conn.close()

    total_all_db = len(all_rows)
    open_count = sum(1 for r in all_rows if r["oj_visible"])
    hidden_count = total_all_db - open_count

    vis_norm = (visibility or "all").strip().lower()
    if vis_norm == "open":
        rows = [r for r in all_rows if r["oj_visible"]]
    elif vis_norm == "hidden":
        rows = [r for r in all_rows if not r["oj_visible"]]
    else:
        rows = all_rows

    total_problems = len(rows)
    analyzed_problems = sum(1 for r in rows if r["analyzed"])
    duplicate_count = sum(1 for r in rows if r["is_duplicate_of"])

    level_counts: Counter[str] = Counter()
    unclassified_count = 0
    topic_counts: Counter[str] = Counter()
    pattern_counts: Counter[tuple[str, str]] = Counter()
    tag_counts: Counter[str] = Counter()
    new_tag_counts: Counter[str] = Counter()
    old_tag_counts: Counter[str] = Counter()
    status_counts: Counter[str] = Counter()
    bookmarked_count = 0

    for r in rows:
        if r["level"] in LEVEL_RANK_MAP:
            level_counts[r["level"]] += 1
        else:
            unclassified_count += 1

        if r["main_topic"]:
            topic_counts[r["main_topic"]] += 1

        if r["core_pattern"]:
            pattern_counts[(r["core_pattern"], r["main_topic"] or "")] += 1

        for t in r["tags"]:
            tag_counts[t] += 1
        for t in r["new_tags"]:
            new_tag_counts[t] += 1
        for t in r["old_tags"]:
            old_tag_counts[t] += 1

        status_counts[r["status"]] += 1
        if r["bookmarked"]:
            bookmarked_count += 1

    levels = [
        {"name": lvl, "rank": LEVEL_RANK_MAP[lvl], "count": level_counts[lvl]}
        for lvl in LEVEL_ORDER
    ]
    topics = [
        {"name": name, "count": cnt}
        for name, cnt in sorted(topic_counts.items(), key=lambda x: (-x[1], x[0].lower()))
    ]
    patterns = [
        {"name": pat, "topic": topic, "count": cnt}
        for (pat, topic), cnt in sorted(
            pattern_counts.items(), key=lambda x: (-x[1], x[0][0].lower())
        )
    ]
    tags = [
        {"name": name, "count": cnt}
        for name, cnt in sorted(tag_counts.items(), key=lambda x: (-x[1], x[0].lower()))
    ]
    new_tags = [
        {"name": name, "count": cnt}
        for name, cnt in sorted(new_tag_counts.items(), key=lambda x: (-x[1], x[0].lower()))
    ]
    old_tags = [
        {"name": name, "count": cnt}
        for name, cnt in sorted(old_tag_counts.items(), key=lambda x: (-x[1], x[0].lower()))
    ]

    return {
        "total_problems": total_problems,
        "total_all_db": total_all_db,
        "open_count": open_count,
        "hidden_count": hidden_count,
        "judge_count": sum(1 for r in rows if r["has_judge"]),
        "unique_problems": total_problems - duplicate_count,
        "analyzed_problems": analyzed_problems,
        "unclassified_count": unclassified_count,
        "duplicate_count": duplicate_count,
        "ptit_base_url": cfg["base_url"],
        "levels": levels,
        "topics": topics,
        "patterns": patterns,
        "tags": tags,
        "new_tags": new_tags,
        "old_tags": old_tags,
        "progress": {
            "todo": status_counts["todo"],
            "doing": status_counts["doing"],
            "done": status_counts["done"],
            "review": status_counts["review"],
            "bookmarked": bookmarked_count,
        },
    }


@app.get("/api/problems")
def api_problems(
    q: Optional[str] = Query(default=None, description="Search query"),
    level: Optional[str] = Query(default=None, description="Comma-separated levels"),
    topic: Optional[str] = Query(default=None, description="Main topic filter"),
    pattern: Optional[str] = Query(default=None, description="Core pattern filter"),
    tag: Optional[str] = Query(default=None, description="Tag filter"),
    status: Optional[str] = Query(default=None, description="Progress status filter"),
    bookmarked: Optional[bool] = Query(default=None, description="Bookmarked filter"),
    hide_duplicates: bool = Query(default=False, description="Hide duplicate problems"),
    visibility: str = Query(default="all", description="open | hidden | all"),
    sort: str = Query(default="level_asc", description="Sort order"),
) -> Dict[str, Any]:
    cfg = get_ptit_config()
    base_url = cfg["base_url"]

    conn = get_db_connection(readonly=True)
    try:
        all_rows = fetch_all_joined_rows(conn)
    finally:
        conn.close()

    vis_norm = (visibility or "all").strip().lower()
    if vis_norm == "open":
        rows = [r for r in all_rows if r["oj_visible"]]
    elif vis_norm == "hidden":
        rows = [r for r in all_rows if not r["oj_visible"]]
    else:
        rows = all_rows

    total_all = len(rows)

    level_set = (
        {s.strip().lower() for s in level.split(",") if s.strip()}
        if level
        else set()
    )
    topic_set = (
        {s.strip().lower() for s in topic.split(",") if s.strip()}
        if topic
        else set()
    )
    pattern_q = pattern.strip().lower() if pattern else ""
    tag_q = tag.strip().lower() if tag else ""
    status_set = (
        {s.strip().lower() for s in status.split(",") if s.strip()}
        if status
        else set()
    )

    q_raw = (q or "").strip().lower()
    q_fold = strip_accents(q_raw) if q_raw else ""

    filtered: List[Dict[str, Any]] = []
    for r in rows:
        if hide_duplicates and r["is_duplicate_of"]:
            continue

        if level_set:
            lvl_val = (r["level"] or "unclassified").lower()
            if lvl_val not in level_set:
                continue

        if topic_set:
            tp_val = (r["main_topic"] or "").lower()
            if tp_val not in topic_set:
                continue

        if pattern_q:
            if (r["core_pattern"] or "").lower() != pattern_q:
                continue

        if tag_q:
            all_item_tags = {t.lower() for t in (r["new_tags"] + r["old_tags"])}
            if tag_q not in all_item_tags:
                continue

        if status_set and r["status"].lower() not in status_set:
            continue

        if bookmarked is not None and r["bookmarked"] != bookmarked:
            continue

        if q_raw:
            haystack_parts = [
                r["display_id"],
                r["title"],
                r["main_topic"] or "",
                r["core_pattern"] or "",
                r["basic_solution"] or "",
                r["cluster_name"] or "",
                " ".join(r["new_tags"]),
                " ".join(r["old_tags"]),
            ]
            haystack_raw = " ".join(haystack_parts).lower()
            if q_raw not in haystack_raw:
                haystack_fold = strip_accents(haystack_raw)
                if q_fold not in haystack_fold:
                    continue

        filtered.append(r)

    # Sorting
    if sort == "level_desc":
        filtered.sort(
            key=lambda x: (
                0 if x["analyzed"] else 1,
                -(x["level_rank"] if x["analyzed"] else 0),
                (x["main_topic"] or "zzz").lower(),
                x["display_id"].lower(),
            )
        )
    elif sort == "display_id":
        filtered.sort(key=lambda x: x["display_id"].lower())
    elif sort == "ac_rate_desc":
        filtered.sort(
            key=lambda x: (-x["ac_rate"], -x["accepted_number"], x["display_id"].lower())
        )
    elif sort == "accepted_desc":
        filtered.sort(
            key=lambda x: (-x["accepted_number"], -x["ac_rate"], x["display_id"].lower())
        )
    elif sort == "topic":
        filtered.sort(
            key=lambda x: (
                0 if x["main_topic"] else 1,
                (x["main_topic"] or "zzz").lower(),
                (x["core_pattern"] or "zzz").lower(),
                x["level_rank"],
                x["display_id"].lower(),
            )
        )
    else:  # level_asc (default)
        filtered.sort(
            key=lambda x: (
                x["level_rank"],
                0 if x["main_topic"] else 1,
                (x["main_topic"] or "zzz").lower(),
                (x["core_pattern"] or "zzz").lower(),
                x["display_id"].lower(),
            )
        )

    items = [
        {
            "id": r["id"],
            "display_id": r["display_id"],
            "title": r["title"],
            "difficulty": r["difficulty"],
            "time_limit": r["time_limit"],
            "memory_limit": r["memory_limit"],
            "total_submission": r["total_submission"],
            "accepted_number": r["accepted_number"],
            "ac_rate": r["ac_rate"],
            "tags": r["tags"],
            "new_tags": r["new_tags"],
            "old_tags": r["old_tags"],
            "analyzed": r["analyzed"],
            "level": r["level"],
            "level_rank": r["level_rank"] if r["analyzed"] else None,
            "main_topic": r["main_topic"],
            "core_pattern": r["core_pattern"],
            "complexity": r["complexity"],
            "cluster_key": r["cluster_key"],
            "cluster_name": r["cluster_name"],
            "is_duplicate_of": r["is_duplicate_of"],
            "oj_visible": r["oj_visible"],
            "oj_checked_at": r["oj_checked_at"],
            "has_judge": r["has_judge"],
            "best_score": r["best_score"],
            "hint_unlocked": r["hint_unlocked"],
            "status": r["status"],
            "bookmarked": r["bookmarked"],
            "has_notes": r["has_notes"],
            "progress_updated_at": r["progress_updated_at"],
            "submit_url": f"{base_url}/problem/{r['display_id']}",
        }
        for r in filtered
    ]

    return {
        "total": len(items),
        "total_all": total_all,
        "items": items,
    }


@app.get("/api/sprint-data")
def api_sprint_data() -> Dict[str, Any]:
    """Read-only lightweight snapshot of all problems + progress status/timestamp for the Sprint Planner."""
    conn = get_db_connection(readonly=True)
    try:
        all_rows = fetch_all_joined_rows(conn)
    finally:
        conn.close()

    items = [
        {
            "display_id": r["display_id"],
            "title": r["title"],
            "level": r["level"],
            "level_rank": r["level_rank"] if r["analyzed"] else 99,
            "main_topic": r["main_topic"],
            "core_pattern": r["core_pattern"],
            "is_duplicate_of": r["is_duplicate_of"],
            "oj_visible": r["oj_visible"],
            "status": r["status"],
            "updated_at": r["progress_updated_at"],
        }
        for r in all_rows
    ]
    return {"total": len(items), "items": items}


@app.get("/api/problems/{display_id}")
def api_problem_detail(display_id: str) -> Dict[str, Any]:
    cfg = get_ptit_config()
    base_url = cfg["base_url"]

    conn = get_db_connection(readonly=True)
    try:
        judge_exists = has_table(conn, "problem_judge")
        has_best = has_column(conn, "user_progress", "best_score")
        has_unlock = has_column(conn, "user_progress", "hint_unlocked")
        judge_select = (
            "CASE WHEN pj.display_id IS NOT NULL THEN 1 ELSE 0 END AS has_judge"
            if judge_exists
            else "0 AS has_judge"
        )
        judge_join = (
            "LEFT JOIN problem_judge pj ON p.display_id = pj.display_id AND pj.status = 'verified'"
            if judge_exists
            else ""
        )
        best_select = "COALESCE(up.best_score, 0) AS progress_best_score" if has_best else "0 AS progress_best_score"
        unlock_select = (
            "COALESCE(up.hint_unlocked, 0) AS progress_hint_unlocked"
            if has_unlock
            else "0 AS progress_hint_unlocked"
        )

        row = conn.execute(
            f"""
            SELECT
                p.*,
                pa.level,
                pa.level_rank,
                pa.main_topic,
                pa.core_pattern,
                pa.tags_json AS new_tags_json,
                pa.old_tags_json AS analysis_old_tags_json,
                pa.basic_solution,
                pa.complexity,
                pa.pitfalls,
                pa.cluster_key,
                pa.cluster_name,
                pa.is_duplicate_of,
                pa.oj_visible,
                pa.oj_checked_at,
                pa.updated_at AS analysis_updated_at,
                {judge_select},
                up.status AS progress_status,
                up.bookmarked AS progress_bookmarked,
                up.notes AS progress_notes,
                {best_select},
                {unlock_select},
                up.updated_at AS progress_updated_at
            FROM problems p
            LEFT JOIN problem_analysis pa ON p.display_id = pa.display_id
            {judge_join}
            LEFT JOIN user_progress up ON p.display_id = up.display_id
            WHERE p.display_id = ? COLLATE NOCASE
            LIMIT 1
            """,
            (display_id.strip(),),
        ).fetchone()

        if not row:
            raise HTTPException(status_code=404, detail=f"Problem '{display_id}' not found")

        canonical_did = row["display_id"]
        old_tags = [str(t).strip() for t in safe_json_list(row["tags_json"]) if str(t).strip()]
        new_tags = [str(t).strip() for t in safe_json_list(row["new_tags_json"]) if str(t).strip()]
        analyzed = row["level"] is not None
        effective_tags = new_tags if analyzed and new_tags else old_tags

        samples_raw = safe_json_list(row["samples_json"])
        samples = [
            {
                "input": str(s.get("input", "")) if isinstance(s, dict) else "",
                "output": str(s.get("output", "")) if isinstance(s, dict) else "",
            }
            for s in samples_raw
        ]

        is_dup_of = (row["is_duplicate_of"] or "").strip() or None
        cluster_key = (row["cluster_key"] or "").strip() or None
        core_pattern = (row["core_pattern"] or "").strip() or None
        main_topic = (row["main_topic"] or "").strip() or None

        # Fetch canonical duplicate target info if applicable
        duplicate_of_info = None
        if is_dup_of:
            dup_row = conn.execute(
                """
                SELECT p.display_id, p.title, pa.level, up.status
                FROM problems p
                LEFT JOIN problem_analysis pa ON p.display_id = pa.display_id
                LEFT JOIN user_progress up ON p.display_id = up.display_id
                WHERE p.display_id = ? COLLATE NOCASE
                LIMIT 1
                """,
                (is_dup_of,),
            ).fetchone()
            if dup_row:
                duplicate_of_info = {
                    "display_id": dup_row["display_id"],
                    "title": dup_row["title"] or "",
                    "level": dup_row["level"],
                    "status": dup_row["status"] if dup_row["status"] in VALID_STATUSES else "todo",
                }

        # Related problems (up to 12): priority 1) duplicate link, 2) same cluster_key, 3) same core_pattern
        related_problems: List[Dict[str, Any]] = []
        seen_ids = {canonical_did}

        def _append_related(rel_rows: List[sqlite3.Row], relation: str, limit: int = 12) -> None:
            for rr in rel_rows:
                if len(related_problems) >= limit:
                    return
                did = rr["display_id"]
                if did in seen_ids:
                    continue
                seen_ids.add(did)
                related_problems.append(
                    {
                        "display_id": did,
                        "title": rr["title"] or "",
                        "level": rr["level"],
                        "core_pattern": rr["core_pattern"],
                        "cluster_name": rr["cluster_name"],
                        "is_duplicate_of": (rr["is_duplicate_of"] or "").strip() or None,
                        "status": rr["status"] if rr["status"] in VALID_STATUSES else "todo",
                        "relation": relation,
                    }
                )

        # 1) Direct duplicates (either this is dup of target, or others are dup of this)
        if is_dup_of:
            r_target = conn.execute(
                """
                SELECT p.display_id, p.title, pa.level, pa.core_pattern, pa.cluster_name, pa.is_duplicate_of, up.status
                FROM problems p
                LEFT JOIN problem_analysis pa ON p.display_id = pa.display_id
                LEFT JOIN user_progress up ON p.display_id = up.display_id
                WHERE p.display_id = ? COLLATE NOCASE
                """,
                (is_dup_of,),
            ).fetchall()
            _append_related(r_target, "duplicate")

        r_dups = conn.execute(
            """
            SELECT p.display_id, p.title, pa.level, pa.core_pattern, pa.cluster_name, pa.is_duplicate_of, up.status
            FROM problems p
            INNER JOIN problem_analysis pa ON p.display_id = pa.display_id
            LEFT JOIN user_progress up ON p.display_id = up.display_id
            WHERE pa.is_duplicate_of = ? COLLATE NOCASE
            ORDER BY p.display_id ASC
            LIMIT 12
            """,
            (canonical_did,),
        ).fetchall()
        _append_related(r_dups, "duplicate")

        # 2) Same cluster_key
        if cluster_key and len(related_problems) < 12:
            r_cluster = conn.execute(
                """
                SELECT p.display_id, p.title, pa.level, pa.core_pattern, pa.cluster_name, pa.is_duplicate_of, up.status
                FROM problems p
                INNER JOIN problem_analysis pa ON p.display_id = pa.display_id
                LEFT JOIN user_progress up ON p.display_id = up.display_id
                WHERE pa.cluster_key = ? AND p.display_id != ?
                ORDER BY pa.level_rank ASC, p.display_id ASC
                LIMIT 15
                """,
                (cluster_key, canonical_did),
            ).fetchall()
            _append_related(r_cluster, "cluster")

        # 3) Same core_pattern
        if core_pattern and len(related_problems) < 12:
            r_pattern = conn.execute(
                """
                SELECT p.display_id, p.title, pa.level, pa.core_pattern, pa.cluster_name, pa.is_duplicate_of, up.status
                FROM problems p
                INNER JOIN problem_analysis pa ON p.display_id = pa.display_id
                LEFT JOIN user_progress up ON p.display_id = up.display_id
                WHERE pa.core_pattern = ? AND p.display_id != ?
                ORDER BY pa.level_rank ASC, p.display_id ASC
                LIMIT 15
                """,
                (core_pattern, canonical_did),
            ).fetchall()
            _append_related(r_pattern, "pattern")

    finally:
        conn.close()

    status = row["progress_status"] if row["progress_status"] in VALID_STATUSES else "todo"
    analysis_obj = (
        {
            "level": row["level"],
            "level_rank": row["level_rank"],
            "main_topic": main_topic,
            "core_pattern": core_pattern,
            "tags": new_tags,
            "old_tags": old_tags,
            "basic_solution": row["basic_solution"] or "",
            "complexity": (row["complexity"] or "").strip() or None,
            "pitfalls": row["pitfalls"] or "",
            "cluster_key": cluster_key,
            "cluster_name": (row["cluster_name"] or "").strip() or None,
            "is_duplicate_of": is_dup_of,
            "updated_at": row["analysis_updated_at"],
        }
        if analyzed
        else None
    )

    return {
        "id": row["id"],
        "display_id": canonical_did,
        "title": row["title"] or "",
        "difficulty": row["difficulty"] or "",
        "time_limit": row["time_limit"],
        "memory_limit": row["memory_limit"],
        "description": rewrite_html_images(row["description"], base_url),
        "input_description": rewrite_html_images(row["input_description"], base_url),
        "output_description": rewrite_html_images(row["output_description"], base_url),
        "hint": rewrite_html_images(row["hint"], base_url),
        "samples": samples,
        "tags": effective_tags,
        "new_tags": new_tags,
        "old_tags": old_tags,
        "total_submission": int(row["total_submission"] or 0),
        "accepted_number": int(row["accepted_number"] or 0),
        "ac_rate": calc_ac_rate(row["accepted_number"], row["total_submission"]),
        "submit_url": f"{base_url}/problem/{canonical_did}",
        "analyzed": analyzed,
        "level": row["level"],
        "level_rank": row["level_rank"],
        "main_topic": main_topic,
        "core_pattern": core_pattern,
        "basic_solution": row["basic_solution"] or "",
        "complexity": (row["complexity"] or "").strip() or None,
        "pitfalls": row["pitfalls"] or "",
        "cluster_key": cluster_key,
        "cluster_name": (row["cluster_name"] or "").strip() or None,
        "is_duplicate_of": is_dup_of,
        "oj_visible": bool(1 if row["oj_visible"] is None else row["oj_visible"]),
        "oj_checked_at": row["oj_checked_at"],
        "has_judge": bool(row["has_judge"]),
        "best_score": int(row["progress_best_score"] or 0),
        "hint_unlocked": bool(row["progress_hint_unlocked"] or int(row["progress_best_score"] or 0) >= 30),
        "duplicate_of_info": duplicate_of_info,
        "analysis": analysis_obj,
        "related_problems": related_problems,
        "progress": {
            "status": status,
            "bookmarked": bool(row["progress_bookmarked"]),
            "notes": row["progress_notes"] or "",
            "best_score": int(row["progress_best_score"] or 0),
            "hint_unlocked": bool(row["progress_hint_unlocked"] or int(row["progress_best_score"] or 0) >= 30),
            "updated_at": row["progress_updated_at"],
        },
    }


def _summarize_tiers_for_meta(tests: List[Dict[str, Any]]) -> Dict[str, Dict[str, int]]:
    summary = {
        "basic": {"count": 0, "weight": 0},
        "edge": {"count": 0, "weight": 0},
        "stress": {"count": 0, "weight": 0},
    }
    for t in tests:
        tier = str(t.get("tier") or "basic").lower()
        if tier not in summary:
            tier = "basic"
        summary[tier]["count"] += 1
        summary[tier]["weight"] += int(t.get("weight") or 10)
    return summary


@app.get("/api/judge/{display_id}")
def api_judge_meta(display_id: str) -> Dict[str, Any]:
    conn = get_db_connection(readonly=True)
    try:
        prob = conn.execute(
            "SELECT display_id, time_limit, memory_limit FROM problems WHERE display_id = ? COLLATE NOCASE LIMIT 1",
            (display_id.strip(),),
        ).fetchone()
        if not prob:
            raise HTTPException(status_code=404, detail=f"Problem '{display_id}' not found")
        canonical_did = prob["display_id"]

        has_best = has_column(conn, "user_progress", "best_score")
        has_unlock = has_column(conn, "user_progress", "hint_unlocked")
        prog_row = conn.execute(
            f"""
            SELECT status,
                   {'COALESCE(best_score, 0) AS best_score' if has_best else '0 AS best_score'},
                   {'COALESCE(hint_unlocked, 0) AS hint_unlocked' if has_unlock else '0 AS hint_unlocked'}
            FROM user_progress
            WHERE display_id = ?
            LIMIT 1
            """,
            (canonical_did,),
        ).fetchone()

        best_score = int(prog_row["best_score"]) if prog_row else 0
        hint_unlocked = bool((prog_row["hint_unlocked"] if prog_row else 0) or best_score >= 30)

        judge_row = None
        if has_table(conn, "problem_judge"):
            judge_row = conn.execute(
                """
                SELECT display_id, status, reference_lang, reference_code,
                       bruteforce_hint, edge_case_checklist_json, optimization_roadmap,
                       tests_json, verified_samples, test_count, updated_at
                FROM problem_judge
                WHERE display_id = ? AND status = 'verified'
                LIMIT 1
                """,
                (canonical_did,),
            ).fetchone()
    finally:
        conn.close()

    if not judge_row:
        return {
            "display_id": canonical_did,
            "has_judge": False,
            "time_limit": prob["time_limit"],
            "memory_limit": prob["memory_limit"],
            "best_score": best_score,
            "hint_unlocked": hint_unlocked,
            "test_count": 0,
            "tier_summary": _summarize_tiers_for_meta([]),
            "bruteforce_hint": "",
            "edge_case_checklist": [],
            "optimization_roadmap": "",
            "reference_lang": "python3",
            "reference_code": None,
            "tests_preview": [],
        }

    tests = [t for t in safe_json_list(judge_row["tests_json"]) if isinstance(t, dict)]
    checklist = [str(x).strip() for x in safe_json_list(judge_row["edge_case_checklist_json"]) if str(x).strip()]

    tests_preview: List[Dict[str, Any]] = []
    for idx, t in enumerate(tests, start=1):
        tier = str(t.get("tier") or "basic").lower()
        show_io = bool(t.get("show_io", tier == "basic"))
        item: Dict[str, Any] = {
            "id": int(t.get("id") or idx),
            "tier": tier,
            "weight": int(t.get("weight") or 10),
            "label": str(t.get("label") or f"Test #{idx}"),
            "case_desc": str(t.get("case_desc") or ""),
            "show_io": show_io,
        }
        if show_io:
            item["input"] = str(t.get("input") or "")
            item["expected_output"] = str(t.get("expected_output") or "")
        tests_preview.append(item)

    return {
        "display_id": canonical_did,
        "has_judge": True,
        "time_limit": prob["time_limit"],
        "memory_limit": prob["memory_limit"],
        "bruteforce_hint": judge_row["bruteforce_hint"] or "",
        "edge_case_checklist": checklist if hint_unlocked else [],
        "edge_case_count": len(checklist),
        "optimization_roadmap": (judge_row["optimization_roadmap"] or "") if hint_unlocked else "",
        "test_count": len(tests),
        "tier_summary": _summarize_tiers_for_meta(tests),
        "tests_preview": tests_preview,
        "best_score": best_score,
        "hint_unlocked": hint_unlocked,
        "reference_lang": judge_row["reference_lang"] or "python3",
        "reference_code": judge_row["reference_code"] if hint_unlocked else None,
        "updated_at": judge_row["updated_at"],
    }


@app.post("/api/judge/{display_id}/run")
def api_judge_run(display_id: str, payload: JudgeRunRequest) -> Dict[str, Any]:
    conn = get_db_connection(readonly=True)
    try:
        prob = conn.execute(
            "SELECT display_id, time_limit, memory_limit FROM problems WHERE display_id = ? COLLATE NOCASE LIMIT 1",
            (display_id.strip(),),
        ).fetchone()
        if not prob:
            raise HTTPException(status_code=404, detail=f"Problem '{display_id}' not found")
        canonical_did = prob["display_id"]

        if not has_table(conn, "problem_judge"):
            raise HTTPException(status_code=404, detail=f"Sandbox judge is not initialized for '{canonical_did}'")

        judge_row = conn.execute(
            """
            SELECT reference_lang, reference_code, bruteforce_hint,
                   edge_case_checklist_json, optimization_roadmap, tests_json
            FROM problem_judge
            WHERE display_id = ? AND status = 'verified'
            LIMIT 1
            """,
            (canonical_did,),
        ).fetchone()
        if not judge_row:
            raise HTTPException(status_code=404, detail=f"No verified judge tests for '{canonical_did}'")
    finally:
        conn.close()

    tests = [t for t in safe_json_list(judge_row["tests_json"]) if isinstance(t, dict)]
    if not tests:
        raise HTTPException(status_code=400, detail=f"Empty test suite for '{canonical_did}'")
    checklist = [str(x).strip() for x in safe_json_list(judge_row["edge_case_checklist_json"]) if str(x).strip()]

    result = evaluate_submission(
        language=payload.language,
        code=payload.code,
        tests=tests,
        mode=payload.mode,
        time_limit_ms=prob["time_limit"],
        bruteforce_hint=judge_row["bruteforce_hint"] or "",
        optimization_roadmap=judge_row["optimization_roadmap"] or "",
        edge_case_checklist=checklist,
    )

    # Read current progress & persist updates when mode == "full"
    conn = get_db_connection(readonly=(payload.mode != "full"))
    try:
        has_best = has_column(conn, "user_progress", "best_score")
        has_unlock = has_column(conn, "user_progress", "hint_unlocked")
        existing = conn.execute(
            f"""
            SELECT status, bookmarked, notes,
                   {'COALESCE(best_score, 0) AS best_score' if has_best else '0 AS best_score'},
                   {'COALESCE(hint_unlocked, 0) AS hint_unlocked' if has_unlock else '0 AS hint_unlocked'}
            FROM user_progress
            WHERE display_id = ?
            LIMIT 1
            """,
            (canonical_did,),
        ).fetchone()

        cur_status = existing["status"] if existing and existing["status"] in VALID_STATUSES else "todo"
        cur_bookmarked = int(existing["bookmarked"]) if existing else 0
        cur_notes = existing["notes"] if existing and existing["notes"] is not None else ""
        old_best = int(existing["best_score"]) if existing else 0
        old_unlocked = bool(existing["hint_unlocked"]) if existing else False

        new_best = old_best
        new_unlocked = bool(old_unlocked or old_best >= 30)
        new_status = cur_status

        if payload.mode == "full":
            run_score = int(result["score"])
            new_best = max(old_best, run_score)
            new_unlocked = bool(old_unlocked or run_score >= 30 or new_best >= 30)
            if run_score >= 100:
                new_status = "done"
            elif 0 < run_score < 100 and cur_status == "todo":
                new_status = "doing"

            if has_best and has_unlock:
                conn.execute(
                    """
                    INSERT INTO user_progress (display_id, status, bookmarked, notes, best_score, hint_unlocked, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
                    ON CONFLICT(display_id) DO UPDATE SET
                        status = excluded.status,
                        bookmarked = excluded.bookmarked,
                        notes = excluded.notes,
                        best_score = excluded.best_score,
                        hint_unlocked = excluded.hint_unlocked,
                        updated_at = CURRENT_TIMESTAMP
                    """,
                    (canonical_did, new_status, cur_bookmarked, cur_notes, new_best, int(new_unlocked)),
                )
            else:
                conn.execute(
                    """
                    INSERT INTO user_progress (display_id, status, bookmarked, notes, updated_at)
                    VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
                    ON CONFLICT(display_id) DO UPDATE SET
                        status = excluded.status,
                        bookmarked = excluded.bookmarked,
                        notes = excluded.notes,
                        updated_at = CURRENT_TIMESTAMP
                    """,
                    (canonical_did, new_status, cur_bookmarked, cur_notes),
                )
            conn.commit()
    finally:
        conn.close()

    result["display_id"] = canonical_did
    result["best_score"] = new_best
    result["hint_unlocked"] = new_unlocked
    result["progress_status"] = new_status
    if new_unlocked:
        result["reference_lang"] = judge_row["reference_lang"] or "python3"
        result["reference_code"] = judge_row["reference_code"]
        result["edge_case_checklist"] = checklist
        result["optimization_roadmap"] = judge_row["optimization_roadmap"] or ""
    else:
        result["reference_lang"] = judge_row["reference_lang"] or "python3"
        result["reference_code"] = None
        result["edge_case_checklist"] = []
        result["optimization_roadmap"] = ""
    return result


@app.post("/api/progress/{display_id}")
def api_update_progress(display_id: str, payload: ProgressUpdateRequest) -> Dict[str, Any]:
    conn = get_db_connection(readonly=False)
    try:
        prob = conn.execute(
            "SELECT display_id FROM problems WHERE display_id = ? COLLATE NOCASE LIMIT 1",
            (display_id.strip(),),
        ).fetchone()
        if not prob:
            raise HTTPException(status_code=404, detail=f"Problem '{display_id}' not found")
        canonical_did = prob["display_id"]

        has_best = has_column(conn, "user_progress", "best_score")
        has_unlock = has_column(conn, "user_progress", "hint_unlocked")

        existing = conn.execute(
            f"""
            SELECT status, bookmarked, notes,
                   {'COALESCE(best_score, 0) AS best_score' if has_best else '0 AS best_score'},
                   {'COALESCE(hint_unlocked, 0) AS hint_unlocked' if has_unlock else '0 AS hint_unlocked'}
            FROM user_progress
            WHERE display_id = ?
            """,
            (canonical_did,),
        ).fetchone()

        cur_status = existing["status"] if existing and existing["status"] in VALID_STATUSES else "todo"
        cur_bookmarked = int(existing["bookmarked"]) if existing else 0
        cur_notes = existing["notes"] if existing and existing["notes"] is not None else ""
        cur_best = int(existing["best_score"]) if existing else 0
        cur_unlocked = int(existing["hint_unlocked"]) if existing else 0

        new_status = payload.status if payload.status is not None else cur_status
        new_bookmarked = int(payload.bookmarked) if payload.bookmarked is not None else cur_bookmarked
        new_notes = payload.notes if payload.notes is not None else cur_notes
        new_best = int(payload.best_score) if payload.best_score is not None else cur_best
        if payload.hint_unlocked is not None:
            new_unlocked = int(bool(payload.hint_unlocked) or new_best >= 30)
        else:
            new_unlocked = int(bool(cur_unlocked) or new_best >= 30)

        if has_best and has_unlock:
            conn.execute(
                """
                INSERT INTO user_progress (display_id, status, bookmarked, notes, best_score, hint_unlocked, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(display_id) DO UPDATE SET
                    status = excluded.status,
                    bookmarked = excluded.bookmarked,
                    notes = excluded.notes,
                    best_score = excluded.best_score,
                    hint_unlocked = excluded.hint_unlocked,
                    updated_at = CURRENT_TIMESTAMP
                """,
                (canonical_did, new_status, new_bookmarked, new_notes, new_best, new_unlocked),
            )
        else:
            conn.execute(
                """
                INSERT INTO user_progress (display_id, status, bookmarked, notes, updated_at)
                VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(display_id) DO UPDATE SET
                    status = excluded.status,
                    bookmarked = excluded.bookmarked,
                    notes = excluded.notes,
                    updated_at = CURRENT_TIMESTAMP
                """,
                (canonical_did, new_status, new_bookmarked, new_notes),
            )
        conn.commit()

        updated = conn.execute(
            f"""
            SELECT display_id, status, bookmarked, notes,
                   {'COALESCE(best_score, 0) AS best_score' if has_best else '0 AS best_score'},
                   {'COALESCE(hint_unlocked, 0) AS hint_unlocked' if has_unlock else '0 AS hint_unlocked'},
                   updated_at
            FROM user_progress
            WHERE display_id = ?
            """,
            (canonical_did,),
        ).fetchone()
    finally:
        conn.close()

    best_out = int(updated["best_score"] or 0)
    return {
        "display_id": updated["display_id"],
        "status": updated["status"],
        "bookmarked": bool(updated["bookmarked"]),
        "notes": updated["notes"] or "",
        "best_score": best_out,
        "hint_unlocked": bool(updated["hint_unlocked"] or best_out >= 30),
        "updated_at": updated["updated_at"],
    }


@app.get("/api/image-proxy")
async def api_image_proxy(path: str = Query(..., description="Relative /public/upload/... path")) -> Response:
    norm = path.strip()
    if not norm.startswith("/public/upload/") or ".." in norm or "://" in norm:
        raise HTTPException(status_code=400, detail="Invalid image path")

    if norm in _IMAGE_CACHE:
        _IMAGE_CACHE.move_to_end(norm)
        content, content_type = _IMAGE_CACHE[norm]
        return Response(
            content=content,
            media_type=content_type,
            headers={"Cache-Control": "public, max-age=86400"},
        )

    cfg = get_ptit_config()
    target_url = f"{cfg['base_url']}{norm}"
    headers = {"Referer": f"{cfg['base_url']}/", "User-Agent": "PTIT-OJ-Study-App/1.0"}
    cookies = {}
    if cfg["session_id"]:
        cookies["sessionid"] = cfg["session_id"]
    if cfg["csrf_token"]:
        cookies["csrftoken"] = cfg["csrf_token"]

    try:
        async with httpx.AsyncClient(timeout=12.0, follow_redirects=True) as client:
            resp = await client.get(target_url, headers=headers, cookies=cookies)
            if resp.status_code != 200:
                raise HTTPException(status_code=resp.status_code, detail="Upstream image fetch failed")
            content = resp.content
            content_type = resp.headers.get("content-type") or mimetypes.guess_type(norm)[0] or "image/png"
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"Image proxy error: {exc}")

    _IMAGE_CACHE[norm] = (content, content_type)
    while len(_IMAGE_CACHE) > _IMAGE_CACHE_MAX:
        _IMAGE_CACHE.popitem(last=False)

    return Response(
        content=content,
        media_type=content_type,
        headers={"Cache-Control": "public, max-age=86400"},
    )


# ---------------------------------------------------------------------------
# Static Frontend Routes (relative paths ./styles.css, ./app.js work at /)
# ---------------------------------------------------------------------------
@app.get("/")
def serve_index() -> FileResponse:
    index_path = STATIC_DIR / "index.html"
    if not index_path.exists():
        raise HTTPException(status_code=404, detail="Frontend index.html not found")
    return FileResponse(str(index_path), headers={"Cache-Control": "no-cache"})


if STATIC_DIR.exists():
    app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static-legacy")
    app.mount("/", StaticFiles(directory=str(STATIC_DIR), html=True), name="static-root")


if __name__ == "__main__":
    import uvicorn

    host = os.environ.get("APP_HOST", "127.0.0.1")
    port = int(os.environ.get("APP_PORT", "8765"))
    uvicorn.run("app.server:app", host=host, port=port, reload=False)
