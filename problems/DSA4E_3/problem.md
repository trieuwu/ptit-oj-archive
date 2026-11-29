# [DSA4E_3] TÍNH X MŨ N

- **Internal ID:** `6584`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 7

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Viết một hàm đệ quy để tính giá trị của x^n (x mũ n), trong đó x là một số nguyên và n là một số nguyên không âm. Định nghĩa hàm mũ đệ quy: x^0 = 1 (với x != 0), 0^0 = 1, x^n =x * x^(n-1) với n &gt; 0. Chương trình của bạn sẽ nhận vào các cặp (x, n) và sử dụng hàm đệ quy đã viết để tính x^n.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Một dòng duy nhất chứa hai số nguyên, cách nhau bởi dấu cách: x và n (-1000 &lt;= x &lt;= 1000, 0 &lt;= n&lt;= 10). Kết quả x^n sẽ nằm trong giới hạn của kiểu số nguyên 32-bit.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất giá trị nguyên của x^n đã tính được bằng hàm đệ quy.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
2 3
```
**Output:**
```text
8
```


## Hint
Không có
