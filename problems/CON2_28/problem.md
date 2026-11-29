# [CON2_28] TỔ HỢP SỐ CÓ TỔNG BẰNG X

- **Internal ID:** `5747`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** CTDL
- **AC / Submissions:** 293 / 892

---

## Đề bài
<p>Cho mảng A[] gồm N số nguyên dương phân biệt và số X. Nhiệm vụ của bạn là tìm phép tổ</p><p>hợp các số trong mảng A[] có tổng bằng X. Các số trong mảng A[] có thể được sử dụng nhiều</p><p>lần. Mỗi tổ hợp các số của mảng A[] được in ra theo thứ tự không giảm các số. Ví dụ với A[]</p><p>= {2, 4, 6, 8}, X = 8 ta có các tổ hợp các số như sau:</p><p>[2, 2, 2, 2], [2, 2, 4], [2, 6], [4, 4], [8].</p>

## Input
<p>Input:</p><ul><li>Dòng đầu tiên đưa vào số lượng bộ test T.</li><li>Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test gồm hai phần: phần thứ nhất là hai số N và X; dòng tiếp theo đưa vào N số của mmảng A[]; các số được viết cách nhau một vài khoảng trống.</li><li>T, N, X, A[i] thỏa mãn ràng buộc: 1≤T ≤10; 1≤X, A[i]≤100. N ≤ 20.</li></ul>

## Output
<p>Output:</p><ul><li>Đưa ra kết quả mỗi test theo từng dòng. Mỗi đường tổ hợp được bao bởi cặp kýtự [, ]. Đưa ra -1 nếu không có tổ hợp nào thỏa mãn yêu cầu bài toán.</li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 8
2 4 6 8
```
**Output:**
```text
[2 2 2 2] [2 2 4] [2 6] [4 4] [8]
```


## Hint
Không có
