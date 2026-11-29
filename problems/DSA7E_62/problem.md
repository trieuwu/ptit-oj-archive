# [DSA7E_62] MÔ PHỎNG BẢN ĐỒ GIAO THÔNG ĐƠN GIẢN: BIỂU DIỄN VÀ PHÂN TÍCH MA TRẬN KỀ

- **Internal ID:** `6623`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong một khu phố, chúng ta muốn mô hình hóa các địa điểm và các con đường nối trực tiếp giữa chúng. Mỗi địa điểm được coi là một nút (đỉnh) và mỗi con đường nối trực tiếp giữa hai địa điểm được coi là một cạnh. Chúng ta sẽ biểu diễn bản đồ giao thông này bằng một ma trận kề. Ma trận kề `A` có kích thước `N x N`, trong đó `A[i][j] = 1` nếu có con đường trực tiếp giữa địa điểm `i` và địa điểm `j`, và `A[i][j] = 0` nếu không có. Vì các con đường là hai chiều (có thể đi từ địa điểm này sang địa điểm kia và ngược lại), ma trận kề sẽ là ma trận đối xứng.</p><p>Bài toán đặt ra là: Với một bản đồ giao thông được mô tả bằng ma trận kề, hãy xác định số lượng địa điểm có con đường trực tiếp với một địa điểm cụ thể cho trước. Đây có thể hiểu là tìm &quot;bậc&quot; của một đỉnh trong đồ thị.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa một số, N, là tổng số địa điểm trong bản đồ. Số này sẽ từ 1 đến 10. Các địa điểm sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</p><p>- N dòng tiếp theo: Mỗi dòng chứa N số 0 hoặc1, cách nhau bởi dấu cách, tạo thành ma trận kề `Adj` của bản đồ. `Adj[i][j]` là 1 nếu có đường trực tiếp giữa địa điểm `i` và `j`, và 0 nếu không. Đảm bảo `Adj[i][i] = 0` và `Adj[i][j] = Adj[j][i]`.</p><p>- Dòng tiếp theo: Chứa một số, gọi là Q, cho biết có bao nhiêu yêu cầu truy vấn bạn cần trả lời cho bộ dữ liệu này. (Q sẽ từ 1 đến 10).</p><p>- Q dòng tiếp theo: Mỗi dòng chứa một số `dia_diem_can_kiem_tra`. Đây là ID của địa điểm bạn cần kiểm tra số lượng con đường trực tiếp. `dia_diem_can_kiem_tra` sẽ luôn nằm trong khoảng từ 0 đến N-1.</p>

## Output
<p>Với mỗi yêu cầu truy vấn (`dia_diem_can_kiem_tra`), in ra trên một dòng riêng số lượng con đường trực tiếp từ địa điểm đó đến các địa điểm khác.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4
0 1 0 1
1 0 1 0
0 1 0 1
1 0 1 0
2
0
1
```
**Output:**
```text
2
2
```


## Hint
Không có
