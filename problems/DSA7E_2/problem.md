# [DSA7E_2] ĐẾM SỐ THÀNH PHẦN LIÊN THÔNG TRONG ĐỒ THỊ VÔ HƯỚNG

- **Internal ID:** `6602`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Cho một đồ thị vô hướng gồm N đỉnh và M cạnh. Hãy viết chương trình đếm số lượng thành phần liên thông có trong đồ thị. Hai đỉnh được gọi là liên thông nếu có một đường đi giữa chúng. Một thành phần liên thông là một tập hợp các đỉnh mà mọi cặp đỉnh trong đó đều liên thông với nhau, và không có đỉnh nào trong tập hợp này liên thông với bất kỳ đỉnh nào bên ngoài tập hợp.</span><br /></p>

## Input
<p><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa số lượng testcase t (t≥1).</span></p><p><span style="color: rgb(27, 28, 29);">Với mỗi testcase:</span></p><p><span style="color: rgb(27, 28, 29);">- Dòng đầu tiên chứa hai số nguyên N vàM (1≤N≤1000, 0≤M≤N×(N−1)/2).</span></p><p><span style="color: rgb(27, 28, 29);">- M dòng tiếp theo, mỗi dòng chứa hai số nguyên u và v (1≤u,v≤N, u=v) biểu thị một cạnh nối giữa đỉnh u và đỉnh v.</span></p>

## Output
<p><span style="color: rgb(27, 28, 29);">Với mỗi testcase, in ra trên một dòng riêng số lượng thành phần liên thông trong đồ thị.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
5 2
1 2
3 4
3 0
```
**Output:**
```text
3
3
```


## Hint
Không có
