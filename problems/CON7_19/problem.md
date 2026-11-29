# [CON7_19] Biểu thức tăng giảm

- **Internal ID:** `5788`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** STACK
- **AC / Submissions:** 309 / 386

---

## Đề bài
<p>Cho dãy ký tự S chỉ bao gồm các ký tự I hoặc D. Ký tự I được hiểu là tăng (Increasing) ký tự Dđược hiểu là giảm (Decreasing). Sử dụng các số từ 1 đến 9, hãy đưa ra số nhỏ nhất được đoánnhận từ S. Chú ý, các số không được phép lặp lại. Dưới đây là một số ví dụ mẫu:</p><p>- A[] = “I” : số tăng nhỏ nhất là 12.</p><p>- A[] = “D” : số giảm nhỏ nhất là 21</p><p>- A[] =”DD” : số giảm nhỏ nhất là 321</p><p>- A[] = “DDIDDIID”: số thỏa mãn 321654798</p>

## Input
<ul><li>Dòng đầu tiên đưa vào số lượng bộ test T.</li><li>Những dòng kế tiếp đưa vào T bộ test. Mỗi bộ test là một xâu S</li><li>T, S thỏa mãn ràng buộc: 1≤ T ≤100; 1≤ length(S) ≤8;</li></ul>

## Output
<ul><li>Đưa ra kết quả mỗi test theo từng dòng.<br /></li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
4
I
D
DD
DDIDDIID
```
**Output:**
```text
12
21
321
321654798
```


## Hint
Không có
