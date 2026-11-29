# [DSA7E_16] Chọn đường ít trạm xe buýt nhất

- **Internal ID:** `6611`
- **Time Limit:** 1000 ms
- **Memory Limit:** 256 MB
- **Difficulty:** Low
- **Tags:** DSA
- **AC / Submissions:** 3 / 3

---

## Đề bài
<p>Trong một hệ thống giao thông công cộng giả định, các trạm xe buýt được kết nối với nhau bởi các tuyến xe buýt trực tiếp. Khi bạn muốn đi từ một trạm xuất phát (nhà) đến một trạm đích (trường), bạn có thể phải chuyển nhiều tuyến xe buýt và dừng lại ở nhiều trạm trung gian. Mỗi lần bạn di chuyển từ một trạm này sang một trạm khác trên cùng một tuyến xe buýt hoặc khi chuyển tuyến, đó được coi là một &quot;trạm dừng&quot; (tương đương với một &quot;hop&quot; trong mạng máy tính). Bài toán đặt ra là tìm cách đi từ trạm xuất phát đến trạm đích sao cho tổng số &quot;trạm dừng&quot; là ít nhất.</p><p>Chúng ta có thể mô hình hóa hệ thống này bằng một đồ thị vô hướng, trong đó mỗi trạm xe buýt là một đỉnh, và mỗi kết nối trực tiếp giữa hai trạm (bởi một tuyến xe buýt) là một cạnh. Vì số lượng trạm dừng là như nhau trên mọi kết nối trực tiếp (mỗi cạnh có &quot;trọng số&quot; bằng 1), bài toán trở thành tìm đường đi ngắn nhất trong đồ thị không trọng số, tính bằng số lượng cạnh.</p><p>Với thông tin về cấu trúc mạng lưới xe buýt (các kết nối giữa các trạm) và một danh sách các yêu cầu đi lại (từ trạm này đến trạm kia), hãy xác định số trạm dừng tối thiểu cho mỗi yêu cầu.</p>

## Input
<p>Đầu tiên, chương trình sẽ đọc một số, gọi là `t`, cho biết có bao nhiêu bộ dữ liệu bạn cần xử lý. (`t` sẽ là 1 hoặc lớn hơn).</p><p>Sau đó, đối với mỗi bộ dữ liệu (testcase):</p><p>- Dòng đầu tiên: Chứa hai số, `N` và `M`, cách nhau bởi dấu cách.</p><p>-`N` là tổng số trạm xe buýt trong hệ thống. Số này sẽ từ 1 đến 100. Các trạm sẽ được đánh số lần lượt là 0, 1, 2, ..., đến N-1.</p><p>-`M` là tổng số kết nối trực tiếp giữa các trạm (tức là số tuyến xe buýt trực tiếp giữa hai trạm). Số này sẽ từ 0 đến N*(N-1)/2.</p><p>- `M` dòng tiếp theo: Mỗi dòng chứa hai số `u` và `v`, cách nhau bởi dấu cách, biểu thị có một kết nối trực tiếp giữa trạm `u` và trạm `v`. Kết nối là hai chiều (vô hướng).</p><p>- Dòng tiếp theo: Chứa một số, gọi là `Q`, chobiết có bao nhiêu yêu cầu đi lại bạn cần trả lời cho bộ dữ liệu này. (`Q` sẽ từ 1 đến 100).</p><p>- `Q` dòng tiếp theo: Mỗi dòng chứa hai số, `xuat_phat` và `dich`, cách nhau bởi dấu cách. Đây là ID của trạm xuất phát và trạm đích cho một hành trình. `xuat_phat` và `dich` sẽ luôn nằm trong khoảng từ 0 đến N-1. `xuat_phat` có thể trùng với `dich`.</p>

## Output
<p>Với mỗi yêu cầu đi lại (`xuat_phat`, `dich`), in ra trên một dòng riêng số lượng trạm dừng tối thiểu cần thiết để đi từ `xuat_phat` đến `dich`. Nếu không có đường đi nào giữa hai trạm này, in ra -1.<br /></p>

## Sample Tests
### Ví dụ 1
**Input:**
```text
1
6 4
0 1
0 2
1 3
2 3
2
0 3
0 4
```
**Output:**
```text
2
-1
```


## Hint
Không có
