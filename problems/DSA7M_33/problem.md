# [DSA7M_33] XÁC ĐỊNH NHÓM CỘNG ĐỒNG TRONG MẠNG XÃ HỘI (COMMUNITY DETECTION)

- **Internal ID:** `6592`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 8 / 56

---

## Đề bài
<p style="margin-left: 0cm;">Một mạng xã hội có N người dùng. Thôngtin về tương tác giữa họ (ví dụ: thích bài viết, bình luận, nhắn tin) được chodưới dạng M cặp người dùng có tương tác. Chúng ta có thể biểu diễn mạng xã hộinày như một đồ thị vô hướng, trong đó mỗi người dùng là một đỉnh và một tươngtác giữa hai người dùng là một cạnh nối giữa hai đỉnh đó.</p><p style="margin-left: 0cm;">Mục tiêu là tìm các nhóm người dùng có xuhướng tương tác thường xuyên với nhau, tạo thành các &quot;cộng đồng&quot;.Trong bài tập này, chúng ta sẽ xác định các cộng đồng dựa trên khái niệm<b>thành phần liên thông</b>(connectedcomponents) của đồ thị. Hai người dùng thuộc cùng một cộng đồng nếu có một đườngđi (chuỗi các tương tác) giữa họ.</p><p style="margin-left: 0cm;">Hãy viết chương trình tìm tất cả cácthành phần liên thông trong đồ thị mạng xã hội và in ra danh sách người dùngthuộc mỗi thành phần.</p>

## Input
<p style="margin-left: 0cm;">Đầu tiên, chương trình sẽ đọc một số, gọi là<span style="color: rgb(24, 128, 56);">t</span>, cho biết số lượng bộ dữ liệu bạn cần xử lý (ít nhất là 1).</p><p style="margin-left: 0cm;">Sau đó, đối với mỗi bộ dữ liệu:</p><p style="margin-left: 36pt;">●<b>Dòng đầu tiên:</b>Chứa hai số nguyên,<span style="color: rgb(24, 128, 56);">N</span>và<span style="color: rgb(24, 128, 56);">M</span>, cách nhau bởi dấu cách.<br /></p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">N</span>là số lượng người dùng. Số này sẽ từ 1 đến 100 (bao gồm cả 1 và 100). Người dùng sẽ được đánh số từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>.</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">M</span>là số lượng tương tác giữa những người dùng. Số này sẽ từ 0 đến<span style="color: rgb(24, 128, 56);">N * (N - 1) / 2</span>(tức là từ 0 đến số lượng cạnh tối đa trong đồ thị vô hướng).</p><p style="margin-left: 36pt;">●<b><span style="color: rgb(24, 128, 56);">M</span>dòng tiếp theo:</b>Mỗi dòng mô tả một tương tác giữa hai người dùng. Dòng này chứa hai số nguyên<span style="color: rgb(24, 128, 56);">u</span>và<span style="color: rgb(24, 128, 56);">v</span>(khác nhau), cách nhau bởi dấu cách, cho biết người dùng<span style="color: rgb(24, 128, 56);">u</span>và người dùng<span style="color: rgb(24, 128, 56);">v</span>có tương tác với nhau. Các số này sẽ nằm trong khoảng từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>.<br /></p><p style="margin-left: 36pt;">●<b>Dòng cuối cùng:</b>Chứa một số nguyên<span style="color: rgb(24, 128, 56);">Q</span>(từ 1 đến 100), là số lượng truy vấn bạn muốn thực hiện (ví dụ: bạn muốn tìm cộng đồng cho bao nhiêu người dùng cụ thể).<br /></p><p style="margin-left: 36pt;">●<b><span style="color: rgb(24, 128, 56);">Q</span>dòng tiếp theo:</b>Mỗi dòng chứa một số nguyên<span style="color: rgb(24, 128, 56);">P</span>(từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>), là ID của người dùng mà bạn muốn tìm cộng đồng mà người dùng đó thuộc về.</p>

## Output
<p>Với mỗi testcase, in ra các thành phần liên thông. Mỗi thành phần liên thông được in trên một dòng riêng, chứa ID của những người dùng thuộc thành phần đó, theo thứ tự tăng dần và cách nhau bởi dấu cách. Các thành phần liên thông nên được in theo thứ tự tăng dần của ID người dùng nhỏ nhất trong mỗi thành phần. Nếu không có tương tác nào, mỗi người dùng tạo thành một cộng đồng riêng.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 3
0 1
2 3
4 4
3 0
2 1
```
**Output:**
```text
0 1 2 3
4
```


## Hint
Không có
