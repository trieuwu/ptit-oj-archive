# [DSA2E_12] TRÒ CHƠI GHẾ NÓNG (HOT POTATO)

- **Internal ID:** `6545`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 4 / 10

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng trò chơi &quot;Ghế nóng&quot; (Hot Potato) dùng Hàng đợi (Queue). N người chơi vòng tròn. Sau K lượt chuyền, người đang giữ khoai bị loại. Lặp đến 1 người.<br />Quy tắc loại: Từ người hiện tại ở đầu queue, đếm K+1 vị trí theo vòng tròn (dequeue và enqueue để di chuyển), loại người ở vị trí đó.</span></p><p><span style="color: rgb(26, 28, 30);">Chương trình nhận N, K, danh sách ID người chơi. Mô phỏng, in người bị loại mỗi vòng, in người cuối cùng thắng.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa hai số nguyên dương: N (số người, 1 &lt;= N &lt;= 20) và K (số lượt chuyền trước loại, 1 &lt;= K &lt;= 100). Dòng tiếp theo chứa N chuỗi ID người chơi (không dấu cách, độ dài 1-20). Thứ tự là vòng tròn ban đầu.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case): Trên mỗi dòng, in &quot;Removed: [ID người chơi bị loại]&quot;. Sau khi 1 người, in &quot;Winner: [ID người chơi chiến thắng]&quot;.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 2
Alice Bob Charlie David Eve
```
**Output:**
```text
Removed: Charlie
Removed: Eve
Removed: Alice
Removed: David
Winner: Bob
```


## Hint
Không có
