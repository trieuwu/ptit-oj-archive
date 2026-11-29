# [DSA7E_3] KIỂM TRA ĐƯỜNG ĐI GIỮA HAI ĐỈNH

- **Internal ID:** `6601`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Cho một đồ thị vô hướng gồm N đỉnh và M cạnh. Các đỉnh được đánh số từ 1 đến N. Cho trước hai đỉnh U và V. Hãy viết chương trình kiểm tra xem có tồn tại đường đi giữa đỉnh U và đỉnh V hay không.</span><br /></p>

## Input
<p><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa số lượng testcase t (t≥1).</span></p><p><span style="color: rgb(27, 28, 29);">Với mỗi testcase:</span></p><p><span style="color: rgb(27, 28, 29);">- Dòng đầu tiên chứa bốn số nguyên N, M,U, V (1≤N≤1000, 0≤M≤N×(N−1)/2, 1≤U,V≤N).</span></p><p><span style="color: rgb(27, 28, 29);">- M dòng tiếp theo, mỗi dòng chứa hai số nguyên u và v (1≤u,v≤N, u=v) biểu thị một cạnh nối giữa đỉnh u và đỉnh v.</span></p>

## Output
<p><span style="color: rgb(27, 28, 29);">Với mỗi testcase, in ra trên một dòng riêng &quot;YES&quot; nếu có đường đi giữa đỉnh U và đỉnh V, và &quot;NO&quot; nếu ngược lại.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
5 3 1 5
1 2
2 3
4 5
5 0 1 5
```
**Output:**
```text
NO
NO
```


## Hint
Không có
