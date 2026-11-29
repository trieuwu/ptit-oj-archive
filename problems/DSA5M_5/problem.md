# [DSA5M_5] Cài đặt thuật toán Merge Sort

- **Internal ID:** `6636`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Em hãy cài đặt thuật toán Merge Sort (Sắp xếp trộn) để sắp xếp một mảng các số nguyên theo thứ tự tăng dần. Merge Sort là một thuật toán sắp xếp dựa trên kỹ thuật chia để trị (Divide and Conquer). Thuật toán hoạt động như sau:</p><p>1. **Chia (Divide):** Chia mảng thành hai mảng con bằng nhau (hoặc gần bằng nhau).</p><p>2. **Trị (Conquer):** Đệ quy sắp xếp từng mảng con.</p><p>3. **Kết hợp (Merge):** Trộn hai mảng con đã được sắp xếp lại thành một mảng được sắp xếp duy nhất.</p><p>Yêu cầu là triển khai hàm Merge Sort sao cho nó đọc dữ liệu đầu vào là một mảng các số nguyên, áp dụng thuật toán Merge Sort và in ra mảng đã được sắp xếp.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số nguyên `t`, cho biết số lượng bộ dữ liệu (test case) cần xử lý (`t &gt;= 1`).</p><p>Đối với mỗi bộ dữ liệu:</p><p>- Dòng đầu tiên: Chứa một số nguyên `N`, là kích thước của mảng (`1 &lt;= N &lt;= 1000`).</p><p>- Dòng thứ hai: Chứa `N` số nguyên, cách nhau bởi dấu cách, là các phần tử của mảng. Các phần tử có giá trị trong khoảng `[-1000, 1000]`.</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra `N` số nguyên của mảng đã được sắp xếp theo thứ tự tăng dần, cách nhau bởi dấu cách, trên một dòng riêng.</p><p>Lưu ý: Nếu kích thước mảng `N` bằng 0 (mặc dù theo giới hạn `N &gt;= 1`, nhưng để tuân thủ yêu cầu &quot;Nếu không có giá trị nào, in ra -1.&quot;), hãy in ra `-1`.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
3 1 4 1 5
```
**Output:**
```text
1 1 3 4 5
```


## Hint
Không có
