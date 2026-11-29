# [CON8_02] CẤU TRÚC DỮ LIỆU HÀNG ĐỢI 2

- **Internal ID:** `5712`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** QUEUE
- **AC / Submissions:** 326 / 433

---

## Đề bài
<p>Yêu cầu bạn xây dựng một queue với các truy vấn sau đây:</p><p>“PUSH x”: Thêm phần tử x vào cuối của queue (0 ≤ x ≤ 1000).</p><p>“PRINTFRONT”: In ra phần tử đầu tiên của queue. Nếu queue rỗng, in ra “NONE”.</p><p>“POP”: Xóa phần tử ở đầu của queue. Nếu queue rỗng, không làm gì cả.</p>

## Input
<p>- Dòng đầu tiên là số lượng truy vấn Q (Q ≤ 100000).</p><p>- Mỗi truy vấn có dạng như trên.</p>

## Output
<p>-Với mỗi truy vấn “PRINT”, hãy in ra phần tử đầu tiên của queue. Nếu queue rỗng, in ra “NONE”.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
9
PUSH 1
PUSH 2
POP
PRINTFRONT
PUSH 3
PRINTFRONT
POP
POP
PRINTFRONT
```
**Output:**
```text
2
2
NONE
```


## Hint
Không có
