# [DSA7E_6] KIỂM TRA TÍNH ĐỐI XỨNG CỦA ĐỒ THỊ

- **Internal ID:** `6598`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Cho một đồ thị vô hướng gồm N đỉnh và M cạnh. Hãy viết chương trình kiểm tra xem đồ thị này có tính đối xứng hay không. Một đồ thị được coi là đối xứng nếu ma trận kề của nó là một ma trận đối xứng. Vì đây là đồ thị vô hướng, ma trận kề sẽ luôn đối xứng. Tuy nhiên, bài tập này muốn bạn kiểm tra một tính chất khác: liệu có một phép đổi nhãn các đỉnh sao cho cấu trúc của đồ thị không thay đổi khi ta đảo ngược thứ tự của các đỉnh (ví dụ, đỉnh 1 thành đỉnh N, đỉnh 2 thành đỉnh N-1, ..., đỉnh i thành đỉnh N-i+1).</span><br /></p>

## Input
<p><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa số lượng testcase t (t≥1).</span></p><p><span style="color: rgb(27, 28, 29);">Với mỗi testcase:</span></p><p><span style="color: rgb(27, 28, 29);">- Dòng đầu tiên chứa hai số nguyên N và M (1≤N≤50, 0≤M≤N×(N−1)/2).</span></p><p><span style="color: rgb(27, 28, 29);">- M dòng tiếp theo, mỗi dòng chứa hai số nguyên u và v (1≤u,v≤N, u=v) biểu thị một cạnh nối giữa đỉnh u và đỉnh v.</span></p>

## Output
<p><span style="color: rgb(27, 28, 29);">Với mỗi testcase, in ra trên một dòng riêng &quot;YES&quot; nếu đồ thị có tính đối xứng theo phép đảo ngược thứ tự đỉnh, và &quot;NO&quot; nếu ngược lại.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
4 2
1 2
3 4
4 2
1 4
2 3

3 3
1 2
2 3
1 3
3 2
1 3
2 3
```
**Output:**
```text
YES
NO
```


## Hint
Không có
