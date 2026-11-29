# [KTCOBAN015] Tổ hợp k phần tử

- **Internal ID:** `4856`
- **Time Limit:** 5000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kĩ thuật lập trình
- **AC / Submissions:** 298 / 1121

---

## Đề bài
<p>Cho tập hợp $A$gồm $n$phần tử bao gồm các số nguyên dương từ $1$ đến $n$, $A=[1, 2, …,n]$. Tập con gồm $k$phần tử của $A$là tập hợp $k$ số nguyên khác nhau thuộc $A$, không tính hoán vị. Hãy tìm toàn bộ tổ hợp các tập con $k$phần tử theo thứ tự từ điển của tập hợp trên.<br /></p>

## Input
<p>- Số lượng testcase $t(t≥1)$.</p><p>- Với mỗi testcase, nhập vào hai số nguyên dương $n$, $k$ $(1≤k≤n≤10)$.</p>

## Output
<p>- Mỗi testcase có dữ liệu ra theo khuôn dạng sau:</p><p>Dòng 1 ghi tổng số tập con tìm được.</p><p>Các dòng tiếp theo, mỗi dòng lần lượt ghi một tập con $k$phần tử theo trật tự từ điển với khuôn dạng: $[x_1,x_2,…, x_k]$ với $x_1, x_2, … x_k$ là các phần tử thuộc tập con.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
2 1
3 2
```
**Output:**
```text
2
[1]
[2]
3
[1 2]
[1 3]
[2 3]
```


## Hint
Không có
