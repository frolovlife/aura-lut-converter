# Tạo LUT từ&nbsp;các lớp điều chỉnh Adobe Photoshop

Nhiều chuyên gia dựng bảng chỉnh màu trong Adobe Photoshop để&nbsp;tăng tốc độ làm việc với ảnh hoặc video rồi xuất kết quả sang **.CUBE** bằng công cụ tích hợp (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Tuy nhiên, Photoshop lại hoạt động thiếu ổn định với chính công cụ của mình: tính năng xuất tích hợp thường bỏ qua các chế độ hòa trộn phức tạp, nhóm lồng nhau hoặc lớp nhân bản, khiến LUT được lưu bị lỗi hoặc trống hoàn toàn.

> [!TIP]
> **Tại sao phương pháp qua Hald CLUT đáng tin cậy hơn xuất tích hợp của Photoshop:** tính năng xuất tích hợp chỉ cố gắng «tính toán lại» bằng toán học các lớp điều chỉnh cơ bản nằm trên lớp nền *Background*. Phương pháp qua **Hald CLUT** hoạt động khác: Photoshop kết xuất trung thực toàn bộ chồng lớp, chế độ hòa trộn và&nbsp;độ mờ đục ở&nbsp;độ sâu màu 16-bit trực tiếp lên các điểm ảnh của bảng, nhờ đó LUT cuối cùng tái tạo chỉnh màu của hình ảnh theo tỷ lệ một-một.

## 1. Những gì chuyển đổi hoàn hảo (sử dụng thoải mái)

Mọi lớp điều chỉnh và&nbsp;lớp tô màu thay đổi màu sắc cùng độ sáng theo từng điểm ảnh đều được ghi vào Hald CLUT không mất dữ liệu:
* **Curves (Đường cong) và&nbsp;Levels (Mức độ)**&nbsp;— đường cong độ sáng tổng thể và&nbsp;điều chỉnh theo từng kênh (Red, Green, Blue).
* **Selective Color (Màu chọn lọc)**&nbsp;— tinh chỉnh chi tiết từng dải màu cụ thể và&nbsp;tông màu trung tính.
* **Color Balance (Cân bằng màu)**&nbsp;— cân bằng riêng biệt vùng tối, vùng trung tính và&nbsp;vùng sáng.
* **Hue/Saturation (Sắc độ/Độ bão hòa) và&nbsp;Vibrance (Độ rực rỡ)**&nbsp;— trái với Lightroom, tại đây *Vibrance* được kết xuất trực tiếp vào điểm ảnh và&nbsp;chuyển đổi không gây bất ngờ.
* **Channel Mixer (Bộ trộn kênh) và&nbsp;Black&nbsp;&amp;&nbsp;White (Đen trắng)**&nbsp;— trộn chéo các kênh và&nbsp;ảnh đơn sắc.
* **Gradient Map (Ánh xạ dải chuyển màu), Photo Filter (Bộ lọc ảnh), Color Lookup (Tra cứu màu)**&nbsp;— bao gồm việc kết hợp nhiều LUT có&nbsp;sẵn thành một.
* **Solid Color (Màu đồng nhất) và&nbsp;các lớp có&nbsp;chế độ hòa trộn**&nbsp;— lớp tô và&nbsp;lớp phủ tông màu ở&nbsp;các chế độ *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* với mọi mức độ mờ đục (*Opacity* và&nbsp;*Fill*).

## 2. Những gì cần tắt trước khi xuất tệp

Giống như mọi 3D&nbsp;LUT khác, các hiệu ứng không gian phụ thuộc vào tọa độ hoặc điểm ảnh lân cận sẽ biến thành lỗi hình ảnh trên bảng:
* **Mặt nạ lớp (Layer Masks)**&nbsp;— mặt nạ dải chuyển màu, mặt nạ tỏa tròn hoặc mặt nạ vẽ bằng cọ trên các lớp điều chỉnh (xóa chúng hoặc tạm thời vô hiệu hóa bằng <kbd>Shift</kbd>&nbsp;+ nhấp vào hình thu nhỏ của mặt nạ).
* **Bộ lọc thông minh, làm mờ, làm nét và&nbsp;nhiễu**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* có&nbsp;kết cấu, hạt phim hoặc tối góc.
* **Tối góc và&nbsp;lóa sáng**&nbsp;— dải chuyển màu tỏa tròn ở&nbsp;rìa khung hình và&nbsp;quầng sáng.

## Quy trình từng bước tạo LUT qua Hald CLUT

1. Tạo trong **Aura LUT Converter** một biểu đồ chuẩn (**Identity Hald CLUT**&nbsp;— đối với đa số tác vụ, **Level&nbsp;8&nbsp;— 512×512&nbsp;px** là&nbsp;tối ưu nhất).
2. Mở tệp PNG vừa tạo trong **Adobe Photoshop** và&nbsp;đảm bảo tài liệu đang làm việc ở&nbsp;chế độ **16-bit** cùng cấu hình sRGB:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (phải có&nbsp;dấu chọn ở&nbsp;mục **16&nbsp;Bits/Channel**).
   * Cấu hình màu của tài liệu&nbsp;— **sRGB IEC61966-2.1**.
3. Kéo thư mục hoặc nhóm chứa các lớp điều chỉnh từ&nbsp;dự án làm việc của bạn đặt lên trên lớp Hald CLUT (hoặc áp dụng **Camera Raw Filter** lên một bản sao của lớp Hald sau khi đã&nbsp;tắt *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* và&nbsp;*Grain*).
4. Đảm bảo trên các lớp không có&nbsp;mặt nạ hay hiệu ứng không gian, đồng thời hình ảnh không có&nbsp;viền và&nbsp;không bị thay đổi kích thước (kích thước khung vẽ vẫn giữ nguyên chính xác 512×512&nbsp;px).
5. Lưu kết quả không mất dữ liệu qua **File&nbsp;→ Save a&nbsp;Copy** (hoặc **File&nbsp;→ Export&nbsp;→ Export As**):
   * Định dạng: **PNG (16-bit)** hoặc **TIFF (16-bit, không nén hoặc LZW&nbsp;/ ZIP)**.
   * Nếu dùng *Export As*: bỏ chọn **Convert to&nbsp;sRGB** nếu cấu hình đã&nbsp;là&nbsp;sRGB, và&nbsp;để tỷ lệ chính xác ở&nbsp;mức **100%**.
6. Thêm tệp đã&nbsp;lưu vào **Aura LUT Converter** và&nbsp;chuyển đổi sang **.CUBE** (khuyến nghị lưới **33×33×33**) hoặc bất kỳ định dạng mong muốn nào khác.

> [!WARNING]
> **Không sử dụng Save for Web (Legacy):** tính năng xuất cũ *Save for Web* ép giảm độ sâu màu xuống **8-bit**, điều này có&nbsp;thể làm xuất hiện các bậc phân lớp trên những dải chuyển màu mịn của LUT đầu ra. Luôn lưu Hald CLUT qua **File&nbsp;→ Save a&nbsp;Copy** ở&nbsp;định dạng **PNG** hoặc **TIFF 16-bit**.
