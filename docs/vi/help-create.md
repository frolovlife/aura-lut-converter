# Tự tạo LUT của riêng bạn từ&nbsp;đầu

Với **Aura LUT Converter**, bạn có&nbsp;thể chuyển đổi chỉnh màu từ&nbsp;trình chỉnh sửa ảnh hoặc phần mềm đồ họa thành tệp 3D&nbsp;LUT phổ quát&nbsp;— ngay cả khi bản thân phần mềm đó không hỗ trợ xuất LUT. Chỉ cần trình chỉnh sửa hỗ trợ hình ảnh 16-bit không mất dữ liệu trong không gian màu sRGB (ví dụ: Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP, v.v.).

## Nguyên lý hoạt động

Nguyên lý của **Hald CLUT** rất đơn giản: chương trình tạo ra một hình ảnh tham chiếu hình vuông chứa hàng triệu sắc thái màu. Bạn áp dụng chỉnh màu của mình lên hình ảnh đó trong trình chỉnh sửa, sau đó **Aura LUT Converter** đọc cách từng màu đã&nbsp;thay đổi và&nbsp;lưu phép biến đổi này vào tệp 3D&nbsp;LUT.

## Hướng dẫn từng bước

1. **Tạo biểu đồ chuẩn Hald CLUT.**
   Trong mô-đun **Trình tạo Identity Hald CLUT**, chọn mức độ chính xác mong muốn và&nbsp;nhấp vào **«Tạo và&nbsp;lưu PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— tiêu chuẩn tối ưu cho&nbsp;hầu hết các tác vụ ảnh và&nbsp;video.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— độ chính xác tăng cường cho&nbsp;dải chuyển màu mượt và&nbsp;cảnh quay điện ảnh (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— biểu đồ chuẩn dạng ô&nbsp;lưới đặc biệt nếu bạn đang tạo LUT cho&nbsp;OBS Studio hoặc XSplit.
2. **Áp dụng chỉnh màu của bạn lên biểu đồ chuẩn.**
   Mở tệp PNG đã&nbsp;tải xuống trong trình chỉnh sửa và&nbsp;áp dụng các điều chỉnh màu sắc và&nbsp;độ tương phản mong muốn.
   * Chỉ sử dụng các công cụ toàn cục (đường cong, cân bằng màu, HSL, độ bão hòa, hiệu chuẩn màu).
   * Bắt buộc tắt hiệu ứng tối góc (vignette), hạt phim (grain), làm nét, giảm nhiễu và&nbsp;mặt nạ cục bộ.
   * Hướng dẫn chi tiết theo từng phần mềm: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) và&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Lưu tệp đã&nbsp;xử lý ở&nbsp;định dạng không mất dữ liệu.**
   Xuất hình ảnh bắt buộc dưới dạng **PNG (16-bit)** hoặc **TIFF (16-bit, không nén hoặc LZW&nbsp;/ ZIP)** trong không gian màu **sRGB**, không thay đổi độ phân giải.
4. **Chuyển đổi tệp sang định dạng LUT mong muốn.**
   Kéo thả tệp PNG/TIFF đã&nbsp;lưu vào **Trình chuyển đổi hàng loạt**, chọn định dạng đầu ra (ví dụ: **.CUBE**) và&nbsp;kích thước lưới (**33×33×33** cho&nbsp;hầu hết các phần mềm và&nbsp;máy quay), sau đó nhấp vào **«Chuyển đổi và&nbsp;lưu»**.

> [!TIP]
> Ngay sau khi tải biểu đồ Hald CLUT đã&nbsp;xử lý vào hàng đợi chuyển đổi, hãy nhấp vào tệp đó trong danh sách để&nbsp;kiểm tra kết quả trong **Xem trước LUT** trên biểu đồ thử nghiệm hoặc ảnh của riêng bạn trước khi lưu.
