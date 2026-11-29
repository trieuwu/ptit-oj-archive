# [DSA2M_10] BIỂU DIỄN VÀ CỘNG ĐA THỨC BẰNG DANH SÁCH LIÊN KẾT

- **Internal ID:** `6526`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Xây dựng một hệ thống để biểu diễn và thực hiện phép cộng hai đa thức. Mỗiđa thức sẽ được biểu diễn bằng một cấu trúc dữ liệu danh sách liên kết đơn. Trong danh sách liên kết đơn này, mỗi nút (node) sẽ lưu trữ thông tin của một số hạng (term) trong đa thức, bao gồm: Hệ số (coefficient) - số nguyên; Số mũ(exponent) - số nguyên không âm. Các nút trong danh sách liên kết cần được sắp xếp theo thứ tự số mũ giảm dần. Chỉ lưu trữ các số hạng có hệ số khác 0. Viết hàm thực hiện phép cộng hai đa thức được biểu diễn dưới dạng danh sách liên kết đơn và trả về một danh sách liên kết đơn mới biểu diễn đa thức tổng.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một sốnguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đốivới mỗi bộ dữ liệu (test case):</span></p><ul><li><span style="color: rgb(26, 28, 30);">Dòng đầu tiên: Một số nguyên không âm N1, là sốlượng số hạng (với hệ số khác 0) trong đa thức thứ nhất (0 &lt;= N1 &lt;= 100).N1 cặp số nguyên trên cùng một dòng, cách nhau bởi dấu cách: c1 e1 c2 e2 ...cN1 eN1. Mỗi cặp ci ei là hệ số và số mũ của một số hạng trong đa thức thứ nhất. Các cặp này được cho theo thứ tự số mũ giảm dần, và tất cả ci đều khác 0. Hệ số ci nằm trong khoảng [-1000, 1000], số mũ ei nằm trong khoảng [0, 1000].</span></li></ul><ul><li><span style="color: rgb(26, 28, 30);">Dòng tiếp theo: Một số nguyên không âm N2, là số lượng số hạng (với hệ số khác 0) trong đa thức thứ hai (0 &lt;= N2 &lt;= 100). N2 cặp số nguyên trên cùng một dòng, cách nhau bởi dấu cách: c&#039;1 e&#039;1 c&#039;2 e&#039;2... c&#039;N2 e&#039;N2. Tương tự như đa thức thứ nhất, các cặp này được cho theo thứ tự số mũ giảm dần, tất cả c&#039;i đều khác 0. Hệ số c&#039;i nằm trong khoảng [-1000,1000], số mũ e&#039;i nằm trong khoảng [0, 1000]</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất các số hạng của đa thức tổng. Chỉ in các số hạng có hệ số khác 0. Các số hạng được in dưới dạng cặp hệ số và số mũ, cách nhau bởi dấu cách, theo thứ tự số mũ giảm dần. Nếu đa thức tổng là đa thức 0 (tất cả hệ số bằng 0), in ra số 0.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3
3 2 5 1 -2 0
3
-3 2 1 1 7 0
```
**Output:**
```text
6 1 5 0
```


## Hint
Không có
