# [KTKT001] Xâu nhị phân

- **Internal ID:** `4911`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** CTDL
- **AC / Submissions:** 178 / 280

---

## Đề bài
<p style="margin-left: 0cm; text-align: justify;">Giả sử các xâu nhị phânnphần tử được viết theo thứ tự từ điển theo vòngtròn (xâu toàn 1 liền kề với xâu toàn 0). Cho xâu nhị phânXvới số phần tử lànvà một số tự nhiênK, trong đó 0&lt;n≤50 và 0≤K≤2$^n$-2. Hãy viết chương trình tìm xâu nhị phânYsao cho có đúngKxâu nhị phân nằm giữaXvàY(không tínhXvàY).</p><p style="margin-left: 0cm; text-align: justify;">Vídụ:</p><p style="margin-left: 0cm; text-align: justify;">n=2,K=1,X= 01-&gt;Y=11(nằm giữa X và Y có 1 xâu là: 10)</p><p>n=3,K=4,X=101-&gt;Y= 010(nằm giữa X và Y có 4 xâu là: 110, 111,000 và 001)</p>

## Input
<p>- Số lượng testcase t (t≥1).</p><p>- Mỗi testcase gồm 02 dòng, dòng đầu ghi 2 số n, K cách nhau bởi ít nhất 1 dấu cách và dòng 2 ghi xâu nhị phân X.<br /></p>

## Output
<p>- Mỗi dòng tương ứng với một testcase ghi xâu nhị phânnphần tửYtìm được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
3 5
010
10 1000
1010101010
```
**Output:**
```text
000
1010010011
```


## Hint
Không có
