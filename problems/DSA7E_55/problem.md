# [DSA7E_55] HỆ THỐNG SO SÁNH HIỆU NĂNG BIỂU DIỄN ĐỒ THỊ

- **Internal ID:** `6597`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 0 / 108

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Trong lý thuyết đồ thị, có nhiều cách để biểu diễn cấu trúc của một đồ thị trong bộ nhớ máy tính. Hai phương pháp phổ biến là<b>ma trận kề (Adjacency Matrix)</b>và<b>danh sách kề (Adjacency List)</b>. Mỗi phương pháp có những ưu và nhược điểm riêng về không gian lưu trữ và thời gian thực hiện các thao tác khác nhau.</span></p><p><span style="color: rgb(26, 28, 30);">Bài toán này yêu cầu bạn cài đặt cả hai phương pháp biểu diễn đồ thị vô hướng và sau đó so sánh thời gian thực hiện một thao tác cơ bản:<b>kiểm tra xem có cạnh nối trực tiếp giữa hai đỉnh cho trước hay không</b>. Chúng ta sẽ thực hiện so sánh này trên hai loại đồ thị:</span></p><ol><li><b><span style="color: rgb(26, 28, 30);">Đồ thị thưa     (Sparse Graph):</span></b><span style="color: rgb(26, 28, 30);">Số lượng cạnh</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">nhỏ hơn     đáng kể so với số cạnh tối đa có thể có (</span><span style="color: rgb(26, 28, 30);">M &lt;&lt; N*(N-1)/2</span><span style="color: rgb(26, 28, 30);">).</span></li><li><b><span style="color: rgb(26, 28, 30);">Đồ thị dày (Dense     Graph):</span></b><span style="color: rgb(26, 28, 30);">Số lượng cạnh</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">gần bằng với số cạnh tối đa có thể có (</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">gần với</span><span style="color: rgb(26, 28, 30);">N*(N-1)/2</span><span style="color: rgb(26, 28, 30);">).</span></li></ol><p><span style="color: rgb(26, 28, 30);">Bằng cách đo thời gian cho cùng một tập các truy vấn kiểm tra cạnh trên cùng một đồ thị nhưng được biểu diễn bằng hai cách khác nhau, bạn sẽ thấy rõ sự khác biệt về hiệu năng.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số, gọi là</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">sẽ là 1 hoặc lớn hơn).</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (testcase):</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng đầu tiên: Chứa ba số,</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">,</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">, và</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">là tổng số đỉnh trong đồ thị. Số này sẽ từ 1 đến 1000. Các đỉnh sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1. (Lưu ý N có thể lớn hơn so với các bài trước để thấy rõ hơn sự khác biệt).</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">là tổng số cạnh trong đồ thị. Số này sẽ từ 0 đến N*(N-1)/2.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">là tổng số truy vấn kiểm tra cạnh. Số này sẽ từ 1 đến 100000.</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo: Mỗi dòng chứa hai số</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách, biểu thị có một cạnh nối trực tiếp giữa đỉnh</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và đỉnh</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">. Cạnh là hai chiều (vô hướng). Không có cạnh nối đỉnh với chính nó. Không có cạnh bội (đồ thị đơn).</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo: Mỗi dòng chứa hai số,</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">y</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách. Đây là ID của hai đỉnh cần kiểm tra xem có cạnh nối trực tiếp giữa chúng hay không.</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">y</span><span style="color: rgb(26, 28, 30);">sẽ luôn nằm trong khoảng từ 0 đến N-1.</span><span style="color: rgb(26, 28, 30);">x</span><span style="color: rgb(26, 28, 30);">có thể trùng với</span><span style="color: rgb(26, 28, 30);">y</span><span style="color: rgb(26, 28, 30);">.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu,bạn cần thực hiện các bước sau:</span></p><ol><li><span style="color: rgb(26, 28, 30);">Xây dựng đồ thị bằng<b>danh     sách kề</b>.</span></li><li><span style="color: rgb(26, 28, 30);">Thực hiện</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">truy vấn kiểm tra cạnh sử dụng biểu diễn danh sách kề     và đo tổng thời gian thực hiện</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">truy vấn này.</span></li><li><span style="color: rgb(26, 28, 30);">Xây dựng đồ thị bằng<b>ma     trận kề</b>.</span></li><li><span style="color: rgb(26, 28, 30);">Thực hiện</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">truy vấn kiểm tra cạnh sử dụng biểu diễn ma trận kề     và đo tổng thời gian thực hiện</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">truy vấn này.</span></li><li><span style="color: rgb(26, 28, 30);">In ra hai dòng cho mỗi testcase:</span></li></ol><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Dòng 1: Thời gian thực hiện</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">truy vấn bằng danh sách kề (ví dụ: &quot;AdjList Time: X ms&quot;).</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Dòng 2: Thời gian thực hiện</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">truy vấn bằng ma trận kề (ví dụ: &quot;AdjMatrix Time: Y ms&quot;).<br />Thời gian nên được in với độ chính xác đủ để thấy sự khác biệt nhỏ (ví dụ: mili giây hoặc micro giây). Giá trị X và Y là tổng thời gian cho toàn bộ Q truy vấn, không bao gồm thời gian xây dựng đồ thị.</span></p><ol></ol><p><span style="color: rgb(26, 28, 30);">Bạn không cần in kết quả của từng truy vấn kiểm tra cạnh (True/False), chỉ in thời gian tổng cộng.</span></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 3 4
0 1
1 2
3 4
0 1
0 3
1 3
3 4
```
**Output:**
```text
AdjList Time: X ms
AdjMatrix Time: Y ms
```


## Hint
Không có
