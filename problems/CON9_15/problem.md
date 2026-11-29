# [CON9_15] ĐẾM SỐ THÀNH PHẦN LIÊN THÔNG VỚI DFS.

- **Internal ID:** `5664`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** GRAPH
- **AC / Submissions:** 625 / 930

---

## Đề bài
<p>Cho đồ thị vô hướng G=&lt;V, E&gt; được biểu diễn dưới dạng danh sách cạnh. Hãy tìm số thành phầnliên thông của đồ thị bằng thuật toán DFS.</p>

## Input
<p>- Dòng đầu tiên đưa vào T là số lượng bộ test.</p><p>- Những dòng tiếp theo đưa vào các bộ test. Mỗi bộ test gồm 2 dòng: dòng đầu tiên đưavào hai số |V|, |E| tương ứng với số đỉnh và số cạnh; Dòng tiếp theo đưa vào các bộ đôiu<span style="color: rgb(81, 90, 110);">∈</span>V, v<span style="color: rgb(81, 90, 110);">∈</span>V tương ứng với một cạnh của đồ thị.</p><p>- T, |V|, |E| thỏa mãn ràng buộc: 1≤T≤100; 1≤|V|≤10$^3$ ; 1≤|E|≤|V|(|V|-1)/2;</p>

## Output
<p>-Đưa ra số thành phần liên thông của đồ thị bằng thuật toán DFS.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
6 6
1 2 1 3 2 3 3 4 3 5 4 5
```
**Output:**
```text
2
```


## Hint
Không có
