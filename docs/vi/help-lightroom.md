# Tạo LUT từ&nbsp;preset Lightroom Classic và&nbsp;Camera Raw

Hướng dẫn đầy đủ về các công cụ trong Lightroom Classic khi chuyển đổi preset thành 3D&nbsp;LUT thông qua Hald CLUT. Tất cả các thiết lập được chia thành ba nhóm tùy theo mức độ chính xác mà toán học của bảng LUT có&nbsp;thể tái tạo.

> [!IMPORTANT]
> **RAW so&nbsp;với PNG/TIFF:** Lightroom Classic và&nbsp;Adobe Camera Raw sử dụng toán học xử lý màu khác nhau cho&nbsp;**tệp RAW** và&nbsp;hình ảnh raster (**JPEG, PNG, TIFF**). Khi nhập bảng tham chiếu Hald CLUT (PNG), các cấu hình máy ảnh (ví dụ: *Adobe Color*, *Camera Vivid* hoặc cấu hình DCP của bên thứ ba) sẽ không khả dụng và&nbsp;cân bằng trắng được tính lại từ&nbsp;độ Kelvin sang thang đo tương đối `-100…+100`. Do những đặc điểm kỹ thuật này của chính Lightroom, nhiều preset RAW không thể tự động chuyển sang LUT với độ chính xác 100% mà cần tinh chỉnh thủ công nhẹ trước khi xuất tệp.

## 1. Chuyển đổi hoàn hảo (sử dụng thoải mái)

