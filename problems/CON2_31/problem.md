# [CON2_31] TỪ ĐIỂN

- **Internal ID:** `5748`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** CTDL
- **AC / Submissions:** 183 / 521

---

## Đề bài
<p>Cho tập từ ghi trong trừ điển dic[] và một bảng hai chiều A[M][N] các ký tự. Hãy tạo nên tất</p><p>cả các từ có mặt trong từ điển dic[] bằng cách nối các ký tự kề nhau trong mảng A[][]. Chú ý,</p><p>phép nối các ký tự kề nhau trong mảng A[][] được thực hiện theo 8 hướng nhưng không có</p><p>phần tử A[i][j] nào được lặp lại. Ví dụ với từ điển dic[] ={ “GEEKS”, “FOR”, “QIUZ”, “GO”}</p><p>và mảng A[][] dưới đây sẽ cho ta kết quả: “GEEKS”, “QUIZ”</p><p><br /></p><p><img alt="Capture.PNG" src="/public/upload/8e19e65e31.png" width="201" height="145" /><br /></p>

## Input
<p>Input:</p><ul><li>Dòng đầu tiên đưa vào số lượng bộ test T.</li><li>Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test gồm hai phần: phần thứ nhất đưa vào ba số K, M, N tương ứng với số từ của từ điển dic[], số hàng và số cột của ma trận ký tự A[M][N]; dòng tiếp theo đưa vào K từ của từ điển dic[]; dòng cuối cùng đưa vào các phần tử A[i][j].</li><li>T, K, M, N thỏa mãn ràng buộc: 1≤T ≤10; 1≤K≤100; 1≤ M, N ≤3.</li></ul>

## Output
<p>Output:</p><ul><li>Đưa ra theo thứ tự tăng dần các từ có mặt trong từ điển dic[] được tạo ra từ ma trận A[][]. Đưa ra -1 nếu không thể tạo ra từ nào thuộc dic[] từ A[][].</li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 3 3
GEEKS FOR QUIZ GO
G I Z
U E K
Q S E
```
**Output:**
```text
GEEKS QUIZ
```


## Hint
Không có
