# [DSA2E_20] MÔ PHỎNG QUEUE (ENQUEUE VÀ DEQUEUE)

- **Internal ID:** `6540`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 1 / 81

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng Hàng đợi (Queue) đơn giản (enqueue, dequeue). Nhận dãy lệnh enqueue(ký_tự) và dequeue(). Cho biết phần tử đầu hàng đợi sau cùng và các ký tự được dequeue.Queue tuân thủ FIFO (First-In, First-Out).</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumOperations (1 &lt;= &lt;= 100). NumOperations dòng tiếp theo, mỗidòng là một lệnh: enqueue x (ký tự &#039;a&#039;-&#039;z&#039;), dequeue.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case): Dòng đầu tiên in &quot;Dequeued: &quot;, theo sau là các ký tự đã dequeue (thứ tự dequeue, cách nhau dấu cách). Nếu không dequeue, in &quot;Dequeued: &quot; và dòng trống. Dòng thứ hai in &quot;Final Queue:&quot;, theo sau là các ký tự còn lại trong hàng đợi (đầu đến cuối, cách nhau dấu cách). Nếu rỗng, in &quot;Final Queue: &quot; và dòng trống. Nếu dequeue khi queue rỗng, bỏ qua lệnh.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
enqueue a
enqueue b
dequeue
enqueue c
dequeue
```
**Output:**
```text
Dequeued: a b
Final Queue: c
```


## Hint
Không có
