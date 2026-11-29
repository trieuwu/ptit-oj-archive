# [KTCOBAN201] Mật khẩu hợp lệ

- **Internal ID:** `1758`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** cp
- **AC / Submissions:** 693 / 3064

---

## Đề bài
<p>Một mật khẩu hợp lệ nếu thỏa mãn những điều kiện sau:</p><ul><li>Có ít nhất $8$ kí tự</li><li>Có ít nhất một chữ in hoa</li><li>Có ít nhất một chữ in thường</li><li>Có ít nhất một số</li><li>Có ít nhất một kí tự đặc biệt<span style="color: rgba(38, 38, 38, 0.75);">! @ # $ % ^ & * ( ) - +</span></li><li><span style="color: rgba(38, 38, 38, 0.75);">Hai kí tự cạnh nhau không giống nhau</span></li></ul><p>Hãy viết chương trình kiểm tra mật khẩu đã cho.</p>

## Input
<p>Mỗi dòng là một mật khẩu</p>

## Output
<p>Tương ứng với mỗi dòng, in ra VALID nếu mật khẩu hợp lệ và INVALID nếu không hợp lệ</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
123456
```
**Output:**
```text
INVALID
```

### Ví dụ 2
**Input:**
```text
CP2021@ktdl
CP2022@ktdl
```
**Output:**
```text
VALID
INVALID
```


## Hint
Không có
