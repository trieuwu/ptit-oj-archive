"""Export SQLite problem database and frontend assets into static GitHub Pages bundle (`docs/`)
and generate `PROBLEM_ROADMAP.md`.
"""

from __future__ import annotations

import json
import re
import shutil
import sqlite3
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

import requests

ROOT_DIR = Path(__file__).resolve().parent.parent
APP_DIR = ROOT_DIR / "app"
STATIC_DIR = APP_DIR / "static"
DB_PATH = ROOT_DIR / "data" / "ptit_oj.db"
DOCS_DIR = ROOT_DIR / "docs"
DOCS_DATA_DIR = DOCS_DIR / "data"
DOCS_JUDGE_DIR = DOCS_DATA_DIR / "judge"
DOCS_UPLOAD_DIR = DOCS_DIR / "assets" / "upload"
ROADMAP_PATH = ROOT_DIR / "PROBLEM_ROADMAP.md"

PTIT_BASE_URL = "http://laptrinh.ptit.edu.vn"
LEVEL_ORDER = ["Beginner", "Easy", "Medium", "Hard"]
LEVEL_LABELS = {
    "Beginner": "Beginner (Nhập môn)",
    "Easy": "Easy (Cơ bản)",
    "Medium": "Medium (Trung bình)",
    "Hard": "Hard (Nâng cao)",
}
IMG_SRC_RE = re.compile(
    r"""(<img\b[^>]*?\bsrc\s*=\s*)(["'])(/?public/upload/([^"']+))\2""",
    re.IGNORECASE,
)


def safe_json_list(raw: Optional[str]) -> List[Any]:
    if not raw:
        return []
    try:
        val = json.loads(raw)
        return val if isinstance(val, list) else []
    except Exception:
        return []


def download_image(upload_rel_path: str, filename: str, cache: Dict[str, bool]) -> bool:
    """Download PTIT OJ image into docs/assets/upload so GitHub Pages HTTPS has no mixed content."""
    if filename in cache:
        return cache[filename]
    safe_name = Path(filename).name
    dest = DOCS_UPLOAD_DIR / safe_name
    if dest.exists() and dest.stat().st_size > 0:
        cache[filename] = True
        return True

    url = f"{PTIT_BASE_URL}/{upload_rel_path.lstrip('/')}"
    try:
        resp = requests.get(
            url,
            timeout=10,
            headers={"User-Agent": "Mozilla/5.0"},
        )
        if resp.status_code == 200 and resp.content:
            DOCS_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(resp.content)
            cache[filename] = True
            return True
    except Exception:
        pass
    cache[filename] = False
    return False


def rewrite_static_images(html: Optional[str], img_cache: Dict[str, bool]) -> str:
    if not html:
        return ""

    def _sub(match: re.Match[str]) -> str:
        prefix, quote_char, raw_path, fname = (
            match.group(1),
            match.group(2),
            match.group(3),
            match.group(4),
        )
        safe_name = Path(fname).name
        direct_url = f"{PTIT_BASE_URL}/{raw_path.lstrip('/')}"
        if download_image(raw_path, safe_name, img_cache):
            local_url = f"./assets/upload/{safe_name}"
            return f'{prefix}{quote_char}{local_url}{quote_char} data-direct-src="{direct_url}"'
        return f'{prefix}{quote_char}{direct_url}{quote_char} data-direct-src="{direct_url}"'

    return IMG_SRC_RE.sub(_sub, html)


def calc_ac_rate(accepted: int, total: int) -> float:
    if total <= 0:
        return 0.0
    return round((accepted / total) * 100.0, 1)


