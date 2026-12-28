# Thông số kỹ thuật và tài liệu tham khảo định dạng

Mô tả chi tiết các tính năng của **Aura LUT Converter**, các định dạng tệp được hỗ trợ và khuyến nghị chọn mật độ lưới 3D.

## Thông số kỹ thuật

* **Tạo ảnh mẫu chuẩn (Identity CLUT):**
  * Bảng màu raster **Hald CLUT** 16-bit không mất dữ liệu (**PNG**) cho các mức **Level 4–16** (lưới từ 16³ đến 256³).
  * Mẫu chuẩn **OBS CLUT** 16-bit (512×512 px, lưới 64³ bố cục ô 8×8) cho OBS Studio và XSplit.
* **Nhập và giải mã định dạng:**
  * **Bảng raster Hald CLUT và OBS CLUT:** **PNG** (8/16-bit, RGB/RGBA) và **TIFF** (8/16-bit, RGB/RGBA, không nén hoặc nén **LZW** và **ZIP/Deflate** theo thứ tự byte IBM và Macintosh).
  * **3D LUT văn bản và XML:** **.CUBE** (mọi kích thước khối lập phương và dải DOMAIN_MIN / DOMAIN_MAX, bao gồm dải mở rộng), **.3DL** (tự động nhận diện độ sâu 8/10/12/16-bit, hỗ trợ bảng shaper đầu vào), **.CSP** (CineSpace hỗ trợ đường cong 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML có bảng 3D) và **.XMP** (chỉ hỗ trợ 3D LUT nhúng trong hồ sơ Adobe Lightroom và Camera Raw).
  * **Hồ sơ màu và gói phong cách:** **.ICC** / **.ICM** (hồ sơ màu thiết bị có thẻ A2B0/B2A0 / mft1/mft2/mAB/mBA) và **.COSTYLEPACK** (gói phong cách Capture One chứa tệp **.ICC** và **.COSTYLE** nhúng) với khả năng tự động giải nén toàn bộ bảng màu trong gói.
  * **1D LUT văn bản:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** mở rộng trực tiếp đường cong 1D sang lưới 3D đích khi xuất (hoặc sang **65³** ở chế độ **“Giống nguồn (1:1)”**).
  * **Tệp nén và thư mục:** tự động đọc đệ quy thư mục khi kéo thả và giải nén tệp **ZIP** kèm lọc trùng lặp.
  * **Quy trình xử lý luồng tối ưu bộ nhớ:** các bảng 1D được lưu trong hàng đợi dưới dạng đường cong gốc và chỉ mở rộng thành lưới 3D từng tệp một khi xuất, còn các bảng 3D lớn (trên 65³) giải phóng RAM ngay sau khi kiểm tra lúc nhập và được nạp theo yêu cầu.
* **Kiểm soát chất lượng và chẩn đoán:**
  * Kiểm tra tiêu đề tệp, độ sâu màu, hệ màu (loại bỏ CMYK và thang độ xám), tỷ lệ vuông và độ phân giải hợp lệ của bảng raster.
  * Tự động phân tích khối 3D để phát hiện bảng trống (identity), nhiễu và hạt phim, tăng độ nét (sharpening / vi tương phản), đứt gãy đường cong và sai lệch không gian (tối góc, dải chuyển sắc, mặt nạ).
* **Chuyển đổi hàng loạt và đóng gói:**
  * Tải đồng thời nhiều tệp bằng kéo thả hoặc hộp thoại chọn tệp, quản lý hàng đợi linh hoạt (chọn, đảo ngược, sắp xếp, xóa) và tự động bỏ qua tác vụ rỗng (chuyển đổi tệp sang đúng định dạng và kích thước hiện có).
  * Nội suy 3D tứ diện các điểm mốc (khi lưới đầu vào và đầu ra khác nhau) cho độ chính xác chuyển đổi cao nhất.
  * Đóng gói các tệp đã tạo thành một tệp **ZIP** duy nhất với tự động phân loại vào thư mục con khi chọn nhiều định dạng đầu ra.
