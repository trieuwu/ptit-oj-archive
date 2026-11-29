# [DSA4M_9] CHÈN MỘT NÚT MỚI VÀO CÂY NHỊ PHÂN TÌM KIẾM (BST) - ĐỆ QUY

- **Internal ID:** `6557`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 1 / 14

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho cấu trúc ban đầu củamột cây nhị phân tìm kiếm (Binary Search Tree - BST) và một giá trị số nguyên không âm cho trước</span>Kcủa một nút mới cần chèn. Yêu cầu viết một chương trình thực hiện chèn nút mới này vào cây BST theo đúng quy tắc của BST sử dụng<b>phương pháp đệ quy (recursive function)</b>. Sau khi chèn, chương trình cần duyệt cây theo thứ tự trước (Pre-order Traversal) và in ra kết quả.</p><p><span style="color: rgb(26, 28, 30);">Trong một cây BST:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Đối với bất kỳ nút nào, tất cả các giá trị trong cây con bên trái của nó đều nhỏ hơn giá trị của nút đó.</span></li><li><span style="color: rgb(26, 28, 30);">Đối với bất kỳ nút nào, tất cả các giá trị trong cây con bên phải của nó đều lớn hơn giá trị của nút đó.</span></li><li><span style="color: rgb(26, 28, 30);">Nếu một giá trị đã tồn tại trong cây, nút mới sẽ không được chèn.</span></li></ul><p><span style="color: rgb(26, 28, 30);">Hàm chèn đệ quy sẽ bắtđầu từ nút hiện tại.</span></p><ul><li><span style="color: rgb(26, 28, 30);">Nếu nút hiện tại là rỗng, tạo một nút mới vớigiá trị</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">và trả về nút đó.</span></li><li><span style="color: rgb(26, 28, 30);">Nếu</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">nhỏ hơn giá trị nút hiện tại, đệ quy chèn vào cây con bên trái.</span></li><li><span style="color: rgb(26, 28, 30);">Nếu</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">lớn hơn giá trị nút hiện tại, đệ quy chèn vào cây con bên phải.</span></li><li><span style="color: rgb(26, 28, 30);">Nếu</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">bằng giá trị nút hiện tại, không làm gì cả (không chèn nút trùng lặp).</span></li></ul><p><span style="color: rgb(26, 28, 30);">Sau khi chèn, bạn cần thực hiện duyệt cây theo thứ tự trước (Pre-order Traversal) trên cây BST đã được cập nhật và in ra dãy giá trị các nút được thăm.</span></p><p><span style="color: rgb(26, 28, 30);">Các nút trong cây và giá trị cần chèn đều là số nguyên không âm nhỏ. Cây rỗng hoặc các cây con rỗng được biểu diễn bằng giá trị đặc biệt</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên</span>t, cho biết số lượng bộ dữ liệu (testcase) cần xử lý.(t≥1).</p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Dòng đầu tiên chứa các số nguyên không âm, cách nhau bởi dấu cách, biểu diễn các giá trị của các nút trong cây BST ban đầu theo thứ tự duyệt theo chiều rộng (level-order traversal). Giá trị</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">biểu thị một nút rỗng (null node). Dãy này có thể bắt đầu bằng</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">(cây ban đầu rỗng) hoặc một số không âm. Tổng số giá trị (kể cả -1) trong một dòng biểu diễn cây ban đầu không vượt quá khoảng 50.</span></li><li><span style="color: rgb(26, 28, 30);">Các giá trị của các nút không rỗng trong cây ban đầu nằm trong khoảng</span><span style="color: rgb(26, 28, 30);">[0,1000]</span><span style="color: rgb(26, 28, 30);">và đảm bảo tạo thành một cây BST hợp lệ.</span></li><li><span style="color: rgb(26, 28, 30);">Dòng thứ hai chứa một số nguyên không âm</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">, là giá trị của nút duy nhất cần chèn trong test case này. Giá trị của</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">nằm trong khoảng</span><span style="color: rgb(26, 28, 30);">[0,1000]</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Sau khi chèn nút với giá trị</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">, in ra trên một dòng duy nhất các giá trị của các nút trong cây BST cuối cùng theo thứ tự duyệt trước (Pre-order Traversal), cách nhau bởi dấu cách..</span></li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
10 5 15 -1 7 -1 -1
12
```
**Output:**
```text
10 5 7 15 12
```


## Hint
Không có
