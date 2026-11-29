# [DSA7M_13] HỆ THỐNG PHÂN TÍCH ĐỘ BỀN LIÊN KẾT (TÌM CẦU)

- **Internal ID:** `6595`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Xét một mạng lưới các nút được kết nối với nhau. Một kết nối giữa hai nút được gọi là<b>cầu (bridge)</b>nếu việc loại bỏ kết nối đó sẽ làm cho mạng lưới bị chia cắt thành nhiều phần, tức là tăng số lượng các thành phần liên thông trong mạng. Việc xác định các cầu rất quan trọng trong việc đánh giá độ bền vững của mạng: nếu một cầu bị hỏng, khả năng truyền tin hoặc di chuyển giữa các phần của mạng có thể bị ảnh hưởng nghiêm trọng.</span></p><p><span style="color: rgb(26, 28, 30);">Chúng ta mô hình hóa mạng lưới này bằng một đồ thị vô hướng. Mỗi nút là một đỉnh và mỗi kết nối là một cạnh. Nhiệm vụ của bạn là tìm tất cả các cạnh cầu trong đồ thị này.</span></p><p><span style="color: rgb(26, 28, 30);">Để giải bài toán này hiệu quả, chúng ta có thể sử dụng một thuật toán dựa trên Thuật toán tìm kiếm theo chiều sâu (DFS). Trong quá trình DFS, chúng ta theo dõi thời gian thăm (discovery time) và thời gian thăm thấp nhất (lowest reachable time) của mỗi đỉnh. Một cạnh (u, v) (v là con của u trong cây DFS) là cầu nếu thời gian thăm thấp nhất của v (</span><span style="color: rgb(26, 28, 30);">low[v]</span><span style="color: rgb(26, 28, 30);">) lớn hơn thời gian thăm của u (</span><span style="color: rgb(26, 28, 30);">disc[u]</span><span style="color: rgb(26, 28, 30);">). Điều này có nghĩa là không có đường đi nào từ v hoặc bất kỳ đỉnh nào trong cây con gốc v có thể quay trở lại u hoặc tổ tiên của u trong cây DFS, ngoại trừ đi qua cạnh (u,v) đó.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số, gọi là</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">sẽ là 1 hoặc lớn hơn).</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (testcase):</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng đầu tiên: Chứa hai số,</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">là tổng số đỉnh trong đồ thị. Số này sẽ từ 1 đến 10000. Các đỉnh sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">là tổng số cạnh trong đồ thị. Số này sẽ từ 0 đến 100000.</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo: Mỗi dòng chứa hai số</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách, biểu thị có một cạnh nối trực tiếp giữa đỉnh</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và đỉnh</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">. Cạnh là hai chiều (vô hướng). Không có cạnh nối đỉnh với chính nó. Có thể có nhiều con đường nối cùng một cặp đỉnh (đồ thị đa cung - multigraph), điều này cần được xử lý trong thuật toán tìm cầu.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu, in ra trên một dòng riêng danh sách các cạnh cầu tìm được. Mỗi cạnh cầu (u, v) được in dưới dạng cặp đỉnh</span><span style="color: rgb(26, 28, 30);">{u, v}</span><span style="color: rgb(26, 28, 30);">với</span><span style="color: rgb(26, 28, 30);">u &lt; v</span><span style="color: rgb(26, 28, 30);">. Các cạnh cầu phải được liệt kê theo thứ tự từ điển của các cặp đỉnh (tức là sắp xếp theo đỉnh đầu tiên, nếu đỉnh đầu tiên bằng nhau thì sắp xếp theo đỉnh thứ hai). Nếu không có cầu nào, in ra một dòng trống.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 5
0 1
1 2
2 0
1 3
3 4
```
**Output:**
```text
{1, 3} {3, 4}
```


## Hint
Không có
