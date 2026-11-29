# [CON9_08] BFS TRÊN ĐỒ THỊ VÔ HƯỚNG

- **Internal ID:** `5657`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** GRAPH
- **AC / Submissions:** 707 / 1318

---

## Đề bài
<p>Cho đồ thị vô hướng G=&lt;V, E&gt; được biểu diễn dưới dạng danh sách cạnh. Hãy viết thuật toánduyệt theo chiều rộng bắt đầu tại đỉnh u∈V (BFS(u)=?)</p>

## Input
<p>- Dòng đầu tiên đưa vào T là số lượng bộ test.</p><p>- Những dòng tiếp theo đưa vào các bộ test. Mỗi bộ test gồm 2 dòng: dòng đầu tiên đưavào ba số |V|, |E|, u∈V tương ứng với số đỉnh, số cạnh và đỉnh bắt đầu duyệt; Dòng tiếptheo đưa vào các bộ đôi u∈V, v∈V tương ứng với một cạnh của đồ thị.</p><p>- T, |V|, |E| thỏa mãn ràng buộc: 1≤T≤200; 1≤|V|≤10^3; 1≤|E|≤|V|(|V|-1)/2;</p>

## Output
<p>- Đưa ra danh sách các đỉnh được duyệt theo thuật toán BFS(u) của mỗi test theo khuôndạng của ví dụ dưới đây.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
6 9 1
1 2 1 3 2 3 2 5 3 4 3 5 4 5 4 6 5 6
```
**Output:**
```text
1 2 3 5 4 6
```


## Hint
Không có
