# [DSA5H_47] Thuật toán nhân ma trận Strassen

- **Internal ID:** `6642`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 0 / 129

---

## Đề bài
<p><span style="color: rgb(27, 28, 29);">Nhân ma trận là một trong những phép toán nền tảng của đại số tuyến tính, được ứng dụng rộng rãi trong nhiều lĩnh vực khoa học máy tính như đồ họa máy tính, học máy, và các mô phỏng khoa học. Phương pháp nhân ma trận thông thường (naive) cho hai ma trận vuông cấp</span><span style="color: rgb(87, 91, 95);">N x N</span><span style="color: rgb(27, 28, 29);">đòi hỏi</span><span style="color: rgb(87, 91, 95);">8</span><span style="color: rgb(27, 28, 29);">phép nhân và</span><span style="color: rgb(87, 91, 95);">4</span><span style="color: rgb(27, 28, 29);">phép cộng các ma trận con cấp</span><span style="color: rgb(87, 91, 95);">(N/2)x (N/2)</span><span style="color: rgb(27, 28, 29);">, dẫn đến độ phức tạp thời gian là O(N3).</span></p><p><span style="color: rgb(27, 28, 29);">Năm 1969, Volker Strassen đã phát hiện ra một thuật toán chia để trị(divide and conquer) thông minh hơn. Thuật toán của ông chỉ cần</span><span style="color: rgb(87, 91, 95);">7</span><span style="color: rgb(27, 28, 29);">phép nhân đệ quy và</span><span style="color: rgb(87, 91, 95);">18</span><span style="color: rgb(27, 28, 29);">phép cộng hoặc trừ các ma trận con cấp</span><span style="color: rgb(87, 91, 95);">(N/2) x (N/2)</span><span style="color: rgb(27, 28, 29);">. Điều này làm giảm độ phức tạp thời gian xuống còn khoảng O(Nlog_27)approxO(N2.807), một sự cải thiện đáng kể khi</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">lớn.</span></p><p><b><span style="color: rgb(27, 28, 29);">Yêu cầu</span></b><span style="color: rgb(27, 28, 29);">: Cho hai ma trận vuông A và B có kích thước</span><span style="color: rgb(87, 91, 95);">N x N</span><span style="color: rgb(27, 28, 29);">, trong đó</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">là một lũy thừa của 2. Hãy cài đặt thuật toán nhân ma trận của Strassen để tính ma trận tích C= A * B.</span></p>

## Input
<p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa một số nguyên</span><span style="color: rgb(87, 91, 95);">t</span><span style="color: rgb(27, 28, 29);">(1 &lt;=</span><span style="color: rgb(87, 91, 95);">t</span><span style="color: rgb(27, 28, 29);">&lt;= 10)– số lượng bộ dữ liệu.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Đối với mỗi bộ dữ liệu:</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(27, 28, 29);">Dòng đầu tiên chứa một số nguyên</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">– kích thước của hai ma trận vuông.</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">sẽ luôn là một lũy thừa của 2 (ví dụ: 1, 2, 4, 8, 16,...) và</span><span style="color: rgb(87, 91, 95);">1 &lt;= N&lt;= 64</span><span style="color: rgb(27, 28, 29);">.</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">dòng tiếp theo, mỗi dòng chứa</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">số nguyên, biểu diễn các phần tử của ma trận A.</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">dòng tiếp theo, mỗi dòng chứa</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">số nguyên, biểu diễn các phần tử của ma trận B.</span></p><p style="margin-left: 1in;"><span style="color: rgb(27, 28, 29);">○</span><span style="color: rgb(27, 28, 29);">Giá trị của các phần tử trong ma trận nằm trong khoảng [-100, 100].</span></p>

## Output
<p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Với mỗi bộ dữ liệu, in ra ma trận kết quả C.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">Ma trận C được in thành</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">dòng, mỗi dòng chứa</span><span style="color: rgb(87, 91, 95);">N</span><span style="color: rgb(27, 28, 29);">số nguyên, các số cách nhau bởi một dấu cách.</span></p><p style="margin-left: 0.5in;"><span style="color: rgb(27, 28, 29);">●</span><span style="color: rgb(27, 28, 29);">In một dòng trống sau output của mỗi bộ dữ liệu(nếu có nhiều hơn một bộ dữ liệu).</span></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
2
1 2
3 4
5 6
7 8
```
**Output:**
```text
19 22
43 50
```


## Hint
Không có
