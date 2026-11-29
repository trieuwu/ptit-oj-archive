# [SCTDLTree009] Tổng đường đi 2

- **Internal ID:** `5823`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** SCTDL
- **AC / Submissions:** 11 / 195

---

## Đề bài
<p>Cho của một cây nhị phân và một số nguyên , trả vềtất cả các đường dẫn từ gốc đến lá trong đó tổng các giá trị nút trong đường dẫnbằng . Mỗi đường dẫn phải được trả về dưới dạng danh sách các giá trị nút,không phải tham chiếu nút.roottargetSumtargetSum. Đường dẫn từ gốc đến lá là mộtcon đường bắt đầu từ gốc và kết thúc tại bất kỳ nút lá nào. Một chiếc lá là mộtnút không có con.<br /></p><p><img alt="image.png" src="/public/upload/636e4d99f7.png" width="653" height="464" /><br /></p>

## Input
<p style="margin-left: 0cm;">- Số lượng testcaset(t≥1).</p><p>- Mỗi testcase nhập vào một mảng biểu diễn cây nhịphân trong đó -1 biểu thị nút cha không có nút lá.</p>

## Output
<p>Với mỗi test in ra kết quả tìm được, nếu ko tìm đc in ra 0<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
13
5 4 8 11 null 13 4 7 2 null null null 1
```
**Output:**
```text
[5,4,11,2][5,8,4,5]
```


## Hint
Không có
