# [DSA7M_16] HỆ THỐNG BẢN ĐỒ TÀU ĐIỆN NGẦM VÀ TÌM ĐƯỜNG TỐI ƯU

- **Internal ID:** `6606`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 1 / 60

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Một hệ thống tàu điện ngầm bao gồm nhiều nhà ga (stations) được kết nối bởi các tuyến đường (lines). Mỗi tuyến đường là một chuỗi các ga liên tiếp. Hành khách muốn đi từ một ga này đến một ga khác có thể cần di chuyển qua nhiều ga trên một hoặc nhiều tuyến. Tại các ga trung chuyển (interchange stations), nơi có nhiều hơn một tuyến đi qua, hành khách có thể đổi từ tuyến này sang tuyến khác. Mục tiêu là tìm đường đi giữa hai ga sao cho số lần đổi tuyến (đổi ga) là ít nhất.</span></p><p></p><p><span style="color: rgb(26, 28, 30);">Để giải quyết bài toán này, chúng ta cần mô hình hóa hệ thống tàu điện ngầm thành một đồ thị phù hợp. Các ga là các điểm chính, nhưng chi phí không phải là khoảng cách giữa các ga mà là việc chuyển đổi giữa các tuyến. Chúng ta có thể xây dựng một đồ thị &quot;trừu tượng&quot; hơn, nơi các đỉnh đại diện cho việc &quot;đang ở một ga trên một tuyến cụ thể&quot;.</span></p><p></p><p><span style="color: rgb(26, 28, 30);">Với thông tin về các ga và các tuyến đường, và một danh sách các yêu cầu tìm đường, hãy tìm số lần đổi ga tối thiểu cho mỗi yêu cầu.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số, gọi là</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">sẽ là 1 hoặc lớn hơn).</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (testcase):</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng đầu tiên: Chứa ba số,</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">,</span><span style="color: rgb(26, 28, 30);">NumLines</span><span style="color: rgb(26, 28, 30);">, và</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">là tổng số nhà ga. Số này sẽ từ 1 đến 10000. Các nhà ga sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">NumLines</span><span style="color: rgb(26, 28, 30);">là tổng số tuyến tàu điện ngầm. Số này sẽ từ 0 đến 100.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">là tổng số yêu cầu tìm đường. Số này sẽ từ 1 đến 100.</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">NumLines</span><span style="color: rgb(26, 28, 30);">khối dữ liệu tiếp theo, mỗi khối mô tả một tuyến đường:</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Dòng đầu tiên của khối: Chứa một số</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">, là số lượng nhà gatrên tuyến này.</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">sẽ từ 2 đến N.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">Dòng tiếp theo của khối: Chứa</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">số nguyên, là ID của các nhà ga trên tuyến đó, theo thứ tự liên tiếp. Các ID cách nhau bởi dấu cách.</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo: Mỗi dòng chứa hai số,</span><span style="color: rgb(26, 28, 30);">ga_nguon</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">ga_dich</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách. Đây là ID của nhà ga xuất phát và nhà ga đích cho yêu cầu tìm đường.</span><span style="color: rgb(26, 28, 30);">ga_nguon</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">ga_dich</span><span style="color: rgb(26, 28, 30);">sẽ luôn nằm trong khoảng từ 0 đến N-1.</span><span style="color: rgb(26, 28, 30);">ga_nguon</span><span style="color: rgb(26, 28, 30);">có thể trùng với</span><span style="color: rgb(26, 28, 30);">ga_dich</span><span style="color: rgb(26, 28, 30);">.</span></p><p><span style="color: rgb(26, 28, 30);">Tổng số ga trên tất cả các tuyến cộng lại (tổng của tất cả các</span><span style="color: rgb(26, 28, 30);">K</span><span style="color: rgb(26, 28, 30);">) không vượt quá 50000.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi yêu cầu tìm đường (</span><span style="color: rgb(26, 28, 30);">ga_nguon</span><span style="color: rgb(26, 28, 30);">,</span><span style="color: rgb(26, 28, 30);">ga_dich</span><span style="color: rgb(26, 28, 30);">), in ra trên một dòng riêng số lần đổi ga tối thiểu. Nếu không có đường đi giữa hai ga này, in ra -1. Nếu ga nguồn trùng với ga đích, số lần đổi ga là 0.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 2 2
3 0 1 2
3 2 3 4
0 4
0 2
```
**Output:**
```text
1
0
```


## Hint
Không có
