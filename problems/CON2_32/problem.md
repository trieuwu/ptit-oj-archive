# [CON2_32] LOẠI BỎ DẤU NGOẶC

- **Internal ID:** `5751`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** CTDL
- **AC / Submissions:** 291 / 471

---

## Đề bài
<p>Cho biểu thức P chỉ chứa các ký tự ‘(’, ‘)’ và các ký tự. Không có phép toán nào trong biểu</p><p>thức P. Nhiệm vụ của bạn là thực hiện ít nhất các phép loại bỏ các ký tự ‘(’, ‘)’ để P trở thành</p><p>biểu thức đúng. Chú ý: một biểu thức chỉ có 1 ký tự chữ (không có dấu ngoặc) hoặc một biểu</p><p>thức rỗng thì không được xem là biểu thức đúng.</p><p>Nếu có nhiều hơn một biểu thức đúng với cùng số phép loại bỏ ít nhất hãy đưa ra tất cả các</p><p>biểu thức đúng theo thứ tự từ điển.</p>

## Input
<p>Input:</p><ul><li>Dòng đầu tiên đưa vào số lượng bộ test T.</li><li>Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test là một biểu thức P được viết trên một dòng.</li><li>T, P thỏa mãn ràng buộc: 1≤T ≤100; 1≤length(P)≤100.</li></ul>

## Output
<p>Output:</p><ul><li>Đưa ra kết quả mỗi test theo từng dòng. Nếu không có đáp án, in ra -1.</li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
()())()
(u)())()
```
**Output:**
```text
(())() ()()()
(u())() (u)()()
```


## Hint
Không có
