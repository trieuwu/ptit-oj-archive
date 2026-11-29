# [DSA7E_5] ĐẾM SỐ ĐƯỜNG ĐI ĐỘ DÀI K TỪ MỘT ĐỈNH

- **Internal ID:** `6599`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 5

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Cho một đồ thị vô hướng gồm N đỉnh và M cạnh. Các đỉnh được đánh số từ 1 đến N. Cho trước một đỉnh xuất phát S và một số nguyên dương K. Hãy viết chương trình đếm số lượng đường đi có độ dài đúng bằng K xuất phát từ đỉnh S. Lưu ý rằng các đỉnh và cạnh trên đường đi có thể được lặp lại.</span><br /></p>

## Input
<p><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa số lượng testcase t (t≥1).</span></p><p><span style="color: rgb(27, 28, 29);">Với mỗi testcase:</span></p><p><span style="color: rgb(27, 28, 29);">- Dòng đầu tiên chứa bốn số nguyên N, M, S, K (1≤N≤50, 0≤M≤N×(N−1)/2, 1≤S≤N, 1≤K≤10).</span></p><p><span style="color: rgb(27, 28, 29);">- M dòng tiếp theo, mỗi dòng chứa hai số nguyên u và v (1≤u, v≤N, u=v) biểu thị một cạnh nối giữa đỉnh u và đỉnh v.</span></p>

## Output
<p><span style="color: rgb(27, 28, 29);">Với mỗi testcase, in ra trên một dòng riêng số lượng đường đi có độ dài đúng bằng K xuất phát từ đỉnh S.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 2 1 2
1 2
2 3

1
2 1 1 3
1 2
```
**Output:**
```text
2
0
```


## Hint
Không có
