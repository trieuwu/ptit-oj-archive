# [DSA4M_6] DUYỆT CÂY NHỊ PHÂN THEO THỨ TỰ SAU (POST-ORDER) - ĐỆ QUY

- **Internal ID:** `6560`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 1 / 20

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho cấu trúc của một cây nhị phân không rỗng. Yêu cầu viết một chương trình thực hiện duyệt cây nhị phân theo thứ tự sau (Post-order Traversal) sử dụng phương pháp đệ quy (recursive function). Kết quả duyệt là một dãy các giá trị của các nút (node) được thăm theo đúng thứ tự.</span></p><p><span style="color: rgb(26, 28, 30);">Thứ tự sau (Post-order) duyệt cây theo quy tắc:</span></p><ol><li>Duyệt cây con bên trái theo thứ tự sau.</li><li>Duyệt     cây con bên phải theo thứ tự sau.</li><li>Thăm nút gốc (Root).</li></ol><p><span style="color: rgb(26, 28, 30);">Các nút trong cây sẽ chứa các giá trị là số nguyên không âm nhỏ. Cây con rỗng được biểu diễn bằng giá trị đặc biệt -1. Cấu trúc cây có thể không đầy đủ, không cân bằng và không đối xứng.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên t, cho biết số lượng bộ dữ liệu (testcase) cần xử lý. (t&gt;= 1).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:<br />Một dòng duy nhất chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn các giá trị của các nút trong cây theo thứ tự duyệt theo chiều rộng (level-order traversal). Giá trị -1 biểu thị một nút rỗng (null node). Dãy này sẽ bắt đầu bằng một số không âm (đảm bảo cây không rỗng) và bao gồm tất cả các nút không rỗng và các nút rỗng cần thiết để xác định cấu trúc cây một cách duy nhất, với tổng số giá trị (kể cả -1) trong một dòng không vượt quá khoảng 40.<br />Các giá trị của các nút không rỗng nằm trong khoảng [0, 1000].</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:<br />In ra trên một dòng duy nhất các giá trị của các nút theo thứ tự duyệt sau (Post-order Traversal), cách nhau bởi dấu cách.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
10 5 15 -1 7 -1 -1
```
**Output:**
```text
7 5 15 10
```


## Hint
Không có
