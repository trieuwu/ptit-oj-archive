# [CON7_21] Phần tử bên phải nhỏ hơn

- **Internal ID:** `5786`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** STACK
- **AC / Submissions:** 270 / 406

---

## Đề bài
<p>Cho mảng A[] gồm n phần tử. Hãy đưa ra các phần tử nhỏ hơn tiếp theo của phần tử lớn hơn</p><p>đầu tiên phần tử hiện tại. Nếu phần tử hiện tại không có phần tử lớn hơn tiếp theo ta xem là -1.</p><p>Nếu phần tử không có phần tử nhỏ hơn tiếp theo ta cũng xem là -1. Ví dụ với mảng A[] = {5, 1,</p><p>9, 2, 5, 1, 7} ta có kết quả là ans = {2, 2, -1, 1, -1, -1, -1} vì:</p><p>Next Greater Right Smaller</p><p>5 -&gt; 9            9 -&gt; 2</p><p>1 -&gt; 9            9 -&gt; 2</p><p>9 -&gt; -1           -1 -&gt; -1</p><p>2 -&gt; 5             5 -&gt; 1</p><p>5 -&gt; 7             7 -&gt; -1</p><p>1 -&gt; 7             7 -&gt; -1</p><p>7 -&gt; -1            7 -&gt; -1</p>

## Input
<p>- Dòng đầu tiên đưa vào số lượng bộ test T;</p><p>- Những dòng tiếp theo mỗi dòng đưa vào một bộ test. Mỗi bộ test gồm hai dòng:</p><p>dòng thứ nhất đưa vào n là số phần tử của mảng A[], dòng tiếp theo đưa vào n số</p><p>A[i].</p><p>-T, n, A[i] thỏa mãn ràng buộc: 1≤T≤100; 1≤n, A[i] ≤106</p>

## Output
<p>- Đưa ra kết quả mỗi test theo từng dòng.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
7
5 1 9 2 5 1 7
8
4 8 2 1 9 5 6 3
```
**Output:**
```text
2 2 1 1 -1 -1 -1
2 5 5 5 -1 3 -1 -1
```


## Hint
Không có
