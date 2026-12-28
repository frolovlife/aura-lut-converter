# Lịch sử phiên bản

## v2.1

### Tính năng mới
* **Quy trình xử lý luồng (streaming) tiết kiệm bộ nhớ tối đa.** Các bảng 1D LUT không còn bị bung thành mảng 3D nặng nề khi nhập: bộ nhớ chỉ lưu đường cong 1D gốc, hiển thị trực tiếp bằng GPU trên màn hình xem trước và chỉ chuyển đổi sang lưới 3D từng tệp một khi xuất. Các bảng 3D lớn (trên 65³, bao gồm Hald CLUT Level 12/16 và .CUBE 256³) giải phóng RAM ngay sau bước kiểm tra khi nhập và chỉ tải theo yêu cầu (kèm bộ nhớ đệm cho 2 tệp gần nhất và độ trễ vi mô khi cuộn nhanh bằng bàn phím). Chế độ luồng làm chậm nhẹ quá trình chuyển đổi và mở khung hình lớn trong màn hình xem trước, nhưng tiết kiệm RAM vượt trội — giúp giữ hàng trăm bảng nặng trong hàng đợi mà không ảnh hưởng đến DaVinci Resolve, Photoshop hay các phần mềm ngốn tài nguyên khác đang chạy song song.
* **Chỉ báo tải LUT nặng trên màn hình xem trước.** Khi mở bảng lớn, vùng xem trước (bao gồm đường chia và tay cầm) sẽ tối nhẹ cùng biểu tượng chờ ở chính giữa, đồng thời nút và phím tắt chụp ảnh màn hình tạm thời bị khóa cho đến khi khung hình sẵn sàng.

* **Cảnh báo khi nhập tệp nén ZIP lớn.** Khi tải tệp nén có dung lượng trên 200&nbsp;MB, chương trình sẽ cảnh báo trước về nguy cơ thiếu bộ nhớ được cấp phát cho trình duyệt khi giải nén và yêu cầu xác nhận trước khi mở.
### Thay đổi
* **Chuyển toàn bộ kết xuất màn hình xem trước sang GPU.** Tăng tốc phần cứng WebGL2 nay không chỉ áp dụng cho bộ máy xem trước chính mà còn cho toàn bộ trình tạo bảng kiểm tra theo thủ tục.
* **Hỗ trợ thích ứng ảnh 4K và màn hình HiDPI.** Giới hạn độ phân giải ảnh người dùng trong màn hình xem trước được nâng lên 3840 px (4K), và độ phân giải bảng kiểm tra tự động thích ứng theo mật độ điểm ảnh của màn hình.

### Sửa lỗi
* **Nhập tệp .CMS (FilmLight Nucoda).** Khắc phục lỗi nhận diện phần đầu tệp khiến các tệp .cms hợp lệ bị từ chối do không hỗ trợ.
* **Cảnh báo sai trên 1D LUT.** Hiệu chỉnh bộ phát hiện đứt gãy cho các đường cong 1D logarit và phim có độ dốc khởi đầu lớn.
* **Tinh chỉnh giao diện.** Các thẻ tệp trong hàng đợi nay giãn đối xứng khi không có thanh cuộn và tự động thu gọn gọn gàng khi thanh cuộn xuất hiện.

## v2.0

Bản nâng cấp kiến trúc lớn: **Aura LUT Converter** đã phát triển từ một tiện ích đơn giản thành công cụ phòng thu chuyên nghiệp hoàn chỉnh cho xử lý màu, phân tích bảng màu và kiểm tra trực quan.

