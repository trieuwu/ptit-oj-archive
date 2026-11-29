# [CON8_15] DI CHUYỂN TRONG MA TRẬN

- **Internal ID:** `5703`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** QUEUE
- **AC / Submissions:** 295 / 509

---

## Đề bài
<p>Cho ma trận hai chiều $A$ với kích thước $M$ x $N$. Nhiệm vụ của bạn hãy tìm số bước đi ít nhất dịch chuyển từ vị trí $A[1][1]$đến vị trí $A[M][N]$. Biết mỗi bước đi từ ô $A[i][j]$, ta chỉ được phép dịch chuyển đến vị trí $A[i][j+A[i][j]]$ hoặcvị trí $A[i+A[i][j]][j]$ bên trong ma trận.</p>

## Input
<p>- Dòng đầu tiên đưa vào số lượng test $T$.</p><p>- Dòng tiếp theo đưa vào các bộ test. Mỗi bộ test gồm hai phần: phần thứ nhất là hai số $M, N$; phần thứ hai là các phần tử của ma trận $A[][]$; các số được viết cách nhau một vài khoảng trống.</p><p>- $T, M, N, A[i][j]$ thỏa mãn ràng buộc: $1≤T≤100$; $1≤M, N, A[i][j]$≤$10^3$.</p><p>.</p>

## Output
<p>-Đưa ra kết quả mỗi test theo từng dòng. In ra -1 nếu không tìm được đáp án.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 3
2 1 2
1 1 1
1 1 1
```
**Output:**
```text
2
```


## Hint
Không có
