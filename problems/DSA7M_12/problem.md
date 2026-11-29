# [DSA7M_12] So sánh hiệu năng biểu diễn đồ thị

- **Internal ID:** `6609`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong lý thuyết đồ thị, có nhiều cách để biểu diễn cấu trúc của một đồ thị trong bộ nhớ máy tính, hai trong số đó là danh sách kề (adjacency list) và ma trận kề (adjacency matrix). Mỗi phương pháp có ưu nhược điểm riêng về không gian lưu trữ và thời gian thực hiện các thao tác cơ bản.</p><p>Bài toán đặt ra là cài đặt cả hai phương pháp biểu diễn đồ thị vô hướng, không trọng số và so sánh hiệu năng thực tế của thao tác kiểm tra xem hai đỉnh u và v có kề nhau hay không (tức là có cạnh nối trực tiếp giữa u và v) trong hai trường hợp: đồ thị thưa (ít cạnh so với số đỉnh) và đồ thị dày (nhiều cạnh so với số đỉnh). Chương trình cần đọc cấu trúc đồ thị, sau đó đọc các cặp đỉnh (u, v) cần kiểm tra kề nhau và xuất kết quả là 1 nếu kề nhau, 0 nếu không kề nhau, và -1 nếu u hoặc v không hợp lệ hoặc không có đồ thị.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, N và M, cáchnhau bởi dấu cách.</p><p>- N là tổng số đỉnh trong đồ thị. Số này sẽ từ 1 đến 500. Các đỉnh sẽ được đánh sốlần lượt là 0, 1, 2, ..., đến N-1.</p><p>- M là tổng số cạnh trong đồ thị. Số này sẽ từ 0 đến N*(N-1)/2.</p><p>- M dòng tiếp theo: Mỗi dòng chứa hai số u và v, cách nhau bởi dấu cách, biểu thị có một cạnh nối trực tiếp giữa đỉnh u và đỉnh v. Cạnh là hai chiều (vô hướng).</p><p>- Dòng tiếp theo: Chứa một số, gọi là Q, cho biết có bao nhiêu truy vấn kiểm tra kề nhau bạn cần trả lời cho bộ dữ liệu này. (Q sẽ từ 1 đến 1000).</p><p>- Q dòng tiếp theo: Mỗi dòng chứa hai số, u và v, cách nhau bởi dấu cách. Đây là ID của hai đỉnh cần kiểm tra xem có kề nhau không. u và v sẽ luôn nằm trong khoảng từ -1 đến N (có thể có giá trị không hợp lệ).</p>

## Output
<p>Với mỗi truy vấn kiểm tra kề nhau (u, v), in ra trên một dòng riêng:</p><p>- 1 nếu đỉnh u và đỉnh v kề nhau.</p><p>- 0 nếu đỉnh u và đỉnh v không kề nhau.</p><p>- -1 nếu u hoặc v không hợp lệ (nằm ngoài phạm vi từ 0 đến N-1) hoặc không có đồ thị (N=0).</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 4
0 1
0 2
1 3
2 3
3
0 1
0 4
1 2
```
**Output:**
```text
1
0
0
```


## Hint
Không có
