# [DSA4M_1] THÁP HÀ NỘI

- **Internal ID:** `6564`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 2 / 2

---

## Đề bài
<p><span style="color: rgb(26, 28, 30);">Bài toán Tháp Hà Nội là một trò chơi giải đố toán học kinh điển. Trò chơi gồm ba cọc (thường được đánh số 1, 2, và 3) và một số đĩa có kích thước khác nhau. Ban đầu, tất cả các đĩa được xếp chồng lên cọc 1 theo thứ tự giảm dần của kích thước (đĩa lớn nhất ở dưới cùng). Mục tiêu là chuyển toàn bộ chồng đĩa từ cọc 1 sang cọc 3, tuân thủ các quy tắc sau:</span></p><ol><li>Chỉ     được di chuyển một đĩa tại một thời điểm.</li><li>Một     đĩa lớn hơn không bao giờ được đặt lên trên một đĩa nhỏ hơn.</li><li>Các     đĩa chỉ có thể được di chuyển giữa các cọc.</li></ol><p><span style="color: rgb(26, 28, 30);">Bạn được cung cấp số lượng đĩa N. Nhiệm vụ của bạn là viết một hàm đệ quy để giải bài toán này và in ra trình tự các bước di chuyển đĩa từ cọc 1 sang cọc 3, sử dụng cọc 2 làm cọc trung gian. Bạn chỉ cần in ra cọc nguồn và cọc đích của mỗi bước di chuyển theo đúng thứ tự.</span></p>

## Input
<p><span style="color: rgb(26, 28, 30);">Chương trình sẽ đọc một số nguyên dương duy nhất, là số lượng đĩa</span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">.<br /></span><span style="color: rgb(26, 28, 30);">N</span><span style="color: rgb(26, 28, 30);">sẽ từ 1 đến 10.</span><br /></p>

## Output
<p><span style="color: rgb(26, 28, 30);">In ra mỗi bước di chuyển trên một dòng riêng biệt theo định dạng: &quot;Y Z&quot;, trong đó Y là số thứ tự cọc nguồn, và Z là số thứ tự cọc đích. Các cọc được đánh số 1, 2, 3.</span><br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3
```
**Output:**
```text
1 3
1 2
3 2
1 3
2 1
2 3
1 3
```


## Hint
Không có
