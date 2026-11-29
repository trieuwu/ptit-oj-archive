# [DSA2E_6] XẾP CHỒNG SÁCH (MINH HỌA STACK)

- **Internal ID:** `6547`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng việc xếp sách lên chồng và lấy sách ra. Liên hệ với Stack. Xếp sách mới lên trên cùng -&gt; Push. Lấy sách trên cùng ra -&gt; Pop. Minh họa bằng ID sách.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumOperations (1 &lt;= &lt;= 100). NumOperations dòng tiếp theo, mỗi dòng là một lệnh: PUSH &lt;book_id&gt; (1 &lt;= book_id &lt;= 100), POP.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: PUSH &lt;book_id&gt;: In các ID sách trong chồng (đáy lên đỉnh), cách nhau dấu cách, 1 dòng. POP: Nếu chồng không trống, in&quot;Popped: [book_id]&quot;, 1 dòng. Dòng tiếp theo in trạng thái chồng còn lại (đáy lên đỉnh, cách nhau dấu cách, hoặc dòng trống nếu rỗng). Nếu chồng rỗng trước POP, in &quot;Stack is empty&quot;, 1 dòng.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
PUSH 101
PUSH 102
POP
PUSH 103
POP
```
**Output:**
```text
101
101 102
Popped: 102
101
Popped: 103
101
```


## Hint
Không có
