# [DSA5M_16] SUDOKU

- **Internal ID:** `6625`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 15 / 22

---

## Đề bài
<p>Cài đặt một giải thuật để giải một ô Sudoku đơn giản. Ô Sudoku được cho là có kích thước 9x9, một số ô được điền sẵn các số từ 1 đến 9, các ô còn lại là trống (được biểu diễn bằng số 0). Nhiệm vụ của bạn là điền các số còn thiếu vào các ô trống sao cho thỏa mãn các quy tắc của Sudoku:</p><p>*Mỗi hàng phải chứa các số từ 1 đến 9, không lặp lại.</p><p>*Mỗi cột phải chứa các số từ 1 đến 9, không lặp lại.</p><p>*Mỗi khối 3x3 (trong tổng số 9 khối) phải chứa các số từ 1 đến 9, không lặp lại.</p>

## Input
<p>Dòng đầu tiên: Chứa 9 dòng, mỗi dòng là một chuỗi 9 chữ số (từ 0 đến 9), biểu diễn một hàng của ô Sudoku. Số 0 biểu thị ô trống.<br /></p>

## Output
<p>Nếu Sudoku có thể giải được, in ra 9 dòng, mỗi dòng là một chuỗi 9 chữ số, biểu diễn ô Sudoku đã giải.</p><p>Nếu Sudoku không có lời giải, in ra -1.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
530070000
600195000
098000060
800060003
400803001
700020006
060000280
000419005
000080079
```
**Output:**
```text
534678912
672195348
198342567
859761423
426853791
713924856
961537284
287419635
345286179
```


## Hint
Không có
