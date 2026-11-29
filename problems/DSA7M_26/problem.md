# [DSA7M_26] TỐI ƯU HÓA MẠNG LƯỚI TÀU ĐIỆN NGẦM (MINIMUM SPANNING TREE)

- **Internal ID:** `6594`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** DSA
- **AC / Submissions:** 4 / 14

---

## Đề bài
<p style="margin-left: 0cm;">Một thành phố có N quận. Chính quyền thành phố muốn xây dựng một hệ thống tàu điện ngầm để kết nối tất cả các quận lạivới nhau. Biết chi phí xây dựng trực tiếp giữa một số cặp quận. Mục tiêu là xây dựng hệ thống với tổng chi phí thấp nhất, đảm bảo rằng từ bất kỳ quận nào cũng có thể đi đến bất kỳ quận nào khác (tức là đồ thị các quận và tuyến tàu điện ngầm phải liên thông).</p><p style="margin-left: 0cm;">Cho thông tin về chi phí xây dựng giữa M cặp quận. Hãy viết chương trình tìm tổng chi phí tối thiểu để xây dựng hệ thống tàu điện ngầm này. Bạn có thể sử dụng thuật toán Kruskal hoặc Prim để giải quyết bài toán Cây Bao Trùm Nhỏ Nhất (Minimum Spanning Tree - MST).</p>

## Input
<p>Dòng đầu tiên chứa số lượng testcase t (tge1). Với mỗi testcase: - Dòng đầu tiên chứa hai số nguyên N và M (1leNle1000, 0leMleNtimes(N−1)/2), lần lượt là số quận và số lượng cặp quận có chi phí xây dựng trực tiếp. - M dòng tiếp theo, mỗi dòng chứa ba số nguyên u, v, w (1leu,vleN, uneqv, 1lewle106), biểu thị chi phí<span style="color: rgb(24, 128, 56);">w</span>để xây dựng tuyến tàu điện ngầm trực tiếp giữa quận<span style="color: rgb(24, 128, 56);">u</span>và quận<span style="color: rgb(24, 128, 56);">v</span>.<br /></p>

## Output
<p>Với mỗi testcase, in ra trên một dòng riêng tổng chi phí tối thiểu để xây dựng hệ thống tàu điện ngầm. Nếu không thể kết nối tất cả các quận, in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
4 5
1 2 1
1 3 3
2 3 2
2 4 4
3 4 5
1
3 1
1 2 10
```
**Output:**
```text
7
-1
```


## Hint
Không có
