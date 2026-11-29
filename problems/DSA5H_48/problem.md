# [DSA5H_48] Bài toán nhân chuỗi ma trận tối ưu (Matrix Chain Multiplication)

- **Internal ID:** `6641`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Phép nhân ma trận có tính chất kết hợp, nghĩa là thứ tự thực hiện các phép nhân trong một chuỗi không ảnh hưởng đến kết quả cuối cùng. Ví dụ, để tính tích của ba ma trận A, B, và C, ta có thể tính theo hai cách:</span><span style="color: rgb(87, 91, 95);">(A * B) * C</span><span style="color: rgb(27, 28, 29);">hoặc</span><span style="color: rgb(87, 91, 95);">A * (B * C)</span><span style="color: rgb(27, 28, 29);">. Kết quả ma trận cuối cùng là như nhau.</span></p><p><span style="color: rgb(27, 28, 29);">Tuy nhiên, số lượng phép tính nhân vô hướng (phép toán cơ bản) có thể khác nhau rất nhiều tùy thuộc vào cách ta đặt dấu ngoặc. Chi phí để nhân một ma trận kích thước</span><span style="color: rgb(87, 91, 95);">p x q</span><span style="color: rgb(27, 28, 29);">với một ma trận</span><span style="color: rgb(87, 91, 95);">q x r</span><span style="color: rgb(27, 28, 29);">là</span><span style="color: rgb(87, 91, 95);">p * q * r</span><span style="color: rgb(27, 28, 29);">phép nhân vô hướng.Việc tìm ra thứ tự nhân tối ưu có thể làm giảm đáng kể tổng chi phí tính toán.</span></p><p><span style="color: rgb(27, 28, 29);">Đây là một bài toán tối ưu hóa kinh điển có thể được giải quyết bằng quy hoạch động.</span></p><p><b><span style="color: rgb(27, 28, 29);">Yêu cầu</span></b><span style="color: rgb(27, 28, 29);">: Cho một chuỗi</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">ma trận cần nhân, được biểu diễn bằng kích thước của chúng. Nhiệm vụ của bạn không phải là thực hiện phép nhân, mà là tìm ra số phép nhân vô hướng tối thiểu cần thiết để tính tích của toàn bộ chuỗi.</span></p>

## Input
<p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa một số nguyên</span><span style="color: rgb(87, 91, 95);">t</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">t</span><span style="color: rgb(27, 28, 29);">&lt;= 10)– số lượng bộ dữ liệu.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Đối với mỗi bộ dữ liệu:</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa một số nguyên</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">&lt;= 100)– số lượng ma trận trong chuỗi.</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(27, 28, 29);">Dòng thứ hai chứa</span><span style="color: rgb(87, 91, 95);">N + 1</span><span style="color: rgb(27, 28, 29);">số nguyên, tạo thành mảng</span><span style="color: rgb(87, 91, 95);">p</span><span style="color: rgb(27, 28, 29);">. Mảng này biểu diễn kích thước của</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">ma trận. Ma trận thứ</span><span style="color: rgb(87, 91, 95);">i</span><span style="color: rgb(27, 28, 29);">(ký hiệu là</span><span style="color: rgb(87, 91, 95);">Ai</span><span style="color: rgb(27, 28, 29);">, với</span><span style="color: rgb(87, 91, 95);">i</span><span style="color: rgb(27, 28, 29);">từ 1 đến</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">) có kích thước là</span><span style="color: rgb(87, 91, 95);">p[i-1] x p[i]</span><span style="color: rgb(27, 28, 29);">.</span></p>

## Output
<p><span style="color: rgb(27, 28, 29);">Với mỗi bộ dữ liệu, in ra trên một dòng duy nhất một số nguyên là tổng số phép nhân vô hướng tối thiểu.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3
10 30 5 60
```
**Output:**
```text
4500
```


## Hint
Không có
