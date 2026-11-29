# [DSA7E_15] BÀI TOÁN TÌM ĐƯỜNG ĐI NGẮN NHẤT TRONG CÔNG VIÊN

- **Internal ID:** `6612`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong một công viên có nhiều điểm tham quan, các điểm này được kết nối với nhau bằng các con đường. Mỗi con đường có một độ dài nhất định. Du khách muốn tìm đường đi ngắn nhất từ một điểm tham quan này đến một điểm tham quan khác.</p><p>Chúng ta có thể mô hình hóa công viên bằng một đồ thị có trọng số, trong đó mỗi điểm tham quan là một đỉnh và mỗi con đường là một cạnh có trọng số bằng độ dài của con đường đó. Bài toán đặt ra là tìm đường đi ngắn nhất giữa hai đỉnh trong đồ thị có trọng số.</p><p>Với thông tin về cấu trúc công viên (các điểm tham quan và độ dài các con đường) và một danh sách các yêu cầu tìm đường đi (từ điểm này đến điểm kia), hãy xác định độ dài đường đi ngắn nhất cho mỗi yêu cầu.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>Dòng đầu tiên: Chứa hai số, N và M, cách nhau bởi dấu cách.</p><p>N là tổng số điểm tham quan trong công viên. Số này sẽ từ 1 đến 100. Các điểm tham quan sẽ được đánh số lần lượt là 0, 1, 2,..., đến N-1.</p><p>M là tổng số con đường kết nối trực tiếp giữa các điểm tham quan. Số này sẽ từ 0 đến N*(N-1)/2 (số cạnh tối đa trong đồ thị đầy đủ).</p><p>M dòng tiếp theo: Mỗi dòng chứa ba số u, v, và w, cách nhau bởi dấu cách, biểu thị có một con đường trực tiếp giữa điểm u và điểm v với độ dài w. Con đường là hai chiều (vô hướng). w là một số nguyên dương từ 1 đến 1000.</p><p>Dòng tiếp theo: Chứa một số, gọi là Q, cho biết có bao nhiêu yêu cầu tìm đường bạn cần trả lời cho bộ dữ liệu này. (Q sẽ từ 1 đến100).</p><p>Q dòng tiếp theo: Mỗi dòng chứa hai số, nguon và dich, cách nhau bởi dấu cách. Đây là ID của điểm tham quan nguồn và điểm tham quan đích. nguon và dich sẽ luôn nằm trong khoảng từ 0 đến N-1. nguon có thể trùng với dich.</p>

## Output
<p>Với mỗi yêu cầu tìm đường (nguon, dich), in ratrên một dòng riêng tổng độ dài đường đi ngắn nhất cần thiết để đi từ nguon đến dich. Nếu không có đường đi nào giữa hai điểm này, in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 3
0 1 100
1 2 150
0 2 200
2
0 2
0 1
```
**Output:**
```text
200
100
```


## Hint
Không có
