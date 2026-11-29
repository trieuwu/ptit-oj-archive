# [DSA7M_30] HỆ THỐNG GỢI Ý SẢN PHẨM DỰA TRÊN LƯỢT MUA CHUNG

- **Internal ID:** `6593`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 12

---

## Đề bài
<p style="margin-left: 0cm;">Một hệ thống bán lẻ trực tuyến muốn xây dựng một tính năng gợi ý sản phẩm. Dựa trên lịch sử mua hàng của khách hàng, nếu một khách hàng A đã mua các sản phẩm X và Y, và một khách hàng B khác đã mua các sản phẩm Y và Z, hệ thống muốn gợi ý sản phẩm Z cho khách hàng A vì Y là một sản phẩm mua chung.</p><p style="margin-left: 0cm;">Chúng ta có thể mô hình hóa dữ liệu này bằng một đồ thị vô hướng, trong đó mỗi sản phẩm là một đỉnh. Nếu có ít nhất một khách hàng mua đồng thời hai sản phẩm, chúng ta thêm một cạnh giữa hai đỉnh tương ứng. Cho danh sách các giao dịch mua hàng (mỗi giao dịch chứa danh sách các sản phẩm mà một khách hàng đã mua). Với một sản phẩm đầu vào P, hãy tìm tất cả các sản phẩm khác mà có thể được gợi ý cho khách hàng đã mua P (tức là các sản phẩm có đường đi độ dài 2 từ P trong đồ thị).</p>

## Input
<p style="margin-left: 0cm;">Đầu tiên, chương trình sẽ đọc một số, gọi là<span style="color: rgb(24, 128, 56);">t</span>, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (<span style="color: rgb(24, 128, 56);">t</span>sẽ là 1 hoặc lớn hơn).</p><p style="margin-left: 0cm;">Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p style="margin-left: 36pt;">●<b>Dòng đầu tiên:</b>Chứa hai số,<span style="color: rgb(24, 128, 56);">N</span>và<span style="color: rgb(24, 128, 56);">M</span>, cách nhau bởi dấu cách.<br /></p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">N</span>là<b>tổng số sản phẩm</b>khác nhau. Số này sẽ từ 1 đến 100. Các sản phẩm sẽ được đánh số lần lượt là 0, 1, 2, ..., đến<span style="color: rgb(24, 128, 56);">N-1</span>.</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">M</span>là<b>tổng số giao dịch mua hàng</b>đã diễn ra. Số này sẽ từ 1 đến 500.</p><p style="margin-left: 36pt;">●<b><span style="color: rgb(24, 128, 56);">M</span>dòng tiếp theo:</b>Mỗi dòng mô tả một giao dịch mua hàng của một khách hàng. Dòng này chứa các số (ID của sản phẩm) mà khách hàng đó đã mua, các số này cách nhau bởi dấu cách.<br /></p><p style="margin-left: 36pt;">●<b>Dòng tiếp theo:</b>Chứa một số, gọi là<span style="color: rgb(24, 128, 56);">Q</span>, cho biết có bao nhiêu câu hỏi gợi ý bạn cần trả lời cho bộ dữ liệu này. (<span style="color: rgb(24, 128, 56);">Q</span>sẽ từ 1 đến 100).<br /></p><p style="margin-left: 36pt;">●<b><span style="color: rgb(24, 128, 56);">Q</span>dòng tiếp theo:</b>Mỗi dòng chứa một số, gọi là<span style="color: rgb(24, 128, 56);">P</span>. Đây là ID của một sản phẩm. Nhiệm vụ của bạn là tìm các sản phẩm khác có thể gợi ý cho những khách hàng đã mua sản phẩm có ID là<span style="color: rgb(24, 128, 56);">P</span>. ID này sẽ luôn nằm trong khoảng từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>.</p>

## Output
<p>Với mỗi truy vấn P, in ra trên một dòng riêng danh sách các ID sản phẩm gợi ý (các sản phẩm có đường đi độ dài 2 từ P), theo thứ tự tăng dần. Nếu không có sản phẩm gợi ý nào, in ra một dòng trống.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 3
0 1
1 2
0 3 2
1
0
```
**Output:**
```text
2 3
```


## Hint
Không có
