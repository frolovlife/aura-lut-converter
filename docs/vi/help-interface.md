# Bắt đầu nhanh và tổng quan giao diện

## Bắt đầu nhanh

Nếu bạn chỉ cần chuyển đổi một hoặc nhiều LUT mà không cần thiết lập phức tạp:

1. **Thêm tệp** — kéo thả các LUT cần chuyển đổi (hoặc cả thư mục / tệp nén ZIP) trực tiếp vào vùng nhập ở bảng bên trái hoặc nhấp vào đó để chọn tệp thủ công.
2. **Chọn định dạng đầu ra** — đánh dấu định dạng mong muốn trong danh sách (ví dụ: **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** hoặc **OBS CLUT**).
3. **Nhấn «Chuyển đổi»** — chương trình sẽ kiểm tra lỗi cho LUT, tính toán theo lưới đã chọn và đề xuất lưu tệp hoàn chỉnh hoặc tệp nén ZIP có cấu trúc.

Còn nếu bạn muốn tự tạo LUT từ đầu, tinh chỉnh thông số chuyển đổi hoặc chọn lọc trực quan các LUT tốt nhất trên bảng hiệu chuẩn và ảnh của riêng mình, hãy xem tổng quan các mô-đun bên dưới.

---

## Tổng quan các mô-đun chương trình

Cửa sổ **Aura LUT Converter** được chia thành thanh menu chính phía trên và ba bảng chứa bốn mô-đun làm việc bao quát toàn bộ quy trình xử lý màu.

### 1. Menu chính

* **Phím tắt** — bảng tra cứu đầy đủ các tổ hợp phím cho hệ điều hành của bạn.
* **Cài đặt** — chọn không gian màu hiển thị (**sRGB** / **Display P3**), quản lý hiển thị mô-đun, hành vi hàng đợi và thông báo, định dạng và chất lượng ảnh chụp màn hình, lưu cài đặt và ảnh đã tải lên giữa các phiên làm việc, cũng như các tùy chọn chẩn đoán LUT.
* **Trợ giúp** — hướng dẫn từng bước, mẹo cho trình chỉnh sửa ảnh, thông số kỹ thuật và câu hỏi thường gặp kèm giải đáp.
* **Giới thiệu** — tóm tắt tính năng, lịch sử phiên bản và thông tin tác giả.
* **Ngôn ngữ** — chuyển đổi tức thì ngôn ngữ giao diện và tài liệu (20 ngôn ngữ).

### 2. Trình tạo Identity Hald CLUT

Mô-đun ở phần trên của bảng bên trái (có thể tắt trong [cài đặt](help-settings.md)) tạo ra bảng tham chiếu trung tính không chỉnh màu (**PNG** 16-bit không mất dữ liệu) để ghi lại bước chỉnh màu từ bất kỳ phần mềm nào:

* **Level 4–16** — tạo **Hald CLUT** hình vuông tương đương lưới 3D từ **16³** đến **256³**.
* **OBS CLUT (64³)** — tạo **Hald CLUT** dạng ô (8×8 ô, 512×512 px) cho OBS Studio và XSplit.

### 3. Trình chuyển đổi

Mô-đun làm việc chính ở bảng bên trái để giải mã, kiểm tra và nội suy lại tệp bằng thuật toán nội suy 3D tứ diện:

* **Vùng nhập và hàng đợi tệp** — nhận từng tệp riêng lẻ, cả thư mục và tệp nén ZIP qua Drag & Drop hoặc trình duyệt tệp, tự động loại bỏ tệp trùng lặp. Tích hợp công cụ chọn hàng loạt, đảo ngược vùng chọn, sắp xếp và dọn dẹp, kiểm tra từng LUT và cảnh báo tệp rỗng (identity), nhiễu hạt, tăng nét, đứt gãy đường cong hoặc tối góc.
* **Định dạng LUT đầu ra** — định dạng xuất tệp. Bạn có thể chọn nhiều định dạng cùng lúc — chương trình sẽ phân loại kết quả vào các thư mục con bên trong một tệp ZIP duy nhất.
* **Kích thước lưới đầu ra** — quy định mật độ khối 3D kết quả («1:1» giữ nguyên mật độ gốc, **.VLT** cố định ở **17³**, còn **OBS CLUT** ở **64³**).

### 4. Màn hình trực quan

Mô-đun tương tác ở bảng trung tâm để kiểm tra trực quan tức thì LUT đang chọn trong hàng đợi:

* **Cửa sổ xem** — mặc định chế độ xem đang tắt; sau khi bật sẽ hoạt động ở ba chế độ: **«Màn kéo»** (chia đôi với màn kéo), **«LUT»** và **«Ảnh gốc»**.
* **Điều khiển hiển thị** — bật/tắt chế độ xem và nút chuyển đổi các chế độ hiển thị.
* **Cường độ LUT (0–100%)** — điều chỉnh mượt mà mức độ áp dụng LUT. Nhấp đúp vào nhãn hoặc giá trị phần trăm để đặt lại thanh trượt về 100%.
* **Điều hướng thư viện và chụp ảnh** — các nút «Lùi» và «Tiến» để lật qua các bảng hiệu chuẩn và ảnh trong thư viện, cùng nút lưu nhanh ảnh chụp so sánh.

### 5. Thư viện bảng hiệu chuẩn và ảnh

Mô-đun ở bảng bên phải để chọn hình ảnh dùng làm mẫu kiểm tra LUT:

* **Bảng hiệu chuẩn** — 9 bảng hiệu chuẩn tích hợp để đánh giá tông da, độ mượt dải chuyển sắc, hiện tượng cháy sáng và bết tối kèm chú thích hướng dẫn chi tiết cho từng bảng.
* **Ảnh người dùng** — cho phép tải lên tối đa 15 ảnh cá nhân để thử nghiệm LUT trên khung hình thực tế và lưu giữ giữa các phiên làm việc nếu cần.

Mỗi hình thu nhỏ trong thư viện có công tắc riêng để quyết định việc tham gia duyệt tuần tự. Khi bật công tắc, bảng hoặc ảnh sẽ xuất hiện khi lật bằng phím mũi tên <kbd>←</kbd> / <kbd>→</kbd> trên bàn phím và hai nút «Lùi» / «Tiến» bên dưới cửa sổ xem.

Nếu tắt các hình thu nhỏ không cần thiết, chúng không bị xóa khỏi thư viện mà chỉ được bỏ qua khi lật xem — nhờ đó bạn có thể gom một bộ làm việc gọn nhẹ gồm hai hoặc ba khung hình hay bảng màu phù hợp để chuyển đổi nhanh giữa chúng.

Ngoài ra, ở tiêu đề hai mục con «Bảng màu» và «Ảnh của tôi» có các công tắc tổng cho phép tắt ngay tất cả bảng màu hoặc tất cả ảnh đã tải lên chỉ bằng một cú nhấp (miễn là mục con còn lại vẫn giữ ít nhất một mục đang bật) và bật lại đồng loạt toàn bộ bảng màu hoặc ảnh vốn đang bật trước khi tắt chung.
<br>

> [!NOTE]
> Di chuột qua biểu tượng <span data-icon="tipInfo"></span> và <span data-icon="tipHelp"></span> cạnh các thành phần giao diện để xem chú thích chi tiết về cách hoạt động của chúng.
