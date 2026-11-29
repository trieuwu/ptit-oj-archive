# [DSA2E_14] PLAYLIST NHẠC ĐƠN GIẢN (DSLK ĐƠN)

- **Internal ID:** `6543`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 6 / 13

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Thiết kế và cài đặt Playlist nhạc đơn giản dùng DSLK đơn. Mỗi nút lưu tên bài hát (chuỗi). Hỗ trợ: ADD &lt;song_name&gt; (thêm vào cuối), SHOW (in playlist từ đầu đến cuối).</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumCommands (1 &lt;= &lt;= 100). NumCommands dòng tiếp theo, mỗi dòng là một lệnh: ADD &lt;song_name&gt; (chuỗi không dấu cách, độ dài 1-20), SHOW.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: ADD &lt;song_name&gt;: Không in. SHOW: In tên bài hát trong DSLK (đầu đến cuối), cách nhau dấu cách, 1 dòng (hoặc dòng trống nếu rỗng).</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
ADD Song1
ADD Song2
SHOW
ADD Song3
SHOW
```
**Output:**
```text
Song1 Song2
Song1 Song2 Song3
```


## Hint
Không có
