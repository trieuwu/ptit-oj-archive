# [DSA7E_61] MÔ PHỎNG MẠNG XÃ HỘI BẠN BÈ

- **Internal ID:** `6624`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 5 / 20

---

## Đề bài
<p>Trong một mạng xã hội đơn giản, chúng ta có một nhóm người và các mối quan hệ &quot;là bạn của&quot; giữa họ. Quan hệ bạn bè là hai chiều (nếu A là bạn của B, thì B cũng là bạn của A). Bài toán đặt ra là xác định ai là người có nhiều bạn nhất trong nhóm. Nếu có nhiều người có cùng số lượng bạn bè tối đa, hãy chọn người có ID nhỏ nhất.</p><p>Chúng ta có thể mô hình hóa mạng này bằng một đồ thị vô hướng, trong đó mỗi người là một đỉnh, và mỗi mối quan hệ bạn bè trực tiếp là một cạnh. Số lượng bạn bè của một người chính là bậc (degree) của đỉnh tương ứng trong đồ thị. Bài toán trở thành tìm đỉnh có bậc lớn nhất trong đồ thị vô hướng.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, N và M, cách nhau bởi dấu cách.</p><p>- N là tổng số người trong mạng. Số này sẽ từ 1 đến 100. Các người sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</p><p>- M là tổng số mối quan hệ bạn bè trực tiếp. Số này sẽ từ 0 đến N*(N-1)/2 (số cạnh tối đa trong đồ thị đầy đủ).</p><p>- M dòng tiếp theo: Mỗi dòng chứa hai số u và v, cách nhau bởi dấu cách, biểu thị có một mối quan hệ bạn bè trực tiếp giữa người u và người v. Quan hệ là hai chiều (vô hướng).</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng ID của người có số lượng bạn bè tối đa. Nếu có nhiều người có cùng số bạn bè tối đa, in ra ID của người có giá trị nhỏ nhất.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 3
0 1
1 2
3 4
```
**Output:**
```text
1
```


## Hint
Không có
