# [DSA2E_19] MÔ PHỎNG STACK (PUSH VÀ POP)

- **Internal ID:** `6541`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 1 / 16

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng Stack đơn giản (push, pop). Nhận dãy lệnh push(số) và pop(). Cho biết kết quả sau cùng trên đỉnh stack và các số được pop ra. Stack tuân thủ LIFO (Last-In,First-Out).</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumOperations (1 &lt;= &lt;= 100). NumOperations dòng tiếp theo, mỗi dòng là một lệnh: push x (0 &lt;= x &lt;= 100), pop.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case): Dòng đầu tiên in &quot;Popped: &quot;, theo sau là các số đã pop (thứ tự pop, cách nhau dấu cách). Nếu không pop, in &quot;Popped: &quot; và dòng trống. Dòng thứ hai in &quot;Final Stack: &quot;, theo sau là các số còn lại trong stack (đáy lên đỉnh, cách nhau dấu cách). Nếu rỗng, in &quot;Final Stack:&quot; và dòng trống. Nếu pop khi stack rỗng, bỏ qua lệnh.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
push 10
push 20
pop
push 30
pop
```
**Output:**
```text
Popped: 20 30
Final Stack: 10
```


## Hint
Không có
