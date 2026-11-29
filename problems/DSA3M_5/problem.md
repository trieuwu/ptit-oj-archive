# [DSA3M_5] KIỂM TRA CÂY NHỊ PHÂN HOÀN CHỈNH (COMPLETE BINARY TREE)

- **Internal ID:** `6656`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 5 / 56

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Cho một cây nhị phân tổng quát. Nhiệm vụ của bạn là viết một hàm kiểm tra xem cây này có phải là cây nhị phân hoàn chỉnh (Complete Binary Tree) hay không.</span></p><p><span style="color: rgb(26, 28, 30);">Một cây nhị phân hoàn chỉnh là cây mà tất cả các mức (level) đều được lấp đầy, ngoại trừ mức cuối cùng (mức sâu nhất), và ở mức cuối cùng, các nút phải được lấp đầy từ trái sang phải.</span></p><p><span style="color: rgb(26, 28, 30);">Các tính chất quan trọng:</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Mọi nút không phải lá đều phải có hai con, ngoại trừ có thể ở mức cuối cùng.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Các nút lá đều phải nằm ở mức sâu nhất hoặc sâu thứ hai.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Ở mức sâu nhất, tất cả các nút lá phải ở bên trái.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Một cây nhị phân đầy đủ (Full Binary Tree) là một trường hợp đặc biệt của cây nhị phân hoàn chỉnh.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Một cây rỗng được coi là hoàn chỉnh.</span></p><p><span style="color: rgb(26, 28, 30);">Hàm kiểm tra sẽ trả về</span><span style="color: rgb(26, 28, 30);">true</span><span style="color: rgb(26, 28, 30);">nếu cây là hoàn chỉnh, và</span><span style="color: rgb(26, 28, 30);">false</span><span style="color: rgb(26, 28, 30);">nếu ngược lại.</span></p><p><span style="color: rgb(26, 28, 30);">Bạn cần đọc dữ liệu để xây dựng cây nhị phân và sau đó gọi hàm kiểm tra trên cây đã xây dựng.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên là một số nguyên</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">(1 &lt;= t &lt;= 10) cho biết số lượng bộ dữ liệu (test case).</span></p><p><span style="color: rgb(26, 28, 30);">Đối với mỗi bộ dữ liệu:<br />Một dòng duy nhất chứa các số nguyên, cách nhau bởi dấu cách, biểu diễn cây nhị phân theo thứ tự mức. Số đầu tiên là giá trị của nút gốc. Các số tiếp theo là giá trị của các nút con (theo thứ tự trái, rồi phải) của các nút đã được đưa vào hàng đợi, theo đúng thứ tự chúng được đưa vào hàng đợi khi xây dựng cây.Giá trị</span><span style="color: rgb(26, 28, 30);">-1</span><span style="color: rgb(26, 28, 30);">biểu thị một nút con bị khuyết (null). Dữ liệu vào sẽ đảm bảo rằng có đủ các giá trị cần thiết để xây dựng cây từ gốc cho đến tất cả các nút không phải null cuối cùng.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Tổng số các số trong dòng này (bao gồm cả -1) không quá 200.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(26, 28, 30);">●</span><span style="color: rgb(26, 28, 30);">Giá trị của các nút (khác -1) nằm trong khoảng từ 0 đến 1000.</span></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu:<br />In ra một dòng duy nhất chứa</span><span style="color: rgb(26, 28, 30);">&quot;YES&quot;</span><span style="color: rgb(26, 28, 30);">nếu cây là cây nhị phân hoàn chỉnh, và</span><span style="color: rgb(26, 28, 30);">&quot;NO&quot;</span><span style="color: rgb(26, 28, 30);">nếu ngược lại.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
1 2 3 4 5 -1 -1 -1 -1 -1 -1
1 2 3 -1 4 -1 -1 -1 -1
```
**Output:**
```text
YES
NO
```


## Hint
Không có
