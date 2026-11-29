# [DSA3H_8] TỔ TIÊN CHUNG THẤP NHẤT TRONG CÂY NHỊ PHÂN TỔNG QUÁT

- **Internal ID:** `6659`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 3 / 82

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Cho một cây nhị phân tổng quát (không nhất thiết là BST) và nhiều truy vấn. Mỗi truy vấn yêu cầu tìm tổ tiên chung thấp nhất (Lowest Common Ancestor - LCA) của hai nút có giá trị u và v. LCA(u, v) là nút w là tổ tiên chung của u và v (bao gồm cả chính u,v), có độ sâu lớn nhất. Cây không có tính chất thứ tự như BST.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa hai số nguyên n và q (1 &lt;= n &lt;= 10^5, 1 &lt;= q &lt;= 10^5): n là số nút trong cây; q là số truy vấn. Dòng thứ hai chứa n số nguyên phân biệt (1 &lt;= &lt;=10^9) - giá trị của các nút. n-1 dòng tiếp theo, mỗi dòng chứa hai số nguyên u,v - mô tả cạnh nối giữa nút có giá trị u và nút có giá trị v. q dòng tiếp theo,mỗi dòng chứa hai số nguyên x, y (1 &lt;= x, y &lt;= 10^9) - yêu cầu tìm LCA của hai nút có giá trị x và y.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi truy vấn, in ra giá trị của nút LCA trên một dòng riêng. Nếu một trong hai nút trong truy vấn không tồn tại trong cây, in ra -1.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
7 5
1 2 3 4 5 6 7
1 2
1 3
2 4
2 5
3 6
3 7
4 5
6 7
1 4
2 6
5 7
```
**Output:**
```text
2
3
1
1
1
```


## Hint
Không có
