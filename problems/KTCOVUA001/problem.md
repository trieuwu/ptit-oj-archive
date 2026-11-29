# [KTCOVUA001] Mã đi tuần

- **Internal ID:** `4964`
- **Time Limit:** 60000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kĩ thuật lập trình
- **AC / Submissions:** 195 / 381

---

## Đề bài
<p>Bàn cờ vua kích thước $n⨯n$, các dòng và cột được đánh số từ $1$ đến $n (1≤n≤15)$. Trên bàn cờ, quân mã đặt ở ô $(x,y) (1≤x,y≤n)$.Hãy đếm số lượng các ô cờ khác nhau mà quân mã có thể đi qua sau $k$bước di chuyển.</p><p>Ví dụ: Trong bàn cờ vua 8x8 $(n=8)$ và số bước di chuyển $k=1$. Tuỳ thuộc vào vị trí quân mã thì có số lượng ô cờ có thể đến (đánh dấu x) khác nhau.</p><p>Quân mã tại vị trí $(1, 1)$, số ô bằng $3$. Quân mã tại vị trí $(8, 5)$, số ô là $5$.</p><p><img alt="Untitled.png" src="/public/upload/4648bb29e0.png" width="359" height="371" /><br /></p>

## Input
<p>- Số lượng testcase $t(t≥1)$.</p><p>- Với mỗi testcase, nhập vào bộ các số nguyên dương theo trật tự $n,k,x$ và $y$.</p>

## Output
<p>- Mỗi dòng tương ứng với một testcase ghi số các ô tìm được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
8 1 1 1
10 2 3 3
```
**Output:**
```text
3
28
```


## Hint
Không có
