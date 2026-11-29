# [KTGTBT005] Biểu thức sin(x)

- **Internal ID:** `4875`
- **Time Limit:** 60000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Cơ bản, Kĩ thuật lập trình
- **AC / Submissions:** 0 / 262

---

## Đề bài
<p>Với số thực x, tính giá trị hàm sin(x) với độ chính xác $10^{-5}$ theo công thức:<br /></p><p>$\[\large sin(x)=\sum_{k=0}^{n}(-1)^{k}\frac{x^{2k+1}}{(2k+1)!}\, \: \: \: (n\rightarrow \infty )\]$</p><p>Sử dụng số PI =<b><span style="color: rgb(181, 206, 168);">3.14159265358979323846</span></b></p>

## Input
<p>- Số lượng testcase t(t≥1).</p><p>- Với mỗi testcase, nhập vào một số thực x.</p>

## Output
<p>- Mỗi dòng tương ứng với một testcase ghi một giá trị của sin(x) với 6 chữ số sau dấu phẩy.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
5
0
6
45
3
17
```
**Output:**
```text
0.000000
-0.279413
0.850904
0.141120
-0.961398
```


## Hint
Không có
