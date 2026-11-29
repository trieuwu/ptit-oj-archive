# [DSA3H_4] CÂY NHỊ PHÂN CÂN BẰNG - PHÂN LOẠI MẤT CÂN BẰNG AVL

- **Internal ID:** `6661`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 0 / 175

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một cây nhị phân tìm kiếm (BST) và một giá trị x mới được chèn vào.<br />Sau khi chèn x vào BST, kiểm tra xem có nút nào bị mất cân bằng theo chuẩn AVL (chênh lệch chiều cao con trái và con phải &gt; 1) không.<br />Nếu có, tìm nút mất cân bằng đầu tiên (gần nút x nhất khi đi ngược lên gốc).<br />Xác định loại mất cân bằng tại nút đó: LL, LR, RR, hoặc RL.<br />Xuất tên nút mất cân bằng và loại mất cân bằng.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Dòng 1: Số nguyên t (1&lt;= t &lt;= 10) - số lượng bộ test.<br />Mỗi bộ test gồm 3 dòng:</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng 1 (trong bộ test): Số nguyên n (1 &lt;= n&lt;= 1000) - số lượng nút ban đầu.<br /><br /></span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng 2 (trong bộ test): n số nguyên - giá trị các nút ban đầu (chèn vào một BST rỗng theo thứ tự).<br /><br /></span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng 3 (trong bộ test): Số nguyên x - giá trị nút mới cần chèn (sau khi cây ban đầu đã được xây dựng).</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ test, in ra trên một dòng riêng:<br />Nếu cây không mất cân bằng sau khi chèn x: Balanced<br />Nếu cây mất cân bằng: Unbalanced at node y: Type Rotation<br />Trong đó y là giá trị nút mất cân bằng đầu tiên (tổ tiên gần nhất của x với|balance factor| &gt; 1), Type là LL, LR, RR hoặc RL. Luôn kèm theo chuỗi&quot; Rotation&quot; ở cuối.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4
10 5 15 2
1
```
**Output:**
```text
Unbalanced at node 5: LL Rotation
```


## Hint
Không có
