# [DSA7M_35] HỆ THỐNG LẬP KẾ HOẠCH DỌN DẸP ĐƯỜNG PHỐ ĐƠN GIẢN

- **Internal ID:** `6590`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Một thành phố có các giao lộ được nối với nhau bằng các con đường. Đội xe dọn dẹp muốn tìm một lộtrình bắt đầu từ một giao lộ bất kỳ, đi quatất cảcác con đường trong thành phốđúng một lần, và cuối cùng quay trở lại giao lộ xuất phát. Mỗi con đường là một đoạn nối hai giao lộ và có thể đi lại theo cả hai chiều. Nhiệm vụ của bạn là xác định xem liệu một lộ trình như vậy có tồn tại hay không, và nếu có, hãy tính tổng chiều dài của lộ trình đó (tức là tổng số con đường đã đi qua).</span></p><p><span style="color: rgb(26, 28, 30);">Chúng ta có thể mô hình hóa mạng lưới đường phố này bằng một đồ thị vô hướng. Mỗi giao lộ là một đỉnh, và mỗi con đường là một cạnh nối hai đỉnh. Bài toán đặt ra là kiểm tra xem đồ thị có chứa một<b>chu trình Euler</b>hay không. Chu trình Euler là một chu trình đơn giản trong đồ thị đi qua mỗi cạnhđúng một lần.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số, gọi là</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">sẽ là 1 hoặc lớn hơn).</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (testcase):</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng đầu tiên: Chứa hai số,</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">và M</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấucách.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">là tổng số giao lộ trong thành phố (đỉnh của đồ thị). Số này sẽ từ 1 đến 100. Các giao lộ sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">là tổng số con đường (cạnh của đồ thị). Số này sẽ từ 0 đến N*(N-1)/2 (đồ thị đơn không có cạnh bội).</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo: Mỗi dòng chứa hai số</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách, biểu thị có một con đường nối trực tiếp giữa giao lộ</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và giao lộ</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">. Con đường này là hai chiều (vô hướng). Không có con đường nào nối một giao lộ với chính nó (không có khuyên/self-loop). Có thể có nhiều con đường nối cùng một cặp giao lộ (đồ thị đa cung - multigraph).</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu, in ra trên một dòng riêng tổng số con đường</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">nếu tồn tại một lộ trình đi quatất cảcác con đường đúng một lần và quay về điểm xuất phát. Nếu không tồn tại lộ trình như vậy, in ra -1.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 4
0 1
1 2
2 3
3 0
1
5 3
0 1
1 2
3 4
```
**Output:**
```text
4
-1
```


## Hint
Không có
