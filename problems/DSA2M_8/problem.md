# [DSA2M_8] LEVEL ORDER TRAVERSAL

- **Internal ID:** `6527`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 10

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Viết chương trình thực hiện duyệt một cây nhị phân theo thứ tự mức (LevelOrder Traversal). Sử dụng cấu trúc dữ liệu hàng đợi (Queue) để quản lý các nút cần thăm.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầutiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu(test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầutiên chứa một số nguyên không âm N, là tổng số giá trị trong mảng biểu diễn cây(0 &lt;= N &lt;= 200). Dòng tiếp theo chứa N số nguyên, cách nhau bởi dấu cách,là các giá trị của các nút trong cây theo thứ tự mức, bao gồm cả các giá trị -1cho nút null. Giá trị của các nút hợp lệ (không phải -1) nằm trong khoảng từ 0đến 1000.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất các giá trị của các núthợp lệ(không phải -1) theo thứ tự duyệt mức, cách nhau bởi dấu cách. Nếu cây rỗng (N=0), hoặc nếu nút gốc là -1 (mặc dù theo định nghĩa mảng đầu vào N=0 mới là cây rỗng), in ra một dòng trống (chỉ có ký tự xuống dòng).</span><br /></p>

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
1
2 3
4 5
```


## Hint
Không có
