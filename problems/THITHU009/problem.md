# [THITHU009] Đồ thị 001

- **Internal ID:** `5646`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** SCTDL
- **AC / Submissions:** 150 / 190

---

## Đề bài
<p>Trong bài toán này, cây là một đồ thị vô hướng được kết nối và không có chu trình. Bạn được cung cấp một biểu đồ bắt đầu dưới dạng cây với ncác nút được gắn nhãn từ 1đến n, với một cạnh bổ sung được thêm vào. Cạnh được thêm vào có hai đỉnh khác nhau được chọn từ 1 đến n, và không phải là cạnh đã tồn tại. Biểu đồ được biểu diễn dưới dạng một mảng edges có độ dài ntrong đó biểu thị rằng có một cạnh giữa các nút và trong đồ thị là edges[i] = [ai, bi]. Trả về một cạnh có thể loại bỏ để đồ thị thu được là một cây các n nút . Nếu có nhiều câu trả lời, hãy trả về câu trả lời xuất hiện cuối cùng trong đầu vào.<br /></p><p><img alt="image.png" src="/public/upload/2232575632.png" width="728" height="514" /><br /></p>

## Input
<p>Số lượng testcaset(t≥1).- Với mỗi testcase, nhập n số lượng cạnh đồ thị và sau đó nhập vào số cạnh của đồ thị</p><p>n == edges.length3 &lt;= n &lt;= 1000</p><p>edges[i].length == 21 &lt;= ai &lt; bi &lt;= edges.length</p><p>ai != bi</p><p>Không có cạnh lặp lại.</p><p>Đồ thị đã cho được kết nối.<br /></p>

## Output
<p>- Mỗi dòng tương ứng với một testcase in ra kết quả tìm được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3
1 2
1 3
2 3
```
**Output:**
```text
2 3
```


## Hint
Không có
