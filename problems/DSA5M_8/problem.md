# [DSA5M_8] Binary Search

- **Internal ID:** `6633`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 4 / 5

---

## Đề bài
<p>Cho một mảng số nguyên đã được sắp xếp theo thứ tự tăng dần và một giá trị mục tiêu. Yêu cầu đặt ra là tìm chỉ mục (index) của giá trị mục tiêu trong mảng sử dụng thuật toán tìm kiếm nhị phân. Nếu giá trị mục tiêu không tồn tại trong mảng, trả về -1.</p><p>Thuật toán tìm kiếm nhị phân là một thuật toán tìm kiếm hiệu quả cho mảng đã sắp xếp. Nó hoạt động bằng cách liên tục chia đôi khoảng tìm kiếm còn lại trong mảng. So sánh giá trị mục tiêu với phần tử ở giữa khoảng tìm kiếm. Nếu trùng khớp, ta đã tìm thấy mục tiêu. Nếu giá trị mục tiêu nhỏ hơn, ta tiếp tục tìm kiếm ở nửa bên trái. Nếu giá trị mục tiêu lớn hơn, ta tiếp tục tìm kiếm ở nửa bên phải. Quá trình này lặp lại cho đến khi tìm thấy mục tiêu hoặc khoảng tìm kiếm trở nên rỗng.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa một số nguyên N, là kíchthước của mảng. (N sẽ từ 0 đến 1000).</p><p>- Dòng thứ hai: Chứa N số nguyên, cách nhau bởi dấu cách, là các phần tử của mảng đã được sắp xếp tăng dần.</p><p>- Dòng thứ ba: Chứa một số nguyên target, là giá trị mục tiêu cần tìm.</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra chỉ mục (index) của giá trị target trong mảng. Chỉ mục bắt đầu từ 0. Nếu target không tồn tại trong mảng, in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
1 2 3 4 5
3
```
**Output:**
```text
2
```


## Hint
Không có
