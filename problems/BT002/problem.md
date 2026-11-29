# [BT002] Đường đi trong ma trận

- **Internal ID:** `5651`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** Algorithms
- **AC / Submissions:** 195 / 317

---

## Đề bài
<p>Cho một bảng $A$ gồm các số nguyên dương với kích thước $MxN$ ($M$ dòng và $N$ cột với 0&lt;$M, N$≤100). Từ ô (i, j) có thể di chuyển đến một trong 4 ô: ô bên trái (i-1, j), ô bên phải (i+1, j), ô bên trên(i, j-1) hoặc ô bên dưới (i, j+1) thuộc ma trận. Giá trị của đường đi được tính bằng tổng giá trị của các ô trên đường đi đó. Hãy xác định giá trị đường đi nhỏ nhất từ ô $( x_1, y_1 )$ đến ô $( x_2, y_2 )$ với 0&lt;$x_1, x_2$≤M và 0&lt;$y_1, y_2$≤N.<br /></p>

## Input
<p style="margin-left: 0cm;">- Số lượng testcase $t$ ($t$≥1).</p><p>- Với mỗi testcase, nhập vào 2 số nguyên dương $M, N$ và bảng số $A$ với MxN phần tửkhông âm và hai cặp số ($x_1$, $y_1$) đến ô ($x_2$, $y_2$). Mỗi số cách nhau bởi ít nhất một dấu cách.</p>

## Output
<p>- Mỗi dòng tương ứng với một testcase ghi tổng giá trị nhỏ nhất tìm được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
3 3
1 2 1
4 1 3
5 2 4
1 1 3 3
1 5
8 8 8 2 6 
1 5 1 1
```
**Output:**
```text
10
32
```


## Hint
Không có
