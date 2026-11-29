# [DSA4H_6] GIẢI SUDOKU 9X9

- **Internal ID:** `6567`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Viết chương trình sử dụng hàm đệ quy và kỹ thuật quay lui (backtracking) để giải một bài toán Sudoku 9x9. Điền số 1-9 vào ô trống (0) sao cho mỗi hàng, cột, và khối 3x3 chứa đủ số 1-9 không lặp lại. Tìm một giải pháp hợp lệ. Giả định đầu vào hợp lệ và có giải pháp.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): 9 dòng tiếp theo, mỗi dòng chứa 9 số nguyên (0-9, cách nhau dấu cách), biểu diễn bảng Sudoku. 0 là ô trống.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra 9 dòng, mỗi dòng chứa 9 số nguyên (1-9, cách nhau dấu cách), biểu diễn bảng Sudoku đã được giải.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 3 0 0 7 0 0 0 0
6 0 0 1 9 5 0 0 0
0 9 8 0 0 0 0 6 0
8 0 0 0 6 0 0 0 3
4 0 0 8 0 3 0 0 1
7 0 0 0 2 0 0 0 6
0 6 0 0 0 0 2 8 0
0 0 0 4 1 9 0 0 5
0 0 0 0 8 0 0 7 9
```
**Output:**
```text
5 3 4 6 7 8 9 1 2
6 7 2 1 9 5 3 4 8
1 9 8 3 4 2 5 6 7
8 5 9 7 6 1 4 2 3
4 2 6 8 5 3 7 9 1
7 1 3 9 2 4 8 5 6
9 6 1 5 3 7 2 8 4
2 8 7 4 1 9 6 3 5
3 4 5 2 8 6 1 7 9
```


## Hint
Không có
