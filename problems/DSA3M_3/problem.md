# [DSA3M_3] TÍNH TỔNG GIÁ TRỊ CÁC NÚT TRONG CÂY NHỊ PHÂN

- **Internal ID:** `6657`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 43 / 324

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một cây nhị phân tổng quát mà mỗi nút lưu trữ một giá trị số nguyên. Nhiệm vụ của bạn là viết một hàm tính và trả về tổng giá trị của tất cả các nút có trong cây đó.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Nếu cây rỗng, tổng giá trị sẽ là 0.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Bạn cần đọc dữ liệu để xây dựng cây nhị phân và sau đó gọi hàm tính tổng trên cây đã xây dựng.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên là một số nguyên</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">(1 &lt;= t &lt;= 10) cho biết số lượng bộ dữ liệu (test case).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:<br />Một dòng duy nhất chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn cây nhị phân theo thứ tự mức. Số đầu tiên là giá trị của nút gốc. Các số tiếp theo là giá trị của các nút con (theo thứ tự trái, rồi phải) của các nút đã được đưa vào hàng đợi, theo đúng thứ tự chúng được đưa vào hàng đợi khi xây dựng cây.Giá trị</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">biểu thị một nút con bị khuyết (null). Dữ liệu vào sẽ đảm bảo rằng có đủ các giá trị cần thiết để xây dựng cây từ gốc cho đến tất cả các nút không phải null cuối cùng.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Tổng số các số trong dòng này (bao gồm cả -1)không quá 200.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Giá trị của các nút (khác -1) nằm trong khoảng từ 0 đến 1000.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu, in ra một dòng duy nhất chứa tổng giá trị của tất cả các nút trong cây.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
10 5 15 -1 -1 12 20 -1 -1 -1 -1
-1
```
**Output:**
```text
62
0
```


## Hint
Không có
