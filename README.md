# PTIT Online Judge Local Archive

Kho lưu trữ cục bộ (Local Database + Markdown) cho đề bài tập và bài nộp trên `laptrinh.ptit.edu.vn`.

## Cấu trúc thư mục

```text
D:\prj\ptit-oj-archive\
├── .env                  # Lưu sessionid và csrftoken (đã được .gitignore bảo vệ)
├── .gitignore            # Ngăn commit nhầm cookie lên Git
├── sync_ptit.py          # Script đồng bộ đề bài & bài nộp vào SQLite và Markdown
├── data\
│   └── ptit_oj.db        # Cơ sở dữ liệu SQLite chứa bảng problems & submissions
└── problems\
    └── <MÃ_BÀI>\
        ├── problem.md    # Đề bài định dạng Markdown sạch dễ đọc
        ├── problem.json  # Dữ liệu JSON gốc từ API
        └── solution.cpp  # Code đã AC của bạn (nếu có)
```

## Cách sử dụng

Mở PowerShell / Terminal tại thư mục `D:\prj\ptit-oj-archive`:

1. **Tải thử 1 bài tập cụ thể (VD: `KTTONG003`):**
   ```powershell
   python sync_ptit.py --problem KTTONG003
   ```

2. **Tải thử 20 bài tập đầu tiên trên hệ thống (có tự động nghỉ 1.5s giữa mỗi bài):**
   ```powershell
   python sync_ptit.py --all-problems --max 20
   ```

3. **Tải toàn bộ bài tập (tự động bỏ qua những bài đã có trong Database):**
   ```powershell
   python sync_ptit.py --all-problems
   ```

4. **Tải toàn bộ code đã nộp AC của bạn về máy & Database:**
   ```powershell
   python sync_ptit.py --submissions --only-ac
   ```

5. **Xem thống kê số lượng bài trong Database:**
   ```powershell
   python sync_ptit.py --stats
   ```
