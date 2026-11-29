# [SCTDL075] Hình thành mảng đích

- **Internal ID:** `5805`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Mid
- **Tags:** SCTDL
- **AC / Submissions:** 98 / 146

---

## Đề bài
<p style="margin-left: 0cm; text-align: justify;">Bạn được cung cấpmột mảng số nguyên target. Bạn có một mảng số nguyên initialcó cùng kích thướctargetvới tất cả các phần tử ban đầu bằng không. Trong một thao tác, bạn có thểchọn bất kỳ mảng con nào từ đó initialvà tăng từng giá trị lên một. Trả về sốlượng thao tác tối thiểu để tạo thành một targetmảng từ initial. Các trường hợpthử nghiệm được tạo sao cho câu trả lời khớp với số nguyên 32 bit.</p><p style="margin-left: 0cm; text-align: justify;">Ví dụ: Đầu vào:target = [1,2,3,2,1]</p><p style="margin-left: 0cm;">Đầu ra: 3</p><p style="margin-left: 0cm;">Giải thích: Chúng ta cần ít nhất 3 thao tác đểtạo mảng mục tiêu từ mảng ban đầu.</p><p style="margin-left: 0cm;">[ 0,0,0,0,0 ] tăng 1 từ chỉ số 0 đến4 (bao gồm).</p><p style="margin-left: 0cm;">[1, 1,1,1 ,1] tăng 1 từ chỉ số 1 đến3 (bao gồm).</p><p style="margin-left: 0cm;">[1,2, 2 ,2,1] tăng 1 tại chỉ số 2.</p><p>[1,2,3,2,1] mảng mục tiêu được hình thành</p>

## Input
<p style="margin-left: 0cm;">- Số lượng testcaset(t≥1).</p><p>- Mỗi testcase nhập vào một mảng đích (target)</p>

## Output
<p>- Vớimỗi test đưa ra kết quả tìm được<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
5
1 2 3 2 1
```
**Output:**
```text
3
```


## Hint
Không có
