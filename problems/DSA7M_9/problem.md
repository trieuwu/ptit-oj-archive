# [DSA7M_9] HỆ THỐNG MÔ PHỎNG ĐỊNH TUYẾN GÓI TIN ĐƠN GIẢN

- **Internal ID:** `6610`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 0 / 112

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Trong một mạng máy tính đơn giản, các router được kết nối trực tiếp với nhau bằng các đường truyền vật lý. Khi một gói tin cần được gửi từ router nguồn đến router đích, nó sẽ đi qua một chuỗi các router trung gian. Mỗi lần gói tin đi từ một router này sang một router được kết nối trực tiếp với nó, đó được gọi là một &quot;hop&quot;. Bài toán đặt ra là tìm cách định tuyến gói tin sao cho số lượng &quot;hop&quot; từ router nguồn đến router đích là ít nhất.</span></p><p><span style="color: rgb(26, 28, 30);">Chúng ta có thể mô hình hóa mạng này bằng một đồ thị vô hướng, trong đó mỗi router là một đỉnh, và mỗi kết nối trực tiếp giữa hai router là một cạnh. Vì số lượng hop là như nhau trên mọi kết nối (mỗi cạnh có &quot;trọng số&quot; bằng 1), bài toán trở thành tìm đường đi ngắn nhất trong đồ thị không trọng số, tính bằng số lượng cạnh.</span></p><p><span style="color: rgb(26, 28, 30);">Với thông tin về cấu trúc mạng (các kết nối giữa các router) và một danh sách các yêu cầu định tuyến (gửi gói tin từ router này đến router kia), hãy xác định số hop tối thiểu cho mỗi yêu cầu.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số, gọi là</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">sẽ là 1 hoặc lớn hơn).</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (testcase):</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng đầu tiên: Chứa hai số,</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">là tổng số router trong mạng. Số này sẽ từ 1 đến 100. Các router sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</span></p><p style="margin-left: 72pt;"><span style="color: rgb(26, 28, 30);">○</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">là tổng số kết nối trực tiếp giữa các router. Số này sẽ từ 0 đến N*(N-1)/2 (số cạnh tối đa trong đồ thị đầy đủ).</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo: Mỗi dòng chứa hai số</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách, biểu thị có một kết nối trực tiếp giữa router</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và router</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">. Kết nối là hai chiều (vô hướng).</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Dòng tiếp theo: Chứa một số, gọi là</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">, cho biết có bao nhiêu yêu cầu định tuyến bạn cần trả lời cho bộ dữ liệu này. (</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">sẽ từ 1 đến 100).</span></p><p style="margin-left: 36pt;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Q</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo: Mỗi dòng chứa hai số,</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách. Đây là ID của router nguồn và router đích cho một gói tin.</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">sẽ luôn nằm trong khoảng từ 0 đến N-1.</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">có thể trùng với</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi yêu cầu định tuyến (</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">,</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">), in ra trên một dòng riêng số lượng hop tối thiểu cần thiết để gói tin đi từ</span><span style="color: rgb(26, 28, 30);">nguon</span><span style="color: rgb(26, 28, 30);">đến</span><span style="color: rgb(26, 28, 30);">dich</span><span style="color: rgb(26, 28, 30);">. Nếu không có đường đi nào giữa hai router này, in ra -1.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
6 4
0 1
0 2
1 3
2 3
2
0 3
0 4
```
**Output:**
```text
2
-1
```


## Hint
Không có