def export_static_site() -> None:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    has_judge_table = (
        conn.execute(
            "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'problem_judge' LIMIT 1"
        ).fetchone()
        is not None
    )

    judge_select = (
        "CASE WHEN pj.display_id IS NOT NULL THEN 1 ELSE 0 END AS has_judge"
        if has_judge_table
        else "0 AS has_judge"
    )
    judge_join = (
        "LEFT JOIN problem_judge pj ON p.display_id = pj.display_id AND pj.status = 'verified'"
        if has_judge_table
        else ""
    )

    rows = conn.execute(
        f"""
        SELECT
            p.id, p.display_id, p.title, p.difficulty, p.time_limit, p.memory_limit,
            p.description, p.input_description, p.output_description,
            p.samples_json, p.hint, p.tags_json, p.total_submission, p.accepted_number,
            pa.level, pa.level_rank, pa.main_topic, pa.core_pattern,
            pa.tags_json AS analysis_tags_json, pa.old_tags_json,
            pa.basic_solution, pa.complexity, pa.pitfalls,
            pa.cluster_key, pa.cluster_name, pa.is_duplicate_of,
            pa.oj_visible, pa.oj_checked_at, pa.updated_at AS analysis_updated_at,
            {judge_select}
        FROM problems p
        LEFT JOIN problem_analysis pa ON p.display_id = pa.display_id
        {judge_join}
        ORDER BY COALESCE(pa.level_rank, 99), pa.main_topic, pa.core_pattern, p.display_id
        """
    ).fetchall()

    judge_rows = (
        conn.execute(
            """
            SELECT display_id, reference_lang, reference_code, bruteforce_hint,
                   edge_case_checklist_json, optimization_roadmap, tests_json, updated_at
            FROM problem_judge
            WHERE status = 'verified'
            ORDER BY display_id
            """
        ).fetchall()
        if has_judge_table
        else []
    )
    conn.close()

    DOCS_DIR.mkdir(parents=True, exist_ok=True)
    DOCS_DATA_DIR.mkdir(parents=True, exist_ok=True)
    DOCS_JUDGE_DIR.mkdir(parents=True, exist_ok=True)
    DOCS_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

    img_cache: Dict[str, bool] = {}
    problems_out: List[Dict[str, Any]] = []

    for r in rows:
        did = r["display_id"]
        tags = safe_json_list(r["analysis_tags_json"]) or safe_json_list(r["tags_json"])
        old_tags = safe_json_list(r["old_tags_json"])
        samples = safe_json_list(r["samples_json"])
        accepted = int(r["accepted_number"] or 0)
        total_sub = int(r["total_submission"] or 0)
        analyzed = r["level"] is not None

        entry = {
            "id": r["id"],
            "display_id": did,
            "title": r["title"] or "",
            "difficulty": r["difficulty"] or "",
            "time_limit": r["time_limit"],
            "memory_limit": r["memory_limit"],
            "total_submission": total_sub,
            "accepted_number": accepted,
            "ac_rate": calc_ac_rate(accepted, total_sub),
            "submit_url": f"{PTIT_BASE_URL}/problem/{did}",
            "tags": tags,
            "new_tags": tags,
            "old_tags": old_tags,
            "analyzed": analyzed,
            "level": r["level"],
            "level_rank": r["level_rank"],
            "main_topic": r["main_topic"],
            "core_pattern": r["core_pattern"],
            "basic_solution": r["basic_solution"] or "",
            "complexity": r["complexity"] or "",
            "pitfalls": r["pitfalls"] or "",
            "cluster_key": r["cluster_key"],
            "cluster_name": r["cluster_name"],
            "is_duplicate_of": r["is_duplicate_of"],
            "oj_visible": bool(1 if r["oj_visible"] is None else r["oj_visible"]),
            "oj_checked_at": r["oj_checked_at"],
            "has_judge": bool(r["has_judge"]),
            "description": rewrite_static_images(r["description"], img_cache),
            "input_description": rewrite_static_images(r["input_description"], img_cache),
            "output_description": rewrite_static_images(r["output_description"], img_cache),
            "hint": rewrite_static_images(r["hint"], img_cache),
            "samples": samples,
            "analysis": (
                {
                    "level": r["level"],
                    "level_rank": r["level_rank"],
                    "main_topic": r["main_topic"],
                    "core_pattern": r["core_pattern"],
                    "tags": tags,
                    "old_tags": old_tags,
                    "basic_solution": r["basic_solution"] or "",
                    "complexity": r["complexity"] or "",
                    "pitfalls": r["pitfalls"] or "",
                    "cluster_key": r["cluster_key"],
                    "cluster_name": r["cluster_name"],
                    "is_duplicate_of": r["is_duplicate_of"],
                    "updated_at": r["analysis_updated_at"],
                }
                if analyzed
                else None
            ),
        }
        problems_out.append(entry)

    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "ptit_base_url": PTIT_BASE_URL,
        "total": len(problems_out),
        "problems": problems_out,
    }
    (DOCS_DATA_DIR / "problems.json").write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )

    # Export per-problem judge bundles into docs/data/judge/<display_id>.json
    exported_judge_files = set()
    for jr in judge_rows:
        did = jr["display_id"]
        tests = [t for t in safe_json_list(jr["tests_json"]) if isinstance(t, dict)]
        checklist = [
            str(x).strip()
            for x in safe_json_list(jr["edge_case_checklist_json"])
            if str(x).strip()
        ]
        judge_payload = {
            "display_id": did,
            "reference_lang": jr["reference_lang"] or "python3",
            "reference_code": jr["reference_code"] or "",
            "bruteforce_hint": jr["bruteforce_hint"] or "",
            "edge_case_checklist": checklist,
            "optimization_roadmap": jr["optimization_roadmap"] or "",
            "tests": tests,
            "updated_at": jr["updated_at"],
        }
        fname = f"{did}.json"
        (DOCS_JUDGE_DIR / fname).write_text(
            json.dumps(judge_payload, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        exported_judge_files.add(fname)

    # Clean stale judge files if any
    for existing_file in DOCS_JUDGE_DIR.glob("*.json"):
        if existing_file.name not in exported_judge_files:
            existing_file.unlink(missing_ok=True)

    # Copy static frontend assets into docs/
    for fname in ("index.html", "styles.css", "app.js", "sandbox.js", "sprint.js", "pyodide-worker.js"):
        src = STATIC_DIR / fname
        if src.exists():
            shutil.copy2(src, DOCS_DIR / fname)
    (DOCS_DIR / ".nojekyll").write_text("", encoding="utf-8")

    # Generate PROBLEM_ROADMAP.md
    write_roadmap(problems_out)

    downloaded_ok = sum(1 for v in img_cache.values() if v)
    json_kb = (DOCS_DATA_DIR / "problems.json").stat().st_size / 1024
    print(f"Exported {len(problems_out)} problems to docs/data/problems.json ({json_kb:.1f} KB)")
    print(f"Exported {len(exported_judge_files)} judge bundles to docs/data/judge/")
    print(f"Downloaded {downloaded_ok}/{len(img_cache)} images into docs/assets/upload/")
    print(f"Generated {ROADMAP_PATH}")


def write_roadmap(problems: List[Dict[str, Any]]) -> None:
    level_counts = Counter(p["level"] for p in problems)
    topic_counts = Counter(p["main_topic"] for p in problems)
    dup_count = sum(1 for p in problems if p["is_duplicate_of"])

    lines: List[str] = [
        "# Lộ trình phân nhóm 440 bài PTIT OJ theo tư duy giải",
        "",
        "Tài liệu tổng hợp toàn bộ **440 bài tập** được phân tích theo **mức độ thực tế** (`Beginner` → `Easy` → `Medium` → `Hard`), **nhóm chủ đề**, **dạng tư duy (Core Pattern)**, **hệ thống tag mới** và **nhóm bài trùng/biến thể**.",
        "",
        "## Tổng quan phân bố",
        "",
        "| Mức độ | Số bài | Ghi chú |",
        "| --- | ---: | --- |",
        f"| **Beginner** | {level_counts['Beginner']} | Nhập môn: I/O, công thức sơ cấp, vòng lặp, mảng/chuỗi thẳng tay |",
        f"| **Easy** | {level_counts['Easy']} | Cơ bản: Số học cơ bản, sắp xếp, tham lam thẳng, stack/queue cơ bản, sinh |",
        f"| **Medium** | {level_counts['Medium']} | Trung bình: Quy hoạch động chuẩn, nhân ma trận, quay lui, BFS/DFS, BST |",
        f"| **Hard** | {level_counts['Hard']} | Nâng cao: DP phức tạp, đồ thị nâng cao (Dijkstra/MST/Euler/Hamilton), tối ưu chặt |",
        f"| **Tổng cộng** | **{len(problems)}** | Trong đó có **{dup_count} bài trùng/biến thể gần giống** (còn **{len(problems) - dup_count} bài độc lập**) |",
        "",
        "## Phân bố theo 12 nhóm chủ đề",
        "",
        "| Chủ đề | Số bài |",
        "| --- | ---: |",
    ]
    for topic, cnt in topic_counts.most_common():
        lines.append(f"| {topic} | {cnt} |")

    # Group by Level -> Main Topic
    by_level_topic: Dict[str, Dict[str, List[Dict[str, Any]]]] = defaultdict(lambda: defaultdict(list))
    for p in problems:
        by_level_topic[p["level"]][p["main_topic"]].append(p)

    for lvl in LEVEL_ORDER:
        lines.extend(["", "---", "", f"## {LEVEL_LABELS[lvl]} ({level_counts[lvl]} bài)"])
        topics = by_level_topic.get(lvl, {})
        for topic in sorted(topics.keys(), key=lambda t: (-len(topics[t]), t)):
            plist = sorted(topics[topic], key=lambda x: (x["core_pattern"] or "", x["display_id"]))
            lines.extend(["", f"### {topic} ({len(plist)} bài)", ""])
            lines.append("| Mã bài | Tên bài | Dạng tư duy | Tags | Hướng solve cơ bản | Độ phức tạp | Trùng với |")
            lines.append("| --- | --- | --- | --- | --- | --- | --- |")
            for p in plist:
                did = p["display_id"]
                url = p["submit_url"]
                title = (p["title"] or "").replace("|", "\\|")
                pattern = (p["core_pattern"] or "").replace("|", "\\|")
                tags = ", ".join(f"`{t}`" for t in p["tags"])
                sol = (p["basic_solution"] or "").replace("|", "\\|").replace("\n", " ")
                comp = (p["complexity"] or "").replace("|", "\\|")
                dup = f"`{p['is_duplicate_of']}`" if p["is_duplicate_of"] else ""
                lines.append(f"| [{did}]({url}) | {title} | {pattern} | {tags} | {sol} | `{comp}` | {dup} |")

    ROADMAP_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    export_static_site()
