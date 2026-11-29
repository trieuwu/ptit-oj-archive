# [DSA2M_5] PHẦN TỬ NHỎ NHẤT KẾ TIẾP BÊN PHẢI

- **Internal ID:** `6529`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Cho một mảng các số nguyên, với mỗi phần tử tại vị trí</span><span style="color: rgb(26, 28, 30);">i</span><span style="color: rgb(26, 28, 30);">, hãy tìm phần tử đầu tiên ở bên phải nó (tức là tại vị trí</span><span style="color: rgb(26, 28, 30);">j &gt; i</span><span style="color: rgb(26, 28, 30);">) mà có giá trị nhỏ hơn giá trị của phần tử tại</span><span style="color: rgb(26, 28, 30);">i</span><span style="color: rgb(26, 28, 30);">. Nếu không tồn tại phần tử nào như vậy ở bên phải, kết quả cho phần tử tại</span><span style="color: rgb(26, 28, 30);">i</span><span style="color: rgb(26, 28, 30);">là -1.</span></p><p><span style="color: rgb(26, 28, 30);">Sử dụng cấu trúc dữ liệu ngăn xếp (Stack) để giải quyết bài toán này một cách hiệu quả (thường là trong thời gian O(N), với N là kích thước mảng).</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trìnhsẽ đọc một số nguyên dương</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết số lượng bộ dữ liệu (test case) cầnxử lý.</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (test case):</span></p><ul><li><span style="color: rgb(26, 28, 30);">Dòng đầu tiên chứa một số nguyên dương</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">, là kích thước của mảng (1 &lt;= N &lt;= 1000).</span></li><li><span style="color: rgb(26, 28, 30);">Dòng tiếp theo chứa</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">số nguyên, cách nhau bởi dấu cách, là các phần tử của mảng. Các phần tử có giá trị nằm trong khoảng từ 0 đến 1000.</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">số nguyên, cách nhau bởi dấu cách, là kết quả tương ứng cho từng phần tử trong mảng gốc (phần tử nhỏ nhất kế tiếp bên phải, hoặc -1 nếu không có), theo đúng thứ tự xuất hiện trong mảng gốc.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
4 5 2 10 8
```
**Output:**
```text
2 2 -1 8 -1
```


## Hint
Không có
