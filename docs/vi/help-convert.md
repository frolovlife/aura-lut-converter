# Chuyển đổi LUT

**Aura LUT Converter** cho phép chuyển đổi hàng chục hoặc thậm chí hàng trăm bảng màu từ định dạng này sang định dạng khác và thay đổi mật độ lưới với độ chính xác cao chỉ trong một lần thực hiện.

## Các tệp được hỗ trợ

* **Bảng raster:** **Hald CLUT** (Level 4–16) và **OBS CLUT** ở định dạng **PNG** và **TIFF** (8 hoặc 16 bit).
* **3D LUT văn bản và XML:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** và 3D LUT nhúng trong hồ sơ **.XMP** (Adobe Lightroom / Camera Raw).
* **Hồ sơ màu và gói phong cách:** **.ICC** / **.ICM** và gói phong cách Capture One **.COSTYLEPACK**.
* **1D LUT dạng văn bản:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (được mở rộng trực tiếp sang kích thước lưới 3D đầu ra đã chọn khi xuất, hoặc sang **65³** ở chế độ **“Giống nguồn (1:1)”**).
* **Thư mục và tệp nén:** toàn bộ thư mục khi kéo thả và tệp nén **ZIP** với tính năng tự động giải nén mọi bảng màu được hỗ trợ.

## Cách thực hiện chuyển đổi

1. **Thêm tệp vào hàng đợi.**
   Kéo thả các tệp cần chuyển đổi, cả thư mục hoặc tệp nén **ZIP** vào vùng nhập của mô-đun **Trình chuyển đổi** hoặc nhấp vào đó để chọn tệp thủ công. Các tệp trùng lặp sẽ tự động được loại bỏ.
2. **Chọn một hoặc nhiều định dạng đầu ra.**
   Trong menu **Định dạng LUT đầu ra**, hãy đánh dấu các định dạng bạn cần:
   * **.CUBE** — tiêu chuẩn phổ quát cho dựng phim và chỉnh màu.
   * **.3DL** — dành cho các hệ thống chỉnh màu cổ điển và hộp LUT chuyên nghiệp.
   * **.CSP** — định dạng CineSpace với độ chính xác dấu phẩy động 32-bit.
   * **.VLT** — dành cho máy quay Panasonic VariCam và Lumix (lưới cố định 17³ và tên tối đa 8 ký tự).
   * **.XMP** — hồ sơ sáng tạo cho Adobe Lightroom và Camera Raw.
   * **.ICC** — hồ sơ màu thiết bị.
   * **.COSTYLEPACK** — gói phong cách sẵn sàng sử dụng cho Capture One.
   * **OBS CLUT** — tệp *_OBS.png sẵn sàng cho bộ lọc «Áp dụng LUT» trong OBS Studio.
3. **Đặt kích thước lưới đầu ra.**
   Với phần lớn nhu cầu, hãy chọn **33×33×33**. Nếu muốn giữ nguyên mật độ khối lập phương gốc không thay đổi, hãy chọn **Giống nguồn (1:1)**.
4. **Bắt đầu chuyển đổi.**
   Nhấn **«Chuyển đổi»** (hoặc tổ hợp phím <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Nếu chuyển đổi một tệp sang một định dạng, chương trình sẽ đề xuất lưu trực tiếp; nếu có nhiều tệp hoặc nhiều định dạng — chương trình sẽ tạo một **tệp nén ZIP** có cấu trúc (phân loại theo thư mục con khi chọn nhiều định dạng đầu ra).

> [!NOTE]
> **Kiểm tra chất lượng và bỏ qua thao tác thừa:** khi tải lên, mỗi LUT đều được tự động kiểm tra lỗi (bảng rỗng, nhiễu, tăng nét, đứt gãy đường cong, tối góc) — nếu phát hiện vấn đề, cảnh báo sẽ xuất hiện trong danh sách. Ngoài ra, chương trình tự động bỏ qua các lượt chuyển đổi «rỗng» nếu tệp gốc đã có đúng định dạng và kích thước lưới được chọn.
