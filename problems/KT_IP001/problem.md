# [KT_IP001] BÀI TOÁN IP

- **Internal ID:** `4988`
- **Time Limit:** 5000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Câu 2
- **AC / Submissions:** 257 / 416

---

## Đề bài
<p>Một địa chỉ $IPv4$ là đúng nếu các số nguyên tạo thành địa chỉ nằm trong khoảng $[0, 255]$</p><p>Cho một xâu $s$ chứa các số. Tính số lượng địa chỉ $IP$ có thể tạo thành từ xâu đã cho</p>

## Input
<p>Dòng đầu tiên nhập vào số lượng bộ test t (0&lt;t&lt;$10^3$)</p><p>Ứng với mỗi test là một xâu chứa các số.</p>

## Output
<p>ứng với mỗi bộ test mỗi dòng là tổng số lượng các địa chỉ $IP$ đúng</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
25525511135
```
**Output:**
```text
2
```

### Ví dụ 2
**Input:**
```text
1
313129242
```
**Output:**
```text
4
```


## Hint
<p>2 địa chỉ IP đúng là:<br /></p><p>255.255.111.35</p><p>255.255.11.135</p><p>4 địa chỉ IP đúng là:</p><p>3.13.129.242</p><p>3.131.29.242</p><p>31.3.129.242</p><p>31.31.29.242</p>
