# [DSA3H_7] TỔ TIÊN CHUNG THẤP NHẤT TRONG BST

- **Internal ID:** `6660`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 26 / 34

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Cho một cây nhị phân tìm kiếm (BST) và nhiều truy vấn. Mỗi truy vấn yêu cầu tìm tổ tiên chung thấp nhất (Lowest Common Ancestor - LCA) của hai nút có giá trị u và v trong cây. LCA(u, v) là nút w là tổ tiên chung của u và v, có độ sâu lớn nhất. Trong BST, con trái &lt; nút &lt; con phải.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa hai số nguyên n và q (1 &lt;= n &lt;= 10^5, 1 &lt;= q &lt;= 10^5): n là số nút trong cây; q là số truy vấn. Dòng thứ hai chứa n số nguyên phân biệt (1 &lt;= &lt;=10^9) - giá trị nút chèn vào BST theo thứ tự. q dòng tiếp theo, mỗi dòng chứa hai số nguyên u, v (1 &lt;= u, v &lt;= 10^9) - yêu cầu tìm LCA của hai nút giá trị u và v.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi truy vấn, in ra giá trị của nút LCA trên một dòng riêng. Nếu một trong hai nút không tồn tại,in ra -1.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
7 5
20 10 30 5 15 25 35
10 15
5 35
20 25
10 25
40 20
```
**Output:**
```text
10
20
20
20
-1
```


## Hint
Không có
