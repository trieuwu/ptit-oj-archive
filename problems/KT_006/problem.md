# [KT_006] Biểu diễn số

- **Internal ID:** `4993`
- **Time Limit:** 10000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Cơ bản
- **AC / Submissions:** 153 / 190

---

## Đề bài
<p>Cho số nguyên không âm $n (0&lt;n≤500)$ và số tự nhiên $m$ lớn hơn 1 $(1&lt;m≤20)$. Hãy viết chương trình đếm số cách biểu diễn $n$ thành tổng của các số luỹ thừa của $m$, không tính hoán vị.</p><p>Ví dụ:</p><p>$n=4$, $m=2$ có 4 cách biểu diễn là:</p><p>$4 = 2^2$</p><p>$4 = 2^1+2^1$</p><p>$4 = 2^1+2^0+2^0$</p><p>$4 = 2^0+2^0+2^0+2^0$</p><p>$n=10$, $m=3$ có 5 cách biểu diễn là:</p><p>$10 = 3^2+3^0$</p><p>$10 =3^1+3^1+3^1+3^0$</p><p>$10 =3^1+3^1+3^0+3^0+3^0+3^0$</p><p>$10 =3^1+3^0+3^0+3^0+3^0+3^0+3^0+3^0$</p><p>$10 =3^0+3^0+3^0+3^0+3^0+3^0+3^0+3^0+3^0+3^0$</p>

## Input
<p><span style="color: rgb(51, 51, 51);">-Số lượng testcase t (0&lt;t&lt;$10^3$).</span></p><p>- Với mỗi testcase, nhập vào số nguyên dương $n$ và số tự nhiên $m$ thoả mãn điều kiện $0&lt;n≤500$ và $1&lt;m≤20$.</p>

## Output
<p>Mỗi dòng tương ứng một testcase, cho biết số cách tìm được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
5
4 2
10 3
10 5
27 9
500 10
```
**Output:**
```text
4
5
3
4
156
```


## Hint
Không có
