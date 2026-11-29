# [DSA7E_64] SƠ ĐỒ BAY THẲNG

- **Internal ID:** `6621`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 5 / 23

---

## Đề bài
<p>Một hãng hàng không có các đường bay thẳng giữa các thành phố. Yêu cầu của bạn là biểu diễn mạng bay này bằng danh sách kề (adjacency list) và sau đó in ra danh sách kề.</p><p>**Thông tin chi tiết:**</p><p>***Các thành phố:** Hà Nội (HAN), TP.HCM (SGN), Đà Nẵng (DAD).</p><p>***Các đường bay thẳng:**</p><p>*HAN nối với SGN</p><p>*HAN nối với DAD</p><p>*SGN nối với DAD</p>

## Input
<p>Dữ liệu vào được cung cấp theo định dạng sau:</p><p>*Dòng đầu tiên chứa hai số nguyên `N` và `M`, lần lượt là số lượng thành phố và số lượng đường bay thẳng.</p><p>*`N` dòng tiếp theo, mỗi dòng là tên của một thành phố.</p><p>*`M` dòng tiếp theo, mỗi dòng chứa hai tên thành phố `U` và `V`, biểu thị có đường bay thẳng giữa `U` và `V`. (Các đường bay là hai chiều).</p>

## Output
<p>In ra danh sách kề của mạng bay. Mỗi dòng bắt đầu bằng tên thành phố, theo sau là dấu hai chấm `:`, và sau đó là danh sách các thành phố mà nó có đường bay thẳng tới, cách nhau bởi dấu phẩy `,` và một khoảng trắng. Các thành phố trong danh sách kề phải được sắp xếp theo thứ tự bảng chữ cái.<br /></p><p>Nếu một thành phố không có đường bay nào (đơn lập), hãy in ra tên thành phố đó và dấu hai chấm, sau đó là một dòng trống.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3 3
HAN
SGN
DAD
HAN SGN
HAN DAD
SGN DAD
```
**Output:**
```text
DAD: HAN, SGN
HAN: DAD, SGN
SGN: DAD, HAN
```


## Hint
Không có
