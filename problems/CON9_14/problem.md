# [CON9_14] KIỂM TRA ĐƯỜNG ĐI

- **Internal ID:** `5663`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** GRAPH
- **AC / Submissions:** 672 / 1157

---

## Đề bài
<p>Cho đồ thị vô hướng có N đỉnh và M cạnh. Có Q truy vấn, mỗi truy vấn yêu cầu trả lời câu hỏi giữa 2đỉnh x và y có tồn tại đường đi tới nhau hay không?</p>

## Input
<p>- Dòng đầu tiên là số lượng bộ test T (T ≤ 20).</p><p>- Mỗi test gồm 2 số nguyên N, M (1 ≤ N, M ≤ 1000).</p><p>- M dòng tiếp theo, mỗi dòng gồm 2 số nguyên u, v cho biết có cạnh nối giữa đỉnh u và v.</p><p>- Dòng tiếp là số lượng truy vấn Q (1 ≤ Q ≤ 1000).</p><p>- Q dòng tiếp theo, mỗi dòng gồm 2 số nguyên x và y.</p>

## Output
<p>Với mỗi truy vấn, in ra “YES” nếu có đường đi từ x tới y, in ra “NO” nếu ngược lại.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 5
1 2
2 3
3 4
1 4
5 6
2
1 5
2 4
```
**Output:**
```text
NO
YES
```


## Hint
Không có
