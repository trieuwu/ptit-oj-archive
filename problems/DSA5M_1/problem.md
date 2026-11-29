# [DSA5M_1] Giải bài toán đổi tiền

- **Internal ID:** `6640`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 3 / 4

---

## Đề bài
<p>Bạn được giao nhiệm vụ viết chương trình để giải bài toán đổi tiền. Giả sử bạn có sẵn không giới hạn số lượng các tờ tiền với các mệnh giá cụ thể là {1, 2, 5, 10, 20, 50, 100, 200, 500}. Cho trước một số tiền cần đổi, bạn cần tìm cách đổi số tiền đó ra thành các tờ tiền có sẵn sao cho tổng số tờ tiền sử dụng là ít nhất. Giả định rằng với mọi số tiền cần đổi được đưa ra trong dữ liệu vào, luôn có cách đổi bằng cách sử dụng các mệnh giá đã cho.<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số nguyên dương `t`, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng duy nhất chứa một số nguyên dương `S`, là số tiền cần đổi. Số tiền này sẽ nằm trong khoảng từ 1 đến 1,000,000.</p>

## Output
<p>Với mỗi bộ dữ liệu, in ra trên một dòng riêng số lượng tờ tiền tối thiểu cần thiết để đổi số tiền `S`. Nếu không có cách đổi nào (theo giả định của đề bài, trường hợp này sẽ không xảy ra với các test case hợp lệ, nhưng nếu có yêu cầu kiểm tra, hãy in ra -1), in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
123
```
**Output:**
```text
4
```


## Hint
Không có
