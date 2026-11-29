# [DSA7M_51] BÀI TOÁN GHÉP CẶP ỔN ĐỊNH NAM-NỮ

- **Internal ID:** `6589`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p style="margin-left: 0cm;">Cho hai nhóm, một nhóm gồm N người nam và một nhóm gồm N người nữ. Mỗi người (cả nam và nữ) đều có một danh sách ưu tiên về tất cả những người ở nhóm còn lại. Một cách ghép cặp (một-một giữa nam và nữ) được gọi là ổn định nếu không tồn tại một cặp (nam<span style="color: rgb(24, 128, 56);">m</span>, nữ<span style="color: rgb(24, 128, 56);">w</span>) chưa được ghép với nhau nhưng cả<span style="color: rgb(24, 128, 56);">m</span>thích<span style="color: rgb(24, 128, 56);">w</span>hơn người mà<span style="color: rgb(24, 128, 56);">m</span>đang được ghép cặp, và<span style="color: rgb(24, 128, 56);">w</span>cũng thích<span style="color: rgb(24, 128, 56);">m</span>hơn người mà<span style="color: rgb(24, 128, 56);">w</span>đang được ghép cặp.</p><p style="margin-left: 0cm;">Viết chương trình tìm một cách ghép cặp ổnđịnh giữa nhóm nam và nhóm nữ.</p><p style="margin-left: 36pt;">-<b>Thuật toán Gale-Shapley</b></p><p style="margin-left: 0cm;"><b>(hay còn gọi là thuật toán chấp nhận trì hoãn)</b>là một thuật toán lặp đi lặp lại để tìm ra một<b>sự ghép cặp ổn định</b>giữa hai nhóm có kích thước bằng nhau, ví dụ như đàn ông và phụ nữ, sinh viên và trường đại học, hoặc người hiến tạng và người nhận tạng.&quot;Ổn định&quot; ở đây có nghĩa là không tồn tại một cặp nào (một người đàn ông và một người phụ nữ) mà cả hai đều thích nhau hơn người bạn đời hiện tại của họ.</p><p style="margin-left: 0cm;"><b>Cácbước của thuật toán:</b></p><p style="margin-left: 0cm;">Thuật toán diễn ra theo các vòng lặp, trong đó những người đàn ông (hoặc nhóm &quot;đề xuất&quot;) chủ động ngỏ lời với những người phụ nữ (hoặc nhóm &quot;được đề xuất&quot;) theo thứ tự ưu tiên của họ.</p><ol><li><b>Khởi tạo:</b>Ban đầu, tất cả mọi người đều &quot;chưa kết hôn&quot; (hoặc chưa     được ghép cặp).<br /><br /></li><li><b>Vòng lặp:</b>Trong khi vẫn còn     người đàn ông nào chưa kết hôn:<br /></li></ol><p style="margin-left: 72pt;">○Chọn một người đàn ông chưa kết hôn, gọi anh ta là (m).</p><p style="margin-left: 72pt;">○(m) ngỏ lời với người phụ nữ đầu tiên trong danh sách ưu tiên của anh ta mà anh ta chưa từng ngỏ lời. Gọi người phụ nữ này là (w).</p><p style="margin-left: 72pt;">○<b>(w) xem xét lời đề nghị:</b></p><p style="margin-left: 108pt;">■Nếu (w) hiện đang chưa kết hôn, cô ấy chấp nhận lời đề nghị của (m).</p><p style="margin-left: 108pt;">■Nếu (w) hiện đang kết hôn với một người đàn ông khác, gọi anh ta là (m&#039;), cô ấy sẽ so sánh (m) và (m&#039;) dựa trên danh sách ưu tiên của mình:</p><p style="margin-left: 144pt;">■Nếu (w) thích (m) hơn (m&#039;), cô ấy từ chối (m&#039;) (anh ta trở thành người chưa kết hôn) và chấp nhận lời đề nghị của (m).</p><p style="margin-left: 144pt;">■Nếu (w) thích (m&#039;) hơn (m) (hoặc thích cả hai bằng nhau và đã chọn (m&#039;) trước đó), cô ấy từ chối (m).</p><p style="margin-left: 72pt;">○(m) đánh dấu (w) là người mà anhta đã ngỏ lời (để không ngỏ lời lại với cô ấy trong tương lai trừ khi cô ấy trở lại trạng thái chưa kết hôn).</p><p style="margin-left: 72pt;">3.<b>Kết thúc:</b>Thuật toán kết thúc khi tất cả mọi người đàn ông đều đã kết hôn.     Tại thời điểm này, sự ghép cặp hiện tại là một sự ghép cặp ổn định.</p>

## Input
<p>Dòng đầu tiên chứa số lượng testcase t (t≥1). Với mỗi testcase: - Dòng đầu tiên chứa một số nguyên N (1≤N≤10). - N dòng tiếp theo, mỗi dòng biểu diễn danh sách ưu tiên của một người nam. Dòng thứ i+1 chứa N số nguyên, là thứ tự ưu tiên của người nữ mà người nam thứ i thích nhất đến người nữ mà người nam thứ i thích ít nhất (các số từ 1 đến N). - N dòng tiếp theo, mỗi dòng biểu diễn danh sách ưu tiên của một người nữ. Dòng thứ N+i+1 chứa N số nguyên, là thứ tự ưu tiên của người nam mà người nữ thứ i thích nhất đến người nam mà người nữ thứ i thích ít nhất (các số từ 1 đến N).<br /></p>

## Output
<p>Với mỗi testcase, in ra N dòng. Mỗi dòng chứa hai số nguyên, biểu thị một cặp ghép ổn định (người nam và người nữ được ghép cặp). In theo thứ tự người nam từ 1 đến N.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4
2 1 4 3
4 3 2 1
1 3 4 2
1 2 3 4
1 3 2 4
2 3 4 1
3 4 1 2
4 1 2 3
```
**Output:**
```text
1 1
2 3
3 2
4 4
```


## Hint
Không có
