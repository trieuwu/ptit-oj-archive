# [DSA4M_7] TÍNH CHIỀU CAO CỦA CÂY NHỊ PHÂN (ĐỆ QUY)

- **Internal ID:** `6559`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 11

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho cấu trúc của một cây nhị phân. Yêu cầu viết một chương trình thực hiện tính chiều cao của cây nhị phân sử dụng<b>phương pháp đệ quy (recursive function)</b>. Chiều cao của một cây được định nghĩa là số cạnh trên đường đi dài nhất từ nút gốc đến một nút lá.</span></p><ul><li><span style="color: rgb(26, 28, 30);">Chiều cao của một cây rỗng là -1.</span></li><li><span style="color: rgb(26, 28, 30);">Chiều cao của một cây chỉ có một nút (nút gốc) là 0.</span></li></ul>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên</span>t, cho biết số lượng bộ dữ liệu (testcase) cần xử lý.(t≥1).</p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Một dòng duy nhất chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn các giá trị của các nút trong cây theo thứ tự duyệt theo chiều rộng (level-order traversal). Giá trị</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">biểu thị một nút rỗng (null node).</span></li><li><span style="color: rgb(26, 28, 30);">Số đầu tiên trong dãy là giá trị của nút gốc (có thể là -1 nếu cây rỗng).</span></li><li><span style="color: rgb(26, 28, 30);">Các giá trị của các nút không rỗng nằm trong khoảng</span><span style="color: rgb(26, 28, 30);">[0,10^9]</span><span style="color: rgb(26, 28, 30);">. Dãy input sẽ bao gồm đủ các giá trị (bao gồm -1) để xác định cấu trúc cây một cách duy nhất.</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ul><li><span style="color: rgb(26, 28, 30);">In ra trên một dòng duy nhất là chiều cao của cây.</span></li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
10 5 15 -1 7 -1 -1
```
**Output:**
```text
2
```


## Hint
Không có
