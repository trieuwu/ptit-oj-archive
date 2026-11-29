# [DSA4M_39] Giải bài toán Coin Change bằng hàm đệ quy có nhớ

- **Internal ID:** `6553`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 4

---

## Đề bài
<p>Cho một mảng các đồng xu với các mệnh giá khác nhau<span style="color: rgb(24, 128, 56);">coins</span>và một số nguyên dương<span style="color: rgb(24, 128, 56);">amount</span>đại diện cho tổng số tiền. Tìm số lượng cách tối thiểu để tạo ra số tiền chính xác bằng<span style="color: rgb(24, 128, 56);">amount</span>chỉ sử dụng các đồng xu trong<span style="color: rgb(24, 128, 56);">coins</span>. Bạn có thể sử dụng mỗi loại đồng xu nhiều lần tùy ý.<br /></p>

## Input
<ul><li>Dòng đầu tiên: Một số nguyên<span style="color: rgb(24, 128, 56);">t</span>cho biếtsố lượng test case (t &gt;= 1).</li><li>Với mỗi test case:<ul><li>Dòng đầu tiên: Hai số nguyên<span style="color: rgb(24, 128, 56);">N</span>và<span style="color: rgb(24, 128, 56);">M</span>, cách nhau bởi dấu cách.<span style="color: rgb(24, 128, 56);">N</span>là số lượng các loại đồng xu khác nhau (1&lt;= N &lt;= 100), và<span style="color: rgb(24, 128, 56);">M</span>là số tiền cần đổi (1 &lt;= M&lt;= 10000).</li><li>Dòng tiếp theo:<span style="color: rgb(24, 128, 56);">N</span>số nguyên dương, cách nhau bởi dấu cách, biểu thị mệnh giá của các đồng xu.</li></ul></li></ul>

## Output
<p>Với mỗi test case, in ra một dòng duy nhất chứa số lượng đồng xu tối thiểu cần thiết để tạo ra số tiền<span style="color: rgb(24, 128, 56);">M</span>. Nếu không có cách nào để tạo ra số tiền<span style="color: rgb(24, 128, 56);">M</span>, in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
3 11
1 2 5
3 3
2 4 6
```
**Output:**
```text
3
-1
```


## Hint
Không có
