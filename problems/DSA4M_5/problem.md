# [DSA4M_5] DUYỆT CÂY NHỊ PHÂN THEO THỨ TỰ GIỮA (IN-ORDER) - ĐỆ QUY

- **Internal ID:** `6561`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 1 / 13

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho cấu trúc của một cây nhị phân<b>không rỗng</b>. Yêu cầu viết một chương trình thực hiện duyệt cây nhị phân theo thứ tự giữa (In-orderTraversal) sử dụng<b>phương pháp đệ quy (recursive function)</b>. Kết quả duyệt là một dãy các giá trị của các nút (node) được thăm theo đúng thứ tự.</span></p><p><span style="color: rgb(26, 28, 30);">Thứ tự giữa (In-order) duyệt cây theo quy tắc:</span></p><ol><li>Duyệt     cây con bên trái theo thứ tự giữa.</li><li>Thăm     nút gốc (Root).</li><li>Duyệt     cây con bên phải theo thứ tự giữa.</li></ol><p><span style="color: rgb(26, 28, 30);">Đối với Cây tìm kiếm nhị phân (BST), duyệt In-order sẽ cho kết quả là dãy các phần tử đã được sắp xếp theo thứ tự tăng dần. Mặc dù bài toán này không yêu cầu là cây BST, thứ tự In-order vẫn tuân thủ quy tắc trên.</span></p><p><span style="color: rgb(26, 28, 30);">Các nút trong cây sẽ chứa các giá trị là số nguyên không âm nhỏ. Cây con rỗng được biểu diễn bằng giá trị đặc biệt</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">. Cấu trúc cây có thể không đầy đủ, không cân bằng và không đối xứng.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên</span>t, cho biết số lượng bộ dữ liệu (testcase) cần xử lý. (t≥1).</p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Một dòng duy nhất chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn các giá trị của các nút trong cây theo thứ tự duyệt theo chiều rộng (level-order traversal). Giá trị</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">biểu thị một nút rỗng (null node). Dãy này sẽ bắt đầu bằng một số không âm (đảm bảo cây không rỗng) và bao gồm tất cả các nút không rỗng và các nút rỗng cần thiết để xác định cấu trúc cây một cách duy nhất, với tổng số giá trị (kể cả -1) trong một dòng không vượt quá khoảng 40.</span></li><li><span style="color: rgb(26, 28, 30);">Số đầu tiên trong dãy là giá trị của nút gốc. Các giá trị của các nút không rỗng nằm trong khoảng</span><span style="color: rgb(26, 28, 30);">[0,1000].</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:</span></p><ul><li><span style="color: rgb(26, 28, 30);">In ra trên một dòng duy nhất các giá trị của các nút theo thứ tự duyệt giữa (In-order Traversal), cách nhau bởi dấu cách.</span></li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
10 5 15 -1 7 -1 -1
```
**Output:**
```text
5 7 10 15
```


## Hint
Không có
