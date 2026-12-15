# Tài liệu tham khảo định dạng và&nbsp;kích thước lưới LUT

Các phần mềm, máy quay và&nbsp;công cụ phát trực tiếp khác nhau sử dụng các định dạng bảng màu và&nbsp;mật độ lưới khác nhau. Dưới đây là bản tóm tắt nhanh về định dạng và&nbsp;kích thước phù hợp cho&nbsp;nhiệm vụ của bạn.

## Các định dạng tệp

| Định dạng | Loại | Nơi áp dụng | Đặc điểm |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Văn bản (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi và&nbsp;nhiều phần mềm khác. | Tiêu chuẩn công nghiệp phổ quát dạng dấu phẩy động. Hỗ trợ mọi kích thước lưới. |
| **.3DL** | Văn bản (3D) | Các phiên bản cũ hơn của Autodesk Flame / Lustre, Nuke và&nbsp;Photoshop, hộp LUT chuyên nghiệp | Sử dụng giá trị số nguyên (thường là 10 hoặc 12-bit). |
| **.VLT** | Văn bản (1D&nbsp;/&nbsp;3D) | Máy quay Panasonic VariCam và&nbsp;dòng Lumix (S1H, S5, S5II, GH5, GH6, v.v.) | Lưới cố định **17×17×17** và&nbsp;tên tệp tối đa **8&nbsp;ký tự** (trình chuyển đổi tự động điều chỉnh tên). |
| **Hald CLUT** | Raster (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, chuyển preset từ&nbsp;trình chỉnh sửa ảnh | Khối màu được trải phẳng thành ảnh vuông (Level&nbsp;4–16). |
| **OBS CLUT** | Raster (PNG) | OBS Studio, XSplit Broadcaster | Bảng dạng ô&nbsp;lưới **64³** kích thước **512×512&nbsp;px** (8×8 ô). Tải tức thì vào bộ nhớ video. |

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
