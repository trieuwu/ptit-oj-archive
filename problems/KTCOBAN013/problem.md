# [KTCOBAN013] Biến đổi dương

- **Internal ID:** `4963`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kĩ thuật lập trình
- **AC / Submissions:** 266 / 460

---

## Đề bài
<p>Cho một dãy số nguyên $A_1​,A_2​, ...,A_N$​. Bạn có thể thực hiện phép biến đổi sau với số lần tùy ý (có thể không thực hiện lần nào):</p><ul><li>Chọn một vị trí $i, i$từ $1$ đến $N$, và đảo dấu $A_i$​ (tức là thay thế $A_i$​ bởi $−A_i$​)</li></ul><p>Hãy cho biết số phép biến đổi ít nhất cần thực hiện, để dãy thu được thỏa mãn tính chất sau:</p><ul><li>Tích của hai phần tử bất kì trong dãy đều là số nguyên dương (nói cách khác, với mỗi cặp $(i,j)$ thỏa mãn $1≤i&lt;j≤N$, ta có $A_i​×A_j​&gt;0$).</li></ul>

## Input
<p>- Số lượng testcase $t(t≥1)$.</p><p>- Với mỗi testcase:</p><ul><li>Dòng đầu tiên gồm số nguyên $N(2≤N≤10000)$ - số phần tử của dãy $A$.</li></ul><ul><li>Dòng thứ hai gồm $N$số nguyên $A_1​,A_2​,...,A_N​ (−1000≤Ai​≤1000)$ của dãy $A$.</li></ul>

## Output
<p>- Mỗi dòng tương ứng với một testcase ghi ra một số nguyên duy nhất là số phép biến đổi ít nhất cần thực hiện. Trong trường hợp không có cách biến đổi, hãy in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3
3
1 2 -3
4
1 2 3 4
5
1 3 9 0 -2
```
**Output:**
```text
1
0
-1
```


## Hint
Không có
