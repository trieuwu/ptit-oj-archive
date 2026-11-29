# [DSA3M_10] XÓA NÚT TRONG BST CHỈ CÓ MỘT CON

- **Internal ID:** `6653`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 12

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một Cây Tìm kiếm Nhị phân (BST) và một giá trị số nguyên</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">. Nhiệm vụ của bạn là viết một hàm để tìm và xóa một nút có giá trị bằng</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">nếu nút đó chỉ có MỘT con duy nhất (hoặc con trái, hoặc con phải).</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Một Cây Tìm kiếm Nhị phân (BST) tuân theo quy tắc</span><span style="color: rgb(26, 28, 30);">&lt;</span><span style="color: rgb(26, 28, 30);">sang trái,</span><span style="color: rgb(26, 28, 30);">&gt;=</span><span style="color: rgb(26, 28, 30);">sang phải cho trùng lặp.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Hàm xóa chỉ thực hiện xóa nếu tìm thấy một nút có giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">VÀ nút đó chỉ có một con duy nhất. Nếu</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">không tồn tại, hoặc</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">tồn tại nhưng nút đó là nút lá, hoặc có 2 con, không có nút nào bị xóa.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Hàm xóa sẽ nhận con trỏ tới gốc của BST và giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">cần xóa. Nó sẽ trả về con trỏ tới gốc (có thể đã thay đổi) của BST sau khi thao tác.</span></p><p><span style="color: rgb(26, 28, 30);">Bạn cần đọc dữ liệu để xây dựng cây BST ban đầu bằng cách chèn lần lượt các giá trị vào một cây rỗng,sau đó gọi hàm xóa nút có một con với giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">cho trước. Cuối cùng,duyệt cây BST đã thay đổi theo thứ tự trung thứ tự (In-order traversal) và in ra giá trị của các nút.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên là một số nguyên</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">(1 &lt;= t &lt;= 10) cho biết số lượng bộ dữ liệu (test case).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ol><li>Dòng     đầu tiên chứa các số nguyên dương (khác -1), cách nhau bởi dấu cách. Đây     là các giá trị sẽ được chèn lần lượt vào một cây BST rỗng để xây dựng cây     ban đầu.</li></ol><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Số lượng các giá trị trong dòng này không quá 100.</span></p><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Giá trị của các nút nằm trong khoảng từ 0 đến 1000.</span></p><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Quy tắc chèn giá trị trùng lặp: nếu giá trị bằng, chèn vào cây con phải.</span></p><p style="margin-left: 1in;"><font>2.</font>Dòng     thứ hai chứa một số nguyênx(0 &lt;= x &lt;= 1000), là giá trị của nút cần tìm và     xóa (nếu thỏa mãn điều kiện).</p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu:<br />In ra một dòng duy nhất chứa giá trị của các nút của cây BST sau khi thực hiện xóa, theo thứ tự duyệt trung thứ tự (In-order), cách nhau bởi dấu cách. Nếu cây kết quả rỗng, in ra một dòng trống.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3
50 30 70 40 45 60
40
50 30 70 40 45 60
50
50 30 70 40 45 60
45
```
**Output:**
```text
30 45 50 60 70
30 40 45 50 60 70
30 40 45 50 60 70
```


## Hint
Không có
