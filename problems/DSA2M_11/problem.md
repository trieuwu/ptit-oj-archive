# [DSA2M_11] HỢP NHẤT HAI DANH SÁCH ĐÃ SẮP XẾP

- **Internal ID:** `6525`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Yêu cầu: Cho hai danh sách liên kết đơn chứa các chuỗi (đại diện cho địa chỉ email). Mỗi danh sách đã được sắp xếp theo thứ tự bảng chữ cái (alphabetical order) tăng dần. Hãy viết chương trình hợp nhất (merge) hai danh sách này thành một danh sách liên kết đơn duy nhất, sao cho danh sách kết quả vẫn được sắp xếp theo thứ tự bảng chữ cái tăng dần. Không được sử dụng mảng phụ để lưu trữ toàn bộ dữ liệu rồi sắp xếp lại. Việc hợp nhất phải được thực hiện bằng cách duyệt qua các nút của hai danh sách đầu vào và xây dựng danh sách kếtquả.<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số nguyên dương t,cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case):</p><p>●Dòng đầu tiên chứa một số nguyên không âm N1, là số lượng địa chỉ email trong danh sách thứ nhất (0 &lt;=N1 &lt;= 200). Dòng tiếp theo chứa N1 chuỗi (địa chỉ email), cách nhau bởi dấu cách, là các phần tử của danh sách liên kết thứ nhất. Các chuỗi này đã được sắp xếp theo thứ tự bảng chữ cái tăng dần. Mỗi chuỗi chỉ chứa các ký tự chữ cái thường tiếng Anh (a-z), dấu @ và dấu chấm (.), độ dài mỗi chuỗi không quá 50 ký tự.</p><p>●Dòng tiếp theo chứa một số nguyên không âm N2, là số lượng địa chỉ email trong danh sách thứ hai (0 &lt;=N2 &lt;= 200). Dòng tiếp theo chứa N2 chuỗi (địa chỉ email), cách nhau bởi dấu cách, là các phần tử của danh sách liên kết thứ hai. Các chuỗi này cũng đã được sắp xếp theo thứ tự bảng chữ cái tăng dần. Định dạng chuỗi giống như danh sách thứ nhất.</p>

## Output
<p>Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất các địa chỉ email trong danh sách đã được hợp nhất, cách nhau bởi dấucách. Danh sách kết quả phải được sắp xếp theo thứ tự bảng chữ cái tăng dần. Nếu danh sách kết quả rỗng (cả hai danh sách đầu vào đều rỗng), in ra một dòng trống (chỉ có ký tự xuống dòng).<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
2
alice@example.com charlie@example.com
3
bob@example.com david@example.com zoe@example.com
```
**Output:**
```text
alice@example.com bob@example.com charlie@example.com david@example.com zoe@example.com
```


## Hint
Không có
