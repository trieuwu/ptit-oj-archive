# [DSA3H_1] XÓA NÚT TRONG BST (HAI CON)

- **Internal ID:** `6664`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 6 / 118

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Viết hàm xóa nút có giá trị cho trước khỏi BST. Xử lý trường hợp nút cần xóa có hai con (con trái và con phải không null). Khi xóa nút có hai con, thay thế nó bằng nút kế sau (inorder successor - nút nhỏ nhất cây con phải) hoặc nút tiền nhiệm (inorder predecessor - nút lớn nhất cây con trái). Sao chép giá trị nút kế sau vào nút cần xóa, sau đó xóa nút kế sau (nút kế sau chỉ có tối đa 1 con).<br />Cây biểu diễn bằng mảng duyệt mức, -1 là null. Input là BST hợp lệ. Nút cần xóa tồn tại và có đúng hai con.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương N (kích thước mảng biểu diễn, 1 &lt;= N &lt;= 200). Dòng tiếp theo chứa N số nguyên, cách nhau bởi dấu cách, là các giá trị nút (bao gồm -1 cho null). Giá trị nút hợp lệ nằm trong khoảng từ -1000 đến 1000. Dòng thứ ba chứa ValueToDelete (giá trị nút cần xóa, giả định tồn tại và có đúng hai con).</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất các giá trị nút trong cây còn lại sau khi xóa, theo thứ tự duyệt mức. Sử dụng -1 cho các nút null. Các giá trị in cách nhau bởi dấu cách. Nếu cây trở thành rỗng, in dòng trống.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
7
10 5 15 2 8 12 20
10
```
**Output:**
```text
12 5 15 2 8 -1 20
```


## Hint
Không có
