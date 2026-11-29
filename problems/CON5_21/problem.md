# [CON5_21] TỔNG BẰNG K

- **Internal ID:** `5721`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** CTDL
- **AC / Submissions:** 302 / 372

---

## Đề bài
<p>Cho một mảng A[] gồm N số nguyên và số K. Tính số cách lấy tổng các phần tử của A[] để bằng K. Phép lấy lặp các phần tử hoặc sắp đặt lại các phần tử được chấp thuận. Ví dụ với mảng A[] = {1, 5, 6}, K = 7 ta có 6 cách sau:</p><p>7 = 1 + 1 + 1+1 + 1 + 1+1 (lặp số 1 7 lần)</p><p>7 = 1 + 1 + 5 (lặp số 1)</p><p>7 = 1 + 5 + 1 (lặp và sắp đặt lại số 1)</p><p>7 = 1 + 6</p><p>7 = 6 + 1</p>

## Input
<p>Dòng đầu tiên đưa vào số lượng bộ test T.</p><p>Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test gồm hai phần: phần thứ nhất đưavào N và K; dòng tiếp theo đưa vào N số của mảng A[]; các số được viết cách nhau</p><p>một vài khoảng trống.</p><p>T, N, K, A[i] thỏa mãn ràng buộc: 1≤T≤100; 1≤N≤1000; 1≤A[i]≤100.</p>

## Output
<p>Đưa ra kết quả mỗi test theo từng dòng. Khi kết quả quá lớn đưa ra kết quả dướidạng modulo với 109+7</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
3 7
1 5 6
4 14
12 3 1 9
```
**Output:**
```text
6
150
```


## Hint
Không có
