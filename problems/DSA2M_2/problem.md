# [DSA2M_2] TRUNG TỐ SANG HẬU TỐ

- **Internal ID:** `6530`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 3

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Viết chương trình chuyển đổi một biểu thức toán học ở dạng trung tố (infix notation) sang dạng hậu tố (postfix notation).<br />Biểu thức trung tố đầu vào rất đơn giản, chỉ bao gồm:</span></p><ul><li><span style="color: rgb(26, 28, 30);">Các toán hạng là các số nguyên một chữ số (từ 0 đến 9).</span></li><li><span style="color: rgb(26, 28, 30);">Các toán tử là</span><span style="color: rgb(26, 28, 30);">+</span><span style="color: rgb(26, 28, 30);">(cộng) và</span><span style="color: rgb(26, 28, 30);">-</span><span style="color: rgb(26, 28, 30);">(trừ).</span></li><li><span style="color: rgb(26, 28, 30);">Không chứa dấu ngoặc đơn</span><span style="color: rgb(26, 28, 30);">(</span><span style="color: rgb(26, 28, 30);">và</span><span style="color: rgb(26, 28, 30);">)</span><span style="color: rgb(26, 28, 30);">.</span></li><li><span style="color: rgb(26, 28, 30);">Các thành phần (toán hạng, toán tử) trong biểu thức được phân tách bằng dấu cách.</span></li></ul><p><span style="color: rgb(26, 28, 30);">Sử dụng cấu trúc dữ liệu ngăn xếp (Stack) để thực hiện quá trình chuyển đổi.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương</span><span style="color: rgb(26, 28, 30);">t</span><span style="color: rgb(26, 28, 30);">, cho biết số lượng bộ dữ liệu (test case) cần xử lý.</span></p><p><span style="color: rgb(26, 28, 30);">Sau đó, đối với mỗi bộ dữ liệu (test case):</span></p><ul><li><span style="color: rgb(26, 28, 30);">Một dòng duy nhất chứa biểu thức trung tố cần chuyển đổi.</span></li><li><span style="color: rgb(26, 28, 30);">Biểu thức là một chuỗi các ký tự đại diện cho số nguyên một chữ số (</span><span style="color: rgb(26, 28, 30);">0</span><span style="color: rgb(26, 28, 30);">-</span><span style="color: rgb(26, 28, 30);">9</span><span style="color: rgb(26, 28, 30);">) và toán tử (</span><span style="color: rgb(26, 28, 30);">+</span><span style="color: rgb(26, 28, 30);">,</span><span style="color: rgb(26, 28, 30);">-</span><span style="color: rgb(26, 28, 30);">), cách nhau bởi dấu cách.</span></li><li><span style="color: rgb(26, 28, 30);">Độ dài của biểu thức (tổng số toán hạng và toán tử) không vượt quá 50.</span></li><li><span style="color: rgb(26, 28, 30);">Giả định biểu thức đầu vào luôn hợp lệ theo định dạng đã mô tả.</span></li></ul>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in ra trên một dòng duy nhất biểu thức hậu tố tương ứng. Các toán hạng và toán tử trong biểu thức hậu tố phải được phân tách bằng dấu cách.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
1 + 2 - 3
```
**Output:**
```text
1 2 + 3 -
```


## Hint
Không có
