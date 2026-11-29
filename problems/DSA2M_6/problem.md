# [DSA2M_6] ĐẶT VÉ XE KHÁCH TRỰC TUYẾN

- **Internal ID:** `6528`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 23

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng một hệ thống đặt vé xe khách trực tuyến đơn giản. Hệ thống có một số lượng vé cố định ban đầu. Các yêu cầu đặt vé từ hành khách sẽ được đưa vào một hàng đợi (Queue) và xử lý theo thứ tự &quot;vào trước ra trước&quot; (FIFO). Khi xử lý một yêu cầu từ hàng đợi:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Nếu số lượng vé còn lại lớn hơn 0, hệ thống sẽ xác nhận việc đặt vé, giảm số lượng vé đi 1, và thông báo xác nhận cho hành khách tương ứng.</span></li><li><span style="color: rgb(26, 28, 30);">Nếu số lượng vé còn lại bằng 0, hệ thống sẽ thông báo rằng không còn vé cho yêu cầu này.</span></li></ul><p><span style="color: rgb(26, 28, 30);">Mỗi yêu cầu đặt vé được xác định bằng một ID hành khách.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết số lượng bộ dữ liệu (test case) cần xử lý.</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (test case):</span></p><ul><li><span style="color: rgb(26, 28, 30);">Dòng đầu tiên chứa hai số nguyên, cách nhau bởi dấu cách:</span><span style="color: rgb(26, 28, 30);">TotalTickets</span><span style="color: rgb(26, 28, 30);">(số lượng vé ban đầu có sẵn) và</span><span style="color: rgb(26, 28, 30);">NumRequests</span><span style="color: rgb(26, 28, 30);">(tổng số yêu cầu đặt vé).</span><ul><li><span style="color: rgb(26, 28, 30);">0 &lt;=</span><span style="color: rgb(26, 28, 30);">TotalTickets</span><span style="color: rgb(26, 28, 30);">&lt;=100</span></li><li><span style="color: rgb(26, 28, 30);">0 &lt;=</span><span style="color: rgb(26, 28, 30);">NumRequests</span><span style="color: rgb(26, 28, 30);">&lt;= 200</span></li></ul></li><li><span style="color: rgb(26, 28, 30);">Dòng tiếp theo chứa</span><span style="color: rgb(26, 28, 30);">NumRequests</span><span style="color: rgb(26, 28, 30);">số nguyên, cách nhau bởi dấu cách, là các ID của hành khách thực hiện yêu cầu đặt vé. Các ID này là các số nguyên dương từ 1 đến 1000. Thứ tự các ID này chính là thứ tự các yêu cầu được đưa vào hàng đợi.</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra kết quả xử lý cho từng yêu cầu đặt vé theo thứ tự chúng được lấy ra từ hàng đợi.<br />Mỗi kết quả được in trên một dòng riêng, có định dạng:</span></p><ul><li><span style="color: rgb(26, 28, 30);">&quot;Confirmed: [ID Hành khách]&quot; nếu yêu cầu được xác nhận.</span></li><li><span style="color: rgb(26, 28, 30);">&quot;Rejected: [ID Hành khách]&quot; nếu yêu cầu bị từ chối do hết vé.</span></li></ul><p>Nếu<span style="color: rgb(26, 28, 30);">NumRequests</span><span style="color: rgb(26, 28, 30);">là 0, không in gì cho test case đó (chỉ xuống dòng).</span></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 5
101 102 103 104 105
```
**Output:**
```text
Confirmed: 101
Confirmed: 102
Confirmed: 103
Rejected: 104
Rejected: 105
```


## Hint
Không có
