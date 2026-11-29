# [DSA5M_14] Tính khoảng cách Levenshtein (Edit Distance)

- **Internal ID:** `6627`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p>Khoảng cách Levenshtein giữa hai chuỗi là số phép biến đổi (chèn, xóa, thay thế) tối thiểu cần thiết để biến đổi chuỗi này thành chuỗi kia. Hãy viết chương trình tính khoảng cách Levenshtein giữa hai chuỗi cho trước.<br /></p>

## Input
<p>Dòng đầu tiên: Chứa số nguyên T (1 &lt;= T &lt;= 100), là số lượng bộ testcase.</p><p>Với mỗi bộ testcase:</p><p>*Dòng đầu tiên: Chứa chuỗi thứ nhất, `s1`. Độ dài của `s1` không quá 1000.</p><p>*Dòng thứ hai: Chứa chuỗi thứ hai, `s2`. Độ dài của `s2` không quá 1000.</p>

## Output
<p>Với mỗi bộ testcase, in ra khoảng cách Levenshtein giữa `s1` và `s2`.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
kitten
sitting
intention
execution
```
**Output:**
```text
3
5
```


## Hint
Không có
