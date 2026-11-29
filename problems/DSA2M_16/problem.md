# [DSA2M_16] LỊCH SỬ GIAO DỊCH NGÂN HÀNG

- **Internal ID:** `6514`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 7 / 9

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Mô phỏng việc quản lý lịch sử giao dịch cho một tài khoản ngân hàng sử dụng cấu trúc dữ liệu danh sách liên kết đơn (DSLK). Mỗi giao dịch sẽ là một nút trong DSLK. Mỗi giao dịch cần lưu trữ các thông tin: Ngày (số nguyên), Số tiền (số nguyên), Loại giao dịch (chuỗi). Danh sách liên kết đơn của các giao dịch cho một tài khoản phải được duy trì sao cho giao dịch mới nhất luôn nằm ở đầu danh sách. Khi một giao dịch mới xảy ra, nó sẽ được thêm vào đầu DSLK (prepend). Chương trình sẽ nhận vào một chuỗi các thao tác thêm giao dịch và sau đó in ra toàn bộ lịch sử giao dịch của tài khoản theo thứ tự từ giao dịch mới nhất đến cũ nhất.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case):</span></p><ul><li><p>Dòng đầu tiên chứa một số nguyên không âm NumTransactions, là tổng số giao dịch cần thêm vào lịch sử (0 &lt;= NumTransactions &lt;= 100).</p></li><li><p>NumTransactions dòng tiếp theo, mỗi dòng mô tả một giao dịch cần thêm, có định dạng: Date Amount Type. Date: Số nguyên dương (1 &lt;= Date &lt;= 1000). Amount: Số nguyên nằm trong khoảng [-10000, 10000]. Type: Chuỗi không chứa dấu cách, độ dài không quá 20 ký tự. Các giao dịch được cung cấp theo thứ tự thời gian tăng dần của Date.</p></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), sau khi đã thêm tất cả các giao dịch, in ra toàn bộ lịch sử giao dịch của tài khoản. Mỗi giao dịch được in trên một dòng riêng, có định dạng: [Date] [Amount] [Type]. Các giao dịch phải được in theo thứ tự từ giao dịch mới nhất (ở đầu DSLK) đến giao dịch cũ nhất (ở cuối DSLK).</span></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3
101 1000 Deposit
102 -200 Withdrawal
103 500 Transfer
```
**Output:**
```text
103 500 Transfer
102 -200 Withdrawal
101 1000 Deposit
```


## Hint
Không có
