# Câu hỏi thường gặp (FAQ)

<details>
<summary>Ảnh và&nbsp;bảng LUT của tôi có&nbsp;bị tải lên máy chủ nào không?</summary>

Không. Toàn bộ quá trình xử lý, tạo bảng, kết xuất xem trước và&nbsp;đóng gói tệp lưu trữ ZIP đều diễn ra độc quyền trong bộ nhớ làm việc của trình duyệt. Các tệp và&nbsp;preset riêng của bạn không bao giờ rời khỏi máy tính.
</details>

<details>
<summary>Nên chọn cấp độ Hald CLUT và&nbsp;kích thước LUT đầu ra nào?</summary>

Đối với đại đa số tác vụ xử lý ảnh và&nbsp;video, lựa chọn tối ưu là&nbsp;tạo biểu đồ chuẩn **Level&nbsp;8 (512×512&nbsp;px)** và&nbsp;chọn lưới **33×33×33** khi chuyển đổi. Nếu bạn làm việc với dải chuyển màu bầu trời mịn hoặc cảnh quay logarit (Log) trong các dự án điện ảnh, hãy sử dụng **Level&nbsp;12** hoặc **Level&nbsp;16** và&nbsp;lưới đầu ra **65×65×65**.
</details>

<details>
<summary>Tại sao nên dùng PNG 16-bit thay vì PNG 8-bit thông thường hoặc JPEG cho&nbsp;Hald CLUT?</summary>

Hình ảnh 8-bit chỉ lưu trữ 256&nbsp;mức độ sáng trên mỗi kênh&nbsp;— khi tạo một LUT dày đặc (**Level&nbsp;8** trở lên), mức này không đủ, dẫn đến hiện tượng phân bậc rõ rệt (banding) trên các vùng chuyển màu mịn của bầu trời và&nbsp;làn da. Ngoài ra, tuyệt đối không lưu Hald CLUT ở&nbsp;định dạng **JPEG**, vì nén mất dữ liệu làm sai lệch giá trị điểm ảnh chính xác và&nbsp;phá hỏng khối màu. Chỉ sử dụng **định dạng PNG hoặc TIFF 16-bit không mất dữ liệu**.
</details>

<details>
<summary>Tại sao lại xuất hiện cảnh báo tối góc, nhiễu hoặc làm nét khi tải Hald CLUT lên?</summary>

3D&nbsp;LUT chỉ lưu trữ phép biến đổi màu toàn cục («màu nào đi vào&nbsp;→ màu nào đi ra») và&nbsp;về mặt vật lý không thể tái tạo các hiệu ứng cục bộ&nbsp;— tối góc (vignette), hạt phim (grain), làm nét, Texture, Clarity hay Dehaze. Nếu các thanh trượt này chưa được tắt trong Lightroom, Camera Raw hoặc Capture One trước khi xuất bảng Hald, chúng sẽ biến thành các đốm màu ngẫu nhiên và&nbsp;lỗi hình ảnh. Trình chuyển đổi sẽ cảnh báo trước cho&nbsp;bạn về điều này.
</details>

<details>
<summary>Tại sao tính năng kiểm tra lỗi đôi khi nhận diện nhầm?</summary>

Khi lưu lại các tệp **.CUBE** hoặc **.3DL** có&nbsp;sẵn với sự thay đổi lớn về mật độ lưới (ví dụ từ&nbsp;**17³** lên **65³**) hoặc với các đường cong nghệ thuật có&nbsp;độ tương phản cực cao, phép nội suy toán học có&nbsp;thể khiến thuật toán nhầm là&nbsp;vi&nbsp;tương phản hoặc hạt nhiễu. Tuy nhiên, trong phần lớn trường hợp tính năng này hoạt động rất đáng tin cậy và&nbsp;thuật toán luôn được cải tiến liên tục.
</details>

<details>
<summary>Tại sao tệp .VLT của tôi lại được đổi thành tên ngắn 8&nbsp;ký tự và&nbsp;có&nbsp;lưới 17³?</summary>

Kích thước khối nhỏ gọn **17³** và&nbsp;tên ngắn theo chuẩn **8.3** (tối đa 8&nbsp;ký tự Latinh không dấu cách) là&nbsp;yêu cầu kỹ thuật của các dòng máy quay đời cũ **Panasonic VariCam và&nbsp;Lumix**, vốn vẫn được sử dụng rộng rãi khi ghi hình. Để&nbsp;phần sụn (firmware) của các máy quay này nhận diện chắc chắn tệp từ&nbsp;thẻ nhớ, trình chuyển đổi tự động điều chỉnh tên và&nbsp;mật độ lưới theo chuẩn này.
</details>

<details>
<summary>Tại sao một số tệp bị bỏ qua với trạng thái «Đã là .CUBE 33³»?</summary>

Nếu tệp đầu vào đã&nbsp;có&nbsp;chính xác cùng định dạng và&nbsp;kích thước lưới được chọn ở&nbsp;đầu ra (ví dụ bạn đang chuyển đổi **.CUBE 33³** sang **.CUBE 33³**), trình chuyển đổi sẽ bỏ qua để&nbsp;không ghi đè một tệp giống hệt một cách vô ích. Nếu muốn lưu bảng sang định dạng khác hoặc thay đổi mật độ khối, hãy chọn định dạng hoặc kích thước lưới tương ứng.
</details>

