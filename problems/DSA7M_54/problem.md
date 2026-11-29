# [DSA7M_54] HỆ THỐNG PHÂN TÍCH PHỤ THUỘC FILE VÀ SẮP XẾP BIÊN DỊCH

- **Internal ID:** `6587`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Trong một dự án phần mềm lớn, các file mã nguồn (chẳng hạn file</span><span style="color: rgb(26, 28, 30);">.h</span><span style="color: rgb(26, 28, 30);">hoặc</span><span style="color: rgb(26, 28, 30);">.cpp</span><span style="color: rgb(26, 28, 30);">) thường phụ thuộc vào nhau thông qua cơ chế</span><span style="color: rgb(26, 28, 30);">#include</span><span style="color: rgb(26, 28, 30);">. Nếu file A bao gồm file B (</span><span style="color: rgb(26, 28, 30);">#include&quot;B.h&quot;</span><span style="color: rgb(26, 28, 30);">), thì file B phải được biên dịch hoặc xử lý trước file A. Các mối quan hệ phụ thuộc này tạo thành một cấu trúc có hướng. Để biên dịch toàn bộ dự án một cách chính xác, các file cần được biên dịch theo một thứ tự sao cho mọi file được include đều đã được xử lý trước file bao gồm nó. Thứ tự như vậy được gọi là thứ tự biên dịch hợp lý.</span></p><p></p><p><span style="color: rgb(26, 28, 30);">Chúng ta có thể mô hìnhhóa mối quan hệ phụ thuộc này bằng một đồ thị có hướng. Mỗi file là một đỉnh của đồ thị. Nếu file A include file B, ta thêm một cạnh có hướng từ B đến A (vì B phải &quot;đến trước&quot; A trong quá trình biên dịch). Nhiệm vụ của bạn là xây dựng đồ thị phụ thuộc này và tìm một thứ tự biên dịch hợp lý cho tất cả các file. Thứ tự biên dịch hợp lý này chính là một<b>sắp xếp tô-pô (topological sort)</b>của đồ thị phụ thuộc.</span></p><p></p><p><span style="color: rgb(26, 28, 30);">Một điều quan trọng cần lưu ý là nếu có sự phụ thuộc vòng tròn (ví dụ: A include B, B include C, và C include A), thì không tồn tại thứ tự biên dịch hợp lý. Đồ thị phụ thuộc phải là một Đồ thị có hướng không chu trình (DAG - Directed Acyclic Graph) để có thể thực hiện sắp xếp tô-pô.</span></p><p><span style="color: rgb(26, 28, 30);">Nhiệm vụ của bạn là đọc thông tin về các file và các mối quan hệ include, xây dựng đồ thị phụ thuộc, vàin ra một thứ tự biên dịch hợp lý. Nếu không tồn tại thứ tự như vậy (vì có chu trình phụ thuộc), hãy báo cáo.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số, gọi là</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">sẽ là 1 hoặc lớn hơn).</span></p><p></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (testcase):</span></p><ul><li><span style="color: rgb(26, 28, 30);">Dòng đầu tiên:Chứa hai số,</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách.</span><ul><li><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">là tổng số file trong dự án. Số này sẽ từ 1 đến 10000. Các file sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</span></li><li><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">là tổng số mối quan hệ phụ thuộc (</span><span style="color: rgb(26, 28, 30);">#include</span><span style="color: rgb(26, 28, 30);">). Số này sẽ từ 0 đến 100000.</span></li></ul></li><li><span style="color: rgb(26, 28, 30);">M</span><span style="color: rgb(26, 28, 30);">dòng tiếp theo:Mỗi dòng chứa hai số</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">, cách nhau bởi dấu cách, biểu thị file</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">include file</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">. Do đó, có một cạnh có hướng từ</span><span style="color: rgb(26, 28, 30);">u</span><span style="color: rgb(26, 28, 30);">đến</span><span style="color: rgb(26, 28, 30);">v</span><span style="color: rgb(26, 28, 30);">trong đồ thị phụ thuộc.</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Nếu tồn tại ít nhất một thứ tự biên dịch hợp lý, in ra trên một dòng duy nhất một thứ tự sắp xếp tô-pô của các đỉnh, cách nhau bởi dấu cách. (Có thể có nhiều thứ tự hợp lệ; in ra một thứ tự bất kỳ).</span></li><li><span style="color: rgb(26, 28, 30);">Nếu không tồn tại thứ tự biên dịch hợp lý (do có chu trình phụ thuộc), in ra &quot;-1&quot;.</span></li></ul>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
6 6
0 3
0 4
1 3
2 4
3 5
4 5
1
4 4
0 1
1 2
2 0
3 1
```
**Output:**
```text
2 1 0 3 4 5
-1
```


## Hint
Không có
