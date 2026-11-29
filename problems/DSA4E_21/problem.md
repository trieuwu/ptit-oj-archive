# [DSA4E_21] TÌM ĐƯỜNG ĐI TRONG MÊ CUNG

- **Internal ID:** `6572`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Viết một chương trình sử dụng hàm đệ quy (có thể kết hợp kỹ thuật quay lui - backtracking) để tìm xem có tồn tại đường đi từ góc trái trên (ô [0][0]) đến góc phải dưới (ô [2][2]) trong một mê cung kích thước 3x3 hay không.</span></p><p><span style="color: rgb(26, 28, 30);">Mê cung được biểu diễn dưới dạng lưới 3x3, trong đó:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Ký tự &#039;.&#039; biểu thị ô trống, có thể đi qua.</span></li><li><span style="color: rgb(26, 28, 30);">Ký tự &#039;#&#039; biểu thị tường, không thể đi qua.<br />Các bước di chuyển hợp lệ là sang các ô kế cạnh (lên, xuống, trái, phải), không đi chéo. Không được di chuyển ra ngoài biên của mê cung.</span></li></ul><p><span style="color: rgb(26, 28, 30);">Chương trình của bạn sẽ nhận vào cấu trúc của mê cung 3x3 và xác định liệu có đường đi từ [0][0] đến [2][2] hay không. Giả định ô [0][0] và ô [2][2] luôn là ô trống (&#039;.&#039;).</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): 3 dòng tiếp theo, mỗi dòng chứa 3 ký tự (&#039;.&#039; hoặc &#039;#&#039;), biểu diễn một hàng của mê cung 3x3.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất &quot;YES&quot; nếu tồn tại đường đi từ [0][0] đến [2][2], ngược lại in ra &quot;NO&quot;.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
...
.#.
...
```
**Output:**
```text
YES
```


## Hint
Không có
