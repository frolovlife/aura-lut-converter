# Cài đặt chương trình

Hướng dẫn chi tiết về tất cả các mục trong menu **Cài đặt**, quy tắc chọn không gian màu xem trước (**sRGB** / **Display P3**) và các thông số nâng cao khi xử lý dải tông màu trong quá trình chuyển đổi LUT.

## 1. Lưu thông số

Mục này quản lý những cài đặt và dữ liệu làm việc nào mà **Aura LUT Converter** ghi nhớ trong bộ nhớ cục bộ của trình duyệt giữa các phiên làm việc:

* **Kích thước lưới (trong trình tạo)** — ghi nhớ mức **Hald CLUT** đã chọn (Level 4–16 hoặc OBS CLUT) trong trình tạo mẫu chuẩn.
* **Định dạng LUT đầu ra** — lưu lại các định dạng xuất tệp bạn đã đánh dấu (**.CUBE**, **.3DL**, **.XMP**, v.v.).
* **Kích thước lưới đầu ra** — ghi nhớ mật độ đã chọn cho khối lập phương kết quả (17³–65³ hoặc «1:1»).
* **Trạng thái xem** — ghi nhớ màn hình trực quan đang bật hay tắt cũng như chế độ hiển thị đã chọn («Chia đôi», «Chỉ LUT» hoặc «Ảnh gốc»).
* **Ảnh đã tải lên** — lưu vào cơ sở dữ liệu của trình duyệt những ảnh cá nhân bạn đã thêm (tối đa 15 ảnh) để không phải tải lại mỗi lần mở chương trình.
* **Bảng màu và ảnh đang bật** — lưu trạng thái của tất cả các công tắc riêng lẻ và công tắc tổng trong thư viện bảng hiệu chuẩn và ảnh người dùng.
* **Bảng kiểm tra hoặc ảnh hiện tại** — ghi nhớ đúng bảng màu hoặc bức ảnh đang mở trong màn hình trực quan khi bạn đóng thẻ trình duyệt.

> [!NOTE]
> Mọi cài đặt và ảnh đã lưu chỉ được lưu trữ cục bộ trong trình duyệt của bạn và không bao giờ gửi lên mạng. Ở chế độ ẩn danh (cửa sổ riêng tư), trình duyệt sẽ xóa toàn bộ dữ liệu này ngay sau khi đóng cửa sổ.

## 2. Tùy chọn

Các thiết lập chung về hiển thị giao diện, tái tạo màu của màn hình trực quan và lưu ảnh chụp so sánh:

