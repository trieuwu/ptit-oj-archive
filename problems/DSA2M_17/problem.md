# [DSA2M_17] HỆ THỐNG UNDO/REDO

- **Internal ID:** `6513`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 12

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Xây dựng một hệ thống mô phỏng chức năng Undo/Redo sử dụng hai cấu trúc dữ liệu ngăn xếp (Stack): một cho các thao tác có thể hoàn tác (Undo Stack), và một cho các thao tác đã hoàn tác và có thể làm lại (Redo Stack).</span></p><p><span style="color: rgb(26, 28, 30);">Hệ thống sẽ xử lý một chuỗi các lệnh. Các lệnh bao gồm:</span></p><ol><li><p>DO &lt;thao_tác&gt;: Thực hiện một thao tác mới. Thao tác này sẽ được đẩy vào đỉnh của Undo Stack. Khi một lệnhDOmới được thực hiện, Redo Stack phải đượcxóa sạch.</p></li><li><p>UNDO: Hoàn tác thao tác cuối cùng. Nếu Undo Stack không rỗng, phần tử trên đỉnh sẽ được lấy ra khỏi Undo Stack và đẩy vào đỉnh của Redo Stack. Nếu Undo Stack rỗng, lệnh này không làm gì cả.</p></li><li><p>REDO: Làm lại thao tác đã hoàn tác gần nhất. Nếu Redo Stack không rỗng, phần tử trên đỉnh sẽ được lấy ra khỏi Redo Stack và đẩy trở lại vào đỉnh của Undo Stack. Nếu Redo Stack rỗng, lệnh này không làm gì cả.</p></li><li><p>STATUS: In ra trạng thái hiện tại của hai stack.</p></li></ol><p><span style="color: rgb(26, 28, 30);">Ở đây, &quot;&lt;thao_tác&gt;&quot; được biểu diễn đơn giản bằng một số nguyên dương.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết số lượng bộ dữ liệu (test case) cần xử lý.</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (test case):</span></p><ul><li><p>Dòng đầu tiên chứa một số nguyên dươngNumCommands, là tổng số lệnh cần xử lý (1 &lt;= NumCommands &lt;= 100).</p></li><li><p>NumCommandsdòng tiếp theo, mỗi dòng là một lệnh:</p></li><ul><li><p>DO &lt;thao_tác&gt;:&lt;thao_tác&gt;là một số nguyên dương từ 1 đến 1000.</p></li><li><p>UNDO</p></li><li><p>REDO</p></li><li><p>STATUS</p></li></ul></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh, in ra kết quả tương ứng trên một dòng riêng:</span></p><ul><li><p>Nếu là lệnhDO &lt;thao_tác&gt;: Không in gì cả sau khi thực hiện lệnh này.</p></li><li><p>Nếu là lệnhUNDO: Nếu Undo Stack không rỗng trước khi thực hiện, in ra số nguyên biểu thị thao tác đã được hoàn tác. Nếu Undo Stack rỗng, in ra chuỗi &quot;Cannot undo&quot;.</p></li><li><p>Nếu là lệnhREDO: Nếu Redo Stack không rỗng trước khi thực hiện, in ra số nguyên biểu thị thao tác đã được làm lại. Nếu Redo Stack rỗng, in ra chuỗi &quot;Cannot redo&quot;.</p></li><li><p>Nếu là lệnhSTATUS: In ra hai dòng. Dòng đầu tiên bắt đầu với &quot;Undo Stack: &quot;, theo sau là các số nguyên trong Undo Stack từ đỉnh xuống đáy, cách nhau bởi dấu cách. Nếu Undo Stack rỗng, chỉ in &quot;Undo Stack: &quot;. Dòng thứ hai bắt đầu với &quot;Redo Stack: &quot;, theo sau là các số nguyên trong Redo Stack từ đỉnh xuống đáy, cách nhau bởi dấu cách. Nếu Redo Stack rỗng, chỉ in &quot;Redo Stack: &quot;.</p></li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
8
DO 10
DO 20
STATUS
UNDO
STATUS
DO 30
STATUS
REDO
```
**Output:**
```text
Undo Stack: 20 10
Redo Stack:
20
Undo Stack: 10
Redo Stack: 20
Undo Stack: 30 10
Redo Stack:
Cannot redo
```


## Hint
Không có
