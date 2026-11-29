# [KT_MN001] Đếm số kí tự nhìn thấy trong mã nguồn

- **Internal ID:** `4980`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** cp
- **AC / Submissions:** 72 / 228

---

## Đề bài
<p>Chương trình viết bằng $C++$  muốn chạy được trên máy tính phải trải qua quá trình biên dịch mã nguồn thành mã máy.</p><p>Mã nguồn $C++$ là các file có định dạng $.cpp$ cấu thành từcác kí tự trong bảng mã ASCII.</p><p>Cho một file mã nguồn C++ có tên là $main.cpp$. Hãy viết chương trình đếm số lượng kí tự nhìn thấy được trong file đó.</p>

## Input
<p>File mã nguồn $main.cpp$</p>

## Output
<p>Số lượng kí tự nhìn thấy trong file $main.cpp$</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
main(){
}
```
**Output:**
```text
8
```

### Ví dụ 2
**Input:**
```text
#include <iostream>
main(){
    std::cout << "Hello";
}
```
**Output:**
```text
45
```


## Hint
Không có
