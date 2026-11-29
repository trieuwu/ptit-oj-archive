# [DSA4M_16] ĐẾM SỐ CÁCH XẾP N QUÂN HẬU BẰNG ĐỆ QUY (QUAY LUI)

- **Internal ID:** `6556`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 6 / 8

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Bài toán N Quân Hậu yêu cầu đặt</span>Nquân hậu lên một bàn cờ vua kích thướcN×Nsao cho không có hai quân hậu nào tấn công lẫn nhau. Một quân hậu có thể tấn công các ô trên cùng hàng, cùng cột và hai đường chéo đi qua nó.</p><p><span style="color: rgb(26, 28, 30);">Trong bài toán này, yêu cầu viết một chương trình đếm tổng số lượng các cấu hình đặt</span>Nquân hậu lên bàn cờN×Nthỏa mãn điều kiện không tấn công lẫn nhau, sử dụng phương pháp đệ quy kết hợp với kỹ thuật quay lui (backtracking).</p><p><span style="color: rgb(26, 28, 30);">Hàm đệ quy (thường đặt quân hậu theo từng hàng) sẽ kiểm tra từng cột tại hàng hiện tại. Nếu việc đặt quân hậu tại một ô là an toàn (không bị các quân hậu đã đặt ở các hàng trước tấn công), ta đặt quân hậu vào ô đó và đệ quy xuống hàng tiếp theo. Khi đệ quy đến hàng cuối cùng và tìm được vị trí an toàn cho quân hậu thứ</span>N, ta tăng bộ đếm số giải pháp lên 1. Nếu không có vị trí an toàn nào trong hàng hiện tại, hoặc nếu đệ quy từ hàng này không dẫn đến giải pháp, ta &quot;quay lui&quot; (xóa quân hậu đã đặt và thử vị trí khác). Hàm đệ quy sẽ trả về tổng số giải pháp tìm được từ trạng thái hiện tại trở đi.</p><p><span style="color: rgb(26, 28, 30);">Chương trình sẽ nhận vào một số nguyên</span>Nvà in ra tổng số cách xếpNquân hậu thỏa mãn bài toán.</p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên</span>t, cho biết số lượng bộ dữ liệu (testcase) cần xử lý. (t≥1).</p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Một dòng duy nhất chứa một số nguyên</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">, là kích thước của bàn cờ và số lượng quân hậu cần đặt. (</span><span style="color: rgb(26, 28, 30);">1≤N≤14</span><span style="color: rgb(26, 28, 30);">).</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu: In ra trên một dòng duy nhất là tổng số lượng giải pháp tìm được cho bài toán N Quân Hậu.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4
```
**Output:**
```text
2
```


## Hint
Không có
