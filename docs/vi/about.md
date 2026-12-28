<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** là trình chuyển đổi hàng loạt 3D/1D LUT, trình xem bộ sưu tập LUT trực quan và trình tạo ảnh mẫu chuẩn (identity) Hald CLUT. Chương trình được thiết kế dành cho nhiếp ảnh gia, nhà quay phim, chuyên gia chỉnh sửa ảnh, dựng phim, chuyên gia chỉnh màu, streamer và nhà sáng tạo nội dung.

Ứng dụng hoạt động hoàn toàn cục bộ trong trình duyệt của bạn — không tải tệp lên máy chủ, không cần đăng ký và không sử dụng thư viện bên ngoài. Mọi phép tính đều được thực hiện trực tiếp trên thiết bị của bạn bằng thuật toán nội suy 3D tứ diện độ chính xác cao.


## Tính năng

* **Chuyển đổi hàng loạt và tạo mẫu chuẩn.** Chuyển đổi hàng chục LUT giữa các định dạng **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP** (hồ sơ màu), **.ICC**, **.COSTYLEPACK** và **OBS CLUT**, đồng thời đóng gói kết quả thành tệp lưu trữ ZIP có cấu trúc. Tạo mẫu **Hald CLUT** (Levels 4–16) và **OBS CLUT** 16-bit không mất dữ liệu để tự xây dựng bảng màu từ đầu.
* **Preset và phong cách từ trình chỉnh sửa ảnh — sẵn sàng cho mọi trình dựng phim.** Chuyển đổi chỉnh màu từ Lightroom, Camera Raw, Capture One, Photoshop hoặc Affinity Photo thành 3D LUT phổ quát cho DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio và màn hình gắn máy quay — hoặc ngược lại, tạo hồ sơ màu **.XMP** và bộ phong cách **.COSTYLEPACK** từ các LUT có sẵn.
* **Trình xem LUT trực quan đầy đủ tính năng.** Tải cả thư mục hoặc tệp nén chứa hàng chục bảng màu vào hàng đợi và duyệt nhanh bằng phím mũi tên trên màn hình trực quan lớn. So sánh trước / sau, đánh giá màu sắc trên 9 bảng hiệu chuẩn hoặc ảnh của chính bạn, điều chỉnh cường độ LUT (0–100%) và lưu ảnh chụp so sánh.
* **Bảo vệ thông minh trước các LUT bị lỗi.** Trình chuyển đổi tự động kiểm tra từng tệp để phát hiện bảng trống (identity), nhiễu và hạt phim, lỗi làm nét, đứt gãy đường cong cũng như các hiệu ứng không gian như tối góc.
* **Quyền riêng tư tuyệt đối và tốc độ tức thì.** Tệp gốc, preset thương mại và ảnh thử nghiệm không bao giờ rời khỏi máy tính của bạn. Hỗ trợ không gian màu **sRGB** và **Display P3**, cũng như tùy chọn lưu cài đặt và ảnh đã tải lên trong trình duyệt.
* **Điều khiển bàn phím thuận tiện và 20 ngôn ngữ.** Bản địa hóa đầy đủ giao diện và tài liệu với khả năng chuyển đổi tức thì, cùng các phím tắt nhanh giúp thao tác không cần nhấp chuột thừa.

Xem chi tiết thông số kỹ thuật, mô tả định dạng và khuyến nghị chọn mật độ lưới tại mục [Thông số kỹ thuật & Tài liệu tham khảo định dạng](help-specs.md).

## Lịch sử phiên bản

Bạn có thể đọc toàn bộ nhật ký thay đổi trên trang [Lịch sử phiên bản](changelog.md).

## Về tác giả

**Aura LUT Converter** được tạo ra bởi **Alexey Frolov**, nhiếp ảnh gia, chuyên viên retouch và&nbsp;nhà sáng tạo nội dung người Nga. Dự án ra đời từ&nbsp;sự thiếu vắng một công cụ vừa gọn nhẹ, nhanh chóng lại đáng tin cậy để&nbsp;chuyển đổi và&nbsp;kiểm tra bảng LUT&nbsp;— ngay cả giữa các phần mềm thương mại.

Kho mã&nbsp;nguồn của dự án có&nbsp;sẵn trên [GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Giao diện và&nbsp;tài liệu gốc được viết bằng tiếng Nga. Các bản dịch sang ngôn ngữ khác được tạo với sự hỗ trợ của AI. Nếu bạn phát hiện điểm chưa chính xác hoặc muốn báo lỗi, vui lòng mở **Issue** hoặc **Pull Request** trên GitHub bằng tiếng Anh hoặc tiếng Nga.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*Dự án này không liên kết, hợp tác, được ủy quyền, chứng thực hay có bất kỳ mối liên hệ chính thức nào với Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, v.v. Tất cả tên sản phẩm, tên công ty và biểu trưng đều là nhãn hiệu™ hoặc nhãn hiệu đã đăng ký® của các chủ sở hữu tương ứng.*