<details>
<summary>Tại sao màu sắc trong bản xem trước có&nbsp;thể hơi khác so&nbsp;với trình dựng phim hoặc trình phát của tôi?</summary>

Việc hiển thị chịu ảnh hưởng bởi gam màu của màn hình (**sRGB** hoặc **Display P3**&nbsp;— có&nbsp;thể chuyển đổi trên thanh tiêu đề của trình chuyển đổi) và&nbsp;không gian màu của tài liệu nguồn (**Rec.709** so&nbsp;với **Log / HLG / PQ**). Trình chuyển đổi áp dụng LUT trực tiếp trong không gian gam màu đã&nbsp;chọn mà không có sự dịch chuyển gamma ẩn của hệ thống hay các thiết lập màu bổ sung của trình dựng phim.
</details>

<details>
<summary>Tại sao OBS Studio cần định dạng OBS CLUT khi đã&nbsp;hiểu .CUBE?</summary>

Định dạng **OBS CLUT** là&nbsp;kết cấu (texture) gốc dành cho&nbsp;OBS Studio với kích thước **512×512&nbsp;px** (lưới 64³), được nạp trực tiếp vào bộ nhớ video mà không cần phân tích tọa độ văn bản hay tính toán lại lưới. Trên thực tế, điều này mang lại ba lợi ích:
1. **Khởi chạy và&nbsp;chuyển cảnh tức thì** không bị khựng nhẹ, ngay cả khi có&nbsp;nhiều LUT nặng đang bật trên các nguồn.
2. **Mật độ bảng cao hơn (64³)** so&nbsp;với **.CUBE** tiêu chuẩn (33³), giúp loại bỏ hiện tượng phân bậc trên các dải chuyển màu nền mịn hoặc ánh sáng của streamer.
3. **Giảm tải cho&nbsp;GPU theo thời gian thực:** kết cấu 2D&nbsp;gốc ở&nbsp;định dạng PNG/RGBA được shader của OBS đọc trực tiếp bằng bộ lọc song tuyến tính phần cứng, điều này đặc biệt rõ rệt trên các máy tính cấu hình thấp và&nbsp;máy tính xách tay dùng đồ họa tích hợp.
</details>

<details>
<summary>Có&nbsp;thể chuyển preset từ&nbsp;Lightroom hoặc Photoshop sang định dạng cho&nbsp;OBS Studio không?</summary>

Có, và&nbsp;không cần chuyển đổi hai lần: trong trình tạo hãy chọn ngay biểu đồ chuẩn **OBS CLUT (512×512&nbsp;px)**, áp dụng preset của bạn lên đó trong Lightroom hoặc Photoshop rồi xuất dưới dạng PNG 16-bit&nbsp;— tệp thu được đã&nbsp;sẵn sàng để&nbsp;dùng trong bộ lọc «Áp dụng LUT» của OBS Studio. Tìm hiểu thêm về cách chuyển preset chính xác trong các bài viết về [Lightroom](help-lightroom.md) và&nbsp;[Photoshop](help-photoshop.md).
</details>

<details>
<summary>Tại sao các 1D&nbsp;LUT của tôi lại được chuyển đổi thành khối 3D&nbsp;65³?</summary>

Các định dạng **.3DL**, **.VLT**, **Hald CLUT** và&nbsp;**OBS CLUT** về bản chất đều là&nbsp;ba chiều (3D). Để&nbsp;bạn có&nbsp;thể sử dụng các đường cong 1D&nbsp;của mình trong mọi phần mềm, máy quay và&nbsp;trình phát trực tiếp mà không làm mất đi dù chỉ một chút độ mượt của chuyển sắc, trình chuyển đổi tự động mở rộng bảng 1D&nbsp;thành một khối 3D&nbsp;mật độ cao kích thước **65×65×65**.
</details>

<details>
<summary>Tại sao một số 1D&nbsp;LUT của tôi không được nhận diện chính xác?</summary>

Các phần mềm và&nbsp;thiết bị hiệu chuẩn khác nhau có&nbsp;thể sử dụng cùng một phần mở rộng tệp (ví dụ: **.lut**, **.1dl** hoặc **.1dlut**) cho&nbsp;các định dạng có&nbsp;cấu trúc khác nhau&nbsp;— từ&nbsp;bảng văn bản Iridas đến tệp nhị phân độc quyền, đường cong có&nbsp;tiêu đề không chuẩn hoặc bảng tích hợp sẵn shaper. Do không có tiêu chuẩn thống nhất cho&nbsp;các phần mở rộng này, trình phân tích phổ quát không phải lúc nào cũng nhận diện chính xác một biến thể hiếm gặp. Trong những trường hợp như vậy, bạn nên xuất trước bảng màu từ&nbsp;phần mềm gốc sang định dạng chuẩn **.CUBE**.
</details>
