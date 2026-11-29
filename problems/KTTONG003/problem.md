# [KTTONG003] Đường đi có tổng lớn nhất

- **Internal ID:** `4853`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kĩ thuật lập trình, PA, Batch 20-45
- **AC / Submissions:** 367 / 735

---

## Đề bài
<p>Cho một bảng A kích thước  m×n (m dòng, n cột), trên đó ghi các số nguyên aij​ với 1≤m, n≤100. Một người xuất phát tại ô nào đó của cột 1, cần sang cột n (tại ô nào cũng được).</p><p>Quy tắc đi: Từ ô (i, j) chỉ được quyền sang một trong 3 ô (i, j+1); (i−1, j+1); (i+1, j+1). Hãy tìm một đường đi sao cho tổng tất cả các số trên đường đi đó là lớn nhất.</p>

## Input
<p>-Số lượng testcase t (t≥1).</p><p>-Với mỗi testcase:</p><p>Dòng đầu ghi hai số  m,n là số hàng và số cột của bảng;</p><p>m dòng tiếp theo, dòng thứ i ghi n số trên hàng i của bảng theo đúng thứ tự từ trái qua phải.</p>

## Output
<p>Mỗi dòng tương ứng với một testcase ghi tổng lớn nhất tìm được.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
2 2
1 3
2 2
5 7
9 -2 6 2 1 3 4
0 -1 6 7 1 3 3
8 -2 8 2 5 3 2
1 -1 6 2 1 6 1
7 -2 6 2 1 3 7
```
**Output:**
```text
5
41
```


## Hint
<p></p>