* **Hiển thị trình tạo Hald CLUT** — bật hoặc ẩn mô-đun tạo mẫu chuẩn ở bảng bên trái. Tiện lợi khi tắt nếu bạn chỉ làm việc với các LUT có sẵn và muốn dành thêm không gian cho hàng đợi tệp.
* **Display P3 thay cho sRGB** — chuyển dải màu của màn hình trực quan từ **sRGB** tiêu chuẩn sang **Display P3** mở rộng (mục này chỉ khả dụng khi màn hình và trình duyệt của bạn hỗ trợ dải màu rộng P3).
* **Ảnh chụp dạng PNG thay cho JPG** — đặt định dạng lưu ảnh chụp chính (cho nút bên dưới màn hình trực quan và phím <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Mặc định ảnh chụp được lưu dưới dạng **JPG** gọn nhẹ. Khi bật tùy chọn này, **PNG** không mất dữ liệu sẽ trở thành định dạng chính, còn tổ hợp <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> luôn lưu sang định dạng thay thế.
* **Chất lượng JPG** — mức nén khi lưu ảnh chụp so sánh ở định dạng **JPG** (mặc định: 92 — mức cân bằng tối ưu giữa chất lượng và dung lượng tệp).

### sRGB hay Display P3: vì sao không nên bật Display P3 khi không cần thiết

Thoạt nhìn có vẻ chế độ **Display P3** luôn tốt hơn nếu màn hình hỗ trợ. Trên thực tế không phải vậy — trong phần lớn kịch bản làm việc, giữ **sRGB** tiêu chuẩn là lựa chọn đúng đắn hơn:

1. **Đại đa số LUT được tạo cho Rec.709 / sRGB.** Các LUT sáng tạo thông dụng cho video, phát trực tiếp, mạng xã hội và xuất bản web đều được thiết kế cho dải màu **sRGB** (và **Rec.709** rất gần với nó). Nếu ép kéo giãn tọa độ của chúng sang tam giác rộng hơn của **Display P3**, các tông đỏ, xanh lá và cam bão hòa sẽ bị đẩy rực quá mức và chói gắt giả tạo — người xem trên màn hình thông thường sẽ thấy hình ảnh khác hẳn so với những gì bạn thấy.
2. **Các bảng hiệu chuẩn tích hợp và phần lớn ảnh đều mang hồ sơ sRGB.** Nếu mở một ảnh sRGB thông thường ở chế độ **Display P3**, màu sắc trên màn hình sẽ bị «phình» độ bão hòa về mặt thị giác và bạn sẽ không thấy được hiệu ứng thực tế của LUT đang xem.
3. **Khi nào thực sự cần Display P3:** chỉ bật chế độ này khi bạn chủ đích kiểm tra LUT cho quy trình dải màu rộng (ví dụ: dựng phim ở **Display P3** / **DCI-P3** cho thiết bị Apple hoặc chiếu rạp) và sử dụng các ảnh kiểm tra dải màu rộng tương ứng.

## 3. Cài đặt nâng cao

Các thông số trong nhóm này dành cho người dùng có kinh nghiệm làm việc với các bảng chuyển đổi logarit (Log), HDR hoặc phi tiêu chuẩn. Mặc định cả ba công tắc đều tắt — đây là chế độ tối ưu và dễ dự đoán nhất cho hầu hết tác vụ.

### Giữ nguyên dải mở rộng

Phần lớn 3D LUT tiêu chuẩn hoạt động trong dải giá trị tín hiệu chuẩn hóa từ 0.0 (đen tuyệt đối) đến 1.0 (trắng đỉnh). Tuy nhiên, một số bảng ở định dạng **.CUBE** và **.CSP** sử dụng dải đầu vào và đầu ra mở rộng (DOMAIN_MIN / DOMAIN_MAX) vượt ra ngoài 0.0–1.0 (ví dụ từ -0.1 đến 1.5 để giữ khoảng dự trữ vùng tối và vùng sáng khi làm việc với tư liệu Log hoặc HDR).

* **Khi tắt (mặc định):** LUT đầu ra được đưa về dải tiêu chuẩn 0.0–1.0, đảm bảo tương thích hoàn toàn với mọi trình dựng phim, máy quay, màn hình gắn máy quay và các định dạng không hỗ trợ giới hạn tín hiệu tùy chỉnh (như **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** và **OBS CLUT**).
* **Khi bật:** khi xuất sang các định dạng dấu phẩy động (**.CUBE** và **.CSP**), trình chuyển đổi giữ nguyên giới hạn mở rộng gốc DOMAIN_MIN / DOMAIN_MAX và các giá trị ngoài 0.0–1.0 mà không cắt mất khoảng dự trữ ở vùng sáng và vùng tối.

> [!WARNING]
> Chỉ bật giữ nguyên dải mở rộng khi bạn chắc chắn trình dựng phim hoặc quy trình làm việc của mình đọc đúng DOMAIN_MIN / DOMAIN_MAX cùng các giá trị âm / siêu sáng. Một số phần mềm và trình phát bỏ qua tiêu đề miền phi tiêu chuẩn hoặc gây lệch tương phản và màu sắc.

### Đường cong chuyển mềm ở biên dải

Nếu LUT nguồn chứa các giá trị vượt ra ngoài dải tiêu chuẩn 0.0–1.0 nhưng bạn chuyển đổi nó sang dải tiêu chuẩn (khi tùy chọn **Giữ nguyên dải mở rộng** tắt hoặc định dạng đích chỉ hỗ trợ 0.0–1.0), câu hỏi đặt ra là: xử lý thế nào với các đỉnh vượt quá 0.0–1.0?

* **Khi tắt (cắt cứng / Hard Clip, mặc định):** mọi giá trị dưới 0.0 và trên 1.0 bị cắt thẳng tại biên dải. Bên trong dải làm việc 0.0–1.0, toán học đường cong được giữ nguyên vẹn 100%.
* **Khi bật (đường cong chuyển mềm / Soft Knee):** gần biên dưới và biên trên sẽ áp dụng độ bo nén mượt (roll-off), nhẹ nhàng đưa các đỉnh vượt ngưỡng vào trong 0.0–1.0 mà không gây cắt gắt hay bậc thang cứng ở vùng tối sâu và vùng sáng gắt.

> [!TIP]
> Nếu bạn chuyển đổi một LUT nghệ thuật Log-to-Rec.709 có vùng phản chiếu siêu sáng sang **.CUBE** hoặc **.VLT** thông thường cho máy quay và thấy vết cắt «bậc thang» gắt ở vùng sáng, hãy thử bật **Đường cong chuyển mềm ở biên dải**. Đối với LUT kỹ thuật và đo lường, hãy tắt công tắc này để không làm thay đổi tính tuyến tính ở rìa dải.

### Loại trừ 1D Pre-LUT khỏi .CSP

Định dạng CineSpace (**.CSP**) cho phép lưu trong cùng một tệp không chỉ khối 3D mà còn cả các đường cong một chiều tiền xử lý (1D Pre-LUT) áp dụng lên tín hiệu *trước khi* đi vào bảng 3D (thường dùng để chuyển từ Log sang tuyến tính hoặc gamma).

* **Khi tắt (mặc định):** khi nhập **.CSP**, trình chuyển đổi tính đến các đường cong 1D tiền xử lý và nướng gọn chúng cùng với khối 3D chính để LUT kết quả cho hình ảnh giống hệt trong CineSpace.
* **Khi bật:** các đường cong 1D tiền xử lý bị bỏ qua khi nhập **.CSP**, chỉ trích xuất khối 3D thuần túy. Điều này hữu ích khi 1D Pre-LUT đầu vào trong **.CSP** thực hiện bước chuyển đổi không gian màu (ví dụ Log-to-Lin) mà bạn đã xử lý bằng một nút riêng hoặc thiết lập Color Management trong trình dựng của mình.

## 4. Gỡ lỗi

Mục tiện ích ở cột bên phải của menu Cài đặt dùng để chẩn đoán hoạt động của trình phân tích và quá trình đóng gói tệp:

* **Ghi nhật ký trình phân tích nhập** — ghi vào nhật ký nội bộ thông tin kỹ thuật chi tiết về việc nhận diện tiêu đề, lưới, độ sâu bit và kiểm tra chất lượng các tệp đã tải lên.
* **Ghi nhật ký xuất và đóng gói** — ghi lại các bước nội suy, biến đổi dải giá trị, đóng gói tệp và tạo tệp nén cuối cùng.
* **Lưu nhật ký (.log)** — tải tệp nhật ký gỡ lỗi dạng văn bản đã tích lũy về ổ đĩa. Hữu ích khi tìm nguyên nhân hành vi bất thường của một tệp hiếm gặp hoặc khi gửi báo cáo lỗi (Issue) của chương trình trên GitHub.
