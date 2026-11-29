# [KTCOBAN019] Biến đổi số

- **Internal ID:** `4938`
- **Time Limit:** 10000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Cơ bản
- **AC / Submissions:** 370 / 635

---

## Đề bài
<p>Cho số nguyên không âm $N$ (với $N≤10^9$). Từ một số, người ta có thể thực hiện một chuỗi các bước biến đổi, trong đó, mỗi bước có thể chọn một trong các phép biến đổi sau:</p><p>1)Giảm $N$ đi 1</p><p>2)Chia cho 2 nếu $N$ chia hết cho 2</p><p>3)Chia cho 3 nếu $N$ chia hết cho 3</p><p>4)Lấy căn bậc 2 nếu $N$ là số chính phương</p><p>Hãy tìm số bước tối thiểu để biến đổi số $N$ về 0.</p><p>Ví dụ: $N$=10: Số bước tối thiểu là 4</p><p>Bước 1- Giảm $N$ đi 1: 10-1=9</p><p>Bước 2- Chia 3: 9:3=3 hoặc Lấy căn bậc 2</p><p>Bước 3-Chia 3: 3:3=1</p><p>Bước 4- Giảm $N$ đi 1: 1-1=0</p>

## Input
<p><span style="color: rgb(51, 51, 51);">-Số lượng testcase t (0&lt;t&lt;$10^3$).</span></p><p>- Với mỗi testcase, mỗi dòng chứa số nguyên $N$, trong đó $1≤N≤10^9$.</p>

## Output
<p>Mỗi dòng tương ứng với một testcase ghi kết quả tìm được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
5
1
10
32
85
111
```
**Output:**
```text
1
4
5
7
6
```


## Hint
Không có
