# Tạo LUT từ&nbsp;các lớp điều chỉnh Affinity Photo

Trong **Affinity Photo**, bạn có&nbsp;một bộ lớp điều chỉnh (*Adjustment Layers*) rất tiện lợi, nhưng phần mềm lại thiếu tính năng xuất trực tiếp chồng lớp hiệu chỉnh sang **.CUBE** hoặc **.3DL** (tính năng *Infer LUT* chỉ dùng để&nbsp;ước lượng màu từ&nbsp;hai bức ảnh mà không kiểm soát được kích thước lưới). Với **Hald CLUT**, bạn có&nbsp;thể lưu bất kỳ chỉnh màu nào từ&nbsp;Affinity Photo thành một tệp 3D&nbsp;LUT hoàn chỉnh mà không làm giảm chất lượng.

## 1. Những gì chuyển đổi hoàn hảo (sử dụng thoải mái)

Mọi lớp điều chỉnh (**Adjustment Layers**) và&nbsp;lớp tô màu thay đổi màu sắc cùng độ sáng theo từng điểm ảnh đều được ghi vào Hald CLUT mà không bị sai lệch:
* **Curves (Đường cong) và&nbsp;Levels (Mức độ)**&nbsp;— đường cong độ sáng tổng thể (*Master*) và&nbsp;điều chỉnh theo từng kênh (*Red*, *Green*, *Blue*).
* **Selective Color (Màu chọn lọc)**&nbsp;— tinh chỉnh chi tiết từng dải màu cụ thể và&nbsp;tông màu trung tính.
* **Color Balance (Cân bằng màu)**&nbsp;— cân bằng riêng biệt vùng tối, vùng trung tính và&nbsp;vùng sáng.
* **HSL (Sắc độ&nbsp;/ Độ bão hòa&nbsp;/ Độ sáng) và&nbsp;Vibrance (Độ rực rỡ)**&nbsp;— hiệu chỉnh độ bão hòa toàn cục và&nbsp;theo từng vùng màu.
* **Channel Mixer (Bộ trộn kênh) và&nbsp;Black&nbsp;&amp;&nbsp;White (Đen trắng)**&nbsp;— trộn chéo kênh và&nbsp;ảnh đơn sắc.
* **Gradient Map (Ánh xạ dải chuyển màu), Photo Filter (Bộ lọc ảnh), Recolour và&nbsp;LUT**&nbsp;— bao gồm việc kết hợp nhiều LUT có&nbsp;sẵn thành một.
* **Fill Layer (Lớp tô màu) và&nbsp;chế độ hòa trộn**&nbsp;— lớp phủ tông màu ở&nbsp;các chế độ *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* với mọi mức độ mờ đục (*Opacity*).

## 2. Những gì cần tắt trước khi xuất tệp

Giống như trong các trình chỉnh sửa khác, các hiệu ứng không gian và&nbsp;mặt nạ phụ thuộc vào tọa độ điểm ảnh sẽ gây ra lỗi hình ảnh trên bảng:
* **Mặt nạ lớp (Masks)**&nbsp;— mặt nạ tích hợp trên các lớp điều chỉnh và&nbsp;các lớp mặt nạ riêng biệt (xóa chúng hoặc bỏ chọn hiển thị trong bảng *Layers*).
* **Bộ lọc trực tiếp (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (tắt hoàn toàn hoặc xóa bỏ).
* **Hiệu ứng lớp (Layer Effects / FX)**&nbsp;— phát sáng, phủ dải chuyển màu (*Gradient Overlay*) và&nbsp;đường viền.

## Quy trình từng bước tạo LUT qua Hald CLUT

1. Tạo trong **Aura LUT Converter** một biểu đồ chuẩn (**Identity Hald CLUT**&nbsp;— tối ưu nhất là&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px** hoặc **OBS CLUT**).
2. Mở tệp PNG vừa tải xuống trong **Affinity Photo** và&nbsp;kiểm tra độ sâu màu cũng như cấu hình tài liệu qua **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bit trên mỗi kênh).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Sao chép nhóm lớp điều chỉnh từ&nbsp;tài liệu làm việc của bạn đặt lên trên lớp chứa Hald CLUT (hoặc thực hiện điều chỉnh trong mô-đun **Develop Persona** sau khi đã&nbsp;tắt *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* và&nbsp;*Post-Crop Vignette*).
4. Đảm bảo tất cả mặt nạ và&nbsp;bộ lọc trực tiếp đều đã&nbsp;tắt, đồng thời kích thước khung vẽ vẫn giữ nguyên (512×512&nbsp;px).
5. Mở cửa sổ xuất tệp (**File&nbsp;→ Export**) và&nbsp;thiết lập các thông số:
   * **Định dạng:** **PNG** hoặc **TIFF**.
   * **Pixel Format:** **Use document format** hoặc chọn rõ **RGB 16-bit** (16&nbsp;bit).
   * **Size:** giữ nguyên kích thước gốc (512×512&nbsp;px) không thay đổi tỷ lệ.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Tải tệp đã&nbsp;lưu vào mô-đun **«Trình chuyển đổi hàng loạt»** trong **Aura LUT Converter** và&nbsp;chuyển đổi sang **.CUBE** (khuyến nghị lưới **33×33×33**) hoặc định dạng bạn cần.

> [!TIP]
> Nếu bạn tạo chỉnh màu trong **Affinity Photo** từ&nbsp;đầu dành riêng cho&nbsp;một LUT tương lai, sẽ rất tiện lợi khi đặt hai lớp dưới cùng trong tài liệu: một ảnh thử nghiệm và&nbsp;bảng **Hald CLUT**, sau đó thêm một nhóm lớp điều chỉnh chung ở&nbsp;phía trên. Hãy chỉnh màu bằng cách quan sát bức ảnh, và&nbsp;trước khi xuất tệp chỉ cần ẩn lớp ảnh đi để&nbsp;chỉ còn lại biểu đồ **Hald CLUT** đã&nbsp;được xử lý.
