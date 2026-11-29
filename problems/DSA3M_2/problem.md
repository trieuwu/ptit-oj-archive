# [DSA3M_2] TÌM KIẾM GIÁ TRỊ TRONG CÂY NHỊ PHÂN TỔNG QUÁT

- **Internal ID:** `6658`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 12 / 59

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một cây nhị phân tổng quát. Nhiệm vụ của bạn là tìm kiếm sự xuất hiện của một giá trị nguyên</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">trong cây. Nếu giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">được tìm thấy trong bất kỳ nút nào của cây, hàm tìm kiếm sẽ trả về con trỏ (hoặc tham chiếu) đến nút đầu tiên chứa giá trị đó (theo thứ tự duyệt mức hoặc duyệt tiền thứ tự, tùy cài đặt traversal của bạn). Nếu giá trị</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">không tồn tại trong cây, hàm sẽ trả về giá trị null.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên là một số nguyên</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">(1 &lt;= t &lt;= 10) cho biết số lượng bộ dữ liệu (test case).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ol><li>Một     dòng duy nhất chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn cây nhị     phân theo thứ tự mức. Số đầu tiên là giá trị của nút gốc. Các số tiếp theo     là giá trị của các nút con (theo thứ tự trái, rồi phải) của các nút đã được     đưa vào hàng đợi, theo đúng thứ tự chúng được đưa vào hàng đợi khi xây dựng     cây. Giá trị-1biểu     thị một nút con bị khuyết (null). Dữ liệu vào sẽ đảm bảo rằng có đủ các     giá trị cần thiết để xây dựng cây từ gốc cho đến tất cả các nút không phải     null cuối cùng.</li></ol><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Tổng số các số trong dòng này (bao gồm cả -1) không quá 200.</span></p><p style="margin-left: 1in;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Giá trị của các nút (khác -1) nằm trong khoảng từ 0 đến 1000.</span></p><ol><li>Một     dòng riêng chứa một số nguyênx(0 &lt;= x &lt;= 1000), là giá trị cần tìm kiếm trong     cây.</li></ol>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu:<br />In ra giá trị của nút được tìm thấy nếu</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">tồn tại trong cây. Nếu</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">không tồn tại trong cây, in NULL.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
10 5 15 -1 -1 12 20 -1 -1 -1 -1
12
10 5 15 -1 -1 12 20 -1 -1 -1 -1
100
```
**Output:**
```text
12
NULL
```


## Hint
Không có
