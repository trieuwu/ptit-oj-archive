# [DSA2H_6] LRU CACHE

- **Internal ID:** `6534`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Thiết kế và cài đặt bộ đệm (cache) theo nguyên tắc LRU (Least Recently Used - Ít được truy cập gần đây nhất). Cache có dung lượng tối đa. Lưu trữ cặp khóa-giá trị. Khi đầy và thêm mới, loại bỏ phần tử ít dùng gần đây nhất. Các thao tác get (key) (trả về giá trị, đánh dấu mới dùng) và put(key, value) (thêm/cập nhật, đánh dấu mới dùng, loại bỏ cũ nhất nếu đầy) đều O(1). Cần kết hợp DSLK kép và Hash Map.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa hai số nguyên dương: Capacity (dung lượng max, 1 &lt;= &lt;= 100) và NumOperations (số thao tác, 1 &lt;= &lt;= 1000). NumOperations dòng tiếp theo, mỗi dòng là một lệnh: get key (1 &lt;= key &lt;= 1000), put key value (1 &lt;= key, value &lt;=1000).</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi lệnh get key: In ra giá trị trả về (-1 nếu không tìm thấy, hoặc giá trị). Sau mỗi lệnh put key value: Không in. Kết quả các lệnh get in trên dòng riêng.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
2 7
put 1 1
put 2 2
get 1
put 3 3
get 2
put 4 4
get 1
```
**Output:**
```text
1
-1
-1
```


## Hint
Không có
