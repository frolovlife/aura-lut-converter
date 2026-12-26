# Tạo LUT từ&nbsp;kiểu màu và&nbsp;điều chỉnh Capture One

**Capture&nbsp;One** nổi tiếng với bộ xử lý màu và&nbsp;trình chỉnh sửa màu linh hoạt (*Color Editor*), nhưng lại không có&nbsp;tính năng xuất trực tiếp sang **.CUBE**. Với **Hald CLUT**, bạn có&nbsp;thể chuyển các kiểu màu (Styles) và&nbsp;bản chỉnh màu của mình từ&nbsp;Capture&nbsp;One thành tệp 3D&nbsp;LUT hoàn chỉnh.

> [!NOTE]
> **Aura LUT Converter** hỗ trợ nhập trực tiếp các gói phong cách **.COSTYLEPACK** và hồ sơ màu **.ICC** / **.ICM**. Nếu bạn đã có sẵn tệp phong cách hoặc hồ sơ, chỉ cần kéo thả trực tiếp vào trình chuyển đổi. Hướng dẫn bên dưới sẽ hữu ích khi bạn muốn chuyển đổi phần chỉnh màu thủ công hoặc tổ hợp thiết lập ngay từ dự án Capture One đang làm việc thành LUT.

> [!IMPORTANT]
> **Đặc điểm bộ xử lý màu của Capture&nbsp;One:** giống như trong Lightroom, tệp RAW trong Capture&nbsp;One sử dụng **cấu hình ICC đầu vào của máy ảnh** và&nbsp;đường cong tông màu cơ sở (*Film Standard*, *Film Extra Shadow*, v.v.), trong khi tệp PNG nhập vào chứa bảng Hald CLUT được xử lý như một hình ảnh sRGB hoàn chỉnh. Ngoài ra, Capture&nbsp;One dựng bản xem trước dựa trên công thức xử lý đang kích hoạt (**Proof Profile**)&nbsp;— vì vậy trước khi bắt đầu, bạn bắt buộc phải bật xem trước cấu hình **sRGB**.

## 1. Chuyển đổi hoàn hảo (sử dụng thoải mái)

Các công cụ này hoạt động nghiêm ngặt theo từng điểm ảnh mà không phân tích các vùng lân cận và&nbsp;được ghi vào Hald CLUT với độ chính xác tối đa:
* **White Balance (Cân bằng trắng)**&nbsp;— các thanh trượt *Kelvin* và&nbsp;*Tint* (trên tệp PNG chúng hoạt động như phép dịch chuyển tuyến tính của cân bằng màu).
* **Exposure, Brightness, Saturation (Phơi sáng, Độ sáng, Độ bão hòa)**&nbsp;— thay đổi toàn cục độ sáng và&nbsp;độ bão hòa.
* **Levels (Mức độ)**&nbsp;— cả kênh tổng thể *RGB* lẫn mức độ theo từng kênh (*Red*, *Green*, *Blue*).
* **Curve (Đường cong: RGB và&nbsp;Luma)**&nbsp;— chuyển đổi được cả *đường cong RGB* cổ điển (vốn đồng thời làm tăng độ bão hòa) lẫn **đường cong Luma** độc đáo (chỉ thay đổi độ sáng mà không làm biến đổi sắc thái).
* **Color Editor (Trình chỉnh sửa màu: Basic, Advanced, Skin Tone)**&nbsp;— công cụ chủ lực của Capture&nbsp;One: các dịch chuyển *Hue*, *Saturation*, *Lightness* và&nbsp;làm đều tông màu da (*Uniformity*) được chuyển sang LUT gần như không mất dữ liệu.
* **Color Balance (Cân bằng màu)**&nbsp;— bánh xe màu và&nbsp;thanh trượt độ sáng cho&nbsp;*Shadow*, *Midtone*, *Highlight* cũng như kênh tổng thể *Master*.
* **Black&nbsp;&amp;&nbsp;White (Đen trắng)**&nbsp;— chuyển sang đơn sắc và&nbsp;bộ trộn kênh màu.

## 2. Chuyển đổi bị sai lệch (nên thay thế và&nbsp;đặt về 0)

