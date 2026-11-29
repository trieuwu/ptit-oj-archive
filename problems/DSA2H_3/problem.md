# [DSA2H_3] MIN STACK (STACK HỖ TRỢ GETMIN O(1))

- **Internal ID:** `6536`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 1 / 6

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Thiết kế MinStack hỗ trợ push, pop, top, getMin() đều O(1). Dùng hai stack: stack chính lưu phần tử, stack phụ theo dõi min hiện tại.<br />push(x): đẩy x vào stack chính, cập nhật stack phụ min (đẩy x vào min nếu rỗng hoặc x &lt;= đỉnh min).<br />pop(): pop từ stack chính. Nếu đỉnh stack chính bằng đỉnh stack phụ min, pop từ stack phụ min.<br />top(): trả về đỉnh stack chính.<br />getMin(): trả về đỉnh stack phụ min.<br />Chương trình mô phỏng Min Stack bằng cách xử lý lệnh.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumOperations (1 &lt;= NumOperations &lt;= 1000). NumOperations dòng tiếp theo, mỗi dòng là một lệnh: push x (-1000 &lt;= x &lt;= 1000), pop,top, getMin. Giả định pop, top, getMin luôn trên stack không rỗng.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: push/pop: Không in. top/getMin: In giá trị tương ứng trên dòng riêng.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
7
push 10
push 20
getMin
push 5
getMin
pop
getMin
```
**Output:**
```text
10
5
10
```


## Hint
Không có
