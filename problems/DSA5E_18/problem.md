# [DSA5E_18] Bài toán Liệt kê Hoán vị bằng Quay lui

- **Internal ID:** `6646`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 3 / 6

---

## Đề bài
<p>Cho tập hợp S = {1, 2, 3}. Yêu cầu đặt ra là liệt kê tất cả các hoán vị có thể có của các phần tử trong tập hợp này. Một hoán vị là một cách sắp xếp các phần tử của tập hợp theo một thứ tự nhất định.Ví dụ, với tập {1, 2}, các hoán vị là {1, 2} và {2, 1}.</p><p>Bài toán này có thể được giải quyết một cách hệ thống bằng kỹ thuật quay lui (backtracking). Ý tưởng chính của quay lui trong trường hợp này là xây dựng từng hoán vị từng bước một. Tại mỗi bước, chúng ta chọn một phần tử từ tập hợp ban đầu chưa được sử dụng và đặt nó vào vị trí hiện tại trong hoán vị đang xây dựng. Sau khi đặt xong, chúng ta đệ quy gọi hàm xử lý cho vị trí tiếp theo. Nếu chúng ta đã xây dựng xong một hoán vị có đủ N phần tử (ở đây N=3), chúng ta ghi nhận kết quả. Sau khi xử lý xong cho một lựa chọn ở vị trí hiện tại (hoặc khi nhánh đệ quy kết thúc), chúng ta &quot;quay lui&quot;bằng cách loại bỏ phần tử đã chọn khỏi vị trí đó và đánh dấu nó là chưa sử dụng trở lại, để thử các lựa chọn khác cho vị trí hiện tại.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là t, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (t sẽ là 1 hoặc lớn hơn).</p><p>Đối với mỗi bộ dữ liệu (testcase), không có thêm dữ liệu vào cụ thể nào khác ngoài số lượng testcase đã đọc ở trên, vì tập hợp cần hoán vị là cố định {1, 2, 3}.</p>

## Output
<p>Với mỗi bộ dữ liệu (testcase), in ra tất cả các hoán vị của tập {1, 2, 3}. Mỗi hoán vị được in ra trên một dòng riêng biệt,các phần tử cách nhau bởi dấu cách. Các hoán vị cần được in ra theo thứ tự từ điển (lexicographical order).<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
```
**Output:**
```text
1 2 3
1 3 2
2 1 3
2 3 1
3 1 2
3 2 1
```


## Hint
Không có
