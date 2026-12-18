# Lịch sử phiên bản

## v1.2

### Mới
* Thêm thanh trượt điều chỉnh cường độ LUT mượt mà (0%–100%) trong bảng xem trước với khả năng tăng tốc phần cứng và đặt lại về 100% khi nhấp đúp vào nhãn hoặc giá trị phần trăm.
* Thêm nút **Xóa tệp lỗi** ở phần đầu danh sách chờ, cho phép dọn sạch các tệp bị lỗi, tệp bị bỏ qua và cảnh báo chẩn đoán chỉ với một lần nhấp.
* Thêm các phím tắt mới để chọn trong danh sách tệp: chọn tất cả, bỏ chọn tất cả, đảo ngược vùng chọn, bật/tắt chọn dòng hiện tại và bật/tắt chọn kèm di chuyển lên/xuống (tất cả phím tắt đều có trong bảng hướng dẫn nhanh).
* Thêm hướng dẫn ngắn gọn **Tổng quan giao diện và các mô-đun chương trình** vào mục **Trợ giúp** bằng tất cả 20 ngôn ngữ.
* Thêm thông báo tự động khi có phiên bản mới kèm truy cập nhanh vào lịch sử phiên bản.

### Thay đổi
* Số phiên bản hiện tại nay được hiển thị ngay cạnh tên chương trình ở phần đầu trang.
* Số phiên bản dùng để tạo tệp được ghi vào phần chú thích đầu tệp của các tệp .CUBE và .3DL xuất ra. Điều này giúp chẩn đoán lỗi chuyển đổi nhanh hơn nếu phát hiện sự cố.
* Thiết kế lại bảng hướng dẫn nhanh **Phím tắt** theo bố cục hai cột mô-đun với biểu tượng thao tác chuột và ký hiệu phím macOS.
* Chuyển thao tác bật/tắt xem trước sang phím <kbd>0</kbd> và thêm phím <kbd>\</kbd> làm phím tắt thay thế cho chế độ xem chia đôi.
* Cải thiện bố cục và nền mờ của hộp thoại xác nhận xóa.
* Tái cấu trúc phần quản lý hàng đợi tệp, hộp thoại xác nhận và kết xuất xem trước thành các mô-đun độc lập, gọn gàng với khả năng cập nhật vùng chọn tức thì.

### Sửa lỗi
* Các phím tắt chuyển chế độ xem trước (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) nay hoạt động ổn định trên bàn phím chính với mọi bố cục bàn phím.
* Sửa lỗi cố định điểm bắt đầu khi chọn dải tệp bằng <kbd>Shift</kbd> + Nhấp chuột trong danh sách chờ.
* Đồng nhất kích thước của biểu tượng thông tin và trợ giúp trong giao diện và tài liệu.

## v1.1

### Mới
* Cho phép chọn các tệp không hợp lệ hoặc không được hỗ trợ trong hàng đợi (bằng chuột hoặc bàn phím) để xóa nhanh bằng phím <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Thêm tính năng chọn nhiều tệp trong hàng đợi bằng <kbd>Ins</kbd>, chuột và các phím bổ trợ kèm bộ đếm tệp đã chọn và hộp thoại xác nhận xóa (tất cả phím tắt đều có trong bảng hướng dẫn nhanh).
* Hiển thị biểu tượng lỗi ở chính giữa vùng xem trước khi chọn một tệp không hợp lệ.
* Thêm các nút chuyển nhanh chế độ xem (Xem chia đôi, Có LUT, Không LUT) bên cạnh danh sách bảng kiểm tra.

### Thay đổi
* Thay thế phông chữ MPLUSRounded1c bằng phông chữ biến đổi Noto Sans JP và thống nhất cách đặt tên phông chữ CJK trong kiểu tài liệu.
* Rút gọn thông báo lỗi kiểm tra tệp và định dạng ở tất cả 20 ngôn ngữ.
* Gán lại các phím <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> và <kbd>End</kbd> để điều hướng danh sách tệp, đồng thời chuyển thao tác đổi chế độ xem trước sang <kbd>/</kbd>, <kbd>+</kbd> và <kbd>-</kbd>.
* Vẽ lại các hình minh họa linh vật trong vùng xem trước.
* Thay đổi thứ tự các huy hiệu ở phần đầu tệp README.

### Sửa lỗi
* Khắc phục tình trạng thông báo lỗi dài bị xuống hai dòng và đè lên biểu tượng trong danh sách tệp.
* Căn chỉnh lề trái cho danh sách đánh số, danh sách dấu đầu dòng và danh sách tác vụ bên trong các mục thu gọn của tài liệu.
* Đảm bảo cuộn mượt mà danh sách tệp mà không làm cắt viền của mục đang chọn khi điều hướng bằng bàn phím.

## v1.0

Phiên bản phát hành công khai đầu tiên của **Aura LUT Converter** — ứng dụng web độc lập không phụ thuộc thư viện ngoài để tạo, chuyển đổi, chẩn đoán và xem trước LUT 3D và 1D trực tiếp ngay trong trình duyệt.

### Tính năng chính
* **Trình tạo mẫu chuẩn:** mẫu PNG 16-bit không mất dữ liệu Hald CLUT (cấp 4–16) và OBS CLUT (bố cục ô 8×8).
* **Nhập và xuất đa định dạng:** hỗ trợ đầy đủ .CUBE, .3DL (kèm bảng shaper 10-bit), .VLT (Panasonic VariCam / Lumix với tên tệp tự động chuẩn 8.3), 1D LUT (.1DLUT, .1DL, .ILUT, .LUT), cùng hình ảnh PNG / TIFF 8/16-bit Hald và OBS CLUT.
* **Nội suy 3D độ chính xác cao:** nội suy tứ diện cho các kích thước lưới tùy chỉnh (17³, 25³, 32³, 33³, 64³, 65³ hoặc 1:1).
* **Chẩn đoán LUT thông minh:** tự động phát hiện bảng trống (identity), hạt phim và nhiễu, quầng tăng độ nét và sự không đồng đều không gian (tối góc và dải chuyển).
* **Trình xem trước Trước / Sau thời gian thực:** màn che tương tác, hỗ trợ không gian màu sRGB và Display P3, 8 bảng kiểm tra tạo bằng thuật toán và tải ảnh cá nhân.
* **20 ngôn ngữ và tài liệu ngoại tuyến:** bản địa hóa hoàn chỉnh giao diện, tài liệu tích hợp và các tệp README.
