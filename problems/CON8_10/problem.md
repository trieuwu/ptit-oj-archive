# [CON8_10] BIẾN ĐỔI SỐ TỰ NHIÊN

- **Internal ID:** `5699`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** QUEUE
- **AC / Submissions:** 350 / 456

---

## Đề bài
<p>Cho số tự nhiên N (N&lt;10^9) và hai phép biến đổi (a), (b) dưới đây.</p><p>- Thao tác (a): Trừ N đi 1 (N=N-1). Ví dụ N=17, thao tác (a) biến đổi N = N-1 =16.</p><p>- Thao tác (b): N = max(u,v) nếu u*v =N (u&gt;1, v&gt;1). Ví dụ N=16, thao tác (b) có thểbiến đổi N = max(2, 8)=8 hoặc N=max(4, 4)=4.</p><p>Chỉ được phép sử dụng hai thao tác (a) hoặc (b), hãy biến đổi N thành 1 sao số các thao tác (a),(b) được thực hiện ít nhất. Ví dụ với N=17, số các phép (a), (b) nhỏ nhất biến đổi N thành 1 là 4bước như sau:</p><p>Thao tác (a): N = N-1 = 17-1 = 16</p><p>Thao tác (b): 16 = max(4,4) = 4</p><p>Thao tác (b): 4 = max(2,2) = 2</p><p>Thao tác (a): 2 = 2-1 = 1</p>

## Input
<p>-Dòng đầu tiên ghi lại số tự nhiên T là số lượng Test;</p><p>- T dòng kế tiếp mỗi dòng ghi lại một bộ Test. Mỗi test là một số N.</p>

## Output
<p>-Đưa ra kết quả mỗi test theo từng dòng.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
3
17
50
100
```
**Output:**
```text
4
5
5
```


## Hint
Không có
