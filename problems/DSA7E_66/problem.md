# [DSA7E_66] Biểu diễn liên kết website bằng Ma trận kề

- **Internal ID:** `6619`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 1 / 4

---

## Đề bài
<p>Trong một hệ thống các trang web, mỗi trang web có thể liên kết đến các trang web khác. Chúng ta muốn biểu diễn mối quan hệ liên kết này bằng một cấutrúc dữ liệu phù hợp, cụ thể là Ma trận kề. Ma trận kề sẽ cho biết trang nào liên kết trực tiếp đến trang nào. Nếu trang `i` có liên kết đến trang `j`, giá trị tại vị trí `[i][j]` của ma trận sẽ là 1; ngược lại là 0.</p><p>Nhiệm vụ của bạn là đọc thông tin về các trang web và các liên kết giữa chúng, sau đó xây dựng và in ra ma trận kề tương ứng.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là `t`, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (`t` sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>-Dòng đầu tiên: Chứa một số nguyên `N`, là tổng số trang web trong hệ thống. Các trang web sẽ được đánh số từ 0, 1, 2, ..., đến `N-1`. (`N` sẽ từ 1 đến 10).</p><p>-Dòng tiếp theo: Chứa một số nguyên `M`, là tổng số liên kết giữa các trang web. (`M` sẽ từ 0 đến`N*(N-1)`).</p><p>-`M` dòng tiếp theo: Mỗi dòng chứa hai số nguyên `u` và `v`, cách nhau bởi dấu cách, biểu thị có một liên kết từ trang `u` đến trang `v`. Liên kết là một chiều (có hướng).</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra một ma trận kề kích thước `N x N`. Mỗi hàng của ma trận là một dòng, các phần tử trên cùng một hàng cách nhau bởi dấu cách.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 2
0 1
0 2
```
**Output:**
```text
0 1 1
0 0 0
0 0 0
```


## Hint
Không có
