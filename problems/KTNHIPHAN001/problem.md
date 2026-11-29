# [KTNHIPHAN001] Đếm dãy nhị phân

- **Internal ID:** `4947`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kĩ thuật lập trình
- **AC / Submissions:** 136 / 597

---

## Đề bài
<p style="text-align: justify;">Xét tập tất cả các dãy số nhị phân có $n$phần tử được sắp xếp theo thứ tự từ điển $A={a[0], …,a[2^n-1]}$. Hãy cho biết có bao nhiêu dãy nhị phân nằm giữa hai dãy nhị phân $n$phần tử $x$và $y$cho trước.</p><p style="text-align: justify;">Ví dụ:</p><p style="text-align: justify;">$n=3  x=000, y=010$: có 01 dãy nằm giữa là $001$</p><p>$n=3  x=100, y=001$: có 02 dãy nằm giữa là: $010, 011$</p>

## Input
<p style="text-align: justify;">- Số lượng testcase $t(t≥1)$.</p><p>- Với mỗi testcase, nhập vào một số nguyên dương $n$với $1 ≤n≤64$ và hai dãy nhị phân $x$và $y$. Trong đó, $n$phần tử nhị phân của mỗi dãy được viết liền nhau, hai dãy viết cách nhau bởi 1 dấu cách.</p>

## Output
<p>- Mỗi dòng tương ứng với một testcase ghi số dãy nhị phân nằm giữa.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
3 000 010
3 100 001
```
**Output:**
```text
1
2
```


## Hint
Không có
