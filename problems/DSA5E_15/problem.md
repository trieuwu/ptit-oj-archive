# [DSA5E_15] Tính số Fibonacci thứ n

- **Internal ID:** `6647`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 6 / 7

---

## Đề bài
<p>Dãy số Fibonacci là một dãy số nguyên được định nghĩa bằng một công thức truy hồi đơn giản. Hai số đầu tiên trong dãy là `F(0)= 0` và `F(1) = 1`. Từ đó, mỗi số tiếp theo là tổng của hai số đứng trước nó.Công thức truy hồi được định nghĩa như sau:</p><p>*`F(0)= 0`</p><p>*`F(1) = 1`</p><p>*`F(n) = F(n-1) + F(n-2)` cho `n &gt; 1`</p><p>Bài toán của bạn là viết một chương trình để tính số Fibonacci thứ `n` dựa trên công thức truy hồi này, với `n` được cho trước.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số nguyên `t` (1 &lt;= t &lt;= 10), cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý.</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>-Dòng đầu tiên: Chứa một số nguyên `n` (0 &lt;= n &lt;= 40). Đây là chỉ số của số Fibonacci cần tính.</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng số Fibonacci thứ `n` tương ứng.</p><p>Lưu ý: Nếu `n` nằm ngoài phạm vi cho phép (ví dụ: `n` âm), in ra -1. (Tuy nhiên, trong các test case, `n` sẽ luôn hợp lệ).</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3
0
1
5
```
**Output:**
```text
0
1
5
```


## Hint
Không có
