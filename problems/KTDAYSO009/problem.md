# [KTDAYSO009] Chênh lệch lớn nhất giữa 0 và 1 trong dãy nhị phân

- **Internal ID:** `4934`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kỹ thuật lập trình
- **AC / Submissions:** 171 / 273

---

## Đề bài
<p style="margin-left: 0in; text-align: justify;">Cho một dãy nhị phân N phần tử B={b1, b2, …, bN}. Hãy chênh lệch tối đa của bít 0 và bít 1 (hiệu số giữa số bít 0 và số bít 1 là lớn nhất) trong các dãy con của dãy. Trong trường hợp không có bít 0 nào thì ghi kết quả là -1.</p><p>Ví dụ:B = &quot;11000010001&quot; thì kết quả ra là: 6 vì dãy con từ chỉ số 2 đến chỉ số 9 (“00001000”), có 7 bít 0 và chỉ có 1 bít 1 nên hiệu số = 6.</p>

## Input
<p style="margin-left: 0in;"><span style="color: rgb(51, 51, 51);">-Số lượng testcase t (0&lt;t&lt;$10^3$).</span></p><p>- Với mỗi testcase, nhập vào dãy nhị phân B.</p>

## Output
<p>- Mỗi dòng tương ứng một testcase, cho biết giá trị tìm được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
11000010001
11111
```
**Output:**
```text
6
-1
```


## Hint
Không có
