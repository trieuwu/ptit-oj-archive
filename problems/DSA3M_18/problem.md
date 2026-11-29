# [DSA3M_18] IN TẤT CẢ ĐƯỜNG ĐI TỪ GỐC ĐẾN LÁ

- **Internal ID:** `6650`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một cây nhị phân tổng quát. Nhiệm vụ của bạn là viết một hàm để tìm và in ra tất cả các đường đi từ nút gốc đến mọi nút lá trong cây.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Một đường đi từ gốc đến lá là một chuỗi các nút bắt đầu từ gốc và kết thúc tại một nút lá.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Hàm sẽ duyệt cây và khi gặp một nút lá, nó sẽ in ra đường đi từ gốc đến nút lá đó.</span></p><p><span style="color: rgb(26, 28, 30);">Bạn cần đọc dữ liệu để xây dựng cây nhị phân (sử dụng định dạng duyệt mức có -1), sau đó gọi hàm để in tất cả các đường đi từ gốc đến lá.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên là một số nguyên</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">(1 &lt;= t&lt;= 10) cho biết số lượng bộ dữ liệu (test case).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:<br />Một dòng duy nhất chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn cây nhị phân theo thứ tự mức. Số đầu tiên là giá trị của nút gốc. Các số tiếp theo là giá trị của các nút con (theo thứ tự trái, rồi phải) của các nút đã được đưa vào hàng đợi, theo đúng thứ tự chúng được đưa vào hàng đợi khi xây dựng cây.Giá trị</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">biểu thị một nút con bị khuyết (null).</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Tổng số các số trong dòng này (bao gồm cả -1)không quá 200.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Giá trị của các nút (khác -1) nằm trong khoảng từ 0 đến 1000.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu:<br />In ra mỗi đường đi từ gốc đến lá trên một dòng riêng biệt. Các nút trên mỗi đường đi được in ra từ gốc đến lá, cách nhau bởi dấu cách. Thứ tự in các đường đi có thể là bất kỳ (ví dụ: theo thứ tự duyệt lá từ trái sang phải). Nếu cây rỗng, không in gì cả.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
10 5 15 -1 -1 12 20 -1 -1 -1 -1
1 2 3 4 5 6 7 -1 -1 -1 -1 -1 -1 -1 -1
```
**Output:**
```text
10 5
10 15 12
10 15 20
1 2 4
1 2 5
1 3 6
1 3 7
```


## Hint
Không có
