# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;<b>Tiếng Việt</b></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** là&nbsp;công cụ chuyên dụng để&nbsp;làm việc với&nbsp;các&nbsp;bảng tra cứu màu (LUT) dùng trong chỉnh màu ảnh, video và&nbsp;điện ảnh. Ứng dụng được xây dựng dành cho nhiếp ảnh gia, nhà quay phim, chuyên viên hậu kỳ ảnh, dựng phim, chuyên viên chỉnh màu (colorist), streamer và&nbsp;nhà sáng tạo nội dung.

Ứng dụng web độc lập này tạo ra&nbsp;các&nbsp;bảng **Hald&nbsp;CLUT** gốc (identity) không mất dữ liệu để&nbsp;bạn tự tạo LUT riêng, đồng thời thực hiện chuyển đổi hàng loạt giữa các&nbsp;định dạng LUT với độ chính xác tuyệt đối bằng thuật toán nội suy 3D&nbsp;tứ diện. Trình xem Trước&nbsp;/ Sau tương tác tích hợp giúp bạn đánh giá và&nbsp;chọn đúng LUT cho&nbsp;từng cảnh quay.

**Aura LUT Converter** chạy hoàn toàn cục bộ ngay trong trình duyệt của bạn&nbsp;— không bao giờ tải tệp lên máy chủ và&nbsp;không sử dụng bất kỳ thư viện bên ngoài nào.

## Tính năng nổi bật

* **Preset từ Lightroom &amp;&nbsp;Photoshop&nbsp;— sẵn sàng cho mọi phần mềm dựng phim.** Biến các&nbsp;preset màu yêu thích của bạn thành 3D&nbsp;LUT phổ quát cho DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio và&nbsp;màn hình gắn máy quay.
* **Quyền riêng tư tuyệt đối &amp;&nbsp;tốc độ tức thì.** Mọi thứ được xử lý cục bộ ngay bên trong trình duyệt. Ảnh gốc, preset thương mại và&nbsp;khung hình thử nghiệm không bao giờ rời khỏi máy tính của bạn.
* **Kiểm tra Trước&nbsp;/ Sau theo thời gian thực trên ảnh của bạn và&nbsp;bảng màu chuẩn.** So sánh màu trực tiếp bằng rèm chia đôi tương tác: kiểm tra tông màu da, độ mượt của dải chuyển màu cũng như vùng cháy sáng/bệt tối trên bảng tham chiếu hoặc ảnh của chính bạn.
* **Bảo vệ thông minh khỏi LUT lỗi.** Trình chuyển đổi tự động cảnh báo nếu một&nbsp;LUT vô tình dính hiệu ứng tối góc (vignette), hạt phim (grain), tăng độ nét hoặc là&nbsp;một bảng gốc rỗng.
* **Chuyển đổi hàng loạt.** Kéo thả hàng chục tệp cùng lúc, chuyển đổi đồng thời sang nhiều định dạng và&nbsp;tải về một&nbsp;tệp nén ZIP được sắp xếp gọn gàng.
* **Thao tác nhanh bằng bàn phím.** Duyệt qua danh sách LUT đang chờ, chuyển đổi bảng màu thử và&nbsp;ảnh, bật/tắt xem trước và&nbsp;xóa tệp khỏi danh sách trực tiếp từ bàn phím.

## Danh sách đầy đủ tính năng

* **Tạo bảng tham chiếu gốc (Identity):**
  * Mẫu PNG **Hald CLUT** 16-bit không mất dữ liệu cho các&nbsp;cấp **Level&nbsp;4–16**.
  * Mẫu **OBS CLUT** 16-bit không mất dữ liệu (bố cục lưới 8×8) cho OBS Studio và&nbsp;XSplit.
* **Nhập &amp;&nbsp;giải mã định dạng:**
  * Ảnh raster **Hald CLUT** và&nbsp;**OBS CLUT**: **PNG** (8/16-bit, RGB/RGBA) và&nbsp;**TIFF** (8/16-bit, RGB/RGBA, không nén cũng như nén **LZW** và&nbsp;**ZIP/Deflate** theo thứ tự byte IBM và&nbsp;Macintosh).
  * 3D&nbsp;LUT dạng văn bản: **.CUBE** (mọi kích thước lưới lập phương và&nbsp;dải tín hiệu đầu vào tùy chỉnh), **.3DL** (tự động nhận diện độ sâu 8/10/12/16-bit và&nbsp;hỗ trợ bảng shaper) và&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * 1D&nbsp;LUT dạng văn bản: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** và&nbsp;**.LUT** với tính năng tự động mở rộng đường cong thành khối 3D&nbsp;65³.
* **Kiểm soát chất lượng &amp;&nbsp;chẩn đoán:**
  * Kiểm tra phần đầu tệp (header), độ sâu bit, hệ màu (từ chối CMYK và&nbsp;thang độ xám), tỷ lệ khung hình vuông và&nbsp;độ phân giải ảnh được hỗ trợ.
  * Tự động chẩn đoán khối 3D&nbsp;để phát hiện bảng rỗng (identity), nhiễu và&nbsp;hạt, quầng viền tăng nét&nbsp;/ vi tương phản và&nbsp;sự không đồng đều theo không gian (tối góc, dải chuyển, mặt nạ).
