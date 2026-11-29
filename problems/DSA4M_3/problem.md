# [DSA4M_3] TÌM KIẾM NHỊ PHÂN ĐỆ QUY TRÊN MẢNG ĐÃ SẮP XẾP

- **Internal ID:** `6562`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một mảng gồm N số nguyên đã được sắp xếp theo thứ tự tăng dần. Yêu cầu viết chương trình tìm kiếm một số nguyên cho trước (K) trong mảng này. Chương trình phải sử dụng phương pháp tìm kiếm nhị phân (Binary Search) và cài đặt nó dưới dạng đệ quy (recursive function). Nếu số K được tìmthấy trong mảng, chương trình cần trả về chỉ số (vị trí) của một lần xuất hiện của K trong mảng (sử dụng chỉ số bắt đầu từ 0). Nếu số K không có mặt trong mảng, chương trình cần trả về giá trị -1.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên t, cho biết số lượng bộ dữ liệu (testcase) cần xử lý. (t &gt;= 1).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:<br />Dòng đầu tiên chứa một số nguyên N, là kích thước của mảng. (1 &lt;= N &lt;=10^5)<br />Dòng thứ hai chứa N số nguyên, cách nhau bởi dấu cách, là các phần tử của mảng đã được sắp xếp theo thứ tự tăng dần. Giá trị của các phần tử nằm trong khoảng [0, 10^9].<br />Dòng thứ ba chứa một số nguyên Q, là số lượng truy vấn tìm kiếm. (1 &lt;= Q&lt;= 10^5)<br />Q dòng tiếp theo, mỗi dòng chứa một số nguyên K, là giá trị cần tìm kiếm. Giá trị của K nằm trong khoảng [0, 10^9].</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Đối với mỗi truy vấn K, in ra trên một dòng riêng biệt:<br />Chỉ số (index) của một lần xuất hiện của K trong mảng (bắt đầu từ 0), nếu K được tìm thấy.<br />-1, nếu K không có mặt trong mảng.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
2 5 8 12 16
3
12
8
7
```
**Output:**
```text
3
2
-1
```


## Hint
Không có