* **Xuất tệp:**
  * **.CUBE** — tiêu chuẩn công nghiệp với độ chính xác dấu phẩy động 32-bit (32-bit float).
  * **.3DL** — định dạng số nguyên 12-bit (0–4095) kèm bảng shaper 10-bit (0–1023).
  * **.CSP** — định dạng CineSpace với độ chính xác dấu phẩy động 32-bit (mọi đường cong được nướng trực tiếp vào khối 3D).
  * **.VLT** — định dạng 12-bit cho máy quay Panasonic VariCam và Lumix (lưới cố định 17³ và tự động chuẩn hóa tên tệp theo chuẩn 8.3).
  * **.XMP** — hồ sơ sáng tạo Adobe Lightroom và Camera Raw có bảng 3D nhúng.
  * **.ICC** — hồ sơ màu thiết bị với bảng chuyển đổi A2B0 (mft2).
  * **.COSTYLEPACK** — gói phong cách hoàn chỉnh cho Capture One gồm các tệp **.ICC** và **.COSTYLE**.
  * **OBS CLUT** — ảnh raster **PNG** 16-bit không mất dữ liệu (512×512 px, lưới 64³ bố cục 8×8 ô).
* **Màn hình trực quan và điều khiển:**
  * Chọn không gian màu xem trước (**sRGB** / **Display P3**) với khả năng tự động phát hiện hỗ trợ của màn hình.
  * So sánh trước / sau theo thời gian thực với màn kéo trượt, chuyển chế độ nhanh («Màn kéo», «LUT», «Ảnh gốc») và điều chỉnh cường độ LUT (0–100%).
  * 9 bảng hiệu chuẩn tạo theo thuật toán kèm mô tả tích hợp và tải tối đa 15 ảnh cá nhân với tùy chọn lưu giữ giữa các phiên làm việc.
  * Lưu nhanh ảnh chụp so sánh sang **JPG** hoặc **PNG** (tùy chỉnh chất lượng và định dạng mặc định trong Cài đặt, lưu trực tiếp cả hai định dạng bằng phím <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> và <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Bản địa hóa hoàn toàn giao diện và tài liệu tích hợp sang 20 ngôn ngữ với chuyển đổi tức thì và phím tắt.

## Tài liệu tham khảo định dạng tệp

| Định dạng | Loại | Nơi sử dụng | Đặc điểm |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Văn bản (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, v.v. | Tiêu chuẩn công nghiệp dấu phẩy động phổ quát. Hỗ trợ mọi kích thước lưới. |
| **.3DL** | Văn bản (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, hộp LUT phần cứng chuyên dụng | Sử dụng giá trị số nguyên (thường 10- hoặc 12-bit) kèm bảng shaper. |
| **.CSP** | Văn bản (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Định dạng dấu phẩy động hỗ trợ đường cong 1D tiền xử lý (pre-LUT). |
| **.VLT** | Văn bản (1D / 3D) | Máy quay Panasonic VariCam và dòng Lumix (S1H, S5, S5II, GH5, GH6, v.v.) | Lưới cố định **17×17×17** và tên tệp tối đa **8 ký tự** (trình chuyển đổi tự động điều chỉnh tên). |
| **.XMP** | XML / Hồ sơ (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Hồ sơ sáng tạo có 3D LUT nhúng. Không hỗ trợ trực tiếp các preset dùng thanh trượt chỉnh sửa. |
| **.ICC / .ICM** | Hồ sơ nhị phân (3D) | Quản lý màu hệ thống, Photoshop, Capture One, Affinity Photo | Hồ sơ màu thiết bị với bảng chuyển đổi đa chiều (A2B0 / B2A0). |
| **.COSTYLEPACK** | Gói phong cách (3D) | Capture One | Gói phong cách Capture One tích hợp sẵn **.ICC** và **.COSTYLE**. Tự động trích xuất mọi bảng khi nhập. |
| **Hald CLUT** | Raster (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, chuyển preset từ trình chỉnh sửa ảnh | Khối màu trải phẳng thành ảnh vuông (**Level 4–16**). |
| **OBS CLUT** | Raster (**PNG**) | OBS Studio, XSplit Broadcaster | Bảng dạng ô **64³** kích thước **512×512 px** (8×8 ô). Nạp tức thì vào bộ nhớ đồ họa. |

## Cách chọn kích thước lưới đầu ra (mật độ khối)

Kích thước lưới quyết định số điểm điều khiển dọc theo mỗi trục trong ba trục (Red, Green, Blue) mà bảng 3D&nbsp;LUT lưu trữ. Càng nhiều điểm thì các bước chuyển màu càng chính xác và&nbsp;mượt mà&nbsp;— nhưng kích thước tệp và&nbsp;mức tải hệ thống khi tính toán lại màu cũng tăng lên.

| Lưới | Điểm điều khiển | Mục đích và&nbsp;khả năng tương thích |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Lựa chọn gọn nhẹ và&nbsp;nhanh chóng cho&nbsp;máy quay và&nbsp;màn hình gắn máy quay (kích thước duy nhất cho&nbsp;**.VLT**). Do ít điểm nên độ chính xác tái tạo màu thấp hơn. |
| **25×25×25** | 15&nbsp;625 | Sự cân bằng gọn nhẹ giữa tốc độ xử lý và&nbsp;độ mượt chuyển tông khi độ chính xác màu tối đa không quá khắt khe. |
| **32×32×32** | 32&nbsp;768 | Kích thước lưới chẵn gốc cho&nbsp;các phần mềm Adobe (dù chúng cũng hỗ trợ các kích thước khác mà không gặp vấn đề gì). Tính toán phần cứng rất nhanh. |
| **33×33×33** | 35&nbsp;937 | **Tiêu chuẩn công nghiệp** cho&nbsp;DaVinci Resolve, Final Cut Pro, máy quay và&nbsp;màn hình hiện đại. Mang lại độ chính xác cao mà không có sai lệch màu dễ thấy, đồng thời xử lý nhanh. |
| **64×64×64** | 262&nbsp;144 | Độ chính xác cao với lưới chẵn để&nbsp;xử lý phần cứng theo thời gian thực (điển hình cho&nbsp;**Hald CLUT Level&nbsp;8** và&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Độ chính xác tối đa cho&nbsp;sản xuất điện ảnh (DaVinci Resolve, Autodesk Flame, Baselight) và&nbsp;lưu trữ master LUT. Ít phù hợp cho&nbsp;thời gian thực do mật độ cao và&nbsp;cạnh lẻ. |
| **Như tệp gốc (1:1)** | Như trong tệp nguồn | Giữ nguyên mật độ khối ban đầu mà không tính toán lại lưới (tiện lợi khi chuyển đổi qua lại giữa **.CUBE** và&nbsp;**.3DL**). |

> [!NOTE]
> **Lưới chẵn hay lưới lẻ?** Trong các phần mềm và&nbsp;thiết bị phần cứng, bảng 3D&nbsp;LUT có cạnh chẵn (**32³**, **64³**) được xử lý bằng phần cứng nhanh hơn một chút so&nbsp;với bảng cạnh lẻ tương ứng vì kích thước là lũy thừa của hai. Tuy nhiên, bảng có cạnh lẻ (**17³**, **33³**, **65³**) chuyển đổi màu chính xác hơn vì chúng có&nbsp;điểm điều khiển chính xác cho&nbsp;màu xám trung tính (50%).
>
> Do đó, đối với tài liệu ảnh, video và&nbsp;điện ảnh, bảng cạnh lẻ phù hợp hơn, trong khi đối với phát trực tiếp (livestream), bảng cạnh chẵn là lựa chọn lý tưởng.

---

> [!TIP]
> **Nên chọn cấp độ Hald CLUT nào để&nbsp;xuất từ&nbsp;trình chỉnh sửa?** Đối với lưới đầu ra **33³**, biểu đồ chuẩn **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** là quá đủ. Nếu bạn đang chuẩn bị master LUT **65³**, hãy sử dụng **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** hoặc **Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
