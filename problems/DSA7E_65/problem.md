# [DSA7E_65] Luồng công việc và đồ thị phụ thuộc

- **Internal ID:** `6620`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p>Trong quá trình thực hiện một luồng công việc, các bước công việc thường có sự phụ thuộc lẫn nhau, nghĩa là một bước chỉ có thể bắt đầu khi một hoặc nhiều bước khác đã hoàn thành. Ví dụ về quy trình làm bánh:</p><p>*(A) Trộn bột</p><p>*(B) Nướng bánh</p><p>*(C) Trang trí</p><p>Các phụ thuộc: A phải xong trước B, B phải xong trước C.</p><p>Chúng ta có thể mô hình hóa luồng công việc này bằng một đồ thị có hướng, trong đó mỗi bước công việc là một đỉnh, và một cạnh có hướng từ đỉnh u đến đỉnh v biểu thị rằng bước u phải hoàn thành trước bước v (u là tiền đề của v).</p><p>Với thông tin về các bước công việc và các phụ thuộc giữa chúng, hãy xác định liệu một bước công việc có thể được thực hiện sau một bước công việc khác hay không, và nếu có, có bao nhiêu bước công việc trung gian tối thiểu phải hoàn thành.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, N và M, cách nhau bởi dấu cách.</p><p>- N là tổng số bước công việc trong luồng. Số này sẽ từ 1 đến 100. Các bước công việcsẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</p><p>- M là tổng số phụ thuộc trực tiếp giữa các bước công việc. Số này sẽ từ 0 đến N*(N-1) (số cạnh tối đa trong đồ thị có hướng đầy đủ).</p><p>- M dòng tiếp theo: Mỗi dòng chứa hai số u và v, cách nhau bởi dấu cách, biểu thị có một phụ thuộc trực tiếp: bước u phải hoàn thành trước bước v. (Có một cạnh có hướng từ u đến v).</p><p>- Dòng tiếp theo: Chứa một số, gọi là Q, cho biết có bao nhiêu yêu cầu kiểm tra sự phụ thuộc bạn cần trả lời cho bộ dữ liệu này. (Q sẽ từ 1 đến 100).</p><p>- Q dòng tiếp theo: Mỗi dòng chứa hai số, start_task và end_task, cách nhau bởi dấu cách. Đây là ID của bước công việc bắt đầu và bước công việc kết thúc cho một yêu cầu kiểm tra. start_task và end_task sẽ luôn nằm trong khoảng từ 0 đến N-1. start_task có thể trùng với end_task.</p>

## Output
<p>Với mỗi yêu cầu kiểm tra (start_task, end_task), in ra trên một dòng riêng số lượng bước công việc trung gian tối thiểu cần thiết để đi từ start_task đến end_task. Nếu start_task và end_task là cùng một bước, kết quả là 0. Nếu không có đường đi nào (không có phụ thuộc) giữa hai bước này, in ra -1.<br /></p><p>(Lưu ý: số lượng bước trung gian = số cạnh -1. Nếu chỉ có một cạnh (1 hop), số bước trung gian là 0. Nếu 2 cạnh (2 hops), số bước trung gian là 1. Nếu không có đường đi, -1. Nếu start_task là end_task, 0.)<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 2
0 1
1 2
2
0 2
0 0
```
**Output:**
```text
1
0
```


## Hint
Không có
