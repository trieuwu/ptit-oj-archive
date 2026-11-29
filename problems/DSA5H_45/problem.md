# [DSA5H_45] Lập lịch công việc với thời hạn và lợi nhuận (Job Sequencing)

- **Internal ID:** `6643`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Một lập trình viên tự do (freelancer) nhận được một danh sách</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">công việc. Mỗi công việc có một thời hạn (deadline) phải hoàn thành và sẽ mang lại một khoản lợi nhuận (profit) nếu được làm xong. Giả sử rằng mỗi công việc, dù lớn hay nhỏ, đều tốn đúng một đơn vị thời gian để hoàn thành.</span></p><p><span style="color: rgb(27, 28, 29);">Lập trình viên chỉ có thể làm một công việc tại một thời điểm. Một công việc</span><span style="color: rgb(87, 91, 95);">i</span><span style="color: rgb(27, 28, 29);">có thời hạn</span><span style="color: rgb(87, 91, 95);">Di</span><span style="color: rgb(27, 28, 29);">phải được hoàn thành vào hoặc trước thời điểm</span><span style="color: rgb(87, 91, 95);">Di</span><span style="color: rgb(27, 28, 29);">. Mục tiêu của lập trình viên là chọn một tập hợp các công việc để thực hiện và sắp xếp chúng theo một trình tự sao cho tổng lợi nhuận thu được là lớn nhất có thể.</span></p><p><b><span style="color: rgb(27, 28, 29);">Yêu cầu</span></b><span style="color: rgb(27, 28, 29);">: Cho một danh sách các công việc cùng với thời hạn và lợi nhuận của chúng, hãy tìm số lượng công việc được chọn và tổng lợi nhuận tối đa có thể đạt được.</span></p>

## Input
<p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa một số nguyên</span><span style="color: rgb(87, 91, 95);">t</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">t</span><span style="color: rgb(27, 28, 29);">&lt;= 10) –số lượng bộ dữ liệu.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Đối với mỗi bộ dữ liệu:</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa một số nguyên</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">&lt;= 100)– tổng số công việc.</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">dòng tiếp theo, mỗi dòng mô tả một công việc và chứa 3 giá trị:</span><span style="color: rgb(87, 91, 95);">ID</span><span style="color: rgb(27, 28, 29);">,</span><span style="color: rgb(87, 91, 95);">Deadline</span><span style="color: rgb(27, 28, 29);">, và</span><span style="color: rgb(87, 91, 95);">Profit</span><span style="color: rgb(27, 28, 29);">.</span></p><p style="margin-left: 1.5in;"><span style="color: rgb(27, 28, 29);">■</span><span style="color: rgb(87, 91, 95);">ID</span><span style="color: rgb(27, 28, 29);">: Mã công việc (một số nguyên hoặc chuỗi, không quan trọng Cho việc giải quyết).</span></p><p style="margin-left: 1.5in;"><span style="color: rgb(27, 28, 29);">■</span><span style="color: rgb(87, 91, 95);">Deadline</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">Deadline</span><span style="color: rgb(27, 28, 29);">&lt;= 100): Thời hạn của công việc.</span></p><p style="margin-left: 1.5in;"><span style="color: rgb(27, 28, 29);">■</span><span style="color: rgb(87, 91, 95);">Profit</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">Profit</span><span style="color: rgb(27, 28, 29);">&lt;=1000): Lợi nhuận từ công việc.</span></p>

## Output
<p><span style="color: rgb(27, 28, 29);">Với mỗi bộ dữ liệu, in ra trên một dòng duy nhất hai số nguyên cách nhau bởi một dấu cách: số lượng công việc được thực hiện trong lịch trình tối ưu và tổng lợi nhuận tối đa đạt được.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4
1 4 20
2 1 10
3 1 40
4 1 30
```
**Output:**
```text
2 60
```


## Hint
Không có
