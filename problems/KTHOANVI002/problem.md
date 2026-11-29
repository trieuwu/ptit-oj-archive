# [KTHOANVI002] Hoán vị thần kỳ

- **Internal ID:** `4959`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kĩ thuật lập trình
- **AC / Submissions:** 164 / 336

---

## Đề bài
<p>Cho một mảng A gồm N phần tử được đánh số từ 1 đến $N$ và một số tự nhiên $K$ (trong đó, $1≤N≤10^5$, $0≤ K&lt;N$). Gọi một hoán vị của mảng $A$ là mảng $B$. Hãy viết chương trình tìm hoán vị $B$ thỏa mãn điều kiện: Các phần tử ở cùng một vị trí trong cả $A$ và $B$ đều có chênh lệch bằng $K$ ($|A[i]-B[i]|=K$ với mọi $i =1..N$).</p><p>Ví dụ: Cho một mảng gồm 4 phần tử $A=[1,2,3,4],K=2$. Hoán vị $B=[3,4,1,2]$ thỏa mãn điều kiện đề bài vì: Ta có, $B[0]−A[0]=3−1=2$, ở các vị trí khác ta có $A[2]−B[2]=3−1=2$, tương tự với các vị trí còn lại.</p>

## Input
<ul><li>Số lượng testcase t (t≥1).</li><li>Với mỗi testcase, nhập vào một số nguyên dương $N$ là độ dài của mảng và số $K$.</li></ul>

## Output
<p>Mỗi dòng tương ứng với một testcase, ghi hoán vị $B$ tìm được với mỗi phần tử cách nhau ít nhất một dấu cách hoặc ghi -1 nếu không có hoán vị nào thoả mãn.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
3 1
4 2
```
**Output:**
```text
-1
3 4 1 2
```


## Hint
<p></p>
