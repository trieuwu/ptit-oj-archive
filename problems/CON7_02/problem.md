# [CON7_02] Ngăn xếp 2

- **Internal ID:** `5811`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** STACK
- **AC / Submissions:** 349 / 478

---

## Đề bài
<p>Yêu cầu bạn xây dựng một stack với các truy vấn sau đây:</p><p>“PUSH x”: Thêm phần tử x vào stack (0 ≤ x ≤ 1000).</p><p>“PRINT”: In ra phần tử đầu tiên của stack. Nếu stack rỗng, in ra “NONE”.</p><p>“POP”: Xóa phần tử đầu tiên của stack. Nếu stack rỗng, không làm gì cả.</p>

## Input
<p>- Dòng đầu tiên là số lượng truy vấn Q (Q ≤ 100000).</p><p>- Mỗi truy vấn có dạng như trên.</p>

## Output
<p>- Với mỗi truy vấn “PRINT”, hãy in ra phần tử đầu tiên của stack. Nếu stack rỗng, in ra “NONE”.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
9
PUSH 1
PUSH 2
POP
PRINT
PUSH 3
PRINT
POP
POP
PRINT
```
**Output:**
```text
1
3
NONE
```


## Hint
Không có
