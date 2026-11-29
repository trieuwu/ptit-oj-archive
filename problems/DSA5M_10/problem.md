# [DSA5M_10] Tính số Fibonacci thứ n sử dụng Quy hoạch động (phương pháp lập bảng - tabulation)

- **Internal ID:** `6631`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Dãy số Fibonacci là một dãy vô hạn các số tự nhiên bắt đầu bằng 0 và 1, các số tiếp theo trong dãy được tính bằng tổng của hai số liền trước nó. Công thức đệ quy của dãy Fibonacci là:</p><p>F(0) = 0</p><p>F(1) = 1</p><p>F(n) = F(n-1) + F(n-2) với n &gt; 1</p><p>Bài toán yêu cầu bạn tính số Fibonacci thứ n bằng cách sử dụng phương pháp Quy hoạch động lập bảng (Tabulation). Phương pháp này giúp tránh tính toán lặp lại các giá trị đã biết bằng cách lưu trữ kết quả của các bài toán con vào một bảng (thường là mảng).</p><p>Với một số nguyên không âm n cho trước, hãy tính và in ra số Fibonacci thứ n.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng duy nhất chứa một số nguyên không âm n. Số này sẽ từ 0 đến 40 (do giới hạn thời gian và bộ nhớ thường cho các bài toán Fibonacci cơ bản).</p>

## Output
<p>Với mỗi bộ dữ liệu (giá trị n), in ra trên một dòng riêng số Fibonacci thứ n.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1

5
```
**Output:**
```text
5
```


## Hint
Không có
