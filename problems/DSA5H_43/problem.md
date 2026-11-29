# [DSA5H_43] Thuật toán Prim để tìm cây khung nhỏ nhất (MST)

- **Internal ID:** `6645`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 3 / 4

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Một công ty viễn thông muốn kết nối một mạng lưới các thành phố bằng cáp quang với chi phí thấp nhất. Chúng ta có thể mô hình hóa mạng lưới này bằng một đồ thị vô hướng có trọng số, trong đó mỗi thành phố là một đỉnh, và mỗi tuyến cáp quang khả thi giữa hai thành phố là một cạnh nối hai đỉnh tương ứng, với trọng số là chi phí lắp đặt tuyến cáp đó.</span></p><p><span style="color: rgb(27, 28, 29);">Để kết nối tất cả các thành phố mà không tạo ra chu trình (gây dư thừa) và với tổng chi phí nhỏ nhất, công ty cần tìm một<b>Cây khung nhỏ nhất (Minimum Spanning Tree - MST)</b>của đồ thị. Cây khung của một đồ thị là một đồ thị con không chứa chu trình, kết nối tất cả các đỉnh với nhau. Cây khung nhỏ nhất là cây khung có tổng trọng số các cạnh là nhỏ nhất.</span></p><p><span style="color: rgb(27, 28, 29);">Thuật toán Prim là một thuật toán tham lam để tìm cây khung nhỏ nhất.Thuật toán bắt đầu từ một đỉnh bất kỳ và phát triển cây bằng cách thêm vào cạnh có trọng số nhỏ nhất nối một đỉnh trong cây với một đỉnh ngoài cây, cho đến khi tất cả các đỉnh đều được thêm vào.</span></p><p><b><span style="color: rgb(27, 28, 29);">Yêu cầu</span></b><span style="color: rgb(27, 28, 29);">: Cho một đồ thị vô hướng, có trọng số và liên thông, hãy sử dụng thuật toán Prim (hoặc bất kỳ thuật toán tìm MST nào khác) để tính tổng trọng số của cây khung nhỏ nhất.</span></p>

## Input
<p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa một số nguyên</span><font>t</font><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">t</span><span style="color: rgb(27, 28, 29);">&lt;= 10)– số lượng bộ dữ liệu.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Đối với mỗi bộ dữ liệu:</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa hai số nguyên</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">và</span><span style="color: rgb(87, 91, 95);">M</span><span style="color: rgb(27, 28, 29);">cách nhau bởi dấu cách.</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">(2 &lt;=</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">&lt;=1000) là tổng số đỉnh (thành phố), được đánh số từ 1 đến</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">.</span><span style="color: rgb(87, 91, 95);">M</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">M</span><span style="color: rgb(27, 28, 29);">&lt;= 10000) là tổng số cạnh (tuyến cáp khả thi).</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(87, 91, 95);">M</span><span style="color: rgb(27, 28, 29);">dòng tiếp theo, mỗi dòng chứa ba số nguyên</span><span style="color: rgb(87, 91, 95);">u</span><span style="color: rgb(27, 28, 29);">,</span><span style="color: rgb(87, 91, 95);">v</span><span style="color: rgb(27, 28, 29);">, và</span><span style="color: rgb(87, 91, 95);">w</span><span style="color: rgb(27, 28, 29);">cách nhau bởi dấu cách, mô tả một cạnh nối đỉnh</span><span style="color: rgb(87, 91, 95);">u</span><span style="color: rgb(27, 28, 29);">và đỉnh</span><span style="color: rgb(87, 91, 95);">v</span><span style="color: rgb(27, 28, 29);">với trọng số(chi phí) là</span><span style="color: rgb(87, 91, 95);">w</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">w</span><span style="color: rgb(27, 28, 29);">&lt;= 1000).</span></p>

## Output
<p><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Với mỗi bộ dữ liệu, in ra trên một dòng duy nhất một số nguyên là tổng trọng số của cây khung nhỏ nhất tìm được.</span><br /></p>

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
