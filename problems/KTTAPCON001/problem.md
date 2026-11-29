# [KTTAPCON001] Tập con

- **Internal ID:** `4865`
- **Time Limit:** 5000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Câu 2
- **AC / Submissions:** 233 / 440

---

## Đề bài
<p style="text-align: justify;">Cho một mảng số nguyên $I$ gồm $n$ phần tử.</p><p style="text-align: justify;">Trả lại kết quả tổng tất cả các tập con có thể tạo thành từ mảng trên.</p><p style="text-align: justify;">Chú ý: Mảng $I$ có thể chứa các phần tử giống nhau, và kết quả trả lại không tính hoán vị.</p>

## Input
<p style="text-align: justify;">- Dòng đầu tiên là số testcase $t$ (0&lt;t&lt;$10^3$)</p><p style="text-align: justify;">- Các dòng tiếp theo ứng với mỗi testcase, số đầu tiên là $n$, theo sau là $n$ phần tử của mảng</p>

## Output
<p style="text-align: justify;">- $t$ dòng</p><p>- Ứng với mỗi dòng, số đầu tiên là số lượng các tập con có thể tạo thành, theo sau là tập con dài nhất và có tổng các phần tử là lớn nhất được sắp xếp tăng dần theo định dạng $[i_1, i_2, i_3, ...]$</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
3 1 2 2
2 1 0
```
**Output:**
```text
5 [1, 2, 2]
3 [0, 1]
```


## Hint
<p>Giải thích ví dụ:</p><p>5 tập con là : [1] [2] [1,2] [2,2] [1,2,2]</p><p>3 tập con là : [1] [0] [1,0]</p>
