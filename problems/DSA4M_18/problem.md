# [DSA4M_18] LIỆT KÊ TẤT CẢ TẬP CON (QUAY LUI)

- **Internal ID:** `6554`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một tập hợp gồm N số nguyên dương phân biệt. Yêu cầu viết chương trình sử dụng phương pháp đệ quy kết hợp với kỹ thuật quay lui (backtracking) để liệt kê tất cả các tập con (bao gồm cả tập hợp rỗng) của tập hợp đã cho.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. (t&gt;= 1).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:<br />Dòng đầu tiên chứa một số nguyên không âm N, là số lượng phần tử trong tập hợp. (0 &lt;= N &lt;= 15).<br />Nếu N &gt; 0, dòng thứ hai chứa N số nguyên dương phân biệt, cách nhau bởi dấu cách, là các phần tử của tập hợp. Giá trị các phần tử nằm trong khoảng [1,1000].</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:<br />In ra tất cả 2^N tập con của tập hợp đã cho. Mỗi tập con được in trên một dòng riêng biệt.<br />Các phần tử trong mỗi tập con được in trên cùng một dòng, cách nhau bởi dấu cách.<br />Tập hợp rỗng được in ra bằng một dòng trống.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3
10 20 30
```
**Output:**
```text
30
20
20 30
10
10 30
10 20
10 20 30
```


## Hint
Không có
