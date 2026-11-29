# [DSA001] Tìm vị trí của lần xuất hiện cuối cùng

- **Internal ID:** `6509`
- **Time Limit:** 10000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 11 / 51

---

## Đề bài
<p>Cho một mảng số nguyên đã được sắp xếp theo thứ tự không giảm. Mảng này có thể chứa các phần tử trùng lặp. Yêu cầu của bạn là viết một hàm sử dụng một biến thể của thuật toán tìm kiếm nhị phân để tìm chỉ số (index) của lần xuất hiện *cuối cùng* của một phần tử `target` cho trước trong mảng.<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý (1 &lt;= t &lt;= 10).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số nguyên, N và target, cách nhau bởi dấu cách.</p><p>- N là kích thước của mảng (1 &lt;= N &lt;= 10^5).</p><p>- target là giá trị cần tìm chỉ số xuất hiện cuối cùng (-10^9 &lt;= target &lt;= 10^9).</p><p>- Dòng thứ hai: Chứa N số nguyên a_i, cách nhau bởi dấu cách, biểu thị các phần tử của mảng đã được sắp xếp theo thứ tự không giảm (-10^9 &lt;= a_i &lt;= 10^9).</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng chỉ số (bắt đầu từ 0) của lần xuất hiện cuối cùng của phần tử `target` trong mảng. Nếu phần tử `target` không tồn tại trong mảng, in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
10 5
1 2 3 5 5 5 6 7 8 9
```
**Output:**
```text
5
```


## Hint
Không có
