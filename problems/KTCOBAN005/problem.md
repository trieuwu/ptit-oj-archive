# [KTCOBAN005] Hàm mũ số lớn

- **Internal ID:** `4971`
- **Time Limit:** 10000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kĩ thuật lập trình
- **AC / Submissions:** 336 / 730

---

## Đề bài
<p>Cho hai số nguyên a và b (1≤a, b≤$10^{100}$). Hãy tính kết quả x =$ a^b$ chia lấy dư cho MOD, với MOD=$10^9$+7.</p>

## Input
<p>Số lượng testcase t (t≥1). Với mỗi testcase, nhập vào hai số nguyên dương a và b.</p>

## Output
<p>Mỗi dòng tương ứng với một testcase ghi kết quả tìm được.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
2 3
```
**Output:**
```text
8
```


## Hint
<p>Sử dụng công thức lấy MOD đối với MOD nguyên tố và công thức tính MOD:</p><p></p><p><b>1) a^b MOD m = (a MOD m)^(b MOD (m-1)) MOD m</b></p><p><b>2) abcde MOD m = (a MOD m)*10 + (bcde MOD m)<br /></b></p>
