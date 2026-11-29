# [CON6_5] Hợp và giao mảng chưa sắp xếp

- **Internal ID:** `5766`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** CTDL
- **AC / Submissions:** 54 / 395

---

## Đề bài
<p>Cho mảng A[] gồm n phần tử, mảng B[] gồm m phần tử khác nhau. Các phần tử của mảng A[] và B[] chưa được sắp xếp. Hãy tìm mảng hợp và giao được sắp giữa A[] và B[]. Ví dụ với A[] = {7, 1, 5, 2, 3, 6}, B[]={3, 8, 6, 20, 7} ta có mảng hợp Union = {1, 2, 3, 5, 6, 7, 8, 20}, mảng giao Intersection = {3, 6}.<br /></p>

## Input
<p><span style="color: rgb(51, 51, 51);">Dòng đầu tiên đưa vào số lượng bộ test T.</span></p><p><span style="color: rgb(51, 51, 51);">Những dòng kế tiếp đưa vào T bộ test. Mỗi bộ test gồm ba dòng: dòng đầu tiên đưa vào n, m là số phần tử của mảng A[] và B[]; dòng tiếp theo là n số A [i] của mảng A [];dòng tiếp theo là m số B[i] của mảng B[]; các số được viết cách nhau một vài khoảng trống.</span></p><p><span style="color: rgb(51, 51, 51);">T, n, m, A[i], B[i] thỏa mãn ràng buộc: 1≤ T ≤100; 1≤ n, m, A[i], B[i] ≤10$^5$.</span><br /></p>

## Output
<p>Đưa ra kết quả mỗi test theo từng dòng.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
6 5
7 1 5 2 3 6
3 8 6 20 7
```
**Output:**
```text
1 2 3 5 6 7 8 20
2 6
```


## Hint
Không có
