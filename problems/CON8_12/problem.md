# [CON8_12] KHOẢNG CÁCH XÂU KÝ TỰ

- **Internal ID:** `5701`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** QUEUE
- **AC / Submissions:** 266 / 773

---

## Đề bài
<p>Cho tập n xâu ký tự S và hai xâu s, t€S. Ta giả thiết các xâu ký tự S[i]€S có độ dài bằng nhau.Hãy tìm khoảng cách đường đi ngắn nhất từ s đến t. Biết từ một xâu ký tự bất kỳ ta chỉ đượcphép dịch chuyển đến xâu khác với nó duy nhất 1 ký tự. Ví dụ ta có tập các từ S = { POON,TOON, PLEE, SAME, POIE, PLEA, PLIE, POIN }, s = TOON, t = PLEA ta có độ dài đườngđi ngắn nhất là 7 tương ứng với các phép dịch chuyển :</p><p>TOON -&gt; POON –&gt; POIN –&gt; POIE –&gt;PLIE –&gt; PLEE –&gt; PLEA.</p>

## Input
<p>-Dòng đầu tiên đưa vào số lượng test T (T≤100).</p><p>- Mỗi test được tổ chức thành 2 dòng. Dòng thứ nhất ghi lại n là số từ trong S và haitừ s, t. Dòng thứ 2 đưa vào n xâu xâu ký tự của S; các xâu ký tự được viết cáchnhau một vài khoảng trống, có độ dài không vượt quá 10 kí tự.</p>

## Output
<p>-Đưa ra kết quả mỗi test theo từng dòng.</p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
8 TOON PLEA
POON TOON PLEE SAME POIE PLEA PLIE POIN
```
**Output:**
```text
7
```


## Hint
Không có