Các công cụ này hoạt động nghiêm ngặt theo từng điểm ảnh&nbsp;— thay đổi màu sắc và&nbsp;độ sáng của một điểm cụ thể mà không phụ thuộc vào các điểm ảnh lân cận. Chúng được ghi vào LUT với độ chính xác tối đa:
* **White Balance (Nhiệt độ màu và&nbsp;sắc thái&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— dịch chuyển tuyến tính của cân bằng màu (lưu ý đặc điểm chuyển đổi Kelvin, xem bên dưới).
* **Exposure (Phơi sáng)**&nbsp;— thay đổi tuyến tính độ sáng tổng thể.
* **Saturation (Độ bão hòa)**&nbsp;— thay đổi đồng đều độ bão hòa của mọi màu sắc.
* **Tone Curve (Đường cong tông màu)**&nbsp;— cả đường cong tham số/điểm tổng thể (RGB) lẫn đường cong từng kênh riêng lẻ (Red, Green, Blue). *Công cụ tốt nhất để&nbsp;thay thế các thanh trượt Vùng tối (Shadows) và&nbsp;Vùng sáng (Highlights).*
* **HSL&nbsp;/ Color Mixer (Bộ trộn màu)**&nbsp;— tất cả các thẻ: Hue (Sắc độ), Saturation (Độ bão hòa), Luminance (Độ chói).
* **Color Grading (Chỉnh màu&nbsp;/ Chia tông)**&nbsp;— bánh xe màu cho&nbsp;Shadows, Midtones, Highlights cùng các thanh trượt Blending và&nbsp;Balance.
* **Calibration (Hiệu chuẩn)**&nbsp;— tất cả các thanh trượt ở&nbsp;dưới cùng (Shadows Tint, Red/Green/Blue Primary Hue và&nbsp;Saturation). Chuyển đổi xuất sắc và&nbsp;đóng vai trò then chốt đối với phần lớn preset tác giả (hãy đảm bảo đã&nbsp;chọn phiên bản xử lý hiện hành **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Bộ trộn đen trắng)**&nbsp;— chuyển sang đơn sắc và&nbsp;điều chỉnh độ sáng của từng màu trong ảnh đen trắng.

## 2. Chuyển đổi bị sai lệch (nên thay thế và&nbsp;đặt về 0)

Các công cụ này sử dụng thuật toán thích ứng hoặc phi tuyến tính. Khi ghi vào lưới LUT, chúng mất đi tính linh hoạt và&nbsp;gây sai lệch trên ảnh thực tế:
* **Contrast (Độ tương phản)**&nbsp;— sử dụng đường cong thích ứng vượt ra ngoài dải động khả kiến.
  *Thay thế bằng gì:* uốn cong nhẹ phần dưới và&nbsp;phần trên trong **Tone Curve**.
* **Vibrance (Độ rực rỡ)**&nbsp;— bảo vệ tông màu da, nhưng trong LUT cơ chế bảo vệ này bị đơn giản hóa nên khuôn mặt có&nbsp;thể bị ám cam quá mức.
  *Thay thế bằng gì:* đặt về 0&nbsp;và&nbsp;tăng độ bão hòa của từng màu riêng lẻ trong **HSL**.
* **Highlights và&nbsp;Shadows (Vùng sáng và&nbsp;Vùng tối)**&nbsp;— trong Lightroom hoạt động cục bộ (tính đến độ sáng của các vùng lân cận để&nbsp;giữ chi tiết). Trong LUT chúng hoạt động như một đường cong gắt và&nbsp;làm phẳng hình ảnh.
  *Thay thế bằng gì:* tạo dáng nhẹ nhàng phần dưới và&nbsp;phần trên trong **Tone Curve**.
* **Whites và&nbsp;Blacks (Điểm trắng và&nbsp;Điểm đen)**&nbsp;— hoạt động bằng cách cắt độ sáng, khi chuyển sang LUT thường làm quá tay hoặc làm bết độ tương phản ở&nbsp;hai đầu.
  *Thay thế bằng gì:* dịch chuyển các điểm đầu mút trong **Tone Curve**.
* **Profile (Cấu hình máy ảnh ở&nbsp;trên cùng)**&nbsp;— cấu hình tùy chỉnh hoặc cấu hình máy ảnh (*Camera Standard*, *Vivid*, v.v.) chứa các LUT và&nbsp;đường cong ẩn không được áp dụng lên bảng PNG Hald CLUT. Nếu preset sử dụng cấu hình cơ sở trung tính (**Adobe Standard**&nbsp;/ **Color**) thì mọi thứ đều ổn; nếu dùng cấu hình máy ảnh thì khi chuyển sang PNG độ tương phản và&nbsp;sắc thái có&nbsp;thể thay đổi.
* **Temp và&nbsp;Tint theo độ Kelvin (Cân bằng trắng RAW)**&nbsp;— nếu preset lưu cân bằng trắng theo giá trị Kelvin tuyệt đối (ví dụ: *As&nbsp;Shot* hoặc 5500&nbsp;K), khi áp dụng lên PNG thanh trượt **Temp** trên thang `-100…+100` có&nbsp;thể dịch chuyển khác so&nbsp;với ảnh RAW. Luôn kiểm tra bằng mắt xem độ ấm của sắc thái trên bảng Hald có&nbsp;khớp với ảnh tham chiếu hay không.

## 3. Không chuyển đổi được hoặc làm hỏng LUT (bắt buộc tắt)

Các công cụ này phân tích điểm ảnh lân cận, hình học khung hình hoặc phủ kết cấu. Trên dải chuyển màu mịn của bảng Hald, chúng tạo ra lỗi kỹ thuật số và&nbsp;ám màu lạ:
* **Texture (Kết cấu)**&nbsp;— vi&nbsp;tương phản cục bộ (đặt về **0**).
* **Clarity (Độ rõ nét)**&nbsp;— tương phản cục bộ vùng trung tính (đặt về **0**).
* **Dehaze (Khử sương mù)**&nbsp;— phân tích không gian về độ sâu và&nbsp;độ tương phản (đặt về **0**).
* **Sharpening (Làm nét) và&nbsp;Noise Reduction (Giảm nhiễu)**&nbsp;— trong thẻ Detail (đặt tất cả về **0**).
* **Vignetting (Tối góc)**&nbsp;— trong thẻ Lens Corrections và&nbsp;Effects (đặt về **0**).
* **Grain (Hạt phim)**&nbsp;— thêm nhiễu ngẫu nhiên lên bảng Hald, biến thành các điểm ảnh lỗi trong LUT (đặt về **0**).
* **Lens Corrections** (Hiệu chỉnh méo hình và&nbsp;quang sai màu)&nbsp;— bỏ chọn tất cả các ô.
* **Mặt nạ (Masks)**&nbsp;— dải chuyển màu, cọ vẽ, bộ lọc tỏa tròn và&nbsp;đặc biệt là **mặt nạ AI** (chọn bầu trời, chủ thể, con người)&nbsp;— xóa hoàn toàn trước khi sao chép các điều chỉnh sang bảng Hald.

## Quy trình xuất Hald nhanh từ&nbsp;Lightroom Classic

1. Nhập vào **Lightroom Classic** biểu đồ chuẩn **Hald CLUT** (hoặc **OBS CLUT**) có&nbsp;kích thước cần thiết được tạo trong **Aura LUT Converter**.
2. Trong mô-đun **Develop**, đảm bảo rằng ở&nbsp;mục **Basic&nbsp;→ Profile** đã&nbsp;chọn cấu hình cơ sở **Adobe Standard** (hoặc **Color**).
3. Áp dụng preset mong muốn, sau đó đặt về 0&nbsp;các điều chỉnh không gian và&nbsp;thích ứng: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, đồng thời xóa tất cả mặt nạ cục bộ và&nbsp;mặt nạ AI.
4. Để&nbsp;tinh chỉnh màu sắc và&nbsp;độ tương phản, chỉ sử dụng **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** và&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Mở cửa sổ xuất tệp (**File&nbsp;→ Export**) và&nbsp;kiểm tra 4&nbsp;thông số bắt buộc:
   * **File Settings&nbsp;→ Image Format:** bắt buộc **PNG** hoặc **TIFF** (không nén hoặc nén **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** bắt buộc **sRGB** và&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **tắt** (phải bỏ chọn ô&nbsp;này để&nbsp;giữ nguyên độ phân giải chính xác của bảng, ví dụ 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **tắt** (bỏ chọn ô&nbsp;làm nét đầu ra).
6. Chuyển đổi tệp thu được sang **.CUBE** (hoặc định dạng mong muốn khác) trong **Aura LUT Converter**.

> [!TIP]
> **Mẹo thực tế để&nbsp;tinh chỉnh màu chính xác:** mắt người không nhìn thấy màu trên các ô&nbsp;vuông đầy màu sắc của Hald CLUT theo cách toán học đọc dữ liệu. Vì vậy, việc khớp và&nbsp;tinh chỉnh preset trên một bức ảnh kiểm tra thông thường được nhập vào Lightroom dưới dạng **hình ảnh raster (PNG hoặc TIFF 16-bit trong không gian sRGB)** thay vì RAW sẽ thuận tiện hơn nhiều. Hình ảnh như vậy đi qua chính xác cùng một bộ xử lý màu như bảng Hald CLUT: bật chế độ so&nbsp;sánh với ảnh tham chiếu (**Reference View**, phím <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), tinh chỉnh đường cong và&nbsp;sắc thái trên tệp PNG/TIFF kiểm tra cho&nbsp;đến khi khớp hoàn toàn với preset RAW gốc, sau đó chỉ cần sao chép các thiết lập đã&nbsp;hoàn thiện (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> trên Windows hoặc <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> trên macOS) sang biểu đồ chuẩn Hald CLUT.
