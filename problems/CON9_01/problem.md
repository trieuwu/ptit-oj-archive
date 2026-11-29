# [CON9_01] CHUYỂN DANH SÁCH SANG DANH SÁCH KỀ.

- **Internal ID:** `5671`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** CONTEST9
- **AC / Submissions:** 228 / 1934

---

## Đề bài
<p>Cho đồ thị vô hướng G=&lt;V, E&gt; được biểu diễn dưới dạng danh sách cạnh. Hãy viết chương trìnhthực hiện chuyển đổi biểu diễn đồ thị dưới dạng danh sách kề.</p>

## Input
<p>- Dòng đầu tiên đưa vào T là số lượng bộ test.</p><p>- Những dòng tiếp theo đưa vào các bộ test. Mỗi bộ test gồm |E| +1 dòng: dòng đầu tiênđưa vào hai số |V|, |E| tương ứng với số đỉnh và số cạnh của đồ thị; |E| dòng tiếp theođưa vào các bộ đôi u ∈ V, v∈V tương ứng với một cạnh của đồ thị.</p><p>- T, |V|, |E| thỏa mãn ràng buộc: 1≤T≤200; 1≤|V|≤10^3; 1≤|E|≤|V|(|V|-1)/2;</p>

## Output
<p>- Đưa ra danh sách kề của các đỉnh tương ứng theo khuôn dạng của ví dụ dưới đây. Cácđỉnh trong danh sách in ra theo thứ tự tăng dần.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
6 9
1 2
1 3
2 3
2 5
3 4
3 5
4 5
4 6
5 6
```
**Output:**
```text
1: 2 3
2: 1 3 5
3: 1 2 4 5
4: 3 5 6
5: 2 3 4 6
6: 4 5
```


## Hint
Không có
