# [DSA2M_14] ĐẢO NGƯỢC DANH SÁCH CÔNG VIỆC

- **Internal ID:** `6522`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 5 / 40

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Dựa trên DSLK đơn To-dolist (bài 13), viết hàm đảo ngược thứ tự công việc tại chỗ. Không dùng cấu trúcphụ. Chỉ thay đổi con trỏ next.</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trìnhsẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xửlý. Sau đó, đối với mỗi bộ dữ liệu (test case): Dòng đầu tiên chứa một sốnguyên không âm NumTasks (0 &lt;= &lt;= 100). Dòng tiếp theo chứa NumTasks chuỗitên công việc (không dấu cách, độ dài 1-20), cách nhau dấu cách. Dòng input cóthể trống (nếu NumTasks=0).</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu(test case), in ra trên một dòng tên công việc trong DSLK sau khi đảo ngược,cách nhau dấu cách. Nếu danh sách ban đầu rỗng, in dòng trống.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3
Task1 Task2 Task3
```
**Output:**
```text
Task3 Task2 Task1
```


## Hint
Không có
