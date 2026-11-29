# [DSA2E_13] DANH SÁCH VIỆC CẦN LÀM (DSLK ĐƠN)

- **Internal ID:** `6544`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 6 / 199

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Thiết kế và cài đặt Danh sách việc cần làm (To-do list) dùng DSLK đơn. Mỗi công việc là chuỗi (tên). Hỗ trợ: ADD &lt;task_name&gt; (thêm vào cuối), SHOW (in danh sách từ đầu đến cuối).</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumCommands (1 &lt;= &lt;= 100). NumCommands dòng tiếp theo, mỗi dòng là một lệnh: ADD &lt;task_name&gt; (chuỗi không dấu cách, độ dài 1-20), SHOW.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: ADD &lt;task_name&gt;: Không in. SHOW: In tên công việc trong DSLK (đầu đến cuối), cách nhau dấu cách, 1 dòng (hoặc dòng trống nếu rỗng).</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
ADD Task1
ADD Task2
SHOW
ADD Task3
SHOW
```
**Output:**
```text
Task1 Task2
Task1 Task2 Task3
```


## Hint
Không có
