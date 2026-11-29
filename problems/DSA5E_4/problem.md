# [DSA5E_4] Đổi tiền Tham lam

- **Internal ID:** `6649`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 5 / 6

---

## Đề bài
<p>Cho một hệ thống tiền tệ với các mệnh giá là {1, 5, 10, 25}. Khi cần đổi một số tiền có tổng giá trị là S, chúng ta áp dụng một chiến lược &quot;tham lam&quot;: ở mỗi bước, luôn chọn đồng tiền có mệnh giá lớn nhất mà không vượt quá số tiền còn lại cần đổi. Bài toán đặt ra là, với một tổng số tiền S cho trước, hãy tính xem chiến lược tham lam này sẽ sử dụng tổng cộng bao nhiêu đồng tiền để đổi lấy số tiền S.<br /></p>

## Input
<p>Chương trình sẽ đọc một số nguyên duy nhất S.<br /></p>

## Output
<p>In ra trên một dòng duy nhất tổng số đồng tiền được sử dụng bởi chiến lược tham lam để đổi lấy số tiền S.</p><p>Nếu S là số âm, in ra -1. (Với các mệnh giá{1, 5, 10, 25}, mọi S &gt;= 0 đều có thể đổi được bằng chiến lược tham lam).</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
67
```
**Output:**
```text
6
```


## Hint
Không có
