<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** là&nbsp;ứng dụng làm việc với bảng tra cứu màu (LUT) dùng trong chỉnh màu (color grading) cho&nbsp;ảnh, video và&nbsp;cảnh quay điện ảnh. Ứng dụng được thiết kế cho&nbsp;nhiếp ảnh gia, nhà quay phim, chuyên viên retouch, dựng phim, chuyên viên chỉnh màu (colorist), streamer và&nbsp;nhà sáng tạo nội dung.

Ứng dụng web độc lập này có&nbsp;thể tạo biểu đồ chuẩn Identity Hald CLUT để&nbsp;tự tạo LUT riêng và&nbsp;chuyển đổi hàng loạt tệp LUT từ&nbsp;định dạng này sang định dạng khác với độ chính xác cao bằng phép nội suy 3D&nbsp;tứ diện (tetrahedral). Trình xem tương tác Trước / Sau tích hợp giúp bạn chọn đúng LUT cho&nbsp;từng dự án.

**Aura LUT Converter** chạy hoàn toàn cục bộ trong trình duyệt của bạn, không tải tệp lên bất kỳ máy chủ nào và&nbsp;không phụ thuộc bên ngoài.

## Tính năng nổi bật

* **Preset từ&nbsp;Lightroom và&nbsp;Photoshop&nbsp;— dùng trong mọi trình dựng phim.** Chuyển đổi các preset màu yêu thích của bạn thành 3D&nbsp;LUT phổ quát cho&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio và&nbsp;màn hình gắn máy quay.
* **Quyền riêng tư tuyệt đối và&nbsp;tốc độ tức thì.** Mọi tệp đều được xử lý trực tiếp ngay trong trình duyệt của bạn. Cảnh quay gốc, preset thương mại và&nbsp;ảnh thử nghiệm không bao giờ rời khỏi máy tính của bạn.
* **Kiểm tra trực tiếp Trước / Sau trên ảnh của bạn và&nbsp;biểu đồ thử nghiệm.** Đánh giá hoạt động của LUT theo thời gian thực bằng thanh trượt: kiểm tra tông màu da, độ mượt của dải chuyển màu cũng như hiện tượng mất chi tiết vùng tối và&nbsp;vùng sáng trên biểu đồ chẩn đoán hoặc ảnh của riêng bạn.
* **Bảo vệ thông minh chống lỗi LUT.** Trình chuyển đổi tự động cảnh báo nếu hiệu ứng tối góc (vignette), hạt phim (grain) hoặc làm nét vô tình lọt vào LUT, hoặc nếu bảng màu trống (đồng nhất).
* **Chuyển đổi hàng loạt.** Kéo thả hàng chục tệp cùng lúc, chuyển đổi đồng thời sang nhiều định dạng và&nbsp;tải xuống tệp lưu trữ ZIP được sắp xếp gọn gàng.
* **Thao tác hoàn toàn bằng bàn phím.** Duyệt nhanh các LUT đã&nbsp;tải, chuyển đổi giữa biểu đồ thử nghiệm và&nbsp;ảnh, bật hoặc tắt xem trước và&nbsp;xóa tệp thừa khỏi hàng đợi bằng phím tắt.

## Danh sách tính năng đầy đủ

* **Tạo biểu đồ chuẩn (Identity Hald CLUT):**
  * Biểu đồ PNG **Hald CLUT** 16-bit không mất dữ liệu cho&nbsp;**Level&nbsp;4–16**.
  * Biểu đồ chuẩn **OBS CLUT** 16-bit (bố cục ô&nbsp;lưới 8×8) cho&nbsp;OBS Studio và&nbsp;XSplit.
* **Nhập và&nbsp;giải mã định dạng:**
  * Biểu đồ raster **Hald CLUT** và&nbsp;**OBS CLUT**: **PNG** (8/16-bit, RGB/RGBA) và&nbsp;**TIFF** (8/16-bit, RGB/RGBA, không nén hoặc nén bằng **LZW** và&nbsp;**ZIP/Deflate** theo thứ tự byte IBM và&nbsp;Macintosh).
  * 3D&nbsp;LUT dạng văn bản: **.CUBE** (mọi kích thước lưới lập phương và&nbsp;dải tín hiệu/đầu vào tùy chỉnh), **.3DL** (tự động nhận diện độ sâu 8/10/12/16-bit và&nbsp;hỗ trợ bảng shaper) và&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * 1D&nbsp;LUT dạng văn bản: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** với khả năng tự động mở rộng đường cong thành khối 3D&nbsp;65³ đầy đủ.
