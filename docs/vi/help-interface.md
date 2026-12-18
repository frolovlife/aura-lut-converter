# Tổng quan giao diện và các mô-đun

Cửa sổ **Aura LUT Converter** được chia thành thanh trên cùng chứa menu chính và ba mô-đun làm việc bao quát toàn bộ quy trình: từ tạo mẫu Hald CLUT đến chuyển đổi hàng loạt và kiểm tra trực quan.

## 1. Menu chính

* **Gam màu (`sRGB` / `Display P3`)** — bộ chuyển đổi cấu hình màu của vùng xem trước.
* **Phím tắt** — bảng tra cứu phím tắt.
* **Trợ giúp** — hướng dẫn từng bước, ghi chú nhanh cho trình chỉnh sửa ảnh, tài liệu định dạng và Câu hỏi thường gặp.
* **Giới thiệu** — khả năng của chương trình, danh sách tính năng đầy đủ và thông tin phiên bản.
* **Ngôn ngữ** — bộ chuyển đổi ngôn ngữ của giao diện và tài liệu.

## 2. Trình tạo Identity Hald CLUT

Mô-đun ở góc trên bên trái tạo bảng tham chiếu trung tính chưa chỉnh màu (PNG 16-bit không mất dữ liệu) để ghi lại thiết lập màu từ bất kỳ trình chỉnh sửa nào:

* **Level 4–16** — tạo Hald CLUT hình vuông tương đương lưới 3D từ **16³** đến **256³**.
* **OBS CLUT (64³)** — tạo Hald CLUT có cấu trúc lát gạch cho OBS Studio và XSplit.

## 3. Trình chuyển đổi LUT hàng loạt

Mô-đun làm việc chính ở cột bên trái để giải mã, kiểm tra và chuyển đổi tệp bằng phép nội suy tứ diện:

* **Bộ lọc Hald đầu vào** — loại bỏ các Hald CLUT raster có kích thước không mong muốn trước khi chuyển đổi (`Tự động` cho phép chuyển đổi mọi kích thước được hỗ trợ).
* **Định dạng LUT đầu ra** — định dạng LUT khi xuất. Có thể chọn nhiều tùy chọn cùng lúc.
* **Kích thước lưới đầu ra** — đặt mật độ khối 3D đích (`Tự động` giữ nguyên kích thước gốc, `.VLT` cố định ở **17³**, `OBS CLUT` ở **64³**).
* **Hàng đợi tệp đã nhập** — hỗ trợ kéo thả, chọn nhiều tệp và xóa tệp khỏi hàng đợi. Đánh dấu các tệp bị loại bỏ và cảnh báo các vấn đề tiềm ẩn.

## 4. Xem trước LUT

Mô-đun tương tác ở cột bên phải giúp kiểm tra ngay LUT đang chọn trong hàng đợi:

* **Cửa sổ xem trước** — có ba chế độ: màn che (mặc định), có LUT và không LUT.
* **Cường độ LUT (0%–100%)** — điều chỉnh mượt mà mức độ áp dụng LUT. Nhấp đúp vào nhãn hoặc giá trị phần trăm sẽ đặt lại thanh trượt về 100%.
* **Điều khiển hiển thị** — nút bật/tắt xem trước và bộ chuyển chế độ.
* **Bảng kiểm tra và ảnh** — các bảng hiệu chuẩn tích hợp sẵn và ảnh do bạn tải lên.

<br>

> [!NOTE]
> Di chuột qua các biểu tượng <span data-icon="info"></span> và <span data-icon="help"></span> bên cạnh các mục giao diện để xem gợi ý chi tiết về cách hoạt động của chúng.
