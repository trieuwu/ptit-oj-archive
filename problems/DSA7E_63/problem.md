# [DSA7E_63] BIỂU DIỄN BẰNG ĐỒ THỊ CÓ HƯỚNG

- **Internal ID:** `6622`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p>Trong hệ thống quản lý môn học, một số môn học yêu cầu sinh viên phải hoàn thành các môn học tiên quyết trước khi có thể đăng ký. Mối quan hệ này có thể được biểu diễn bằng một đồ thị có hướng, trong đó mỗi môn học là một đỉnh và một cạnh có hướng từ môn A đến môn B biểu thị A là môn tiên quyết của B. Nhiệm vụ của bạn là, với mỗi môn học được yêu cầu, hãy xác định số lượng môn học tiên quyết trực tiếp mà nó có.<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa một số N, là tổng số môn học trong hệ thống. Các môn học sẽ được đánh số từ 0 đến N-1. (N sẽ từ 1 đến100).</p><p>- Dòng thứ hai: Chứa N chuỗi (tên môn học), cách nhau bởi dấu cách.</p><p>- Dòng tiếp theo: Chứa một số M, là tổng số mối quan hệ tiên quyết trực tiếp. (M sẽ từ 0 đến N*(N-1)/2).</p><p>- M dòng tiếp theo: Mỗi dòng chứa hai chuỗi `mon_tien_quyet mon_sau`, cách nhau bởi dấu cách, biểu thị `mon_tien_quyet` là môn tiên quyết của `mon_sau`.</p><p>- Dòng tiếp theo: Chứa một số Q, cho biết có bao nhiêu yêu cầu truy vấn bạn cần trả lời cho bộ dữ liệu này. (Q sẽ từ 1 đến 100).</p><p>- Q dòng tiếp theo: Mỗi dòng chứa một chuỗi `mon_can_kiem_tra`. Đây là tên của môn học mà bạn cần tìm số lượng môn tiên quyết trực tiếp của nó.</p>

## Output
<p>Với mỗi yêu cầu truy vấn (`mon_can_kiem_tra`), in ra trên một dòng riêng số lượng môn học tiên quyết trực tiếp của nó. Nếu tên môn học không tồn tại trong danh sách, in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4
Toan_CC CTDL_GT Lap_trinh_CB Cau_truc_roi_rac
3
Lap_trinh_CB CTDL_GT
Toan_CC CTDL_GT
Cau_truc_roi_rac CTDL_GT
2
CTDL_GT
Lap_trinh_CB
```
**Output:**
```text
3
0
```


## Hint
Không có
