# [DSA7M_34] ĐỊNH TUYẾN GÓI TIN INTERNET (INTERNET PACKET ROUTING)

- **Internal ID:** `6591`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p style="margin-left: 0cm;">Trong mạng Internet, các thiết bị định tuyến (router) đóng vai trò là các điểm kết nối, và các đường truyền dữ liệu giữa chúng tạo thành các liên kết. Khi một gói tin được gửi từ một router nguồn đến một router đích, nó sẽ đi qua một chuỗi các router trung gian. Mục tiêu là tìm ra con đường &quot;tốt nhất&quot; cho gói tin này. &quot;Tốt nhất&quot; có thể được định nghĩa theo nhiều cách, ví dụ như:</p><ol><li><b>Ít hop nhất (Minimum     Hops):</b>Đường đi đi qua ít router trung gian nhất.</li><li><b>Độ trễ thấp nhất     (Minimum Latency):</b>Đường đi có tổng độ trễ truyền     dẫn trên các liên kết là nhỏ nhất.</li></ol><p style="margin-left: 0cm;">Cho thông tin về mạng lưới router và các kết nối giữa chúng. Với một router nguồn và một router đích cho trước, hãy viết chương trình để:</p><p style="margin-left: 36pt;">●Tìm đường đi có số lượng hop ít nhất và in ra số lượng hop đó.</p><p style="margin-left: 36pt;">●Tìm đường đi có tổng độ trễ thấp nhất và in ra tổng độ trễ đó.</p>

## Input
<p style="margin-left: 0cm;">Dòng đầu tiên chứa số lượng testcase t (tge1).</p><p style="margin-left: 0cm;">Với mỗi testcase:</p><p style="margin-left: 36pt;">●Dòng đầu tiên chứa bốn số nguyên:<span style="color: rgb(24, 128, 56);">N</span>,<span style="color: rgb(24, 128, 56);">M</span>,<span style="color: rgb(24, 128, 56);">S</span>, và<span style="color: rgb(24, 128, 56);">T</span>, cách nhau bởi dấu cách.<br /></p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">N</span>: Tổng số router trong mạng (từ 1 đến 100). Các router được đánh số từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>.</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">M</span>: Tổng số kết nối trực tiếp giữa các router (từ 0 đến<span style="color: rgb(24, 128, 56);">N * (N - 1) / 2</span>).</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">S</span>: ID của router nguồn (từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>).</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">T</span>: ID của router đích (từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>).</p><p style="margin-left: 36pt;">●<span style="color: rgb(24, 128, 56);">M</span>dòng tiếp theo: Mỗi dòng mô tả một kết nối trực tiếp giữa hai router. Dòng này chứa ba số nguyên<span style="color: rgb(24, 128, 56);">u</span>,<span style="color: rgb(24, 128, 56);">v</span>, và<span style="color: rgb(24, 128, 56);">w</span>, cách nhau bởi dấu cách.<br /></p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">u</span>: ID của router thứ nhất trong kết nối (từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>).</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">v</span>: ID của router thứ hai trong kết nối (từ 0 đến<span style="color: rgb(24, 128, 56);">N-1</span>).</p><p style="margin-left: 72pt;">○<span style="color: rgb(24, 128, 56);">w</span>: Độ trễ (latency) của kết nối giữa router<span style="color: rgb(24, 128, 56);">u</span>và router<span style="color: rgb(24, 128, 56);">v</span>. Nếu bạn chỉ cần tìm đường đi ít hop nhất, bạn có thể bỏ qua giá trị này hoặc coi nó là 1 cho tất cả các kết nối.</p>

## Output
<p style="margin-left: 0cm;">Với mỗi testcase, in ra hai dòng:</p><p style="margin-left: 36pt;">●Dòng đầu tiên: Số lượng hop ít nhất từ router nguồn<span style="color: rgb(24, 128, 56);">S</span>đến router đích<span style="color: rgb(24, 128, 56);">T</span>. Nếu không có đường đi, in ra -1.</p><p style="margin-left: 36pt;">●Dòng thứ hai: Tổng độ trễ thấp nhất từ router nguồn<span style="color: rgb(24, 128, 56);">S</span>đến router đích<span style="color: rgb(24, 128, 56);">T</span>. Nếu không có đường đi, in ra -1.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 5 0 3
0 1 1
0 2 3
1 2 1
1 3 5
2 3 2
```
**Output:**
```text
2
4
```


## Hint
Không có
