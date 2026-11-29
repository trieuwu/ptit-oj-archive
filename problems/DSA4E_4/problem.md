# [DSA4E_4] TÍNH TỔNG TỪ 1 ĐẾN N

- **Internal ID:** `6583`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 166 / 216

---

## Đề bài
<p>Yêu cầu: Viết một hàm đệ quy để tính tổng của tất cả các số nguyên từ 1 đến N. Tổng này được định nghĩa là 1 + 2 + ... + N. Định nghĩa hàm đệ quy tính tổng Sum(N): Trường hợp cơ sở: Sum(0) = 0. Trường hợp đệ quy: Sum(N) = N + Sum(N-1) với N &gt; 0. Chương trình của bạn sẽ nhận vào một số nguyên không âm N và sử dụng hàm đệ quy đã viết để tính tổng từ 1 đến N.<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Một dòng duy nhất chứa một số nguyên không âm N (0 &lt;= N&lt;= 1000). Kết quả tổng sẽ nằm trong giới hạn của kiểu số nguyên 32-bit.<br /></p>

## Output
<p>Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất giá trị nguyên của tổng các số từ 1 đến N đã tính được bằng hàm đệ quy.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3
```
**Output:**
```text
6
```


## Hint
Không có
