# [KTDAYSO10] Tìm thẻ bị thiếu

- **Internal ID:** `4935`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kỹ thuật lập trình
- **AC / Submissions:** 195 / 799

---

## Đề bài
<p style="margin-left: 0in; text-align: justify;">Để chuẩn bị cho một sự kiện quan trọng trong hội trường có nhiều dãy và mỗi dãy bố trí được cho N đại biểu tham dự, các bạn sinh viên Khoa Viễn thông I đã lên danh sách mời các đại biểu tham dự và đánh số giấy mời cho mỗi đại biểu trong dãy theo thứ tự tăng dần từ số thứ tự của giấy mời đầu tiên là L (1≤N≤$10^8$).</p><p>Trong ngày tổ chức, các đại biểu tham dự đã đưa lại giấy mời và vào trong hội trường.Do khâu tổ chức chưa thực sự tốt, các giấy mời của vị đại biểu chỉ được thutheo dãy nhưng không được sắp xếp lại theo thứ tự ghi trên giấy mời. Đã đến giờ khai mạc nhưng có một dãy có số thứ tự bắt đầu từ L mới chỉ có đúng N-1 đại biểu tham dự. Hãy viết chương trình giúp các bạn sinh viên Khoa tìm được giấy mời của vị đại biểu vắng mặt để kịp liên hệ</p><p>Ví dụ:N=5, danh sách giấy mời của các đại biểu tham dự = {1, 2, 3, 5} suy ra Đại biểu số 4 vắng mặt.<br /></p>

## Input
<p style="margin-left: 0in;">-Số lượng testcase t.</p><p>- Với mỗi testcase, nhập vào N là L là số giấy mời đã phát cho các đại biểu và số thứ tự giấy mời đầu tiên của của dãy và một tập N-1 giấy mời thu được từ các đại biểu đã đến với số thứ tự khác nhau nằm trong khoảng từ L đến L+N.</p>

## Output
<p>Mỗi dòng tương ứng một testcase, cho biết số thứ tự giấy mời của đại biểu vắng mặt.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
6 1
1 2 3 5 6
4 5
6 8 5
```
**Output:**
```text
4
7
```


## Hint
Không có
