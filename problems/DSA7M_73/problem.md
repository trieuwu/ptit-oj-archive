# [DSA7M_73] HỆ THỐNG TÌM ĐƯỜNG ĐI NGẮN NHẤT BẰNG DIJKSTRA VỚI HÀNG ĐỢI ƯU TIÊN

- **Internal ID:** `6608`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Trong một mạng lưới giao thông, mỗi giao lộ là một điểm và các tuyến đường nối giữa chúng có một thời gian di chuyển (hoặc chi phí) nhất định, luôn là một giá trị không âm. Giả sử các tuyến đường là có hướng, tức là thời gian đi từ A đến B có thể khác với thời gian đi từ B về A, hoặc chỉ có đường đi một chiều. Đội điều phối muốn tìm tuyến đường có tổng thời gian di chuyển ít nhất từ một giao lộ xuất phát đến một giao lộ đích cụ thể.</span></p><p></p><p><span style="color: rgb(26, 28, 30);">Chúng ta có thể mô hình hóa mạng lưới giao thông này bằng một đồ thị có hướng với các cạnh có trọng số không âm. Mỗi giao lộ là một đỉnh, và mỗi tuyến đường có hướng là một cạnh có hướng với trọng số là thời gian di chuyển. Thuật toán Dijkstra là công cụ tiêu chuẩn để tìm đường đi ngắn nhất từ một đỉnh nguồn đến tất cả các đỉnh khác trong đồ thị loại này. Để thuật toán Dijkstra chạy hiệu quả hơn trên các mạng lớn, chúng ta sẽ sử dụng cấu trúc dữ liệu<b>hàng đợi ưu tiên (priority queue)</b>. Hàng đợi ưu tiên giúp nhanh chóng chọn ra giao lộ tiếp theo cần xử lý: giao lộ chưa được thăm có tổng thời gian di chuyển tạm thời từ nguồn là nhỏ nhất.</span></p><p></p><p><span style="color: rgb(26, 28, 30);">Nhiệm vụ của bạn là cài đặt thuật toán Dijkstra sử dụng hàng đợi ưu tiên và áp dụng nó để tìm thời gian di chuyển ngắn nhất từ một giao lộ nguồn đến một giao lộ đích cụ thể cho mỗi yêu cầu định tuyến.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số, gọi là</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">sẽ là 1 hoặc lớn hơn).</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (testcase):</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng đầu tiên: Chứa ba số,</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">,</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">, và</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">là tổng số giao lộ (đỉnh). Số này sẽ từ 1 đến 10000. Các giao lộsẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">là tổng số tuyến đường có hướng (cạnh). Số này sẽ từ 0 đến 100000.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">là tổng số yêu cầu định tuyến. Số này sẽ từ 1 đến 100.</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo: Mỗi dòng chứa ba số</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">,</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">, và</span><span style="color: rgb(26, 28, 30);">w</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">là ID của giao lộ bắt đầu và kết thúc của tuyến đường có hướng.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">w</span><span style="color: rgb(26, 28, 30);">là trọng số (thời gian/chi phí) của tuyến đường từ</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">đến</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">. Trọng số này là một số nguyên không âm từ 0 đến 10000.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Đồ thị là đơn (không có cạnh nối đỉnh với chính nó, không có nhiều hơn một cạnh có hướng từ u đến v).</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo: Mỗi dòng chứa hai số,</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách. Đây là ID của giao lộ nguồn và giao lộ đích cho yêu cầu định tuyến.</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">sẽ luôn nằm trong khoảng từ 0 đến N-1.</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">có thể trùng với</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi yêu cầu định tuyến (</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">,</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">), in ra trên một dòng riêng tổng thời gian di chuyển ngắn nhất từ</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">đến</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">. Nếu không có tuyến đường nào từ</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">đến</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">, in ra -1.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 3
0 1
1 2
2 3
1
4 4
0 1
1 2
2 3
3 0
1
4 2
0 1
2 3
1
1 0
```
**Output:**
```text
YES
NO
NO
YES
```


## Hint
Không có
