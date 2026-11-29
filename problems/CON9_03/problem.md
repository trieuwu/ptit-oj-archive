# [CON9_03] CHUYỂN MA TRẬN KỀ SANG DANH SÁCH KỀ

- **Internal ID:** `5673`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** QUEUE
- **AC / Submissions:** 486 / 891

---

## Đề bài
<p>Ma trận kề A của một đồ thị vô hướng là một ma trận chỉ có các số 0 hoặc 1 trong đó A[i][j] = 1 có ýnghĩa là đỉnh i kề với đỉnh j (chỉ số tính từ 1).</p><p>Danh sách kề thì liệt kê các đỉnh kề với đỉnh đó theo thứ tự tăng dần.</p><p>Hãy chuyển biểu diễn đồ thị từ dạng ma trận kề sang dạng danh sách kề.</p>

## Input
<p>- Dòng đầu tiên chứa số nguyên n – số đỉnh của đồ thị (1 &lt; n ≤ 1000). n dòng tiếp theo, mỗi dòngcó n số nguyên có giá trị 0 và 1 mô tả ma trận kề của đồ thị.</p>

## Output
<p>- Gồm n dòng, dòng thứ i chứa các số nguyên là đỉnh có nối với đỉnh i và được sắp xếp tăng dần.</p><p>- Dữ liệu đảm bảo mỗi đỉnh có kết nối với ít nhất 1 đỉnh khác.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3
0 1 1
1 0 1
1 1 0
```
**Output:**
```text
2 3
1 3
1 2
```


## Hint
Không có