* **Giao diện phòng thu ba khung.** Không gian làm việc được tái cấu trúc theo tư duy của các hệ thống chỉnh màu chuyên nghiệp: trình tạo bảng tham chiếu và bộ chuyển đổi ở bên trái, màn hình trực quan lớn ở giữa, cùng thư viện bảng kiểm tra và ảnh mẫu ở bên phải.
* **Định dạng mới, hồ sơ màu và tệp nén.** Bổ sung nhập và xuất **.CSP** (hỗ trợ đường cong đầu vào 1D Pre-LUT), **hồ sơ XMP** cho Adobe Lightroom và Camera Raw, hồ sơ màu **.ICC** / **.ICM** cùng gói phong cách **.COSTYLEPACK** cho Capture One, cũng như tự động giải nén **tệp ZIP** khi nhập.
* **Mở rộng hỗ trợ 1D LUT.** Hỗ trợ nhập các bảng 1D chuyên nghiệp cấp phòng thu: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planar và interleaved), **Truelight Cube**, **Digital Vision Nucoda**, cùng với **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** và **.TXT**.
* **Kiểm soát dải tương phản động linh hoạt.** Bổ sung tính năng giữ nguyên dải HDR mở rộng không cắt ngọn (cho **.CUBE** và **.CSP**), nén mềm tại ngưỡng giới hạn (*Soft Knee*) và tùy chọn loại bỏ đường cong 1D đầu vào khi nhập **.CSP**.
* **Bộ xử lý GPU phần cứng cho màn hình trực quan.** Toàn bộ quá trình kết xuất xem trước được chuyển sang **WebGL2** với kết cấu 3D phần cứng và tính toán dấu phẩy động, tăng tốc vượt trội ở độ phân giải cao và lưới mật độ lớn.
* **Tính năng xem trước mới.** Bổ sung bảng kiểm tra màu neon và độ bão hòa cao, cùng tính năng lưu ảnh chụp màn hình **JPG / PNG** tùy chỉnh chất lượng.
* **Nâng cao độ chính xác chẩn đoán.** Cải tiến các thuật toán phân tích LUT giúp phát hiện lỗi và bất thường chính xác hơn.
* **Menu cài đặt hợp nhất.** Toàn bộ thiết lập về quy trình làm việc, dải màu, ảnh chụp nhanh, xử lý toán học và nhật ký gỡ lỗi được gom về một nơi duy nhất trên thanh menu chính với khả năng lưu tùy chọn linh hoạt.
* **Hàng đợi tệp giàu tính năng hơn.** Bổ sung kéo thả để sắp xếp lại thứ tự xử lý, công cụ chọn nhiều tệp linh hoạt và hệ thống đo trạng thái tác vụ mới.
* **Điều khiển bàn phím toàn diện.** Nâng cấp mạnh mẽ các phím tắt điều hướng hàng đợi và thư viện, chuyển chế độ màn hình, lưu ảnh chụp và cuộn tài liệu.
* **Tài liệu hướng dẫn được biên soạn lại.** Phần trợ giúp tích hợp được nâng cấp sâu rộng và đồng bộ hoàn toàn với kiến trúc mới trên cả 20 ngôn ngữ.
* **Bộ nhận diện và biểu trưng mới.** Biểu trưng được tái thiết kế theo nguyên lý tối giản và công năng thuần túy, nơi hình thức bám sát nội dung: khối lập phương tinh gọn với các mũi tên định hướng truyền tải trọn vẹn bản chất chuyển đổi LUT và biến đổi màu sắc.

## v1.2

### Mới
* Thêm thanh trượt điều chỉnh cường độ LUT mượt mà (0%–100%) trong bảng xem trước với khả năng tăng tốc phần cứng và đặt lại về 100% khi nhấp đúp vào nhãn hoặc giá trị phần trăm.
* Thêm nút **Xóa tệp lỗi** ở phần đầu danh sách chờ, cho phép dọn sạch các tệp bị lỗi, tệp bị bỏ qua và cảnh báo chẩn đoán chỉ với một lần nhấp.
* Thêm các phím tắt mới để chọn trong danh sách tệp: chọn tất cả, bỏ chọn tất cả, đảo ngược vùng chọn, bật/tắt chọn dòng hiện tại và bật/tắt chọn kèm di chuyển lên/xuống (tất cả phím tắt đều có trong bảng hướng dẫn nhanh).
* Thêm hướng dẫn ngắn gọn **Tổng quan giao diện và các mô-đun chương trình** vào mục **Trợ giúp** bằng tất cả 20 ngôn ngữ.
* Thêm thông báo tự động khi có phiên bản mới kèm truy cập nhanh vào lịch sử phiên bản.

### Thay đổi
* Số phiên bản hiện tại nay được hiển thị ngay cạnh tên chương trình ở phần đầu trang.
* Số phiên bản dùng để tạo tệp được ghi vào phần chú thích đầu tệp của các tệp .CUBE và .3DL xuất ra. Điều này giúp chẩn đoán lỗi chuyển đổi nhanh hơn nếu phát hiện sự cố.
* Thiết kế lại bảng hướng dẫn nhanh **Phím tắt** theo bố cục hai cột mô-đun với biểu tượng thao tác chuột và ký hiệu phím macOS.
* Chuyển thao tác bật/tắt xem trước sang phím <kbd>0</kbd> và thêm phím <kbd>\</kbd> làm phím tắt thay thế cho chế độ xem chia đôi.
* Cải thiện bố cục và nền mờ của hộp thoại xác nhận xóa.
* Tái cấu trúc phần quản lý hàng đợi tệp, hộp thoại xác nhận và kết xuất xem trước thành các mô-đun độc lập, gọn gàng với khả năng cập nhật vùng chọn tức thì.

