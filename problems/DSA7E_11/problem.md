# [DSA7E_11] KIỂM TRA MẠNG MÁY TÍNH

- **Internal ID:** `6616`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 1 / 7

---

## Đề bài
<p>Trong một mạng máy tính, các máy tính được kết nối trực tiếp với nhau. Mạng được coi là &quot;hoàn toàn liên thông&quot; nếu từ bất kỳ máy tính nào cũng có thể truy cập được đến bất kỳ máy tính nào khác trong mạng, dù phải đi qua các máy tính trung gian. Bài toán đặt ra là kiểm tra xem một mạng máy tính cho trước có hoàn toàn liên thông hay không.</p><p>Chúng ta có thể mô hình hóa mạng này bằng một đồ thị vô hướng, trong đó mỗi máy tính là một đỉnh, và mỗi kết nối trực tiếp giữa hai máy tính là một cạnh.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, N và M, cách nhau bởi dấu cách.</p><p>- N là tổng số máy tính trong mạng. Số này sẽ từ 1 đến 100. Các máy tính sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</p><p>- M là tổng số kết nối trực tiếp giữa các máy tính. Số này sẽ từ 0 đến N*(N-1)/2 (số cạnh tối đa trong đồ thị đầy đủ).</p><p>- M dòng tiếp theo: Mỗi dòng chứa hai số u vàv, cách nhau bởi dấu cách, biểu thị có một kết nối trực tiếp giữa máy tính u và máy tính v. Kết nối là hai chiều (vô hướng).</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra &quot;YES&quot; nếu mạng hoàn toàn liên thông, và &quot;NO&quot; nếu không.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 3
0 1
1 2
0 3
```
**Output:**
```text
YES
```


## Hint
Không có
