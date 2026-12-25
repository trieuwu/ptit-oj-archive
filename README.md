# PTIT Online Judge Archive & Study App

Kho lưu trữ 440 bài tập từ `laptrinh.ptit.edu.vn` kèm hệ thống phân nhóm theo tư duy giải (`Beginner` / `Easy` / `Medium` / `Hard`), tag thuật toán chuẩn hóa, nhận diện bài trùng/biến thể và giao diện web ôn tập.

- **Web App (GitHub Pages):** https://trieuwu.github.io/ptit-oj-archive/
- **Lộ trình ôn tập Markdown:** [PROBLEM_ROADMAP.md](./PROBLEM_ROADMAP.md)

## Tính năng chính

- **Phân loại 440 bài theo tư duy giải:** 4 mức độ (`Beginner` 56, `Easy` 154, `Medium` 204, `Hard` 26), 12 nhóm chủ đề và hệ thống tag mới thay thế hoàn toàn tag cũ.
- **Nhận diện bài trùng & biến thể:** Gom 48 cụm bài trùng/gần giống (63 bài trùng → còn 377 bài độc lập) kèm công tắc **Ẩn bài trùng**.
- **Đọc đề đầy đủ:** Hiển thị đề bài HTML, công thức toán LaTeX (KaTeX), 24 hình ảnh minh họa offline, copy nhanh từng Sample Input/Output.
- **Nộp bài nhanh lên PTIT OJ:** Giữ nguyên mã bài của trường (`display_id`), hỗ trợ **Copy Link Nộp Bài** và **Mở Tab Nộp Bài** (`http://laptrinh.ptit.edu.vn/problem/<MÃ_BÀI>`).
- **Hộp gợi ý hướng solve (Spoiler):** Mặc định ẩn để tự suy nghĩ trước; mở ra xem dạng tư duy, hướng giải cơ bản, độ phức tạp, lưu ý bẫy hay gặp và các bài biến thể cùng cụm.
- **Theo dõi tiến độ ôn tập:** Đánh dấu trạng thái (`Chưa làm` / `Đang làm` / `Đã AC` / `Cần ôn lại`), bookmark, ghi chú cá nhân (lưu SQLite khi chạy local, lưu `localStorage` kèm xuất/nhập JSON trên GitHub Pages).

## Cấu trúc thư mục

```text
ptit-oj-archive/
├── app/                      # Ứng dụng Web App & công cụ xuất dữ liệu tĩnh
│   ├── __init__.py
│   ├── server.py             # Backend FastAPI chạy local (http://127.0.0.1:8765)
│   ├── export_static.py      # Xuất gói tĩnh sang docs/ & sinh PROBLEM_ROADMAP.md
│   └── static/               # Mã nguồn giao diện Web App (index.html, styles.css, app.js)
├── scripts/                  # Scripts tiện ích CLI & vận hành
│   ├── sync_ptit.py          # Đồng bộ đề bài & lịch sử nộp bài từ PTIT OJ
│   └── run_app.ps1           # Script khởi chạy nhanh Web App trên Windows
├── data/
│   └── ptit_oj.db            # SQLite Database (problems, problem_analysis, submissions, user_progress)
├── docs/                     # Bản build tĩnh triển khai trên GitHub Pages
│   ├── .nojekyll
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── data/problems.json
│   └── assets/upload/        # Hình ảnh đề bài phục vụ offline / HTTPS
├── problems/                 # 440 thư mục bài tập (problem.md, problem.json, solution.*)
├── PROBLEM_ROADMAP.md        # Mục lục phân nhóm 440 bài theo mức độ & chủ đề
├── requirements.txt          # Các thư viện Python cần thiết
├── .env.example              # Mẫu cấu hình phiên đăng nhập PTIT OJ
└── .gitignore
```

## Cài đặt & Sử dụng

### 1. Cài thư viện Python
```powershell
pip install -r requirements.txt
```

### 2. Chạy Web App cục bộ
```powershell
.\scripts\run_app.ps1
```
Hoặc chạy trực tiếp:
```powershell
python -m uvicorn app.server:app --host 127.0.0.1 --port 8765
```
Truy cập `http://127.0.0.1:8765`.

### 3. Xuất lại bản tĩnh GitHub Pages (sau khi cập nhật Database)
```powershell
python app/export_static.py
```

### 4. Đồng bộ bài tập / bài nộp từ PTIT OJ
```powershell
python scripts/sync_ptit.py --problem KTTONG003
python scripts/sync_ptit.py --all-problems
python scripts/sync_ptit.py --submissions --only-ac
python scripts/sync_ptit.py --stats
```
