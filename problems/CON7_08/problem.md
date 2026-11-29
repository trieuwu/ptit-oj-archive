# [CON7_08] Biểu thức tương đương

- **Internal ID:** `5789`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** STACK
- **AC / Submissions:** 336 / 503

---

## Đề bài
<p>Cho biểu thức đúng P chỉ bao gồm các phép toán +, -, các toán hạng cùng với các ký tự ‘(’, ‘)’.</p><p>Hãy bỏ tất cả các ký tự ‘(’, ‘)’ trong P để nhận được biểu thức tương đương. Ví dụ với P = a –(b + c) ta có kết quả P = a – b – c .</p>

## Input
<p>- Dòng đầu tiên đưa vào số lượng bộ test T;</p><p>- Những dòng tiếp theo mỗi dòng đưa vào một bộ test. Mỗi bộ test là một biểu thức P được viết trên một dòng.</p><p>- T, P thỏa mãn ràng buộc: 1≤T≤100; 1≤length(P)≤10$^3$</p>

## Output
<p>- Đưa ra kết quả mỗi test theo từng dòng.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
a–(b+c)
a-(b-c-(d+e))-f
```
**Output:**
```text
a-b-c
a-b+c+d+e-f
```


## Hint
Không có
