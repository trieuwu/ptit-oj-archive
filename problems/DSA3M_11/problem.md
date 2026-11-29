# [DSA3M_11] TÌM NÚT KẾ SAU TRONG CÂY TÌM KIẾM NHỊ PHÂN (BST)

- **Internal ID:** `6652`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 9

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một Cây Tìm kiếm Nhị phân (BST) và một giá trị số nguyên</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">. Nhiệm vụ của bạn là viết một hàm để tìm nút kếsau (In-order Successor) của nút có giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">trong BST.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><b><span style="color: rgb(26, 28, 30);">Nút kế sau(In-order Successor)</span></b><span style="color: rgb(26, 28, 30);">của một nút</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">trong BST là nút nhỏ nhất trong số các nút có giá trị lớn hơn giá trị của</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">. Nó là nút sẽ được thăm ngay sau</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">khi duyệt cây theo thứ tự trung tố.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Hàm tìm nút kế sau sẽ nhận con trỏ tới gốc của BST và giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">cần tìm nút kế sau của nó.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Nếu nút có giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">không tồn tại trong cây, hoặc nút có giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">là nút lớn nhất trong BST (không có nút nào lớn hơn), hàm sẽ trả về</span><span style="color: rgb(26, 28, 30);">NULL</span><span style="color: rgb(26, 28, 30);">.</span></p><p><span style="color: rgb(26, 28, 30);">Bạn cần đọc dữ liệu để xây dựng cây BST ban đầu bằng cách chèn lần lượt các giá trị vào một cây rỗng,sau đó gọi hàm tìm nút kế sau với giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">cho trước. Cuối cùng,in ra giá trị của nút kế sau tìm được, hoặc thông báo nếu không tìm thấy.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên là một số nguyên</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">(1 &lt;= t &lt;= 10) cho biết số lượng bộ dữ liệu (test case).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ol><li>Dòng     đầu tiên chứa các số nguyên dương (khác -1), cách nhau bởi dấu cách. Đây     là các giá trị sẽ được chèn lần lượt vào một cây BST rỗng để xây dựng cây     ban đầu.</li></ol><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Số lượng các giá trị trong dòng này không quá 100.</span></p><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Giá trị của các nút nằm trong khoảng từ 0 đến 1000.</span></p><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Quy tắc chèn giá trị trùng lặp: nếu giá trị bằng, chèn vào cây con phải.</span></p><ol><li>Dòng     thứ hai chứa một số nguyênx(0 &lt;= x &lt;= 1000), là giá trị của nút mà ta cần     tìm nút kế sau của nó.</li></ol>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu:<br />In ra một dòng duy nhất. Nếu tìm thấy nút kế sau, in ra giá trị của nút đó. Nếu không tìm thấy (do</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">không tồn tại hoặc</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">là nút lớn nhất), in ra chuỗi</span><span style="color: rgb(26, 28, 30);">&quot;NULL&quot;</span><span style="color: rgb(26, 28, 30);">.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3
50 30 70 20 40 60 80
30
50 30 70 20 40 60 80
80
50 30 70 20 40 60 80
90
```
**Output:**
```text
40
NULL
NULL
```


## Hint
Không có
