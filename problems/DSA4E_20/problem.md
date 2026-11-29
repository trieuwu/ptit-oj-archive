# [DSA4E_20] LIỆT KÊ TỔ HỢP

- **Internal ID:** `6573`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 4 / 4

---

## Đề bài
<p>Yêu cầu: Viết một chương trình sử dụng hàm đệ quy (có thể kết hợp kỹ thuật quay lui - backtracking) để liệt kê tất cả các tổ hợp chập K của một tập hợp gồm N số nguyên dương. Tổ hợp chập K là tập con K phần tử không quan trọng thứ tự.<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa hai số nguyên dương, cách nhau bởi dấu cách: N (số phần tử của tập hợp, 1 &lt;= N &lt;= 20) và K (số phần tử trong mỗi tổ hợp, 0 &lt;= K &lt;= N). Dòng tiếp theo chứa N số nguyên dương, cách nhau bởi dấu cách, là các phần tử của tập hợp (1 &lt;= phần tử &lt;= 100). Các phần tử trong tập hợp là phân biệt.<br /></p>

## Output
<p>Với mỗi bộ dữ liệu (test case), in ra trên các dòng riêng biệt tất cả các tổ hợp chập K của tập hợp đầu vào. Mỗi tổ hợp in trên một dòng. Các phần tử trong một tổ hợp in theo thứ tự tăng dần, cách nhau bởi dấu cách. Các tổ hợp in theo thứ tự bảng chữ cái tăng dần (so sánh từng phần tử từ trái sang phải).<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 2
1 2 3
```
**Output:**
```text
1 2
1 3
2 3
```


## Hint
Không có
