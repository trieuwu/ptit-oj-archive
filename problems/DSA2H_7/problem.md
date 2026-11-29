# [DSA2H_7] PHÁT HIỆN VÀ XÓA VÒNG LẶP TRONG DSLK

- **Internal ID:** `6533`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** High
- **Tags:** DSA
- **AC / Submissions:** 0 / 139

---

## Đề bài
<p>Yêu cầu: Viết hàm phát hiện và xóa vòng lặp trong danh sách liên kết đơn (DSLK). Phát hiện vòng lặp: dùng thuật toán &quot;thợ săn và thỏ&quot; (Floyd&#039;s Cycle-Finding Algorithm) - 2 con trỏ tốc độ 1x và 2x. Nếu gặp nhau thì có vòng lặp.<br />Xác định điểm bắt đầu: Sau khi gặp nhau, di chuyển 1 con trỏ về head, cả hai đi 1 bước cho đến khi gặp lại. Điểm gặp lại là điểm bắt đầu.<br />Xóa vòng lặp: Tìm nút ngay trước điểm bắt đầu trong vòng lặp, đặt con trỏ next của nó về NULL.<br /></p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số nguyên dương t,cho biết số lượng bộ dữ liệu (test case) cần xử lý. Sau đó, đối với mỗi bộ dữ liệu (test case):</p><ul><li>Dòng đầu tiên chứa một số nguyên dương N (số nút, 1 &lt;= N &lt;= 100).</li><li>Dòng tiếp theo chứa N số nguyên, cách nhau bởi dấu cách, là giá trị N nút từ head.</li><li>Dòng thứ ba chứa một số nguyên ChiSoBatDauVongLap, là chỉ số (0-indexed) của nút mà con trỏ next của nút cuối cùng (nút thứ N) trong danh sách sẽ trỏ tới để tạo vòng lặp. -1 nghĩa là không có vòng lặp (0 &lt;= ChiSoBatDauVongLap &lt; N hoặc ChiSoBatDauVongLap = -1).</li></ul>

## Output
<p>Với mỗi bộ dữ liệu (test case), in trên một dòng giátrị các nút trong DSLK sau xử lý. Nếu không vòng lặp, in nguyên trạng. Nếu xóa vòng lặp, in phần &quot;đuôi&quot; và các nút trong vòng lặp (sau khi phá vỡ). Giá trị cách nhau dấu cách.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
1 2 3 4 5
2
```
**Output:**
```text
1 2 3 4 5
```


## Hint
Không có
