# [THITHU010] Đồ thị 02

- **Internal ID:** `5647`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** SCTDL
- **AC / Submissions:** 133 / 164

---

## Đề bài
<p>Trong bài toán này, cây có gốc là một đồ thị có hướng sao cho có chính xác một nút (gốc) mà tất cả các nút khác là con cháu của nút này, cộng với mỗi nút có chính xác một nút cha, ngoại trừ nút gốc không có nút gốc (nút cha mẹ). Đầu vào đã cho là một đồ thị có hướng bắt đầu dưới dạng cây có gốc với n các nút (với các giá trị riêng biệt từ 1 đến n), với một cạnh có hướng bổ sung được thêm vào. Cạnh được thêm vào có hai đỉnh khác nhau được chọn từ 1đến n, và không phải là cạnh đã tồn tại. Biểu đồ kết quả được đưa ra dưới dạng mảng 2D của edges. Mỗi phần tử của edges là một cặp đại diện cho một cạnh có hướng kết nối các nút  [ui,vi]. Trả về một cạnh có thể bị loại bỏ sao cho đồ thị thu được là một cây có gốc của n các nút . Nếu có nhiều câu trả lời, hãy trả về câu trả lời xuất hiện cuối cùng trong mảng 2D đã cho.<img alt="image.png" src="/public/upload/50b8ef7856.png" width="728" height="514" /><br /></p>

## Input
<p style="margin-left: 0cm;">- Số lượng testcaset(t≥1).</p><p style="margin-left: 0cm;">- Với mỗi testcase, nhập n số lượng cạnhđồ thị và sau đó nhập vào số cạnh của đồ thị</p><p style="margin-left: 0cm;">n == edges.length</p><p style="margin-left: 0cm;">3 &lt;= n &lt;= 1000</p><p style="margin-left: 0cm;">edges[i].length == 2</p><p style="margin-left: 0cm;">1 &lt;= ui, vi &lt;= n</p><p>ui !=vi.</p>

## Output
<p>Mỗi dòng tương ứng với một testcase in ra kết quảtìm được<br /></p>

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
