# [DSA7M_25] Lập lịch công việc (Sắp xếp Tô-pô)

- **Internal ID:** `6605`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 1 / 34

---

## Đề bài
<p>Trong một dự án, có một tập hợp các công việc cần hoàn thành. Giữa các công việc có thể tồn tại các ràng buộc về trình tự thực hiện, ví dụ: công việc A phải hoàn thành trước khi bắt đầu công việc B. Nhiệm vụ của bạn là tìm một thứ tự thực hiện tất cả các công việc sao cho thỏa mãn mọi ràng buộc về trình tự. Nếu tồn tại nhiều thứ tự hợp lệ, bạn có thể in ra bất kỳ thứ tự nào. Nếu không có thứ tự hợp lệ nào tồn tại (do có vòng lặp trong các ràng buộc), hãy thông báo điều đó.</p><p>Bài toán này có thể được mô hình hóa bằng một đồ thị có hướng, trong đó mỗi công việc là một đỉnh, và một cạnh có hướng từ đỉnh u đến đỉnh v biểu thị rằng công việc u phải hoàn thành trước công việc v. Việc tìm một thứ tự thực hiện các công việc sao cho mọi ràng buộc được thỏa mãn chính là bài toán tìm **Sắp xếp Tô-pô (Topological Sort)** của đồ thị có hướng biểu diễn các ràng buộc công việc.</p><p>Với thông tin về tập hợp các công việc và các ràng buộc trình tự giữa chúng, hãy xác định một thứ tự thực hiện hợp lệ cho tất cả các công việc.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, N và M, cách nhau bởi dấu cách.</p><p>- N là tổng số công việc. Các công việc sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1. Số này sẽ từ 1 đến 100.</p><p>- M là tổng số ràng buộc trình tự. Số này sẽ từ 0 đến N*(N-1).</p><p>- M dòng tiếp theo: Mỗi dòng chứa hai số u và v, cách nhau bởi dấu cách, biểu thị công việc u phải hoàn thành trước công việc v (có một cạnh có hướng từ u đến v).</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng duy nhất một thứ tự các công việc (các số từ 0 đến N-1) cách nhau bởi dấu cách, sao cho thứ tự đó là một sắp xếp tô-pô hợp lệ. Nếu không có thứ tự hợp lệ nào tồn tại (đồ thị chứa chu trình), in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 4
0 1
0 2
1 3
2 4
```
**Output:**
```text
0 1 3 2 4
```


## Hint
Không có