Các công cụ này sử dụng thuật toán thích ứng và&nbsp;phụ thuộc vào cấu hình đầu vào:
* **Contrast (Độ tương phản)**&nbsp;— sử dụng đường cong chữ S phi tuyến tính phụ thuộc vào cấu hình cơ sở.
  *Thay thế bằng gì:* đặt về 0&nbsp;và&nbsp;tạo độ tương phản trong **Curve** (*RGB* hoặc *Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— trong Capture&nbsp;One hoạt động cục bộ có&nbsp;tính đến các điểm ảnh lân cận. Trong LUT, nó biến thành một đường cong gắt và&nbsp;làm phẳng hình ảnh.
  *Thay thế bằng gì:* đặt cả 4&nbsp;thanh trượt về 0&nbsp;và&nbsp;uốn cong nhẹ hai đầu trong **Curve** hoặc **Levels**.
* **Base Characteristics (Đặc tính cơ sở: ICC Profile và&nbsp;Curve)**&nbsp;— trên khung hình RAW, đường cong *Film Standard* vốn đã&nbsp;thêm độ tương phản cơ sở đáng kể, trong khi trên bảng PNG lại sử dụng cấu hình sRGB tuyến tính. Nếu kiểu màu của bạn được tạo cho&nbsp;*Film Standard*, sau khi áp dụng kiểu màu lên Hald CLUT, hãy thêm một đường cong chữ S nhẹ trong **Curve**.

## 3. Không chuyển đổi được hoặc làm hỏng LUT (bắt buộc tắt)

Các bộ lọc không gian và&nbsp;hiệu ứng kết cấu tạo ra lỗi màu và&nbsp;nhiễu khi áp dụng lên bảng Hald CLUT:
* **Clarity và&nbsp;Structure (Độ rõ nét và&nbsp;Cấu trúc)**&nbsp;— ở&nbsp;bất kỳ phương pháp nào (*Natural*, *Punch*, *Neutral*, *Classic*) đều tắt về **0**.
* **Dehaze (Khử sương mù)**&nbsp;— tắt về **0**.
* **Sharpening và&nbsp;Noise Reduction (Làm nét và&nbsp;Giảm nhiễu)**&nbsp;— trong công cụ *Details* đặt về **0**.
* **Film Grain (Hạt phim)**&nbsp;— tắt (*Impact* về **0**).
* **Vignetting và&nbsp;Lens Correction (Tối góc và&nbsp;Hiệu chỉnh ống kính)**&nbsp;— tắt tối góc, méo hình và&nbsp;quang sai màu.
* **Layers (Các lớp có&nbsp;mặt nạ)**&nbsp;— xóa tất cả các lớp điều chỉnh có&nbsp;mặt nạ, dải chuyển màu và&nbsp;mặt nạ độ chói.
* **Mặt nạ vùng chọn trong Color Editor**&nbsp;— trước khi xuất tệp, hãy đảm bảo tùy chọn **View Selected Color Range** đã&nbsp;được bỏ chọn (nếu không, bảng sẽ được xuất ra dưới dạng đen trắng chỉ nổi bật màu được chọn!).

## Quy trình từng bước xuất Hald từ&nbsp;Capture One

1. Tạo trong **Aura LUT Converter** một biểu đồ chuẩn (**Identity Hald CLUT**&nbsp;— tối ưu nhất là&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px** hoặc **OBS CLUT** nếu bạn tạo LUT cho&nbsp;phát trực tiếp).
2. Nhập tệp vào danh mục (Catalog) hoặc phiên làm việc (Session) của **Capture&nbsp;One** và&nbsp;bật xem trước cấu hình sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Áp dụng kiểu màu hoặc các điều chỉnh mong muốn, sau đó đặt về 0&nbsp;các công cụ bị cấm: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** và&nbsp;xóa tất cả các lớp có&nbsp;mặt nạ.
4. Để&nbsp;tinh chỉnh màu sắc và&nbsp;độ tương phản, chỉ sử dụng **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** và&nbsp;**Color Balance**.
5. Thiết lập công thức xuất tệp (**Export / Process Recipe**) với các thông số nghiêm ngặt:
   * **Format:** **PNG** hoặc **TIFF** (không nén hoặc **ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bit** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%** (kích thước tệp đầu ra phải giữ nguyên chính xác 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (tắt hoàn toàn làm nét đầu ra).
6. Thêm tệp đã&nbsp;xuất vào mô-đun **Trình chuyển đổi** trong **Aura LUT Converter** và&nbsp;chuyển đổi sang **.CUBE** (khuyến nghị lưới **33×33×33**) hoặc định dạng mong muốn khác.

> [!TIP]
> **Tinh chỉnh kiểu màu thuận tiện trước khi xuất tệp:** giống như trong Lightroom, việc căn chỉnh kiểu màu trên các ô&nbsp;vuông đầy màu sắc của Hald CLUT khá bất tiện. Hãy nhập vào Capture&nbsp;One một bức ảnh kiểm tra ở&nbsp;định dạng **PNG hoặc TIFF 16-bit trong sRGB**, bật chế độ so&nbsp;sánh (**Before / After**, phím <kbd>Y</kbd>), tinh chỉnh đường cong và&nbsp;*Color Editor* trên khung hình đó cho&nbsp;đến khi khớp với kiểu màu RAW gốc, sau đó chuyển các thiết lập sang biểu đồ chuẩn Hald CLUT bằng **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) và&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
