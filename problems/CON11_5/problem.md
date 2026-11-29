# [CON11_5] DUYỆT CÂY 3

- **Internal ID:** `5675`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** CTDL
- **AC / Submissions:** 413 / 593

---

## Đề bài
<p>Cho cây nhị phân, nhiệm vụ của bạn là duyệt cây theo Level-order. Phép duyệt level-order trên cây là phép thăm node theo từng mức của cây. Ví dụ với cây dưới đây sẽ cho ta kết quả của phép duyệt level-order: 20 8 22 4 12 10 14.<br /></p><p><img alt="image.png" src="/public/upload/2817a2b428.png" width="570" height="273" /><br /></p>

## Input
<p>Dòng đầu tiên đưa vào số lượng test T.</p><p>Những dòng tiếp theo đưa vào các bộ test. Mỗi bộ test gồm 2 dòng: dòng đầu tiên đưa vào số N là số lượng cạnh của cây; dòng tiếp theo đưa vào N bộ ba (u, v, x), trong đó</p><p>u là node cha, v là node con, x= R nếu v là con phải, x=L nếu v là con trái; u, v, x được viết cách nhau một vài khoảng trống.</p><p>T, N, u, v, thỏa mãn ràng buộc: 1≤T≤100; 1≤N≤10^3; 1≤u,v&lt;10^4</p>

## Output
<p><span style="color: rgb(51, 51, 51);">Đưa ra kết quả phép duyệt level-order theo từng dòng.</span></p>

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
1 3 2
10 20 30 40 60
```


## Hint
Không có
