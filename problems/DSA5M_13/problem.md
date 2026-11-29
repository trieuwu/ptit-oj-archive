# [DSA5M_13] Cài đặt bài toán xếp ba lô 0/1 (0/1 Knapsack Problem) bằng Quy hoạch động

- **Internal ID:** `6628`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Bài toán xếp ba lô 0/1 là một bài toán tối ưu hóa tổ hợp quan trọng, trong đó chúng ta có một ba lô có sức chứa tối đa (khối lượng) và một tập các vật phẩm. Mỗi vật phẩm có một giá trị và một khối lượng. Mục tiêu là chọn một tập các vật phẩm để cho vào ba lô sao cho tổng giá trị của chúng là lớn nhất mà không vượt quá sức chứa của ba lô. Mỗi vật phẩm chỉ có thể được chọn một lần (0 hoặc 1).<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>-Dòng đầu tiên: Chứa hai số, N và W, cách nhau bởi dấu cách.</p><p>-N là số lượng vật phẩm. Số này sẽ từ 1 đến 100.</p><p>-W là sức chứa tối đa của balô. Số này sẽ từ 1 đến 1000.</p><p>-N dòng tiếp theo: Mỗi dòng chứa hai số, giá trị và khối lượng của một vật phẩm, cách nhau bởi dấu cách. Giá trị và khối lượng sẽ là các số nguyên dương.</p>

## Output
<p>Với mỗi testcase, in ra trên một dòng duy nhất tổng giá trị lớn nhất có thể đạt được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
3 50
60 10
100 20
120 30
```
**Output:**
```text
220
```


## Hint
Không có
