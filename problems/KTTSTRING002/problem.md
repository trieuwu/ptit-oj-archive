# [KTTSTRING002] XÂU THỜI GIAN

- **Internal ID:** `4864`
- **Time Limit:** 500 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Câu 1
- **AC / Submissions:** 298 / 797

---

## Đề bài
<p>Cho một xâu thời gian có định dạng là $hh:mm$</p><p>Trong đó, một số thông tin bị giấu đi bởi dấu $?$</p><p>Một xâu thời gian chuẩn thay đổi từ $00:00$ đến $23:59$. Hãy viết chương trình trả lại thời gian lớn nhất có thể tạo được từ xâu đã cho.</p>

## Input
<p>Dòng đầu tiên là số testcase $t$.</p><p>Mỗi dòng sau đó là một xâu thời gian với thông tin bị giấu bởi dấu $?$</p>

## Output
<p>Thời gian lớn nhất có thể tạo được từ xâu đã cho</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
time = "1?:?0"
```
**Output:**
```text
"19:50"
```

### Ví dụ 2
**Input:**
```text
3
time = "0?:3?"
time = "1?:22"
time = "??:?5"
```
**Output:**
```text
"09:39"
"19:22"
"23:55"
```


## Hint
Không có
