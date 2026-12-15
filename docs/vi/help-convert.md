# Chuyển đổi hàng loạt các LUT có&nbsp;sẵn

**Aura LUT Converter** cho&nbsp;phép chuyển đổi hàng chục thậm chí hàng trăm bảng màu từ&nbsp;định dạng này sang định dạng khác chỉ trong một lần chạy và&nbsp;thay đổi mật độ lưới của chúng với độ chính xác cao.

## Các loại tệp có&nbsp;thể tải lên

* **Biểu đồ raster:** **Hald CLUT** (Level&nbsp;4–16) và&nbsp;**OBS CLUT** ở&nbsp;định dạng **PNG** và&nbsp;**TIFF** (8&nbsp;hoặc 16-bit).
* **3D&nbsp;LUT dạng văn bản:** **.CUBE**, **.3DL** và&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) ở&nbsp;bất kỳ kích thước lưới lập phương nào.
* **1D&nbsp;LUT dạng văn bản:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (tự động mở rộng thành khối 3D&nbsp;65³ đầy đủ).

## Cách thực hiện chuyển đổi hàng loạt

1. **Thêm tệp vào hàng đợi.**
   Kéo thả các tệp mong muốn (hoặc toàn bộ nội dung của một thư mục) vào vùng danh sách của **Trình chuyển đổi hàng loạt** hoặc nhấp vào **«Thêm tệp»**. Các tệp trùng lặp sẽ tự động được lọc bỏ.
2. **Tùy chọn lọc hình ảnh Hald đầu vào.**
   Nếu bạn đã&nbsp;tải lên một thư mục chứa nhiều loại tệp lẫn lộn và&nbsp;chỉ muốn chuyển đổi các biểu đồ ở&nbsp;một cấp độ cụ thể (ví dụ: chỉ **Level&nbsp;8**), hãy chọn kích thước mong muốn trong mục **«Bộ lọc Hald đầu vào»**. Bộ lọc này không ảnh hưởng đến các tệp **.CUBE**, **.3DL** và&nbsp;**.VLT** có&nbsp;sẵn.
3. **Chọn một hoặc nhiều định dạng đầu ra.**
   Trong menu **«Định dạng LUT đầu ra»**, hãy đánh dấu các định dạng cần thiết:
   * **.CUBE**&nbsp;— tiêu chuẩn phổ quát cho&nbsp;dựng phim và&nbsp;chỉnh màu.
   * **.3DL**&nbsp;— cho&nbsp;các hệ thống chỉnh màu cổ điển và&nbsp;một số hộp LUT.
   * **.VLT**&nbsp;— cho&nbsp;máy quay Panasonic VariCam và&nbsp;Lumix (lưới cố định 17³ và&nbsp;tên tệp tối đa 8&nbsp;ký tự).
   * **OBS CLUT**&nbsp;— tệp `*_OBS.png` sẵn sàng dùng cho&nbsp;bộ lọc «Áp dụng LUT» trong OBS Studio.
4. **Đặt kích thước lưới đầu ra.**
   Đối với đại đa số tác vụ, hãy chọn **33×33×33**. Nếu cần giữ nguyên mật độ khối gốc mà không thay đổi, hãy chọn **Như tệp gốc (1:1)**.
5. **Bắt đầu chuyển đổi.**
   Nhấp vào **«Chuyển đổi và&nbsp;lưu»** (hoặc nhấn <kbd>Enter</kbd>). Nếu chỉ chuyển đổi một tệp sang một định dạng duy nhất, tệp sẽ được tải xuống trực tiếp; nếu có&nbsp;nhiều tệp hoặc nhiều định dạng, chương trình sẽ tạo một **tệp lưu trữ ZIP** gọn gàng (tự động chia thành các thư mục con khi chọn nhiều định dạng đầu ra).

> [!NOTE]
> **Kiểm soát chất lượng và&nbsp;bỏ qua thao tác thừa:** khi tải lên, mỗi LUT sẽ tự động được kiểm tra lỗi (bảng trống, nhiễu, làm nét, tối góc)&nbsp;— nếu phát hiện vấn đề, cảnh báo sẽ xuất hiện trong danh sách. Ngoài ra, chương trình tự động bỏ qua các chuyển đổi dư thừa nếu tệp nguồn đã&nbsp;có&nbsp;đúng định dạng và&nbsp;kích thước lưới được chọn.
