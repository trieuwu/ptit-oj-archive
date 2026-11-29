# [DSA2_18] BỘ ĐỆM TRÌNH PHÁT VIDEO

- **Internal ID:** `6512`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 4 / 20

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng hoạt động của bộ đệm (buffer) trong một trình phát video trực tuyến sử dụng cấu trúc dữ liệu hàng đợi (Queue). Video được tải về dưới dạng các đoạn nhỏ (chunks) và đưa vào hàng đợi. Trình phát video sẽ lấy các đoạn này từ đầu hàng đợi để xử lý và phát.</span></p><p><span style="color: rgb(26, 28, 30);">Hệ thống sẽ xử lý một chuỗi các sự kiện:</span></p><ol><li><p>LOAD &lt;chunk_id&gt;: Mô phỏng việc một đoạn video mới được tải xong và thêm vào cuối hàng đợi.&lt;chunk_id&gt;là một số nguyên đại diện cho đoạn video đó.</p></li><li><p>PLAY: Mô phỏng việc trình phát video cần một đoạn video mới để phát. Hệ thống sẽ lấy một đoạn từ đầu hàng đợi. Nếu hàng đợi trống, trình phát không thể lấy đoạn nào.</p></li></ol><p><span style="color: rgb(26, 28, 30);">Sau mỗi sự kiện, chương trình cần in ra thông tin về trạng thái hoặc kết quả của thao tác.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết số lượng bộ dữ liệu (test case) cần xử lý.</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (test case):</span></p><ul><li><p>Dòng đầu tiên chứa một số nguyên không âmNumEvents, là tổng số sự kiện xảy ra (0 &lt;= NumEvents &lt;= 200).</p></li><li><p>NumEventsdòng tiếp theo, mỗi dòng là một sự kiện:</p></li><ul><li><p>LOAD &lt;chunk_id&gt;:&lt;chunk_id&gt;là một số nguyên dương từ 1 đến 1000.</p></li><li><p>PLAY: Không có tham số đi kèm.</p></li></ul></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi sự kiện, in ra kết quả tương ứng trên một dòng riêng:</span></p><ul><li><p>Nếu là sự kiệnLOAD &lt;chunk_id&gt;: In ra các ID của các đoạn video hiện có trong hàng đợi, theo thứ tự từ đầu đến cuối hàng đợi, cách nhau bởi dấu cách. Nếu hàng đợi trống sau khi load (điều này chỉ xảy ra nếu NumEvents=0), in dòng trống.</p></li><li><p>Nếu là sự kiệnPLAY:</p></li><ul><li><p>Nếu hàng đợi không rỗng trước khi thực hiện, in ra chuỗi &quot;Playing chunk [chunk_id]&quot;, trong đó[chunk_id]là ID của đoạn video đã được lấy ra khỏi hàng đợi.</p></li><li><p>Nếu hàng đợi rỗng trước khi thực hiện, in ra chuỗi &quot;Buffer empty, cannot play&quot;.</p></li></ul></ul><p><span style="color: rgb(26, 28, 30);">Nếu</span><span style="color: rgb(26, 28, 30);">NumEvents</span><span style="color: rgb(26, 28, 30);">là 0, không in gì cho test case đó (chỉ xuống dòng).</span></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
7
LOAD 10
LOAD 20
PLAY
LOAD 30
PLAY
PLAY
PLAY
```
**Output:**
```text
10
10 20
Playing chunk 10
20 30
Playing chunk 20
Playing chunk 30
Buffer empty, cannot play
```


## Hint
Không có
