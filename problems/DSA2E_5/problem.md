# [DSA2E_5] THÁP HÀ NỘI (MÔ PHỎNG DI CHUYỂN CỌC)

- **Internal ID:** `6548`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Yêu cầu: Mô phỏng các bước di chuyển đĩa trong trò chơi Tháp Hà Nội (3 cọc A, B, C; N đĩa) theo giải thuật đệ quy. Thay vì chỉ rõ đĩa nào, chương trình chỉ cần chỉ ra cọc nguồn và cọc đích của mỗi bước di chuyển đĩa (luôn là đĩa nhỏ nhất trên cùng cọc nguồn hợp lệ).<br />Giải thuật đệ quy Hanoi(N, nguon, dich, trung_gian): Nếu N=1: di chuyển đĩa từ nguon sang dich. Nếu N&gt;1: Hanoi (N-1, nguon, trung_gian, dich), di chuyển đĩa từ nguon sang dich, Hanoi(N-1, trung_gian, dich, nguon).</span><br /></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Đầu tiên, chương trình sẽ đọc một số nguyên dương t, cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case): Một dòng duy nhất chứa một số nguyên dương N (số đĩa, 1 &lt;= N &lt;= 10).</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">Với mỗi bộ dữ liệu (test case), in các bước di chuyển. Mỗi bước 1 dòng: &quot;[cọc nguồn] [cọcđích]&quot;. Cọc: A (nguồn ban đầu), B (trung gian), C (đích).</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
2
```
**Output:**
```text
A B
A C
B C
```


## Hint
Không có
