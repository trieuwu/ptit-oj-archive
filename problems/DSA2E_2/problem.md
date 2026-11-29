# [DSA2E_2] LỊCH SỬ DUYỆT WEB (NÚT BACK)

- **Internal ID:** `6551`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng chức năng lịch sử duyệt web (nút &quot;Back&quot;). Khi truy cập trang mới (VISIT &lt;url&gt;), URL được đẩy vào Stack. Nút &quot;Back&quot; sẽ lấy URL hiện tại (đỉnh Stack) ra, và quay về trang trước (đỉnh mới của Stack).</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumCommands (1 &lt;= &lt;= 1000). NumCommands dòng tiếp theo, mỗi dòng là một lệnh: VISIT &lt;url&gt; (chuỗi, độ dài 1-50), BACK (không tham số).</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: VISIT &lt;url&gt;: Không in. BACK: Nếu Stack không rỗng,lấy URL đỉnh ra, in &quot;Back to: [url_trước]&quot;. Nếu rỗng, in &quot;Cannot go back&quot;.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
6
VISIT google.com
VISIT github.com
BACK
VISIT docs.github.com
BACK
BACK
```
**Output:**
```text
Back to: google.com
Back to: google.com
Cannot go back
```


## Hint
Không có
