# [KT_002] Đường đi ngắn nhất

- **Internal ID:** `4990`
- **Time Limit:** 30000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** Cơ bản
- **AC / Submissions:** 167 / 234

---

## Đề bài
<p style="margin-left: 0cm;">Cho một bảng $A$ kích thước $m×n$ ($m$ dòng, $n$ cột), trên đó ghi các số nguyên không âm $aij$​ trong khoảng từ 0 đến 1000 với $1≤m, n≤100$. Trên bảng $A$, từ một ô $(i,j)$ (thuộc dòng thứ $i$ và cột thứ $j$) ta có thể di chuyển đến một trong các ô là $(i,j+1),(i−1,j+1)hoặc(i+1,j+1)$ trên cột kế tiếp (cột $j+1$). Giá trị của đường đi được tính theo tổng giá trị của các ô được đi qua trong quá trình di chuyển. Đường đi ngắn nhất là đường đi có giá trị nhỏ nhất.</p><p style="margin-left: 0cm;">Xuất phát từ một ô $(x,y)$ ở dòng thứ $x$ trên cột thứ $y$ trong bảng $A$ $(1≤x≤m,1≤y≤n)$, hãy tìm giá trị của đường đi ngắn nhất đến một ô bất kỳ thuộc cột $n$.</p><p style="margin-left: 0cm;">Ví dụ: Giả sử bảng A có kích thước 4x4 như sau:</p><p>4 4</p><p>1 2 3 4</p><p>5 6 7 8</p><p>9 10 11 12</p><p style="margin-left: 0cm;">13 14 15 16</p><p style="margin-left: 0cm;">Nếu xuất phát từ ô (1,1), ta có giá trị đường đi ngắn nhất là 10 (giá trị các ô đi qua: 1-&gt;2-&gt;3-&gt;4).</p><p>Nếu xuất phát từ ô (3, 2), ta có giá trị đường đi ngắn nhất là 21 (giá trị các ô đi qua:10-&gt;7-&gt;4).</p>

## Input
<p><span style="color: rgb(51, 51, 51);">-Số lượng testcase t (0&lt;t&lt;$10^3$).</span></p><p>- Với mỗi testcase:</p><ul><li>Dòng đầu ghi hai số  $m,n$ là số hàng và số cột của bảng;</li><li>$m$ dòng tiếp theo, dòng thứ $i$ ghi $n$ số trên hàng $i$ của bảng theo đúng thứ tự từ trái qua phải.</li><li>Dòng thứ $m+1$ ghi vị trí của ô xuất phát (hai số $x$ và $y$).</li></ul>

## Output
<p>Mỗi dòng tương ứng với một testcase ghi giá trị của đường đi ngắn nhất tìm được.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
2
4 3
4 15 2 
22 5 16 
24 37 28 
11 6 48 
4 2
6 10
15 9 17 6 15 5 16 3 8 1 
19 13 25 7 27 24 5 25 27 0 
6 37 1 15 22 2 31 11 21 29 
6 2 23 31 21 14 3 21 3 3 
7 48 12 22 31 52 26 29 26 46 
22 65 9 42 36 4 28 29 9 47 
2 1
```
**Output:**
```text
34
76
```


## Hint
Không có
