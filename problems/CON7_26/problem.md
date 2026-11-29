# [CON7_26] Nhịp chứng khoán

- **Internal ID:** `5814`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** STACK
- **AC / Submissions:** 18 / 814

---

## Đề bài
<p>Bạn là một nhà đầu tư chứng khoán nổi tiếng. Nhiệm vụ hàng ngày của bạn là tính nhịp tăng</p><p>giảm của phiên chứng khoán trong N ngày để có thể bắt kịp thị trường. Nhịp chứng khoán của</p><p>ngày thứ i được định nghĩa là số ngày liên tiếp từ ngày thứ i trở về mà giá chứng khoán bé hơn</p><p>hoặc bằng với giá chứng khoán của ngày i.</p>

## Input
<p>- Dòng đầu tiên gồm 1 số nguyên N (1 ≤ N ≤ 105) là số ngày.</p><p>- Dòng tiếp theo gồm N số nguyên A1, A2, ..., AN (1 ≤ Ai ≤ 106) là giá chứng khoán của các ngày.</p>

## Output
<p>-In ra N số B1, B2, ..., BN trong đó Bi là nhịp chứng khoán của ngày thứ i.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
7
100 80 60 70 60 75 85
```
**Output:**
```text
1 1 1 2 1 4 6
```


## Hint
Không có
