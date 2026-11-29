# [DSA5M_3] Xếp ba lô dạng phân số (Fractional Knapsack Problem)

- **Internal ID:** `6638`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 0 / 112

---

## Đề bài
<p>Bạn là một nhà thám hiểm và tìm thấy một hang động chứa đầy kho báu. Có N loại vật phẩm khác nhau, mỗi loại có một giá trị (value) và một trọng lượng (weight) nhất định. Chiếc ba lô của bạn chỉ có thể mang được một trọng lượng tối đa là W. Khác với bài toán xếp ba lô 0/1, bạn có thể chia nhỏ vật phẩm và chỉ lấy một phần của nó (ví dụ: lấy một nửa thỏi vàng thay vì cả thỏi). Mục tiêu của bạn là chọn các vật phẩm sao cho tổng giá trị thu được là lớn nhất, mà không vượt quá trọng lượng tối đa của ba lô. Đây là bài toán xếp ba lô dạng phân số.</p><p>Vì bạn có thể lấy một phần của vật phẩm, bài toán này có thể được giải quyết một cách tối ưu bằng **giải thuật tham lam (greedy algorithm)**. Ý tưởng là ưu tiên lấy những vật phẩm có &quot;mật độ giá trị&quot; (giá trị trên một đơn vị trọng lượng) cao nhất trước.</p><p>Với danh sách các vật phẩm (giá trị, trọng lượng) và sức chứa tối đa của ba lô, hãy tính toán tổng giá trị lớn nhất mà bạn có thể mang về.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số thực (hoặc số nguyên có thể biểu diễn dưới dạng thực), W và N, cách nhau bởi dấu cách.</p><p>- W là sức chứa tối đa của ba lô (1 &lt;= W &lt;= 1000.0).</p><p>- N là tổng số loại vật phẩm (1 &lt;= N &lt;= 100).</p><p>- N dòng tiếp theo: Mỗi dòng chứa hai số thực(hoặc số nguyên), v và w, cách nhau bởi dấu cách, biểu thị giá trị (value) và trọng lượng (weight) của loại vật phẩm thứ i (1 &lt;= v &lt;= 1000.0, 1 &lt;= w&lt;= 1000.0).</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng tổng giá trị lớn nhất có thể thu được, làm tròn đến 2 chữ số thập phân.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
50.0 3
60.0 10.0
100.0 20.0
120.0 30.0
```
**Output:**
```text
240.00
```


## Hint
Không có
