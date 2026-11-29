# [DSA2E_16] DUYỆT ẢNH (NÚT NEXT)

- **Internal ID:** `6542`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng chức năng duyệt ảnh (nút &quot;Next&quot;) dùng DSLK đơn. Danh sách ảnh trong DSLK. Khi nhấn &quot;Next&quot;, hiển thị ảnh tiếp theo.<br />Hỗ trợ: LOAD &lt;image_name&gt; (thêm ảnh cuối DSLK), VIEW (hiển thị ảnh đầu), NEXT (hiển thị ảnh kế tiếp nếu có). NEXT chỉ sau VIEW.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumCommands (1 &lt;= &lt;= 100). NumCommands dòng tiếp theo, mỗi dòng là một lệnh: LOAD &lt;image_name&gt; (chuỗi không dấu cách, độ dài 1-20), VIEW, NEXT.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: LOAD &lt;image_name&gt;: Không in. VIEW: Nếu playlist không rỗng, in &quot;Viewing: [image_name]&quot; (ảnh đầu). Rỗng, in&quot;Playlist is empty&quot;. NEXT: Nếu đang xem và có ảnh tiếp theo, in &quot;Viewing: [next_image_name]&quot;. Đang cuối hoặc rỗng, in &quot;No nextimage&quot;.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
LOAD image1.jpg
LOAD image2.png
VIEW
NEXT
NEXT
```
**Output:**
```text
Viewing: image1.jpg
Viewing: image2.png
No next image
```


## Hint
Không có
