# [DSA3H_3] XOAY PHẢI TRONG BST

- **Internal ID:** `6662`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 5 / 27

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Cho một cây nhị phân tìm kiếm (BST). Viết hàm thực hiện phép xoay phải (right rotation) tại một nút y trong cây. Sau khi xoay, cây vẫn phải thỏa mãn tính chất của BST.</span></p><p><span style="color: rgb(26, 28, 30);">Chương trình nhận số node N, dãy giá trị node để xây BST (bằng cách chèn tuần tự), và giá trị nút y cần xoay phải. In kết quả duyệt trung thứ tự (inorder) của cây sau khi xoay.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên: Số lượng node trong cây N (1 &lt;= N &lt;= 1000). Dòng thứ 2: N số nguyên phân biệt là các node của cây BST (được chèn tuần tự từ trái sang phải). Dòng thứ 3: Giá trị nút y mà bạn cần thực hiện phép xoay phải tại đó.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng kết quả duyệt trung thứ tự (inorder) của cây sau khi xoay phải tại nút y, các giá trị cách nhau bởi dấu cách.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
7
10 5 15 2 7 6 8
5
```
**Output:**
```text
2 5 6 7 8 10 15
```


## Hint
Không có
