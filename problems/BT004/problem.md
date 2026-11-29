# [BT004] Đường đi nhỏ nhất của quân mã

- **Internal ID:** `5649`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** Algorithms
- **AC / Submissions:** 180 / 305

---

## Đề bài
<p style="margin-left: 0cm; text-align: justify;">Cho bảng số nguyên không âm có kích thước $NxN$ (0&lt;$N$≤100). Tìm giá trị đường đi nhỏnhất của quân mã xuất phát từ vị trí ($x_1$, $y_1$) đến vị trí ($x_2$, $y_2$) với 1≤$x_1$, $x_2$, $y_1$, $y_2$≤$N$ trên bảng số biết rằng:</p><p style="margin-left: 0cm; text-align: justify;">1) Quân mã di chuyển theo luật cờ quốc tế (xem hình minh họa), và</p><p style="margin-left: 0cm; text-align: justify;">2) Giá trị đường đi được tính bằng tổng giá trị của các ô đi qua.</p><p><img alt="image.png" src="/public/upload/b28d9f8c4b.png" width="251" height="251" /><br /></p>

## Input
<p style="margin-left: 0cm;">- Số lượng testcase $t$($t≥1$).</p><p>- Với mỗi testcase, nhập vào số nguyên dương $N$, bảng số kích thước $NxN$ và hai cặp số ($x_1$, $y_1$) và ($x_2$, $y_2$). Mỗi số cách nhau bởi ít nhất một dấu cách.</p>

## Output
<p>- Mỗi dòng tương ứng với một testcase ghi một giá trị đường đi tìm được. Nếu không đến được thì ghi -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
1 　2　　 3　 4　 5
6　 7 　　8　 9 　10
11　12　 13 　14　 15
16 　17 　18 　19 　20
21 　22　 23　 24　 25
1  1  5  5
```
**Output:**
```text
53
```


## Hint
Không có
