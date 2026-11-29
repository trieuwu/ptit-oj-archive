# [DSA2E_1] HOÀN TÁC (UNDO ĐƠN GIẢN)

- **Internal ID:** `6552`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 3 / 10

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng chức năng hoàn tác (Undo) cho trình soạn thảo đơn giản. Thao tác duy nhất: gõ từ(TYPE &lt;word&gt;). Mỗi từ gõ được đẩy vào Stack. Khi Undo, từ cuối cùng (đỉnh Stack) được lấy ra.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumCommands (1 &lt;= &lt;= 1000). NumCommands dòng tiếp theo, mỗi dòng là một lệnh: TYPE &lt;word&gt; (chuỗi ký tự, độ dài 1-20), UNDO (không tham số).</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: TYPE &lt;word&gt;: In các từ trong Stack từ đáy lên đỉnh, cách nhau dấu cách (hoặc dòng trống nếu rỗng). UNDO: Nếu Stack không rỗng, in &quot;Undid: [từ_đã_hoàn_tác]&quot;. Nếu rỗng, in &quot;Cannot undo&quot;.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
TYPE Hello
TYPE World
UNDO
TYPE Stack
UNDO
```
**Output:**
```text
Hello
Hello World
Undid: World
Hello Stack
Undid: Stack
```


## Hint
Không có
