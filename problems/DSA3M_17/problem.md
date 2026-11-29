# [DSA3M_17] TÌM ĐƯỜNG ĐI TỪ GỐC ĐẾN MỘT NÚT

- **Internal ID:** `6651`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 7

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một cây nhị phân tổng quát và một giá trị số nguyên</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">. Nhiệm vụ của bạn là viết một hàm để tìm đường đi duy nhất từ nút gốc của cây đến nút đầu tiên chứa giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">(theo thứ tự duyệt tiền thứ tự - Pre-order). Đường đi này bao gồm nút gốc và tất cả các nút trên đường đi xuống đến nút có giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">, bao gồm cả nút</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">đó.</span></p><p><span style="color: rgb(26, 28, 30);">Hàm tìm đường đi sẽ nhận con trỏ tới gốc của cây nhị phân và giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">cần tìm. Nếu nút có giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">được tìm thấy, hàm sẽ in ra giá trị của các nút trên đường đi,từ gốc đến nút</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách. Nếu nút có giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">không tồn tại trong cây, in ra thông báo tương ứng.</span></p><p><span style="color: rgb(26, 28, 30);">Bạn cần đọc dữ liệu để xây dựng cây nhị phân (sử dụng định dạng duyệt mức có -1), sau đó gọi hàm tìm đường đi với giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">cho trước.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên là một số nguyên</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">(1 &lt;= t &lt;= 10) cho biết số lượng bộ dữ liệu (test case).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ol><li>Dòng     đầu tiên chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn cây nhị     phân theo thứ tự mức. Số đầu tiên là giá trị của nút gốc. Các số tiếp theo     là giá trị của các nút con (theo thứ tự trái, rồi phải) của các nút đã được     đưa vào hàng đợi, theo đúng thứ tự chúng được đưa vào hàng đợi khi xây dựng     cây. Giá trị-1biểu     thị một nút con bị khuyết (null).</li></ol><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Tổng số các số trong dòng này (bao gồm cả -1) không quá 200.</span></p><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Giá trị của các nút (khác -1) nằm trong khoảng từ 0 đến 1000.</span></p><p style="margin-left: 1in;"><font>2.</font>Dòng     thứ hai chứa một số nguyênx(0 &lt;= x &lt;= 1000), là giá trị của nút cần tìm đường     đi đến.</p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu:<br />In ra một dòng duy nhất. Nếu tìm thấy nút có giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">, in ra giá trị của các nút trên đường đi từ gốc đến</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách. Nếu không tìm thấy nút</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">trong cây, in ra chuỗi</span><span style="color: rgb(26, 28, 30);">&quot;Node not found&quot;</span><span style="color: rgb(26, 28, 30);">.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3
10 5 15 -1 -1 12 20 -1 -1 -1 -1
12
10 5 15 -1 -1 12 20 -1 -1 -1 -1
5
10 5 15 -1 -1 12 20 -1 -1 -1 -1
30
```
**Output:**
```text
10 15 12
10 5
Node not found
```


## Hint
Không có
