# [CON9_13] ĐƯỜNG THI THEO BFS TRÊN ĐỒ THỊ CÓ HƯỚNG

- **Internal ID:** `5662`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** GRAPH
- **AC / Submissions:** 482 / 687

---

## Đề bài
<p>Cho đồ thị có hướng G=&lt;V, E&gt; được biểu diễn dưới dạng danh sách cạnh. Hãy tìm đường đi từđỉnh u∈V đến đỉnh v∈V trên đồ thị bằng thuật toán BFS.</p>

## Input
<p style="margin-left: 0px;">- Dòng đầu tiên đưa vào T là số lượng bộ test.</p><p>- Những dòng tiếp theo đưa vào các bộ test. Mỗi bộ test gồm 2 dòng: dòng đầu tiên đưavào bốn số |V|, |E|, s<span style="color: rgb(51, 51, 51);">∈</span>V, t<span style="color: rgb(51, 51, 51);">∈</span>V tương ứng với số đỉnh, số cạnh, đỉnh u, đỉnh v; Dòng tiếp theo đưa vào các bộ đôi u∈V, v∈V tương ứng với một cạnh của đồ thị.</p><p>- T, |V|, |E| thỏa mãn ràng buộc: 1≤T≤100; 1≤|V|≤10^3; 1≤|E|≤|V|(|V|-1)/2;</p>

## Output
<p>- Đưa ra đường đi từ đỉnh s đến đỉnh t của mỗi test theo thuật toán BFS của mỗi test theokhuôn dạng của ví dụ dưới đây. Nếu không có đáp án, in ra -1.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
6 9 1 6
1 2 2 5 3 1 3 2 3 5 4 3 5 4 5 6 6 4
```
**Output:**
```text
1 2 5 6
```


## Hint
Không có
