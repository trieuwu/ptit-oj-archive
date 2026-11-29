# [DSA5M_2] Cài đặt giải thuật tham lam cho bài toán chọn hoạt động (Activity Selection Problem)

- **Internal ID:** `6639`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Bạn được giao nhiệm vụ lập lịch cho một phòng họp duy nhất. Có một danh sách các hoạt động dự kiến sử dụng phòng họp này. Mỗi hoạt động i được mô tả bằng thời gian bắt đầu `s_i` và thời gian kết thúc`f_i`. Một hoạt động chỉ có thể diễn ra nếu phòng họp trống trong suốt khoảng thời gian từ `s_i` đến `f_i)`. Hai hoạt động i và j được coi là không trùng lặp nếu khoảng thời gian `[s_i, f_i)` và `[s_j, f_j)` không giao nhau (lưu ý thời gian kết thúc là độc quyền, tức là một hoạt động kết thúc lúc 10:00 và hoạt động khác bắt đầu lúc 10:00 vẫn được coi là không trùng lặp). Mục tiêu của bạn là chọn ra một tập hợp lớn nhất các hoạt động không trùng lặp nhau để có thể sử dụng phòng họp một cách hiệu quả nhất.</p><p>Đây là một bài toán kinh điển có thể giải quyết hiệu quả bằng **giải thuật tham lam (Greedy Algorithm)**. Ý tưởng tham lam ở đây là tại mỗi bước, chúng ta sẽ chọn hoạt động có thời gian kết thúc sớm nhất trong số các hoạt động còn lại (chưa bị trùng lặp với các hoạt động đã chọn). Bằng cách chọn hoạt động kết thúc sớm nhất, chúng ta sẽ &quot;giải phóng&quot; phòng họp càng sớm càng tốt, để lại nhiều thời gian nhất cho các hoạt động tiềm năng khác sau đó.</p><p>Với danh sách các hoạt động, hãy xác định số lượng hoạt động tối đa có thể được chọn theo tiêu chí không trùng lặp.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa một số nguyên dương, gọi là n, cho biết tổng số hoạt động. Số này sẽ từ 1 đến 1000.</p><p>- n dòng tiếp theo: Mỗi dòng chứa hai số nguyên `start_time` và `finish_time`, cách nhau bởi dấu cách, biểu thị thời gian bắt đầu và kết thúc của một hoạt động. `0 &lt;= start_time &lt;finish_time &lt;= 10000`.</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng số lượng hoạt động tối đa có thể chọn.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3
10 20
12 25
20 30
```
**Output:**
```text
2
```


## Hint
Không có
