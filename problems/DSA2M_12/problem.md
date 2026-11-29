# [DSA2M_12] TRÌNH PHÁT NHẠC

- **Internal ID:** `6524`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Cải tiến playlist nhạc (bài 14) thành DSLK kép hỗ trợ di chuyển Next/Previous. Mỗi nút lưu tên bài hát, con trỏ prev và next. Hỗ trợ: ADD&lt;song_name&gt; (thêm cuối), SHOW (in playlist), PLAY_FIRST (phát bài đầu), NEXT (phát bài kế tiếp), PREVIOUS (phát bài trước đó). NEXT/PREVIOUS chỉ sau PLAY_FIRST.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương NumCommands (1 &lt;= &lt;= 100). NumCommands dòng tiếp theo, mỗi dòng là một lệnh: ADD &lt;song_name&gt; (chuỗi không dấu cách, độ dài 1-20), SHOW, PLAY_FIRST, NEXT, PREVIOUS.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh: ADD: Không in. SHOW: In tên bài hát trong DSLK (đầu đến cuối), cách nhau dấu cách, 1 dòng (hoặc dòng trống). PLAY_FIRST: Nếu không rỗng, in &quot;Playing: [song_name]&quot; (bài đầu). Rỗng, in &quot;Playlist isempty&quot;. NEXT: Nếu có kế tiếp, in &quot;Playing: [next_song_name]&quot;. Không, in &quot;No next song&quot;. PREVIOUS: Nếu có trước đó, in &quot;Playing: [prev_song_name]&quot;. Không, in &quot;No previous song&quot;.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
8
ADD SongA
ADD SongB
ADD SongC
PLAY_FIRST
NEXT
PREVIOUS
NEXT
NEXT
```
**Output:**
```text
Playing: SongA
Playing: SongB
Playing: SongA
Playing: SongB
Playing: SongC
```


## Hint
Không có
