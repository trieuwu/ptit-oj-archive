# [DSA7M_8] QUẢN LÝ VẬN CHUYỂN KHO HÀNG (WAREHOUSE LOGISTICS)

- **Internal ID:** `6596`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 3

---

## Đề bài
<p style="margin-left: 0cm;">Một công ty có N kho hàng và một mạng lưới các tuyến đường vận chuyển hàng hóa giữa chúng. Mỗi tuyến đường có một chi phí vận chuyển nhất định. Bạn cần viết chương trình để:</p><ol><li>Tìm đường đi có tổng chi phí vận chuyển thấp nhất từ một kho hàng     nguồn (A) đến một kho hàng đích (B).</li><li>Mô phỏng tình huống một tuyến đường vận chuyển giữa hai kho hàng     (U và V) bị tắc nghẽn (không thể sử dụng). Sau đó, tìm đường đi có tổng     chi phí vận chuyển thấp nhất thay thế từ kho A đến kho B, mà không sử dụng     tuyến đường (U, V) hoặc (V, U).</li></ol>

## Input
<p style="margin-left: 0cm;">Dòng đầu tiên chứa số lượng testcase t (tge1).</p><p style="margin-left: 0cm;">Với mỗi testcase:</p><p style="margin-left: 36pt;">●Dòng đầu tiên chứa bốn số nguyên:<span style="color: rgb(24, 128, 56);">N</span>,<span style="color: rgb(24, 128, 56);">M</span>,<span style="color: rgb(24, 128, 56);">A</span>, và<span style="color: rgb(24, 128, 56);">B</span>, cách nhau bởi dấu cách.<br /></p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">N</span>: Tổng số kho hàng (từ 1 đến 100). Các kho hàng được đánh số từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>.</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">M</span>: Tổng số tuyến đường vận chuyển trực tiếp giữa các kho hàng (từ 0 đến<span style="color: rgb(24, 128, 56);">N * (N - 1) / 2</span>).</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">A</span>: ID của kho hàng nguồn (từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>).</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">B</span>: ID của kho hàng đích (từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>).</p><p style="margin-left: 36pt;">●<span style="color: rgb(24, 128, 56);">M</span>dòng tiếp theo: Mỗi dòng mô tả một tuyến đường vận chuyển trực tiếp giữa hai kho hàng. Dòng này chứa ba số nguyên<span style="color: rgb(24, 128, 56);">u</span>,<span style="color: rgb(24, 128, 56);">v</span>, và<span style="color: rgb(24, 128, 56);">w</span>, cách nhau bởi dấu cách.<br /></p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">u</span>: ID của kho hàng thứ nhất trong tuyến đường (từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>).</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">v</span>: ID của kho hàng thứ hai trong tuyến đường (từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>).</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">w</span>: Chi phí vận chuyển trên tuyến đường này (lớn hơn 0). Các tuyến đường là hai chiều (có thể đi từ<span style="color: rgb(24, 128, 56);">u</span>đến<span style="color: rgb(24, 128, 56);">v</span>và ngược lại với cùng chi phí).</p><p style="margin-left: 36pt;">●Dòng tiếp theo chứa hai số nguyên<span style="color: rgb(24, 128, 56);">U</span>và<span style="color: rgb(24, 128, 56);">V</span>(0leU,VleN−1, UneqV), cách nhau bởi dấu cách, biểu thị tuyến đường trực tiếp bị tắc nghẽn.<br /><br /></p>

## Output
<p style="margin-left: 0cm;">Với mỗi testcase, in ra hai dòng:</p><p style="margin-left: 36pt;">●Dòng đầu tiên: Chi phí vận chuyển thấp nhất từ kho<span style="color: rgb(24, 128, 56);">A</span>đến kho<span style="color: rgb(24, 128, 56);">B</span>trong trạng thái ban đầu của mạng lưới. Nếu không có đường đi, in ra -1.</p><p style="margin-left: 36pt;">●Dòng thứ hai: Chi phí vận chuyển thấp nhất từ kho<span style="color: rgb(24, 128, 56);">A</span>đến kho<span style="color: rgb(24, 128, 56);">B</span>sau khi tuyến đường giữa<span style="color: rgb(24, 128, 56);">U</span>và<span style="color: rgb(24, 128, 56);">V</span>bị tắc nghẽn. Nếu không có đường đi thay thế, in ra -1.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 5 0 3
0 1 10
0 2 5
1 2 2
1 3 1
2 3 4
1 2
```
**Output:**
```text
3
6
```


## Hint
Không có
