# [CON8_11] BIẾN ĐỔI SỐ NGUYÊN TỐ

- **Internal ID:** `5700`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** QUEUE
- **AC / Submissions:** 57 / 89

---

## Đề bài
<p>Cho cặp số S và T là các số nguyên tố có 4 chữ số (Ví dụ S = 1033, T = 8197 là các số nguyêntố có 4 chữ số). Hãy viết chương trình tìm cách dịch chuyển S thành T thỏa mãn đồng thời nhữngđiều kiện dưới đây:</p><p>a) Mỗi phép dịch chuyển chỉ được phép thay đổi một chữ số của số ở bước trước đó (ví dụnếu S=1033 thì phép dịch chuyển S thành 1733 là hợp lệ);</p><p>b) Số nhận được cũng là một số nguyên tố có 4 chữ số (ví dụ nếu S=1033 thì phép dịchchuyển S thành 1833 là không hợp lệ, và S dịch chuyển thành 1733 là hợp lệ);</p><p>c) Số các bước dịch chuyển là ít nhất.</p><p>Ví dụ số các phép dịch chuyển ít nhất để S = 1033 thành T = 8179 là 6 bao gồm cácphép dịch chuyển như sau:</p><p>8179 &lt;- 8779 &lt;- 3779 &lt;- 3739 &lt;- 3733 &lt;- 1733 &lt;- 1033.</p>

## Input
<p>- Dòng đầu tiên đưa vào số lượng test T (T≤100)</p><p>- Những dòng kế tiếp mỗi dòng đưa vào một test. Mỗi test là một bộ đôi S, T.</p>

## Output
<p>-Đưa ra kết quả mỗi test theo từng dòng.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
1033 8179
1033 8779
```
**Output:**
```text
6
5
```


## Hint
Không có
