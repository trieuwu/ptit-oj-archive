# [DSA3E_21] CÂY NHỊ PHÂN ĐẦY ĐỦ

- **Internal ID:** `6665`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 46 / 391

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Viết hàm kiểm tra xem cây nhị phân có phải là cây nhị phân đầy đủ (Full Binary Tree) hay không. Cây đầy đủ: mỗi nút có đúng 0 hoặc đúng 2 con. Không có nút chỉ có 1 con.<br />Cây biểu diễn bằng mảng duyệt mức, -1 là null. Nút con của index i là 2i+1 và 2i+2 trong mảng.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case):</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng đầu tiên chứa một số nguyên không âm N, là tổng số giá trị trong mảng biểu diễn cây (0 &lt;= N &lt;= 200).</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng tiếp theo chứa N số nguyên, cách nhau bởi dấu cách, là các giá trị của các nút (bao gồm -1 cho null). Giá trị nút hợp lệ(không phải -1) nằm trong khoảng từ 0 đến 1000.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất &quot;YES&quot; nếu cây là cây nhị phân đầy đủ, ngược lại in ra &quot;NO&quot;. Cây rỗng được coi là đầy đủ.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
7
1 2 3 -1 -1 4 5
```
**Output:**
```text
YES
```


## Hint
Không có
