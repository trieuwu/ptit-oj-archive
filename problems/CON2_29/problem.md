# [CON2_29] DI CHUYỂN TRONG MA TRẬN

- **Internal ID:** `5749`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** CTDL
- **AC / Submissions:** 322 / 467

---

## Đề bài
<p>Cho ma trận A[M][N]. Nhiệm vụ của bạn là đưa ra tất cả các đường đi từ phần tử A[0][0] đến</p><p>phần tử A[M-1][N-1]. Bạn chỉ được phép dịch chuyển xuống dưới hoặc sang phải phần tử liền</p><p>kề với vị trí hiện tạ</p>

## Input
<p>Input:</p><ul><li>Dòng đầu tiên đưa vào số lượng bộ test T.</li><li>Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test gồm hai phần: phần thứ nhất là hai số M, N tương ứng với số hàng và số cột của ma trận; dòng tiếp theo đưa vào các phần tử của ma trận A[][]; các số được viết cách nhau một vài khoảng trống.</li><li>T, M, N, A[i][j] thỏa mãn ràng buộc: 1≤T ≤10; 1≤M, N, A[i][j]≤100.</li></ul>

## Output
<p>Output:</p><ul><li>Đưa ra số cách di chuyển của mỗi test theo từng dòng.</li><li>Giải thích test 1: Có 3 cách di chuyển là [1 4 5 6], [1 2 5 6] và [1 2 3 6].</li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
2 3
1 2 3
4 5 6
2 2
1 2
3 4
```
**Output:**
```text
3 
2
```


## Hint
Không có
