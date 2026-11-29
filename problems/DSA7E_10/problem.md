# [DSA7E_10] Phạm vi giao hàng

- **Internal ID:** `6617`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong một hệ thống giao hàng, một shipper bắt đầu từ kho chính. Bản đồ các điểm giao hàng và các con đường kết nối giữa chúng có thể được mô hình hóa như một đồ thị vô hướng. Mỗi điểm giao hàng là một đỉnh và mỗi con đường trực tiếp là một cạnh. Shipper muốn biết mình có thể giao hàng đến những điểm nào trong giới hạn tối đa `K` con đường (hop) từ kho. Bài toán đặt ra là tìm tất cả các điểm mà shipper có thể đến được từ kho trong phạm vi `K` hop.</p><p>Chúng ta có thể mô hình hóa mạng này bằng một đồ thị vô hướng, trong đó mỗi điểm giao hàng (bao gồm cả kho) là một đỉnh, và mỗi con đường trực tiếp giữa hai điểm là một cạnh. Vì số lượng &quot;con đường&quot; (hop) là như nhau trên mọi kết nối (mỗi cạnh có &quot;trọng số&quot; bằng 1), bài toán trở thành tìm kiếm các đỉnh trong đồ thị không trọng số có khoảng cách từ đỉnh nguồn (kho) không vượt quá `K` sử dụng thuật toán BFS.</p><p>Với thông tin về cấu trúc mạng (các con đường giữa các điểm) và điểm kho, hãy xác định danh sách các điểm mà shipper có thể giao đến trong giới hạn `K` con đường.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là `t`, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa ba số, `N`, `M`, và `K`, cách nhau bởi dấu cách.</p><p>- `N` là tổng số điểm giao hàng (bao gồm cả kho) trong mạng. Số này sẽ từ 1 đến 100. Các điểm sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1. Điểm 0 luôn là kho.</p><p>- `M` là tổng số con đường trực tiếp giữa các điểm. Số này sẽ từ 0 đến N*(N-1)/2 (số cạnh tối đa trong đồ thị đầy đủ).</p><p>- `K` là số lượng con đường tối đa mà shipper có thể đi từ kho. Số này sẽ từ 0 đến N-1.</p><p>- `M` dòng tiếp theo: Mỗi dòng chứa hai số `u` và `v`, cách nhau bởi dấu cách, biểu thị có một con đường trực tiếp giữa điểm `u` và điểm `v`. Con đường là hai chiều (vô hướng).</p><p>- Dòng tiếp theo: Chứa một số, gọi là `Q`, cho biết có bao nhiêu yêu cầu tìm phạm vi giao hàng bạn cần trả lời cho bộ dữ liệu này. (Q sẽ từ 1 đến 100).</p><p>- `Q` dòng tiếp theo: Mỗi dòng chứa một số `start_node`, là điểm xuất phát cho yêu cầu tìm phạm vi giao hàng. `start_node` sẽ luôn nằm trong khoảng từ 0 đến N-1.</p>

## Output
<p>Với mỗi yêu cầu tìm phạm vi giao hàng từ `start_node`, in ra trên một dòng riêng danh sách các điểm có thể đến được từ `start_node` trong giới hạn `K` hop, được sắp xếp theo thứ tự tăng dần. Nếu không có điểm nào có thể đến được (ngoại trừ `start_node` nếu `K` &gt; 0), hoặc nếu `start_node` không thể đến được với chính nó với `K` &gt; 0, in ra `-1`.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 4 2
0 1
0 2
1 3
2 4
1
0
```
**Output:**
```text
0 1 2 3 4
```


## Hint
Không có
