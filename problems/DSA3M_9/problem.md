# [DSA3M_9] XÓA NÚT LÁ TRONG BST VÀ DUYỆT TRUNG THỨ TỰ

- **Internal ID:** `6654`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 7

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một Cây Tìm kiếm Nhị phân (BST) và một giá trị nguyên</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">. Nhiệm vụ của bạn là viết một hàm để tìm và xóa một nút có giá trị bằng</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">nếu nút đó là một nút lá.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Hàm xóa chỉ thực hiện xóa nếu tìm thấy một nút có giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">VÀ nút đó là nút lá. Nếu</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">không tồn tại trong cây, hoặc</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">tồn tại nhưng nút đó không phải là nút lá, không có nút nào bị xóa.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Hàm xóa sẽ nhận con trỏ tới gốc của BST và giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">cần xóa. Nó sẽ trả về con trỏ tới gốc (có thể đã thay đổi) của BST sau khi thao tác.</span></p><p><span style="color: rgb(26, 28, 30);">Bạn cần đọc dữ liệu để xây dựng cây BST ban đầu bằng cách chèn lần lượt các giá trị vào một cây rỗng theo quy tắc BST (</span><span style="color: rgb(26, 28, 30);">&lt;</span><span style="color: rgb(26, 28, 30);">sang trái,</span><span style="color: rgb(26, 28, 30);">&gt;=</span><span style="color: rgb(26, 28, 30);">sang phải cho trùng lặp), sau đó gọi hàm xóa nút lá với giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">cho trước. Cuối cùng, duyệt cây BST đã thay đổi theo trung thứ tự (In-order traversal) và in ra giá trị của các nút.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên là một số nguyên</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">(1 &lt;= t &lt;= 10) cho biết số lượng bộ dữ liệu (test case).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ol><li>Dòng     đầu tiên chứa các số nguyên dương (khác -1), cách nhau bởi dấu cách. Đây     là các giá trị sẽ được chèn lần lượt vào một cây BST rỗng để xây dựng cây     ban đầu.</li></ol><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Số lượng các giá trị trong dòng này không quá 100.</span></p><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Giá trị của các nút nằm trong khoảng từ 0 đến 1000.</span></p><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Quy tắc chèn giá trị trùng lặp: nếu giá trị bằng, chèn vào cây con phải.</span></p><ol><li>Dòng     thứ hai chứa một số nguyênx(0 &lt;= x &lt;= 1000), là giá trị của nút cần tìm và     xóa (nếu là lá).</li></ol>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu:<br />In ra một dòng duy nhất chứa giá trị của các nút của cây BST sau khi thực hiện xóa, theo thứ tự duyệt trung thứ tự (In-order), cách nhau bởi dấu cách. Nếu cây kết quả rỗng, in ra một dòng trống.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3
50 30 70 20 40 60 80
20
50 30 70 20 40 60 80
30
50 30 70 20 40 60 80
90
```
**Output:**
```text
30 40 50 60 70 80
20 30 40 50 60 70 80
20 30 40 50 60 70 80
```


## Hint
Không có
