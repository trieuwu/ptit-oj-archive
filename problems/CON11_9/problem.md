# [CON11_9] KIỂM TRA NODE LÁ

- **Internal ID:** `5677`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** CTDL
- **AC / Submissions:** 386 / 534

---

## Đề bài
<p>Cho cây nhị phân, nhiệm vụ của bạn là kiểm tra xem tất cả các node lá của cây có cùng một mức hay không? Ví dụ với cây dưới đây sẽ cho ta kết quả là Yes.<br /></p><p><img alt="image.png" src="/public/upload/c6707262b2.png" width="410" height="217" /><br /></p>

## Input
<p>Dòng đầu tiên đưa vào số lượng test T.</p><p>Những dòng tiếp theo đưa vào các bộ test. Mỗi bộ test gồm 2 dòng: dòng đầu tiên đưa vào số N là số lượng cạnh của cây; dòng tiếp theo đưa vào N bộ ba (u, v, x), trong đó là node cha, v là node con, x= R nếu v là con phải, x=L nếu v là con trái; u, v, x</p><p>được viết cách nhau một vài khoảng trống.</p><p>T, N, u, v, thỏa mãn ràng buộc: 1≤T≤100; 1≤N≤10^3; 1≤u, v≤10^4;</p>

## Output
<p>Đưa ra kết quả mỗi test theo từng dòng.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2 
2
1 2 R 1 3 L
4
10 20 L 10 30 R 20 40 L 20 60 R
```
**Output:**
```text
1
0
```


## Hint
Không có
