# [KTBISEARCH001] Tìm vị trí số x trong dãy số

- **Internal ID:** `4950`
- **Time Limit:** 10000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kỹ thuật lập trình
- **AC / Submissions:** 224 / 366

---

## Đề bài
<p style="text-align: justify;">Cho hai dãy số nguyên có n và m phần tử là a1​,a2​,…,an​ và b1​,b2​,…,bm​. Trong đó,1≤n,m≤$10^5$ và  0≤∣ai​∣,∣bi​∣≤$10^9$. Giả sử dãy số a1​,a2​,…,an  ​đã được sắp xếp không giảm (tức là a1​≤a2​≤…≤an​).</p><p>Với mỗi chỉ số i  (1≤i≤m)  hãy tìm vị trí xuất hiện đầu tiên của bi​  trong dãy a1,a2​,…,an​.</p>

## Input
<p style="margin-left: 51pt; text-align: justify;">·Dòng đầu ghi hai số nguyên dương n và m;</p><p style="margin-left: 51pt; text-align: justify;">·Dòng thứ hai ghi n số nguyên a1​,a2​, …,an​;</p><p style="margin-left: 51pt; text-align: justify;">·Dòng thứ ba ghi m số nguyên b1,b2, …,bm​.</p><p>Hai số liên tiếp trên một dòng được ghi cách nhau một dấu cách.</p>

## Output
<div class="simditor-table"><br /></div><p>Một dòng duy nhất chứa m số nguyên, trong đó số thứ i(1≤i≤m) là chỉ số j nhỏ nhất mà aj=bi(nếu tồn tại) và là 0 nếu ngược lại. Hai số liên tiếp được ghi cách nhau một dấu cách<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
7 5
1 2 3 4 4 6 7
3 1 5 4 8
```
**Output:**
```text
3 1 0 4 0
```


## Hint
Không có
