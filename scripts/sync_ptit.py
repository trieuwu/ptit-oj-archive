import os
import json
import time
import sqlite3
import argparse
import requests
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
PROBLEMS_DIR = BASE_DIR / "problems"
DB_PATH = DATA_DIR / "ptit_oj.db"
ENV_PATH = BASE_DIR / ".env"

EXT_MAP = {
    "C++": ".cpp",
    "C": ".c",
    "Python3": ".py",
    "Python2": ".py",
    "Java": ".java",
    "Golang": ".go",
    "JavaScript": ".js",
}


def load_env():
    """Đọc file .env không cần cài thêm thư viện ngoài"""
    config = {
        "PTIT_BASE_URL": "http://laptrinh.ptit.edu.vn",
        "PTIT_SESSION_ID": "",
        "PTIT_CSRF_TOKEN": "",
        "DELAY_SECONDS": "1.5",
    }
    if ENV_PATH.exists():
        for line in ENV_PATH.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            config[k.strip()] = v.strip()
    return config


def init_db():
    """Khởi tạo cơ sở dữ liệu SQLite lưu toàn bộ bài tập & lịch sử nộp bài"""
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    PROBLEMS_DIR.mkdir(parents=True, exist_ok=True)

    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()

    cur.execute("""
    CREATE TABLE IF NOT EXISTS problems (
        id INTEGER PRIMARY KEY,
        display_id TEXT UNIQUE NOT NULL,
        title TEXT,
        difficulty TEXT,
        time_limit INTEGER,
        memory_limit INTEGER,
        description TEXT,
        input_description TEXT,
        output_description TEXT,
        samples_json TEXT,
        hint TEXT,
        tags_json TEXT,
        total_submission INTEGER DEFAULT 0,
        accepted_number INTEGER DEFAULT 0,
        raw_json TEXT,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    cur.execute("""
    CREATE TABLE IF NOT EXISTS submissions (
        id TEXT PRIMARY KEY,
        problem_id INTEGER,
        problem_display_id TEXT,
        create_time TEXT,
        user_id INTEGER,
        username TEXT,
        language TEXT,
        result INTEGER,
        score INTEGER,
        code TEXT,
        raw_json TEXT,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    conn.commit()
    return conn


class PTITClient:
    def __init__(self, config, conn):
        self.base_url = config["PTIT_BASE_URL"].rstrip("/")
        self.delay = float(config.get("DELAY_SECONDS", 1.5))
        self.conn = conn
        self.session = requests.Session()
        self.session.headers.update({
            "Accept": "application/json, text/plain, */*",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
            "X-CSRFToken": config["PTIT_CSRF_TOKEN"],
            "Cookie": f"csrftoken={config['PTIT_CSRF_TOKEN']}; sessionid={config['PTIT_SESSION_ID']}",
        })

    def get_json(self, path, params=None):
        url = f"{self.base_url}{path}"
        resp = self.session.get(url, params=params, timeout=20)
        resp.raise_for_status()
        data = resp.json()
        if data.get("error") is not None:
            raise RuntimeError(f"API Error ({path}): {data}")
        return data["data"]

    def save_problem_to_db_and_disk(self, p):
        display_id = str(p.get("_id"))
        internal_id = p.get("id")
        tags = [t.get("name", "") if isinstance(t, dict) else str(t) for t in p.get("tags", [])]
        samples = p.get("samples", [])

        cur = self.conn.cursor()
        cur.execute("""
        INSERT INTO problems (
            id, display_id, title, difficulty, time_limit, memory_limit,
            description, input_description, output_description,
            samples_json, hint, tags_json, total_submission, accepted_number,
            raw_json, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(display_id) DO UPDATE SET
            title=excluded.title,
            difficulty=excluded.difficulty,
            time_limit=excluded.time_limit,
            memory_limit=excluded.memory_limit,
            description=excluded.description,
            input_description=excluded.input_description,
            output_description=excluded.output_description,
            samples_json=excluded.samples_json,
            hint=excluded.hint,
            tags_json=excluded.tags_json,
            total_submission=excluded.total_submission,
            accepted_number=excluded.accepted_number,
            raw_json=excluded.raw_json,
            updated_at=CURRENT_TIMESTAMP
        """, (
            internal_id,
            display_id,
            p.get("title"),
            p.get("difficulty"),
            p.get("time_limit"),
            p.get("memory_limit"),
            p.get("description"),
            p.get("input_description"),
            p.get("output_description"),
            json.dumps(samples, ensure_ascii=False),
            p.get("hint"),
            json.dumps(tags, ensure_ascii=False),
            p.get("submission_number", 0),
            p.get("accepted_number", 0),
            json.dumps(p, ensure_ascii=False),
        ))
        self.conn.commit()

        # Xuất ra thư mục problems/<MÃ_BÀI>/problem.md
        prob_dir = PROBLEMS_DIR / display_id
        prob_dir.mkdir(parents=True, exist_ok=True)

        samples_md = ""
        for idx, s in enumerate(samples, 1):
            samples_md += (
                f"### Ví dụ {idx}\n"
                f"**Input:**\n```text\n{s.get('input', '').strip()}\n```\n"
                f"**Output:**\n```text\n{s.get('output', '').strip()}\n```\n\n"
            )

        md_content = f"""# [{display_id}] {p.get('title')}

- **Internal ID:** `{internal_id}`
- **Time Limit:** {p.get('time_limit')} ms
- **Memory Limit:** {p.get('memory_limit')} MB
- **Difficulty:** {p.get('difficulty')}
- **Tags:** {', '.join(tags) if tags else 'N/A'}
- **AC / Submissions:** {p.get('accepted_number', 0)} / {p.get('submission_number', 0)}

---

## Đề bài
{p.get('description', '')}

## Input
{p.get('input_description', '')}

## Output
{p.get('output_description', '')}

## Sample Tests
{samples_md}
## Hint
{p.get('hint') or 'Không có'}
"""
        (prob_dir / "problem.md").write_text(md_content, encoding="utf-8")
        (prob_dir / "problem.json").write_text(
            json.dumps(p, ensure_ascii=False, indent=2), encoding="utf-8"
        )

    def pull_single_problem(self, display_id):
        print(f"[*] Đang tải đề bài: {display_id} ...")
        p = self.get_json("/api/problem", params={"problem_id": display_id})
        self.save_problem_to_db_and_disk(p)
        print(f"[+] Đã lưu [{display_id}] {p.get('title')} vào SQLite & problems/{display_id}/")
        return p

    def pull_all_problems(self, limit_per_page=100, max_count=None, skip_existing=True):
        offset = 0
        pulled = 0

        while True:
            print(f"[*] Đang lấy danh sách bài tập (offset={offset}, limit={limit_per_page})...")
            page = self.get_json("/api/problem", params={
                "paging": "true",
                "offset": offset,
                "limit": limit_per_page,
            })
            results = page.get("results", [])
            total = page.get("total", 0)
            if not results:
                break

            for item in results:
                display_id = str(item.get("_id"))
                # API danh sách của QDUOJ đã trả về đầy đủ description, samples, tags...
                if item.get("description") is not None:
                    self.save_problem_to_db_and_disk(item)
                else:
                    time.sleep(self.delay)
                    self.pull_single_problem(display_id)

                pulled += 1
                if max_count and pulled >= max_count:
                    print(f"[+] Đã lưu {pulled} bài tập vào SQLite & thư mục problems/.")
                    return

            print(f"[+] Đã đồng bộ {pulled}/{total} bài tập...")
            offset += limit_per_page
            if offset >= total:
                break
            time.sleep(self.delay)

    def pull_my_submissions(self, only_ac=False, max_count=None):
        offset = 0
        limit = 50
        pulled = 0
        cur = self.conn.cursor()

        while True:
            params = {"myself": "1", "offset": offset, "limit": limit}
            if only_ac:
                params["result"] = "0"

            print(f"[*] Đang lấy lịch sử nộp bài (offset={offset})...")
            page = self.get_json("/api/submissions", params=params)
            results = page.get("results", [])
            total = page.get("total", 0)
            if not results:
                break

            for sub in results:
                sub_id = sub.get("id")
                prob_display_id = str(sub.get("problem"))

                cur.execute("SELECT 1 FROM submissions WHERE id = ?", (sub_id,))
                if cur.fetchone():
                    continue

                time.sleep(self.delay)
                try:
                    detail = self.get_json("/api/submission", params={"id": sub_id})
                except Exception as e:
                    print(f"[!] Lỗi lấy submission {sub_id}: {e}")
                    continue

                score = detail.get("statistic_info", {}).get("score", 0)
                code = detail.get("code", "")
                lang = detail.get("language", "C++")
                result_code = detail.get("result")

                cur.execute("""
                INSERT OR REPLACE INTO submissions (
                    id, problem_id, problem_display_id, create_time,
                    user_id, username, language, result, score, code, raw_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    sub_id,
                    detail.get("problem"),
                    prob_display_id,
                    detail.get("create_time"),
                    detail.get("user_id"),
                    detail.get("username"),
                    lang,
                    result_code,
                    score,
                    code,
                    json.dumps(detail, ensure_ascii=False),
                ))
                self.conn.commit()

                # Lưu code ra thư mục bài tập nếu bài nộp AC (result == 0)
                if result_code == 0 and code:
                    prob_dir = PROBLEMS_DIR / prob_display_id
                    prob_dir.mkdir(parents=True, exist_ok=True)
                    ext = EXT_MAP.get(lang, ".txt")
                    sol_file = prob_dir / f"solution{ext}"
                    if not sol_file.exists():
                        sol_file.write_text(code, encoding="utf-8")

                pulled += 1
                print(f"[+] Đã lưu submission {sub_id[:8]}... (Bài: {prob_display_id}, Result: {result_code})")

                if max_count and pulled >= max_count:
                    return

            offset += limit
            if offset >= total:
                break
            time.sleep(self.delay)


def show_stats(conn):
    cur = conn.cursor()
    cur.execute("SELECT COUNT(*) FROM problems")
    prob_count = cur.fetchone()[0]
    cur.execute("SELECT COUNT(*) FROM submissions")
    sub_count = cur.fetchone()[0]
    cur.execute("SELECT COUNT(DISTINCT problem_display_id) FROM submissions WHERE result = 0")
    ac_count = cur.fetchone()[0]
    print("\n================ THỐNG KÊ DATABASE ================")
    print(f"- File Database : {DB_PATH}")
    print(f"- Tổng số đề bài : {prob_count}")
    print(f"- Tổng bài đã nộp: {sub_count}")
    print(f"- Số bài đã AC   : {ac_count}")
    print("===================================================\n")


def main():
    parser = argparse.ArgumentParser(description="Công cụ đồng bộ bài tập & lịch sử nộp bài PTIT OJ")
    parser.add_argument("--problem", type=str, help="Tải thử 1 mã bài cụ thể (VD: KTTONG003)")
    parser.add_argument("--all-problems", action="store_true", help="Tải danh sách toàn bộ bài tập về Database")
    parser.add_argument("--submissions", action="store_true", help="Tải lịch sử nộp bài của bản thân")
    parser.add_argument("--only-ac", action="store_true", help="Chỉ tải các bài nộp Accepted (Result = 0)")
    parser.add_argument("--max", type=int, default=None, help="Giới hạn số lượng bài tải trong 1 lần chạy")
    parser.add_argument("--force", action="store_true", help="Tải đè lại kể cả bài đã có trong Database")
    parser.add_argument("--stats", action="store_true", help="Xem thống kê Database hiện tại")
    args = parser.parse_args()

    config = load_env()
    conn = init_db()
    client = PTITClient(config, conn)

    if args.problem:
        client.pull_single_problem(args.problem)
    if args.all_problems:
        client.pull_all_problems(max_count=args.max, skip_existing=not args.force)
    if args.submissions:
        client.pull_my_submissions(only_ac=args.only_ac, max_count=args.max)

    show_stats(conn)


if __name__ == "__main__":
    main()
