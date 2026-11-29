# [DSA2E_7] HÀNG CHỜ IN ẤN (MINH HỌA QUEUE)

- **Internal ID:** `6546`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 1 / 26

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng hàng chờ in ấn (print queue) dùng Hàng đợi (Queue). Người dùng gửi tài liệu (SEND &lt;document_name&gt;) vào cuối Queue. Máy in lấy tài liệu (PRINT) từ đầu Queue (FIFO).<br />Chương trình xử lý lệnh, sau SEND in trạng thái Queue, sau PRINT in tài liệu đang in và trạng thái Queue còn lại.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumOperations (1 &lt;= &lt;= 100). NumOperations dòng tiếp theo, mỗi dòng là một lệnh: SEND &lt;document_name&gt; (chuỗi, độ dài 1-20), PRINT.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: SEND &lt;document_name&gt;: In tên tài liệu trong Queue (đầu đến cuối), cách nhau dấu cách, 1 dòng. PRINT: Nếu Queue không rỗng, in &quot;Printing: [document_name]&quot;, 1 dòng. Nếu Queue rỗng trước PRINT, in &quot;Queue is empty&quot;, 1 dòng.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
SEND Doc1
SEND Report
PRINT
SEND FinalDoc
PRINT
```
**Output:**
```text
Doc1
Doc1 Report
Printing: Doc1
Report FinalDoc
Printing: Report
```


## Hint
Không có
