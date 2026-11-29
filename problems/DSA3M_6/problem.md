# [DSA3M_6] SAO CHÉP (CLONE) CÂY NHỊ PHÂN VÀ DUYỆT TRUNG THỨ TỰ

- **Internal ID:** `6655`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 26 / 121

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một cây nhị phân tổng quát. Nhiệm vụ của bạn là viết một hàm để tạo ra một bản sao chính xác (clone) của cây đó. Bản sao này phải là một cây mới hoàn toàn, có cấu trúc giống hệt cây ban đầu và giá trị của các nút tương ứng cũng giống hệt nhau.</span></p><p><span style="color: rgb(26, 28, 30);">Hàm tạo bản sao sẽ nhận con trỏ tới nút gốc của cây ban đầu và trả về con trỏ tới nút gốc của cây bản sao. Nếu cây ban đầu rỗng, hàm sẽ trả về</span><span style="color: rgb(26, 28, 30);">NULL</span><span style="color: rgb(26, 28, 30);">.</span></p><p><span style="color: rgb(26, 28, 30);">Bạn cần đọc dữ liệu để xây dựng cây nhị phân ban đầu và sau đó gọi hàm tạo bản sao. Để xác minh rằng bản sao đã được tạo đúng, bạn cần thực hiện duyệt theo trung thứ tự (In-order traversal) trên cây bản sao và in ra các giá trị của nút theo thứ tự đó.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên là một số nguyên</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">(1 &lt;= t&lt;= 10) cho biết số lượng bộ dữ liệu (test case).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:<br />Một dòng duy nhất chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn cây nhị phân ban đầu theo thứ tự mức. Số đầu tiên là giá trị của nút gốc. Các số tiếp theo là giá trị của các nút con (theo thứ tự trái, rồi phải) của các nút đã được đưa vào hàng đợi, theo đúng thứ tự chúng được đưa vào hàng đợi khi xây dựng cây. Giá trị</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">biểu thị một nút con bị khuyết (null). Dữ liệu vào sẽ đảm bảo rằng có đủ các giá trị cần thiết để xây dựng cây từ gốc cho đến tất cả các nút không phải null cuối cùng.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Tổng số các số trong dòng này (bao gồm cả -1)không quá 200.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Giá trị của các nút (khác -1) nằm trong khoảng từ 0 đến 1000.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu:<br />In ra một dòng duy nhất chứa giá trị của các nút của cây bản sao theo thứ tự duyệt trung thứ tự (In-order), cách nhau bởi dấu cách. Nếu cây bản sao rỗng, in ra một dòng trống.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
10 5 15 -1 -1 12 20 -1 -1 -1 -1
1 2 3 -1 -1 -1 -1
```
**Output:**
```text
5 10 12 15 20
2 1 3
```


## Hint
Không có
