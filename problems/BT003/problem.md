# [BT003] Chia dãy số thành hai phần

- **Internal ID:** `5650`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** Algorithms
- **AC / Submissions:** 122 / 376

---

## Đề bài
<p style="text-align: justify;">Cho một dãy số nguyên dương $A$ với $N$ phần tử (0&lt;$N$&lt;1001) có tổng không vượt quá $10^5$. Hãy chia dãy thành hai nhóm sao cho tích của tổng các phần tử trong hai nhóm là lớn nhất.</p><p style="text-align: justify;">Ví dụ:</p><p style="text-align: justify;">a) Dãy số A với 5 phần tử: 1 2 3 4 5</p><p style="text-align: justify;">Tích lớn nhất của tổng hai nhóm chia được là 56 (Nhóm 1: 1 2 4 và nhóm 2: 3 5)</p><p style="text-align: justify;">b) Dãy số A với 1 phần tử: 3</p><p>Tích lớn nhất của tổng hai nhóm chia được là 0.</p>

## Input
<p style="margin-left: 0cm;">- Số lượng testcase $t$($t≥1$).</p><p>- Với mỗi testcase, nhập vào số nguyên dương $N$ và $N$ số nguyên $A[i]$ ($i=1, …, N$). Mỗi số cách nhau bởi ít nhất một dấu cách.</p>

## Output
<p>- Mỗi dòng tương ứng với một testcase ghi một giá trị tích lớn nhất tìmđược.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
5
1 2 3 4 5
6
2 4 6 8 10 12
```
**Output:**
```text
56
440
```


## Hint
Không có
