# [DSA7E_8] Lan truyền tin tức trong mạng xã hội

- **Internal ID:** `6618`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong một mạng xã hội đơn giản, mỗi người dùng được biểu diễn bằng một đỉnh, và mỗi mối quan hệ bạn bè trực tiếp giữa hai người dùng được biểu diễn bằng một cạnh. Mối quan hệ bạn bè là hai chiều (vô hướng).</p><p>Giả sử một tin tức bắt đầu từ một người dùng cụ thể. Tin tức này sẽ được lan truyền qua các mối quan hệ bạn bè. Mỗi người dùng khi nhận được tin tức sẽ chỉ chia sẻ nó cho tất cả bạn bè trực tiếp của mình MỘT LẦN. Mục tiêu của bài toán là xác định tất cả những người dùng trong mạng xã hội sẽ nhận được tin tức này, bao gồm cả người khởi xướng.</p><p>Chúng ta có thể mô hình hóa mạng xã hội này bằng một đồ thị vô hướng. Bài toán trở thành tìm tập hợp tất cả các đỉnh có thể đến được từ một đỉnh nguồn cho trước.</p><p>Với thông tin về cấu trúc mạng xã hội (các mối quan hệ bạn bè) và một danh sách các yêu cầu lan truyền tin tức (người khởi xướng), hãy xác định danh sách những người sẽ nhận được tin tức cho mỗi yêu cầu.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là `t`, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (`t` sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, `N` và `M`, cách nhau bởi dấu cách.</p><p>- `N` là tổng số người dùng trong mạng. Số này sẽ từ 1 đến 100. Các người dùng sẽđược đánh số lần lượt là 0, 1, 2, ..., đến `N-1`.</p><p>- `M` là tổng số mối quan hệ bạn bè trực tiếp. Số này sẽ từ 0 đến `N*(N-1)/2` (số cạnh tối đa trong đồ thị đầy đủ).</p><p>- `M` dòng tiếp theo: Mỗi dòng chứa hai số `u` và `v`, cách nhau bởi dấu cách, biểu thị có một mối quan hệ bạn bè trực tiếp giữa người dùng `u` và người dùng `v`. Mối quan hệ là hai chiều (vô hướng).</p><p>- Dòng tiếp theo: Chứa một số, gọi là `Q`, cho biết có bao nhiêu yêu cầu lan truyền tin tức bạn cần trả lời cho bộ dữ liệu này. (`Q` sẽ từ 1 đến 100).</p><p>- `Q` dòng tiếp theo: Mỗi dòng chứa một số, gọi là `nguon`. Đây là ID của người dùng khởi xướng tin tức. `nguon` sẽ luôn nằm trong khoảng từ 0 đến `N-1`.</p>

## Output
<p>Với mỗi yêu cầu lan truyền tin tức (`nguon`), in ra trên một dòng riêng danh sách các ID của tất cả những người nhận được tin tức (bao gồm cả người khởi xướng), được sắp xếp tăng dần và cách nhau bởi dấu cách.<br /></p><p>*Lưu ý:* Nếu không có bất kỳ ai nhận được tin (ví dụ, mạng lưới trống rỗng không hợp lệ hoặc truy vấn không hợp lệ), in ra-1. (Tuy nhiên, với các ràng buộc `N &gt;= 1` và `nguon` hợp lệ, ít nhất người khởi xướng sẽ luôn nhận được tin.)<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 3
0 1
1 2
3 4
2
0
3
```
**Output:**
```text
0 1 2
3 4
```


## Hint
Không có
