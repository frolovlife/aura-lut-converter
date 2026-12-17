# Tổng quan giao diện và các mô-đun

Cửa sổ **Aura LUT Converter** được chia thành thanh trên cùng chứa menu chính và ba mô-đun làm việc bao quát toàn bộ quy trình: từ tạo mẫu Identity Hald CLUT đến chuyển đổi hàng loạt và kiểm tra trực quan.

## 1. Menu chính

* **Gam màu (`sRGB` / `Display P3`)** — chuyển đổi cấu hình màu của vùng xem trước (`Display P3` khả dụng trên màn hình và trình duyệt hỗ trợ dải màu rộng).
* **Phím tắt** — mở bảng tra cứu các phím tắt và thao tác chuột cho hàng đợi, xem trước và cửa sổ tài liệu.
* **Trợ giúp** — hướng dẫn từng bước, ghi chú nhanh cho trình chỉnh sửa ảnh, tài liệu định dạng và Câu hỏi thường gặp.
* **Giới thiệu** — khả năng của chương trình, danh sách tính năng đầy đủ và thông tin phiên bản.
* **Ngôn ngữ** — chuyển đổi tức thì giao diện và toàn bộ tài liệu giữa 20 ngôn ngữ.

## 2. Trình tạo Identity Hald CLUT

Mô-đun ở góc trên bên trái tạo bảng tham chiếu trung tính chưa chỉnh màu (PNG 16-bit không mất dữ liệu) để ghi lại thiết lập màu từ bất kỳ trình chỉnh sửa nào:

* **Level 4–16** — tạo Hald CLUT hình vuông tương đương lưới 3D từ **16³** đến **256³** (mức cân bằng tối ưu giữa tốc độ và độ chính xác là **Level 8**, **64³**).
* **OBS CLUT (64³)** — tạo bảng vuông **512×512 px** có cấu trúc lát gạch sẵn sàng cho bộ lọc **Áp dụng LUT** trong OBS Studio.

## 3. Trình chuyển đổi LUT hàng loạt

Mô-đun làm việc chính ở cột bên trái để giải mã, kiểm tra và chuyển đổi tệp bằng phép nội suy tứ diện:

* **Bộ lọc kích thước đầu vào** — loại bỏ các Hald CLUT raster có kích thước không mong muốn trước khi chuyển đổi (`Tự động` cho phép chuyển đổi mọi kích thước được hỗ trợ).
* **Định dạng đầu ra** — chọn nhiều định dạng `.CUBE`, `.3DL`, `.VLT` và `OBS CLUT`. Khi chọn nhiều định dạng cùng lúc, tệp ZIP xuất ra sẽ phân loại chúng vào các thư mục riêng.
* **Kích thước lưới đầu ra** — đặt mật độ khối 3D đích (`Tự động` giữ nguyên kích thước gốc; `.VLT` cố định ở **17³**, `OBS CLUT` ở **64³**).
* **Hàng đợi tệp** — hỗ trợ kéo thả, chọn nhiều tệp và xóa tệp (mọi phím tắt và thao tác chuột đều có trong bảng tra cứu ở menu chính).
* **Chẩn đoán và dọn dẹp** — tự động đánh dấu tệp không hợp lệ và cảnh báo các vấn đề tiềm ẩn (LUT trống không thay đổi, cắt xén dải màu, bước nhảy màu đột ngột). Nút **Xóa tệp lỗi** dọn sạch các tệp bị lỗi khỏi hàng đợi chỉ với một cú nhấp.

## 4. Xem trước LUT

Mô-đun tương tác ở cột bên phải giúp kiểm tra ngay LUT đang chọn trong hàng đợi:

* **Cửa sổ so sánh** — kéo màn che để so sánh ảnh gốc (bên trái) và kết quả áp dụng LUT (bên phải).
* **Cường độ LUT (0%–100%)** — điều chỉnh mượt mà mức độ áp dụng LUT. Nhấp đúp vào nhãn hoặc giá trị phần trăm sẽ đặt lại thanh trượt về **100%**.
* **Bảng kiểm tra và ảnh cá nhân** — 8 bảng hiệu chuẩn tích hợp sẵn (hỗn hợp điện ảnh, tông màu da, bảng 24 ô màu, dải chuyển sắc, vùng cháy sáng/tối, hệ thống vùng, vectorscope và gam màu) cùng khả năng tải ảnh của riêng bạn.
* **Điều khiển hiển thị** — nút con mắt bật/tắt xem trước, còn bộ chuyển chế độ bên cạnh danh sách giúp chuyển nhanh giữa **Chia đôi**, **Có LUT** và **Không LUT**.
