# [KTCOBAN026] Bài toán người du lịch

- **Internal ID:** `4860`
- **Time Limit:** 3000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Kĩ thuật lập trình
- **AC / Submissions:** 427 / 849

---

## Đề bài
<p style="text-align: justify;">Một đất nước có $n$ thành phố $(1≤n≤20)$. Một người du lịch đến thành phố thứ nhất muốn đi thăm quan tất cả $n−1$ thành phố khác, mỗi thành phố đúng một lần, rồi quay trở lại thành phố xuất phát.</p><p>Cho biết chi phí đi lại giữa các thành phố. Nếu từ thành phố $i$ đến thành phố $j$ nào không mô tả chi phí đi lại thì có nghĩa là không có đường đi trực tiếp từ $i$ đến $j$. Hãy giúp người du lịch tìm hành trình với tổng chi phí là nhỏ nhất.</p>

## Input
<p>-Dòng đầu tiên chứa hai số nguyên dương $n,m$cách nhau bởi dấu cách $(n≤20,m&lt;400)$;</p><p>-$m$dòng tiếp theo mỗi dòng chứa ba số nguyên dương $i,j,c$ $(1≤i,j≤n,c≤10^6)$ biểu thị chi phí đi trực tiếp từ thành phố $i$đến thành phố $j$là $c$.</p>

## Output
<p>-Ghi ra duy nhất một số là tổng chi phí hành trình nhỏ nhất tìm được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2 2
1 2 6
2 1 10
```
**Output:**
```text
16
```


## Hint
Không có
