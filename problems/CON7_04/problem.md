# [CON7_04] Kiểm tra dãy ngoặc đúng

- **Internal ID:** `5812`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** STACK
- **AC / Submissions:** 234 / 1283

---

## Đề bài
<p>Cho một xâu chỉ gồm các kí tự ‘(‘, ‘)’, ‘[‘, ‘]’, ‘{‘, ‘}’. Một dãy ngoặc đúng được định nghĩa nhưsau:</p><p>- Xâu rỗng là 1 dãy ngoặc đúng.</p><p>- Nếu A là 1 dãy ngoặc đúng thì (A), [A], {A} là 1 dãy ngoặc đúng.</p><p>- Nếu A và B là 2 dãy ngoặc đúng thì AB là 1 dãy ngoặc đúng.</p><p>Cho một xâu S. Nhiệm vụ của bạn là xác định xâu S có là dãy ngoặc đúng hay không?</p>

## Input
<p>- Dòng đầu tiên là số lượng bộ test T (T ≤ 20).</p><p>- Mỗi test gồm 1 xâu S có độ dài không vượt quá 100 000.</p>

## Output
<p>Với mỗi test, in ra “YES” nếu như S là dãy ngoặc đúng, in ra “NO” trong trường hợp ngược lại.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
[()]{}{[()()]()}
[(])
```
**Output:**
```text
YES
NO
```


## Hint
Không có
