# [DSA7M_38] Kiểm tra cây

- **Internal ID:** `6604`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong lý thuyết đồ thị, một cây (tree) là một đồ thị vô hướng, liên thông và không chứa chu trình. Một tính chất quan trọng của cây là với N đỉnh, nó luôn có chính xác N-1 cạnh. Ngược lại, một đồ thị vô hướng liên thông có N đỉnh và N-1 cạnh chắc chắn là một cây. Bài toán đặt ra là kiểm tra xem một đồ thị vô hướng, liên thông cho trước có phải là một cây hay không.</p><p>Với thông tin về cấu trúc đồ thị (số đỉnh, số cạnh và các kết nối), hãy xác định xem đồ thị đó có phải là một cây hay không.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, N và M, cách nhau bởi dấu cách.</p><p>- N là tổng số đỉnh trong đồ thị. Số này sẽ từ 1 đến 100. Các đỉnh sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</p><p>- M là tổng số cạnh trong đồ thị. Số này sẽ từ 0 đến N*(N-1)/2 (số cạnh tối đa trong đồ thị đầy đủ).</p><p>- M dòng tiếp theo: Mỗi dòng chứa hai số u và v, cách nhau bởi dấu cách, biểu thị có một cạnh nối giữa đỉnh u và đỉnh v. Cạnh là hai chiều (vô hướng).</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng &quot;YES&quot; nếu đồ thị là cây, và &quot;NO&quot; nếu đồ thị không phải là cây.</p><p>Lưu ý: Nếu không có giá trị nào, in ra -1. (Lưu ý này có thể không hoàn toàn phù hợp với bài toán kiểm tra cây thông thường, nhưng chúng ta sẽ giữ lại theo yêu cầu cấu trúc).</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 3
0 1
1 2
2 3
```
**Output:**
```text
YES
```


## Hint
Không có
