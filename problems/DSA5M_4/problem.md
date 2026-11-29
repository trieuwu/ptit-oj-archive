# [DSA5M_4] Cài đặt thuật toán Huffman để nén dữ liệu

- **Internal ID:** `6637`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 1 / 30

---

## Đề bài
<p>Thuật toán Huffman là một thuật toán nén dữ liệu không mất mát dựa trên việc mã hóa các ký tự theo tần suất xuất hiện của chúng.Các ký tự có tần suất cao sẽ được gán mã nhị phân ngắn hơn, trong khi các ký tự có tần suất thấp sẽ được gán mã dài hơn, từ đó giúp giảm kích thước dữ liệu nén.</p><p>Bài toán đặt ra là xây dựng cây Huffman từ một chuỗi ký tự đầu vào, sau đó sử dụng cây Huffman để tạo ra bảng mã Huffman cho từng ký tự có trong chuỗi. Cuối cùng, sử dụng bảng mã này để mã hóa chuỗi đầu vào và tính toán tổng số bit sau khi nén.</p><p>Chúng ta cần thực hiện các bước chính sau:</p><p>1.Tính tần suất xuất hiện của từng ký tự trong chuỗi đầu vào.</p><p>2.Xây dựng cây Huffman dựa trên tần suất đã tính. Cây Huffman là một cây nhị phân mà các nút lá biểu diễn các ký tự, và đường đi từ gốc đến nút lá biểu diễn mã Huffman của ký tự đó (thường quy ước cạnh trái là 0, cạnh phải là 1). Quá trình xây dựng cây sử dụng hàng đợi ưu tiên (priority queue) để luôn kết hợp hai nút(ký tự hoặc nhóm ký tự) có tần suất thấp nhất.</p><p>3.Duyệt cây Huffman để tạo ra bảng mã Huffman cho từng ký tự.</p><p>4.Sử dụng bảng mã này để mã hóa chuỗi đầu vào và tính tổng số bit của chuỗi đã mã hóa.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>-Một dòng chứa một chuỗi ký tự S. Chuỗi S chỉ chứa các ký tự latin viết thường (&#039;a&#039;đến &#039;z&#039;) hoặc ký tự khoảng trắng (&#039; &#039;). Độ dài của chuỗi S sẽ từ 1 đến 1000 ký tự.</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng tổng số bit của chuỗi đầu vào sau khi đã được nén bằng mã Huffman.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1

this is an example for huffman encoding
```
**Output:**
```text
128
```


## Hint
Không có
