# [DSA1H_1] TÍNH STOCK SPAN

- **Internal ID:** `6538`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Cho chuỗi giá cổ phiếu hàng ngày. Tính &quot;span&quot; cho mỗi ngày i. Span ngày i là số ngày liên tiếp trước đó (bao gồm cả ngày i) mà giá nhỏ hơn hoặc bằng giá ngày i.<br />Ví dụ: Giá [100, 80, 60, 70, 60, 75, 85] -&gt; Span [1, 1, 1, 2, 1, 4, 6].<br />Chương trình nhận chuỗi giá, in chuỗi span.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một số nguyên dương N (số ngày, 1 &lt;= N &lt;= 10000). Dòng tiếp theo chứa N số nguyên không âm, cách nhau bởi dấu cách, là giá cổ phiếu (0 &lt;= giá &lt;=1000).</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất N số nguyên, cách nhau bởi dấu cách, là giá trị span tương ứng cho mỗi ngày.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
7
100 80 60 70 60 75 85
```
**Output:**
```text
1 1 1 2 1 4 6
```


## Hint
Không có
