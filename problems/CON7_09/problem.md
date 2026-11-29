# [CON7_09] Xóa dầu ngoặc

- **Internal ID:** `5790`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** STACK
- **AC / Submissions:** 226 / 307

---

## Đề bài
<p>Cho biểu thức toán học đúng, bạn cần tìm tất cả các biểu thức đúng có thể bằng cách xóa bỏ cáccặp dấu ngoặc tương ứng với nhau từ biểu thức ban đầu.</p><p>Ví dụ: Cho biểu thức: (2+(2*2)+2) Các biểu thức tìm được:</p><p>(2+2*2+2)</p><p>2+(2*2)+2</p><p>2+2*2+2</p><p>Các biểu thức (2+2*2)+2 và 2+(2*2+2) không được chấp nhận vì không xóa đi các cặp dấungoặc tương ứng với nhau</p>

## Input
<p>- Một dòng chứa biểu thức gồm các số nguyên không âm, các dấu +, -, *, / và dấu ngoặcđơn.</p><p>- Biểu thức không quá 200 kí tự, có chứa ít nhất 1 và không quá 10 cặp dấu ngoặc.</p>

## Output
<p>- In ra tất các các biểu thức khác nhau thỏa mãn đầu bài theo thứ tự từ điển<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
(1+(2*(3+4)))
```
**Output:**
```text
(1+(2*3+4))
(1+2*(3+4))
(1+2*3+4)
1+(2*(3+4))
1+(2*3+4)
1+2*(3+4)
1+2*3+4
```


## Hint
Không có
