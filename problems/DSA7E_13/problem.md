# [DSA7E_13] SƠ ĐỒ MÔN HỌC TIÊN QUYẾT: HOÀN THÀNH KHÓA HỌC

- **Internal ID:** `6614`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p>Trong một chương trình học, các môn học có thể có các môn tiên quyết. Để học một môn học, bạn phải hoàn thành tất cả các môn tiên quyết của nó. Chúng ta có thể mô hình hóa quan hệ này bằng một đồ thị có hướng, trong đó mỗi môn học là một đỉnh, và một cạnh có hướng từ môn A đến môn B (A -&gt; B) nghĩa là môn A là môn tiên quyết trực tiếp của môn B.</p><p>Bài toán đặt ra là: nếu bạn đã hoàn thành một môn học cụ thể, hãy xác định có bao nhiêu môn học khác mà bạn có thể bắt đầu học *ngay lập tức* sau đó. Một môn học được coi là có thể học &quot;ngay lập tức&quot; nếu môn học bạn vừa hoàn thành là môn tiên quyết trực tiếp duy nhất của nó, và nó không còn bất kỳ môn tiên quyết nào khác chưa được hoàn thành.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, N và M, cách nhau bởi dấu cách.</p><p>- N là tổng số môn học trong chương trình. Số này sẽ từ 1 đến 100. Các môn học sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</p><p>- M là tổng số quan hệ tiên quyết trực tiếp giữa các môn học. Số này sẽ từ 0 đến N*(N-1) (số cạnh tối đa trong đồ thị có hướng).</p><p>- M dòng tiếp theo: Mỗi dòng chứa hai số u và v, cách nhau bởi dấu cách, biểu thị có một quan hệ tiên quyết: môn u là tiên quyết của môn v (u -&gt; v).</p><p>- Dòng tiếp theo: Chứa một số, gọi là Q, cho biết có bao nhiêu yêu cầu bạn cần trả lời cho bộ dữ liệu này. (Q sẽ từ 1 đến100).</p><p>- Q dòng tiếp theo: Mỗi dòng chứa một số duy nhất, `completed_course_id`. Đây là ID của môn học mà bạn vừa hoàn thành. `completed_course_id` sẽ luôn nằm trong khoảng từ 0 đến N-1.</p>

## Output
<p>Với mỗi yêu cầu (`completed_course_id`), in ra trên một dòng riêng số lượng môn học mà bạn có thể bắt đầu học ngay lập tức. Nếu không có môn học nào như vậy, in ra 0.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 3
0 1
0 2
1 3
2
0
1
```
**Output:**
```text
2
1
```


## Hint
Không có
