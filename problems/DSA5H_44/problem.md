# [DSA5H_44] Thuật toán Kruskal để tìm cây khung nhỏ nhất (MST)

- **Internal ID:** `6644`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 5 / 25

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Một quốc gia cần xây dựng một mạng lưới đường sắt để kết nối tất cả các thành phố lớn. Chi phí xây dựng mỗi đoạn đường sắt giữa hai thành phố là khác nhau. Để tiết kiệm ngân sách, họ cần tìm một phương án kết nối tất cả các thành phố sao cho tổng chi phí xây dựng là nhỏ nhất và không tạo ra bất kỳ một tuyến đường vòng nào (chu trình).</span></p><p><span style="color: rgb(27, 28, 29);">Bài toán này có thể được mô hình hóa bằng một đồ thị vô hướng có trọng số. Mỗi thành phố là một đỉnh, mỗi đoạn đường sắt tiềm năng là một cạnh, và chi phí xây dựng là trọng số của cạnh đó. Mục tiêu là tìm<b>Cây khung nhỏ nhất (Minimum Spanning Tree - MST)</b>của đồ thị. Một cây khung là một tập hợp các cạnh kết nối tất cả các đỉnh lại với nhau mà không tạo ra chu trình. Cây khung nhỏ nhất là cây có tổng trọng số các cạnh thấp nhất.</span></p><p><span style="color: rgb(27, 28, 29);">Thuật toán Kruskal là một thuật toán tham lam để giải quyết bài toán này. Ý tưởng của thuật toán là sắp xếp tất cả các cạnh theo trọng số tăng dần.Sau đó, duyệt qua các cạnh đã sắp xếp và thêm một cạnh vào cây khung nếu nó không tạo thành chu trình với các cạnh đã được chọn trước đó.</span></p><p><b><span style="color: rgb(27, 28, 29);">Yêu cầu</span></b><span style="color: rgb(27, 28, 29);">: Cho một đồ thị vô hướng, có trọng số và liên thông, hãy sử dụng thuật toán Kruskal (hoặc bất kỳ thuật toán tìm MST nào khác) để tính tổng trọng số của cây khung nhỏ nhất.</span></p>

## Input
<p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa một số nguyên</span><font>t</font><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">t</span><span style="color: rgb(27, 28, 29);">&lt;= 10)– số lượng bộ dữ liệu.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Đối với mỗi bộ dữ liệu:</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa hai số nguyên</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">và</span><span style="color: rgb(87, 91, 95);">M</span><span style="color: rgb(27, 28, 29);">cách nhau bởi dấu cách.</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">(2 &lt;=</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">&lt;=1000) là tổng số đỉnh (thành phố), được đánh số từ 1 đến</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">.</span><span style="color: rgb(87, 91, 95);">M</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">M</span><span style="color: rgb(27, 28, 29);">&lt;= 10000) là tổng số cạnh (tuyến đường sắt khả thi).</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(87, 91, 95);">M</span><span style="color: rgb(27, 28, 29);">dòng tiếp theo, mỗi dòng chứa ba số nguyên</span><span style="color: rgb(87, 91, 95);">u</span><span style="color: rgb(27, 28, 29);">,</span><span style="color: rgb(87, 91, 95);">v</span><span style="color: rgb(27, 28, 29);">, và</span><span style="color: rgb(87, 91, 95);">w</span><span style="color: rgb(27, 28, 29);">cách nhau bởi dấu cách, mô tả một cạnh nối đỉnh</span><span style="color: rgb(87, 91, 95);">u</span><span style="color: rgb(27, 28, 29);">và đỉnh</span><span style="color: rgb(87, 91, 95);">v</span><span style="color: rgb(27, 28, 29);">với trọng số(chi phí) là</span><span style="color: rgb(87, 91, 95);">w</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">w</span><span style="color: rgb(27, 28, 29);">&lt;= 1000).</span></p>

## Output
<p><span style="color: rgb(27, 28, 29);">Với mỗi bộ dữ liệu, in ra trên một dòng duy nhất một số nguyên là tổng trọng số của cây khung nhỏ nhất tìm được.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 5
1 2 10
1 3 6
1 4 5
2 4 15
3 4 4
```
**Output:**
```text
19
```


## Hint
Không có
