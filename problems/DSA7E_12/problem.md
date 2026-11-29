# [DSA7E_12] Bạn chung trong mạng xã hội

- **Internal ID:** `6615`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong một mạng xã hội đơn giản, các cá nhân được coi là các nút (node), và một kết nối bạn bè được coi là một cạnh (edge) giữa hai nút. Mối quan hệ bạn bè là hai chiều (vô hướng). Bài toán đặt ra là, khi được cung cấp hai cá nhân, hãy tìm số lượng bạn bè chung giữa họ.<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là `t`, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (`t` sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>-Dòng đầu tiên: Chứa hai số, `N` và `M`, cách nhau bởi dấu cách.</p><p>-`N` là tổng số cá nhân trong mạng. Số này sẽ từ 1 đến 100. Các cá nhân sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</p><p>-`M` là tổng số mối quan hệ bạn bè. Số này sẽ từ 0 đến N*(N-1)/2 (số cạnh tối đa trong đồ thị đầy đủ).</p><p>-`M` dòng tiếp theo: Mỗi dòng chứa hai số `u` và `v`, cách nhau bởi dấu cách, biểu thị có một mối quan hệ bạn bè giữa cá nhân `u` và cá nhân `v`. Mối quan hệ là hai chiều (vô hướng).</p><p>-Dòng tiếp theo: Chứa một số, gọi là `Q`, cho biết có bao nhiêu yêu cầu tìm bạn bè chung bạn cần trả lời cho bộ dữ liệu này. (`Q` sẽ từ 1 đến 100).</p><p>-`Q` dòng tiếp theo: Mỗi dòng chứa hai số, `ca_nhan_A` và `ca_nhan_B`, cách nhau bởi dấu cách. Đây là ID của hai cá nhân cần tìm bạn bè chung. `ca_nhan_A` và `ca_nhan_B` sẽ luôn nằm trong khoảng từ 0 đến N-1. `ca_nhan_A` có thể trùng với `ca_nhan_B`.</p>

## Output
<p>Với mỗi yêu cầu tìm bạn bè chung (`ca_nhan_A`, `ca_nhan_B`), in ra trên một dòng riêng số lượng bạn bè chung giữa họ. Nếu không có bạn bè chung, in ra 0.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5 4
0 1
0 2
1 3
2 4
2
0 3
1 2
```
**Output:**
```text
0
0
```


## Hint
Không có
