# Kiểm tra trực quan và chọn lọc LUT

Mô-đun tích hợp **Màn hình trực quan** cho phép bạn đánh giá hiệu quả của bất kỳ LUT nào đã thêm theo thời gian thực ngay trước khi chuyển đổi — cả trên các bảng hiệu chuẩn chuyên nghiệp lẫn trên chính những bức ảnh của bạn.

## Bảng hiệu chuẩn và ảnh của bạn

* **9 bảng hiệu chuẩn tích hợp.** Chọn trong thư viện ở bảng bên phải các bảng chuyên dụng để chẩn đoán nhanh độ phơi sáng, tương phản, cân bằng trắng, tông màu da, độ mượt dải chuyển sắc và không gian màu. Di chuột qua biểu tượng <span data-icon="tipInfo"></span> cạnh hình thu nhỏ để xem gợi ý cần quan sát điểm nào.
* **Thêm ảnh của riêng bạn.** Nhấn nút **«+ Ảnh»** trong mục con **«Ảnh của tôi»** ở bảng bên phải hoặc kéo thả tối đa **15 hình ảnh** trực tiếp vào thư viện. Ảnh của bạn không bao giờ được tải lên mạng và được xử lý trên **GPU (WebGL2)** theo thời gian thực. Nếu muốn, bạn có thể lưu ảnh giữa các phiên làm việc trong phần [cài đặt](help-settings.md). Ảnh có độ phân giải trên **4K (3840 px)** sẽ tự động thu nhỏ về giới hạn này khi tải.
* **Chọn dải màu xem trước.** Trong phần cài đặt, bạn có thể chuyển đổi giữa **sRGB** và **Display P3** (nếu màn hình và trình duyệt hỗ trợ dải màu rộng). Xem thêm chi tiết về cách làm việc với cả hai dải màu tại trang [cài đặt chương trình](help-settings.md).

## Các chế độ so sánh

* **Bật chế độ xem và chọn kiểu hiển thị.** Mặc định màn hình trực quan đang tắt — hãy bật bằng công tắc ở góc dưới bên trái vùng xem và chọn một trong ba chế độ: **«Màn kéo»** (chia đôi với màn kéo di chuyển được), **«LUT»** (hiển thị LUT trên toàn bộ vùng xem) hoặc **«Ảnh gốc»** (hiển thị ảnh gốc trên toàn bộ vùng xem).
* **Cường độ LUT (0–100%).** Thanh trượt bên dưới cửa sổ xem điều chỉnh mượt mà mức độ tác động của LUT. Nhấp đúp vào nhãn hoặc giá trị phần trăm sẽ đặt lại cường độ về 100%.
* **Chụp ảnh so sánh nhanh.** Nhấn nút **«Lưu ảnh chụp»** bên dưới cửa sổ xem để lưu khung hình so sánh hiện tại sang **JPG** hoặc **PNG**.
* **Phím tắt.** Có sẵn các tổ hợp phím để duyệt nhanh LUT, chuyển đổi bảng màu và ảnh, thay đổi chế độ xem và lưu ảnh chụp. Bạn có thể xem toàn bộ bảng tra cứu tại mục **Phím tắt** trên menu chính.

> [!TIP]
> **Tiết kiệm tài nguyên trên máy tính cấu hình yếu:** nếu bạn làm việc trên máy tính chậm hoặc chỉ đang lướt qua và sắp xếp một hàng đợi tệp lớn mà không cần xem từng tệp một, hãy tắt chế độ xem và chỉ bật lại khi muốn kiểm tra tác dụng của một LUT cụ thể trong danh sách. Điều này giúp giảm tải do vẽ lại liên tục ảnh 4K và nạp các bảng lớn từ ổ đĩa (**Hald CLUT Level 12/16**, **.CUBE 256³**), vốn làm vùng xem trước tối nhẹ 1–2 giây với biểu tượng chờ ở chính giữa khi mở.