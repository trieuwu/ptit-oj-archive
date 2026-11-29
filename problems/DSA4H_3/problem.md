# [DSA4H_3] PHẦN TỬ LỚN THỨ K (QUICKSELECT ĐỆ QUY)

- **Internal ID:** `6569`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 4 / 5

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Viết chương trình thực hiện thuật toán tìm kiếm chọn lọc nhanh (QuickSelect) đệ quy để tìmgiá trị của phần tử lớn thứ K trong một mảng số nguyên. QuickSelect: Chọn chốt (pivot), phân hoạch mảng con quanh chốt, so sánh vị trí chốt với vị trí cần tìm của phần tử lớn thứ K (chỉ số N-K trong mảng tăng dần 0-indexed). Nếu đúng, trả về chốt. Nếu không, đệ quy trên phần mảng con phù hợp. K luôn hợp lệ (1 &lt;= K&lt;= N).</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa hai số nguyên, cách nhau bởi dấu cách: N (kích thước mảng, 1 &lt;= N &lt;= 1000) và K (thứ tự của phần tử lớn cần tìm, 1 &lt;= K &lt;= N). Dòng tiếp theo chứa N số nguyên, cách nhau bởi dấu cách, là các phần tử của mảng (-1000 &lt;= phần tử&lt;= 1000).</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất giá trị nguyên của phần tử lớn thứ K trong mảng.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 2
10 4 20 5 15
```
**Output:**
```text
15
```


## Hint
Không có
