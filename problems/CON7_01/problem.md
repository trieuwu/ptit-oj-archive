# [CON7_01] Ngăn xếp 1

- **Internal ID:** `5810`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** STACK
- **AC / Submissions:** 243 / 868

---

## Đề bài
<p>Cho một ngăn xếp các số nguyên. Các thao tác gồm 3 lệnh: push, pop và show. Trong đó thaotác push kèm theo một giá trị cần thêm (không quá 1000). Hãy viết chương trình ghi ra kết quảcủa các lệnh show.</p>

## Input
<p>Gồm nhiều dòng, mỗi dòng chứa một lệnh push, pop hoặc show. Input đảm bảo số lượngphần tử trong stack khi nhiều nhất cũng không vượt quá 200.</p>

## Output
<p>Ghi ra màn hình các phần tử đang có trong stack theo thứ tự lưu trữ mỗi khi gặp lệnhshow. Các số viết cách nhau đúng một khoảng trống. Nếu trong stack không còn gì thì in ra dòng“empty”</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
push 3
push 5
show
push 7
show
pop
pop
show
```
**Output:**
```text
3 5
3 5 7
3
```


## Hint
Không có
