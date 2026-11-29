# [DSA5M_9] Dãy Fibonacci

- **Internal ID:** `6632`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 5

---

## Đề bài
<p>Dãy Fibonacci là một dãy số trong đó mỗi số là tổng của hai số đứng trước nó, bắt đầu bằng 0 và 1. Các số đầu tiên trong dãy Fibonacci là: 0, 1, 1, 2, 3, 5, 8, 13, 21, ...</p><p>Công thức truy hồi:</p><p>F(0) = 0</p><p>F(1) = 1</p><p>F(n) = F(n-1) + F(n-2) với n &gt; 1</p><p>Bài toán yêu cầu tính số Fibonacci thứ n(F(n)) sử dụng phương pháp Quy hoạch động với kỹ thuật ghi nhớ (memoization).Phương pháp này tránh việc tính toán lại các giá trị đã được tính trước đó bằng cách lưu trữ chúng lại.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa một số nguyên không âm n.</p><p>- n là chỉ số của số Fibonacci cần tính (F(n)). Số này sẽ từ 0 đến 40.</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng số Fibonacci thứ n tương ứng.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
10
5
```
**Output:**
```text
55
5
```


## Hint
Không có
