# [DSA4H_4] BÀI TOÁN CÁI TÚI 0/1 (ĐỆ QUY CÓ NHỚ)

- **Internal ID:** `6568`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 3 / 10

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Giải bài toán Cái túi (0/1 Knapsack) bằng hàm đệ quy kết hợp kỹ thuật có nhớ (memoization). Cho túi sức chứa W, N vật phẩm (wi, vi). Tìm tổng giá trị lớn nhất của tập con vật phẩm có tổng trọng lượng &lt;= W. Hàm đệ quy Solve (index, remaining_weight): max giá trị sử dụng vật phẩm từ index đến N-1 với remaining_weight. Các lựa chọn: không chọn vật phẩm index, hoặc chọn (nếu wi &lt;= remaining_weight). Sử dụng bảng memo để lưu kết quả các lời gọi đệ quy.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa hai số nguyên dương, cách nhau bởi dấu cách: N (số lượng vật phẩm, 1 &lt;= N &lt;=100) và W (sức chứa tối đa của túi, 1 &lt;= W &lt;= 100). N dòng tiếp theo, mỗi dòng chứa hai số nguyên dương, cách nhau bởi dấu cách: wi (trọng lượng vật phẩm i) và vi (giá trị vật phẩm i). 1 &lt;= wi, vi &lt;= 100.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất giá trị nguyên là tổng giá trị lớn nhất có thể bỏ vào túi.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 50
10 60
20 100
30 120
```
**Output:**
```text
220
```


## Hint
Không có
