# [DSA2M_13] MÔ PHỎNG CẤP PHÁT VÀ GIẢI PHÓNG ĐƠN GIẢN

- **Internal ID:** `6523`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 81

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng quảnlý bộ nhớ động đơn giản sử dụng danh sách liên kết đơn (DSLK) cho các khối trống.Tổng bộ nhớ có kích thước ban đầu cố định.<br />DSLK: Mỗi nút lưu địa chỉ bắt đầu và kích thước khối trống, sắp xếp theo địa chỉtăng dần.<br />Cấp phát (A size): Tìm khối trống đầu tiên đủ lớn (First Fit), cấp phát từ đầukhối đó, cập nhật DSLK (tách hoặc xóa nút). Nếu không đủ, thông báo thất bại.<br />Giải phóng (D address size): Chèn khối (address, size) vào DSLK theo đúng thứ tựđịa chỉ. Sau khi chèn, hợp nhất với các khối trống kề cạnh (nếu có).<br />Sau mỗi thao tác, in ra trạng thái hiện tại của DSLK các khối trống.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case):</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng đầu tiên chứa một số nguyên dương TotalMemorySize (1 &lt;= TotalMemorySize &lt;= 1000).</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng tiếp theo chứa một số nguyên dương NumOperations (1 &lt;= NumOperations &lt;= 100).</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">NumOperations dòng tiếp theo, mỗi dòng mô tả mộtthao tác: A size (1 &lt;= size &lt;= TotalMemorySize), D address size (0 &lt;=address &lt; TotalMemorySize, 1 &lt;= size &lt;= TotalMemorySize - address). Giảđịnh các yêu cầu giải phóng là hợp lệ (khối tại địa chỉ và kích thước đó thực sựđã được cấp phát trước đó).</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau mỗi thao tác, in ra một dòng biểu diễn trạng thái hiện tại của danh sách các khối trống. Mỗi khối trống được biểu diễn dưới dạng (địa_chỉ,kích_thước). Các khối được in theo thứ tự địa chỉ tăng dần, cách nhau bởi dấucách. Nếu danh sách các khối trống rỗng, in ra một dòng trống. Nếu một yêu cầucấp phát thất bại, in ra dòng &quot;Allocation failed&quot; trên một dòngriêng, và sau đó in trạng thái danh sách khối trống trên dòng tiếp theo.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
100
4
A 30
A 20
D 0 30
D 30 20
```
**Output:**
```text
(30,70)
(50,50)
(0,30) (50,50)
(0,100)
```


## Hint
Không có
