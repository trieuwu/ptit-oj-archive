# [DSA2H_4] HÀNG ĐỢI TỪ HAI NGĂN XẾP

- **Internal ID:** `6535`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 2 / 49

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Thiết kế và cài đặt cấu trúc Hàng đợi (Queue) chỉ dùng hai Ngăn xếp (Stack). Phân tích độ phức tạp enqueue và dequeue.<br />Ý tưởng: Dùng stack &#039;in&#039; cho enqueue, stack &#039;out&#039; cho dequeue. Enqueue(x): pushx vào &#039;in&#039;. Dequeue(): pop từ &#039;out&#039; nếu không rỗng. Nếu &#039;out&#039; rỗng, chuyển tất cả từ &#039;in&#039; sang &#039;out&#039;, rồi pop từ &#039;out&#039;.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumOperations (1 &lt;= NumOperations &lt;= 1000). NumOperations dòng tiếp theo, mỗi dòng là một lệnh: enqueue x (0 &lt;= x &lt;= 1000), dequeue (giả định luôn trên hàng đợi không rỗng).</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: enqueue x: Không in. dequeue: In giá trị của phần tử đã lấy ra trên dòng riêng.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
enqueue 10
enqueue 20
dequeue
enqueue 30
dequeue
```
**Output:**
```text
10
20
```


## Hint
Không có
