# [DSA2M_15] HÀNG ĐỢI ƯU TIÊN ĐƠN GIẢN

- **Internal ID:** `6521`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Cài đặt một hàng đợi ưu tiên (Priority Queue) đơn giảnsử dụng danh sách liên kết đơn (DSLK) được sắp xếp. Mỗi phần tử có giá trị(value) và độ ưu tiên (priority). Số nguyên lớn hơn biểu thị ưu tiên cao hơn.DSLK luôn sắp xếp giảm dần theo độ ưu tiên. Với cùng ưu tiên, tuân theo FIFO.<br />Hỗ trợ 2 thao tác: ENQ value priority (thêm phần tử, chèn đúng vị trí duy trì sắpxếp), DEQ (lấy và loại bỏ phần tử đầu tiên - ưu tiên cao nhất).<br />Sau mỗi thao tác, in ra kết quả hoặc trạng thái.<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số nguyên dương t,cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữliệu (test case): Dòng đầu tiên chứa một số nguyên dương NumOperations (1 &lt;=NumOperations &lt;= 100). NumOperations dòng tiếp theo, mỗi dòng mô tả một thaotác: ENQ value priority (value, priority từ 0 đến 1000), DEQ.<br /></p>

## Output
<p>Với mỗi bộ dữ liệu (test case), sau mỗi thao tác, inra kết quả tương ứng trên một dòng riêng: Nếu là ENQ: In các giá trị (value) củacác phần tử hiện có trong hàng đợi, theo thứ tự từ đầu đến cuối DSLK, cách nhaubởi dấu cách. Nếu là DEQ: Nếu hàng đợi không rỗng, in giá trị (value) của phầntử đã được lấy ra. Nếu hàng đợi rỗng, in chuỗi &quot;Empty&quot;. Nếu sau thaotác ENQ, hàng đợi rỗng, in ra dòng trống.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4
ENQ 10 5
ENQ 20 10
ENQ 30 5
DEQ
```
**Output:**
```text
10
20 10
20 10 30
20
```


## Hint
Không có
