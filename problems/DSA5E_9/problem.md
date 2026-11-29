# [DSA5E_9] BÀI TOÁN SẮP XẾP BẰNG MERGE SORT

- **Internal ID:** `6648`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong khoa học máy tính, &quot;Chia để trị&quot; (Divide and Conquer) là một trong những kỹ thuật thiết kế thuật toán mạnh mẽ. Merge Sort (Sắp xếp trộn) là một ví dụ điển hình áp dụng kỹ thuật này để sắp xếp một mảng các phần tử.</p><p>Ý tưởng chính của Merge Sort là chia mảng cần sắp xếp thành hai nửa, sắp xếp đệ quy từng nửa, sau đó trộn hai nửa đã sắp xếp lại với nhau để tạo thành một mảng đã sắp xếp hoàn chỉnh.</p><p>Nhiệm vụ của bạn là hiện thực hóa thuật toán Merge Sort. Cụ thể, bạn sẽ được cung cấp một mảng các số nguyên và cần trả về mảng đã được sắp xếp tăng dần.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số nguyên `t`, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (1 &lt;= `t` &lt;= 10).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa một số nguyên `N`, là tổngsố phần tử trong mảng. (0 &lt;= `N` &lt;= 10^5).</p><p>- Dòng thứ hai: Chứa `N` số nguyên, cách nhau bởi dấu cách, biểu thị các phần tử của mảng. Mỗi phần tử `A[i]` sẽ nằm trong khoảng từ -10^9 đến 10^9.</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng các phần tử của mảng đã được sắp xếp tăng dần, cách nhau bởi dấu cách.</p><p>Nếu mảng rỗng (N=0), in ra một dòng trống.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
5
3 1 4 1 5
0
```
**Output:**
```text
1 1 3 4 5
```


## Hint
Không có
