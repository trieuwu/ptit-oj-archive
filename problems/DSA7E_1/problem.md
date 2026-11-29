# [DSA7E_1] TÌM ĐƯỜNG ĐI NGẮN NHẤT TRONG ĐỒ THỊ VÔ HƯỚNG

- **Internal ID:** `6603`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Cho một đồ thị vô hướng gồm N đỉnh và M cạnh. Các đỉnh được đánh số từ 1 đến N. Cho trước một đỉnh xuất phát S và một đỉnh đích T. Hãy tìm độ dài đường đi ngắn nhất (tính theo số cạnh) từ đỉnh S đến đỉnh T. Nếu không có đường đi giữa S và T, hãy in ra -1.</span><br /></p>

## Input
<p><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa số lượng testcase t (t≥1).</span></p><p><span style="color: rgb(27, 28, 29);">Với mỗi testcase:</span></p><p><span style="color: rgb(27, 28, 29);">- Dòng đầu tiên chứa bốn số nguyên N, M, S, T (1≤N≤1000, 0≤M≤N×(N−1)/2, 1≤S,T≤N).</span></p><p><span style="color: rgb(27, 28, 29);">- M dòng tiếp theo, mỗi dòng chứa hai số nguyên u và v (1≤u,v≤N, u=v) biểu thị một cạnh nối giữa đỉnh u và đỉnh v.</span></p>

## Output
<p><span style="color: rgb(27, 28, 29);">Với mỗi testcase, in ra trên một dòng riêng độ dài đường đi ngắn nhất từ đỉnh S đến đỉnh T. Nếu không có đường đi, in ra -1.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
5 4 1 5
1 2
1 3
2 4
3 5
3 1 1 3
1 2
```
**Output:**
```text
2
-1
```


## Hint
Không có
