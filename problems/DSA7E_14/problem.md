# [DSA7E_14] HỆ THỐNG KẾT NỐI ĐIỂM TIẾT KIỆM (MINIMUM SPANNING TREE)

- **Internal ID:** `6613`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong một khu vực địa lý, chúng ta cần thiết lập một mạng lưới kết nối giữa các địa điểm khác nhau (ví dụ: các thành phố, các trụ sở công ty). Mỗi kết nối tiềm năng giữa hai địa điểm có một chi phí nhất định. Mục tiêu của chúng ta là tìm một tập hợp các kết nối sao cho tất cả các địa điểm đều được liên thông với nhau (tức là có thể đi từ bất kỳ địa điểm nào đến bất kỳ địa điểm nào khác thông qua các kết nối đã chọn), và tổng chi phí của các kết nối được chọn là nhỏ nhất có thể.</p><p>Bài toán này có thể được mô hình hóa bằng một đồ thị vô hướng có trọng số, trong đó mỗi địa điểm là một đỉnh, và mỗi kết nối tiềm năng là một cạnh với trọng số là chi phí tương ứng. Chúng ta cần tìm một cây bao trùm (spanning tree) có tổng trọng số các cạnh là nhỏ nhất, còn được gọi là Cây bao trùm tối thiểu (Minimum Spanning Tree - MST).</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn, tối đa 5).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, N và M, cách nhau bởi dấu cách.</p><p>- N là tổng số địa điểm. Số này sẽ từ 1 đến 1000. Các địa điểm sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</p><p>- M là tổng số kết nối tiềm năng giữa các địa điểm. Số này sẽ từ 0 đến N*(N-1)/2 (số cạnh tối đa trong đồ thị đầy đủ).</p><p>- M dòng tiếp theo: Mỗi dòng chứa ba số u, v và w, cách nhau bởi dấu cách, biểu thị có một kết nối trực tiếp giữa địa điểm u và địa điểm v với chi phí là w. Kết nối là hai chiều (vô hướng). w sẽ là một số nguyên dương từ 1 đến 1000.</p><p>- u và v sẽ luôn nằm trong khoảng từ 0 đến N-1.</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng tổng chi phí tối thiểu cần thiết để kết nối tất cả các địa điểm. Nếu không thể kết nối tất cả các địa điểm thành một mạng lưới duy nhất (tức là đồ thị không liên thông), in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 3
0 1 5
1 2 4
0 2 7
```
**Output:**
```text
9
```


## Hint
Không có