* **Chuyển đổi hàng loạt &amp;&nbsp;đóng gói:**
  * Tải nhiều tệp qua thao tác Kéo&nbsp;&amp;&nbsp;Thả hoặc trình chọn tệp với tính năng tự động lọc trùng lặp.
  * Lọc ảnh Hald đầu vào theo cấp độ và&nbsp;tự động bỏ qua các&nbsp;chuyển đổi dư thừa (chuyển đổi tệp sang đúng định dạng và&nbsp;kích thước lưới ban đầu).
  * Nội suy 3D&nbsp;tứ diện các&nbsp;điểm điều khiển (khi kích thước lưới đầu vào và&nbsp;đầu ra khác nhau) để đạt độ chính xác màu tối đa.
  * Tự động đóng gói kết quả hàng loạt thành một&nbsp;tệp ZIP duy nhất, phân loại vào các&nbsp;thư mục con theo định dạng khi chọn nhiều định dạng đầu ra.
* **Xuất tệp:**
  * **.CUBE**&nbsp;— định dạng dấu phẩy động 32-bit tiêu chuẩn ngành.
  * **.3DL**&nbsp;— định dạng số nguyên 12-bit (0–4095) kèm bảng shaper 10-bit (0–1023).
  * **.VLT**&nbsp;— định dạng 12-bit cho máy quay Panasonic VariCam và&nbsp;Lumix (lưới cố định 17³ và&nbsp;tự động chuẩn hóa tên tệp 8.3).
  * **OBS CLUT**&nbsp;— tệp PNG 16-bit không mất dữ liệu (512×512&nbsp;px, lưới 64³ bố cục 8×8) cho OBS Studio và&nbsp;XSplit.
* **Xem trước tương tác &amp;&nbsp;điều khiển:**
  * Tùy chọn không gian màu xem trước (**sRGB**&nbsp;/ **Display P3**) với khả năng tự động phát hiện hỗ trợ của màn hình.
  * So sánh Trước&nbsp;/ Sau theo thời gian thực với rèm kéo chia đôi và&nbsp;các&nbsp;chế độ xem nhanh (Chia đôi màn hình, Chỉ LUT, Chỉ ảnh gốc).
  * 8&nbsp;bảng màu thử nghiệm theo thuật toán kèm mô tả tích hợp và&nbsp;hỗ trợ tối đa 10&nbsp;ảnh người dùng với tính năng phát hiện trùng lặp.
  * Bản địa hóa đầy đủ giao diện và&nbsp;tài liệu hướng dẫn với khả năng chuyển đổi tức thì.
  * Phím tắt điều hướng danh sách LUT, xóa mục, chạy chuyển đổi, chuyển bảng màu/ảnh và&nbsp;đổi chế độ xem trước.

## Kích thước lưới được hỗ trợ

* **Bảng &amp;&nbsp;biểu đồ đầu vào:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **3D&nbsp;LUT** dạng văn bản với mọi kích thước lập phương và&nbsp;**1D&nbsp;LUT** (256–4.096+ điểm tự động mở rộng lên 65³).
* **Bảng đầu ra:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** và&nbsp;**Giữ nguyên nguồn (1:1)**.

## Chạy ứng dụng

Khuyến nghị chạy ứng dụng trực tuyến qua **GitHub Pages** tại địa chỉ **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (hãy lưu vào dấu trang trình duyệt) để luôn sử dụng phiên bản mới nhất.

Nếu cần, bạn có thể tải kho mã nguồn về và&nbsp;chạy ứng dụng cục bộ bằng bất kỳ máy chủ HTTP nào (như máy chủ tích hợp sẵn của Python hoặc Node.js):

#### Tùy chọn 1: Python 3
Trong cửa sổ dòng lệnh tại thư mục gốc của dự án:

```bash
python -m http.server 8080
```

#### Tùy chọn 2: Node.js
Trong cửa sổ dòng lệnh tại thư mục gốc của dự án (không cần cài đặt&nbsp;— `npx` sẽ tự động khởi chạy máy chủ cục bộ):

```bash
npx serve -l 8080 .
```

Sau khi khởi chạy, hãy mở `http://localhost:8080` trên trình duyệt hiện đại (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Mở trực tiếp tệp `index.html` từ ổ đĩa (`file://`) sẽ không hoạt động do các&nbsp;hạn chế bảo mật của trình duyệt đối với mô-đun ES (`type="module"`).

---

> [!NOTE]
> Giao diện và&nbsp;tài liệu gốc được viết bằng tiếng Nga. Bản dịch sang các&nbsp;ngôn ngữ khác được thực hiện với sự hỗ trợ của AI. Nếu bạn phát hiện điểm chưa chính xác hoặc muốn báo lỗi, vui lòng mở **Issue** hoặc **Pull Request** trên GitHub bằng tiếng Anh hoặc tiếng Nga.

---

Phát hành theo **Mozilla Public License 2.0 (MPL-2.0)**. Xem [LICENSE](LICENSE) để biết thêm chi tiết.
