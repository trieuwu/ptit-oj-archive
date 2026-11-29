# [CON8_01] CẤU TRÚC DỮ LIỆU HÀNG ĐỢI 1

- **Internal ID:** `5711`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** QUEUE
- **AC / Submissions:** 384 / 543

---

## Đề bài
<p>Ban đầu cho một queue rỗng. Bạn cần thực hiện các truy vấn sau:</p><p>1. Trả về kích thước của queue</p><p>2. Kiểm tra xem queue có rỗng không, nếu có in ra “YES”, nếu không in ra “NO”.</p><p>3. Cho một số nguyên và đẩy số nguyên này vào cuối queue.</p><p>4. Loại bỏ phần tử ở đầu queue nếu queue không rỗng, nếu rỗng không cần thực hiện.</p><p>5. Trả về phần tử ở đầu queue, nếu queue rỗng in ra -1.</p><p>6. Trả về phần tử ở cuối queue, nếu queue rỗng in ra -1.</p>

## Input
<p>- Dòng đầu tiên chứa số nguyên T là số bộ dữ liệu, mỗi bộ dữ theo dạng sau.</p><p>- Dòng đầu tiên chứa số nguyên n - lượng truy vấn (1 ≤ n ≤ 1000)</p><p>- N dòng tiếp theo, mỗi dòng sẽ ghi loại truy vấn như trên, với truy vấn loại 3 sẽ có thêm một số nguyên,không quá 10^6</p>

## Output
<p>- In ra kết quả của các truy vấn..<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
14
3 1
3 2
3 3
5
6
4
4
4
4
4
3 5
3 6
5
1
```
**Output:**
```text
1
3
5
2
```


## Hint
Không có
