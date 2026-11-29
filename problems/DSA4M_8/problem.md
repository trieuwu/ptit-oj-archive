# [DSA4M_8] TÌM KIẾM TRONG CÂY NHỊ PHÂN TÌM KIẾM (BST) - ĐỆ QUY

- **Internal ID:** `6558`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 4

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho cấu trúc của một cây nhị phân tìm kiếm (Binary Search Tree - BST) không rỗng. Yêu cầu viết một chương trình thực hiện tìm kiếm một giá trị số nguyên cho trước</span>Ktrong cây BST này sử dụng<b>phương pháp đệ quy (recursive function)</b>.</p><p><span style="color: rgb(26, 28, 30);">Trong một cây BST:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Đối vớibất kỳ nút nào, tất cả các giá trị trong cây con bên trái của nó đều nhỏ hơn giá trị của nút đó.</span></li><li><span style="color: rgb(26, 28, 30);">Đối với bất kỳ nút nào, tất cả các giá trị trong cây con bên phải của nó đều lớn hơn giá trị của nút đó.</span></li></ul><p><span style="color: rgb(26, 28, 30);">Hàm tìm kiếm đệ quy sẽ bắt đầu từ nút gốc. Nếu giá trị của nút hiện tại bằng</span>K, ta đã tìm thấy. NếuKnhỏ hơn giá trị nút hiện tại, ta đệ quy tìm kiếm trong cây con bên trái. NếuKlớn hơn giá trị nút hiện tại, ta đệ quy tìm kiếm trong cây con bên phải. Nếu gặp một cây con rỗng (được biểu diễn bằng nút rỗng/null), nghĩa làKkhông có trong nhánh đó.</p><p><span style="color: rgb(26, 28, 30);">Chương trình cần trả về giá trị của nút nếu tìm thấy</span>K. NếuKkhông có trong cây, chương trình cần trả về giá trị đặc biệt-1.</p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên</span>t, cho biết số lượng bộ dữ liệu (testcase) cần xử lý. (t≥1).</p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Dòng đầutiên chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn các giá trị của các nút trong cây BST theo thứ tự duyệt theo chiều rộng (level-order traversal). Giá trị</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">biểu thị một nút rỗng (null node). Dãy này sẽ bắt đầu bằng một số không âm (đảm bảo cây không rỗng) và bao gồm tất cả các nút không rỗng và các nút rỗng cần thiết để xác định cấu trúc cây một cách duy nhất, với tổng số giá trị (kể cả -1) trong một dòng không vượt quá khoảng 50.</span></li><li><span style="color: rgb(26, 28, 30);">Các giá trị của các nút không rỗng nằm trong khoảng</span><span style="color: rgb(26, 28, 30);">[0,1000]</span><span style="color: rgb(26, 28, 30);">và đảm bảo tạo thành một cây BST hợp lệ.</span></li><li><span style="color: rgb(26, 28, 30);">Dòng thứ hai chứa một số nguyên</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">là số lượng truy vấn tìm kiếm. (</span><span style="color: rgb(26, 28, 30);">1≤Q≤100</span><span style="color: rgb(26, 28, 30);">).</span></li><li><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo, mỗi dòng chứa một số nguyên</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">là giá trị cần tìm kiếm. Giá trị của</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">nằm trong khoảng</span><span style="color: rgb(26, 28, 30);">[−1000,1000].</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Đối với mỗi truy vấn</span>K, in ra trên một dòng riêng biệt:</p><ul><li><span style="color: rgb(26, 28, 30);">Giátrị của nút tìm thấy (chính là</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">), nếu</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">có mặt trong cây BST.</span></li><li><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">, nếu</span><span style="color: rgb(26, 28, 30);">không có mặt trong cây BST.</span></li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
10 5 15 -1 7 -1 -1
3
7
15
12
```
**Output:**
```text
YES
YES
NO
```


## Hint
Không có