* **Kiểm soát chất lượng và&nbsp;chẩn đoán:**
  * Kiểm tra tính hợp lệ của tiêu đề, độ sâu bit, hệ màu (từ chối CMYK và&nbsp;thang độ xám), tỷ lệ khung hình vuông và&nbsp;độ phân giải được hỗ trợ.
  * Phân tích tự động khối 3D&nbsp;để&nbsp;phát hiện bảng trống (đồng nhất), nhiễu/hạt phim, làm nét/vi&nbsp;tương phản và&nbsp;sự không đồng đều theo không gian (tối góc, dải chuyển màu, mặt nạ).
* **Chuyển đổi hàng loạt và&nbsp;đóng gói:**
  * Tải nhiều tệp bằng cách kéo thả hoặc hộp thoại chọn tệp với tính năng tự động lọc tệp trùng lặp.
  * Lọc theo cấp độ Hald đầu vào và&nbsp;tự động bỏ qua các chuyển đổi dư thừa (chuyển đổi tệp sang chính xác cùng định dạng và&nbsp;kích thước lưới).
  * Nội suy 3D&nbsp;tứ diện các nút lưới (khi kích thước lưới đầu vào và&nbsp;đầu ra khác nhau) để&nbsp;đạt độ trung thực màu tối đa.
  * Đóng gói các tệp đã&nbsp;chuyển đổi vào một tệp ZIP duy nhất được tự động phân chia thành các thư mục con khi chọn nhiều định dạng đầu ra.
* **Xuất tệp:**
  * **.CUBE**&nbsp;— tiêu chuẩn công nghiệp với độ chính xác dấu phẩy động 32-bit.
  * **.3DL**&nbsp;— định dạng 12-bit (0–4095) với bảng shaper 10-bit (0–1023).
  * **.VLT**&nbsp;— định dạng 12-bit cho&nbsp;máy quay Panasonic VariCam và&nbsp;Lumix (lưới cố định 17³ và&nbsp;tự động chuẩn hóa tên tệp theo chuẩn 8.3).
  * **OBS CLUT**&nbsp;— PNG raster 16-bit không mất dữ liệu (512×512&nbsp;px, lưới 64³ dạng ô&nbsp;lưới 8×8).
* **Xem trước tương tác và&nbsp;điều khiển:**
  * Chọn gam màu xem trước (**sRGB**&nbsp;/ **Display P3**) với khả năng tự động phát hiện hỗ trợ của màn hình.
  * Thanh trượt so&nbsp;sánh Trước / Sau theo thời gian thực và&nbsp;chuyển đổi chế độ tức thì (Chia đôi màn hình, Chỉ LUT, Chỉ ảnh gốc).
  * 8&nbsp;biểu đồ thử nghiệm chẩn đoán tạo theo quy trình kèm mô tả tích hợp và&nbsp;hỗ trợ tối đa 10&nbsp;ảnh cá nhân có&nbsp;phát hiện trùng lặp.
  * Bản địa hóa đầy đủ giao diện và&nbsp;tài liệu tích hợp với khả năng chuyển đổi tức thì.
  * Điều hướng bằng bàn phím: duyệt LUT trong hàng đợi, xóa mục khỏi hàng đợi, bắt đầu chuyển đổi, chuyển đổi biểu đồ thử nghiệm và&nbsp;ảnh cũng như điều khiển chế độ hiển thị.

## Kích thước lưới được hỗ trợ

* **Biểu đồ và&nbsp;bảng đầu vào:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **3D&nbsp;LUT** văn bản ở&nbsp;mọi kích thước lập phương và&nbsp;**1D&nbsp;LUT** (256–4.096+ điểm tự động mở rộng lên 65³).
* **Bảng đầu ra:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** và&nbsp;**Như tệp gốc (1:1)**. Xem [Tài liệu tham khảo định dạng và&nbsp;kích thước lưới LUT](help-formats.md) để&nbsp;biết thông số chi tiết và&nbsp;khuyến nghị lựa chọn.

## Lịch sử phiên bản

Bạn có thể đọc toàn bộ nhật ký thay đổi trên trang [Lịch sử phiên bản](changelog.md).

## Về tác giả

**Aura LUT Converter** được tạo ra bởi **Alexey Frolov**, nhiếp ảnh gia, chuyên viên retouch và&nbsp;nhà sáng tạo nội dung người Nga. Dự án ra đời từ&nbsp;sự thiếu vắng một công cụ vừa gọn nhẹ, nhanh chóng lại đáng tin cậy để&nbsp;chuyển đổi và&nbsp;kiểm tra bảng LUT&nbsp;— ngay cả giữa các phần mềm thương mại.

Kho mã&nbsp;nguồn của dự án có&nbsp;sẵn trên [GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Giao diện và&nbsp;tài liệu gốc được viết bằng tiếng Nga. Các bản dịch sang ngôn ngữ khác được tạo với sự hỗ trợ của AI. Nếu bạn phát hiện điểm chưa chính xác hoặc muốn báo lỗi, vui lòng mở **Issue** hoặc **Pull Request** trên GitHub bằng tiếng Anh hoặc tiếng Nga.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