### Sửa lỗi
* Các phím tắt chuyển chế độ xem trước (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) nay hoạt động ổn định trên bàn phím chính với mọi bố cục bàn phím.
* Sửa lỗi cố định điểm bắt đầu khi chọn dải tệp bằng <kbd>Shift</kbd> + Nhấp chuột trong danh sách chờ.
* Đồng nhất kích thước của biểu tượng thông tin và trợ giúp trong giao diện và tài liệu.

## v1.1

### Mới
* Cho phép chọn các tệp không hợp lệ hoặc không được hỗ trợ trong hàng đợi (bằng chuột hoặc bàn phím) để xóa nhanh bằng phím <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Thêm tính năng chọn nhiều tệp trong hàng đợi bằng <kbd>Ins</kbd>, chuột và các phím bổ trợ kèm bộ đếm tệp đã chọn và hộp thoại xác nhận xóa (tất cả phím tắt đều có trong bảng hướng dẫn nhanh).
* Hiển thị biểu tượng lỗi ở chính giữa vùng xem trước khi chọn một tệp không hợp lệ.
* Thêm các nút chuyển nhanh chế độ xem (Xem chia đôi, Có LUT, Không LUT) bên cạnh danh sách bảng kiểm tra.

### Thay đổi
* Thay thế phông chữ MPLUSRounded1c bằng phông chữ biến đổi Noto Sans JP và thống nhất cách đặt tên phông chữ CJK trong kiểu tài liệu.
* Rút gọn thông báo lỗi kiểm tra tệp và định dạng ở tất cả 20 ngôn ngữ.
* Gán lại các phím <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> và <kbd>End</kbd> để điều hướng danh sách tệp, đồng thời chuyển thao tác đổi chế độ xem trước sang <kbd>/</kbd>, <kbd>+</kbd> và <kbd>-</kbd>.
* Vẽ lại các hình minh họa linh vật trong vùng xem trước.
* Thay đổi thứ tự các huy hiệu ở phần đầu tệp README.

### Sửa lỗi
* Khắc phục tình trạng thông báo lỗi dài bị xuống hai dòng và đè lên biểu tượng trong danh sách tệp.
* Căn chỉnh lề trái cho danh sách đánh số, danh sách dấu đầu dòng và danh sách tác vụ bên trong các mục thu gọn của tài liệu.
* Đảm bảo cuộn mượt mà danh sách tệp mà không làm cắt viền của mục đang chọn khi điều hướng bằng bàn phím.

## v1.0

Phiên bản phát hành công khai đầu tiên của **Aura LUT Converter** — ứng dụng web độc lập không phụ thuộc thư viện ngoài để tạo, chuyển đổi, chẩn đoán và xem trước LUT 3D và 1D trực tiếp ngay trong trình duyệt.

### Tính năng chính
* **Trình tạo mẫu chuẩn:** mẫu PNG 16-bit không mất dữ liệu Hald CLUT (cấp 4–16) và OBS CLUT (bố cục ô 8×8).
* **Nhập và xuất đa định dạng:** hỗ trợ đầy đủ .CUBE, .3DL (kèm bảng shaper 10-bit), .VLT (Panasonic VariCam / Lumix với tên tệp tự động chuẩn 8.3), 1D LUT (.1DLUT, .1DL, .ILUT, .LUT), cùng hình ảnh PNG / TIFF 8/16-bit Hald và OBS CLUT.
* **Nội suy 3D độ chính xác cao:** nội suy tứ diện cho các kích thước lưới tùy chỉnh (17³, 25³, 32³, 33³, 64³, 65³ hoặc 1:1).
* **Chẩn đoán LUT thông minh:** tự động phát hiện bảng trống (identity), hạt phim và nhiễu, quầng tăng độ nét và sự không đồng đều không gian (tối góc và dải chuyển).
* **Trình xem trước Trước / Sau thời gian thực:** màn che tương tác, hỗ trợ không gian màu sRGB và Display P3, 8 bảng kiểm tra tạo bằng thuật toán và tải ảnh cá nhân.
* **20 ngôn ngữ và tài liệu ngoại tuyến:** bản địa hóa hoàn chỉnh giao diện, tài liệu tích hợp và các tệp README.
