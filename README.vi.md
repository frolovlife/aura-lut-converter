# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> <b>Tiếng Việt</b> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Trình chuyển đổi hàng loạt 3D/1D LUT, trình xem LUT trực quan và trình tạo ảnh mẫu chuẩn (identity) Hald CLUT.**

Ứng dụng web độc lập miễn phí dành cho nhiếp ảnh gia, nhà quay phim, chuyên gia chỉnh sửa ảnh, chuyên gia chỉnh màu và streamer. Hoạt động hoàn toàn trong trình duyệt — không tải tệp lên máy chủ, không cần đăng ký và không phụ thuộc thư viện bên ngoài.

## Tính năng

* **Chuyển đổi hàng loạt và tạo mẫu chuẩn.** Chuyển đổi hàng chục LUT giữa các định dạng `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (hồ sơ màu), `.ICC`, `.COSTYLEPACK` và `OBS CLUT` bằng nội suy 3D tứ diện, đồng thời đóng gói kết quả thành tệp lưu trữ ZIP có cấu trúc. Tạo mẫu **Hald CLUT** (Levels 4–16) và **OBS CLUT** 16-bit không mất dữ liệu để tự xây dựng bảng màu từ đầu.
* **Preset và phong cách từ trình chỉnh sửa ảnh — sẵn sàng cho mọi trình dựng phim.** Chuyển đổi chỉnh màu từ Lightroom, Camera Raw, Capture One, Photoshop hoặc Affinity Photo thành 3D LUT phổ quát cho DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio và màn hình gắn máy quay — hoặc ngược lại, tạo hồ sơ màu `.XMP` và bộ phong cách `.COSTYLEPACK` từ các LUT có sẵn.
* **Trình xem bộ sưu tập LUT đầy đủ tính năng.** Tải cả thư mục hoặc tệp nén chứa hàng chục bảng màu vào hàng đợi và duyệt nhanh bằng phím mũi tên trên màn hình trực quan lớn. So sánh trước / sau, đánh giá màu sắc trên 9 bảng hiệu chuẩn hoặc ảnh của chính bạn, điều chỉnh cường độ LUT (`0–100%`) và lưu ảnh chụp so sánh.
* **Bảo vệ thông minh trước các LUT bị lỗi.** Trình chuyển đổi tự động kiểm tra từng tệp để phát hiện bảng trống (identity), nhiễu và hạt phim, lỗi làm nét, đứt gãy đường cong cũng như các hiệu ứng không gian như tối góc.
* **Quyền riêng tư tuyệt đối và tốc độ tức thì.** Mọi tệp đều được giải mã và xử lý cục bộ trong bộ nhớ trình duyệt của bạn. Tệp gốc, preset thương mại và ảnh thử nghiệm không bao giờ rời khỏi máy tính của bạn.
* **Cài đặt linh hoạt và 20 ngôn ngữ giao diện.** Hỗ trợ không gian màu **sRGB** và **Display P3**, tùy chọn lưu cài đặt và ảnh đã tải lên trong trình duyệt, cùng tài liệu hướng dẫn từng bước tích hợp sẵn.

## Hỗ trợ định dạng

* **Tất cả các định dạng 3D LUT và 1D LUT mở hiện hành.** Trình chuyển đổi đọc và chuyển đổi các định dạng bảng 3D và 1D dạng văn bản và nhị phân phổ biến (bao gồm `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` và nhiều định dạng 1D khác).
* **Tệp `.XMP`.** Hỗ trợ nhập và xuất hồ sơ màu sáng tạo cho Adobe Lightroom và Camera Raw có chứa bảng 3D nhúng bên trong. Các preset chỉnh sửa thông thường dùng thanh trượt thông số (phơi sáng, đường cong tông màu, thanh trượt màu) **không được hỗ trợ** trực tiếp. Để chuyển đổi loại preset này sang LUT, hãy áp dụng nó lên ảnh chuẩn **Hald CLUT** và tải ảnh kết quả vào trình chuyển đổi (hướng dẫn chi tiết có sẵn ngay trong ứng dụng).

## Khởi chạy ứng dụng

Khuyến nghị chạy ứng dụng trực tuyến qua **GitHub Pages** tại địa chỉ **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (hãy đánh dấu trang vào trình duyệt) để luôn sử dụng phiên bản mới nhất với đầy đủ cập nhật và tính năng mới.

Để chạy cục bộ (tính năng kiểm tra cập nhật sẽ không hoạt động), bạn không cần biên dịch hay cài đặt gói phụ thuộc — chỉ cần khởi chạy bất kỳ máy chủ HTTP tĩnh nào từ thư mục gốc của ứng dụng:

#### Cách 1: Python 3
Trong cửa sổ dòng lệnh từ thư mục gốc của ứng dụng:

```bash
python -m http.server 8080
```

#### Cách 2: Node.js
Trong cửa sổ dòng lệnh từ thư mục gốc của ứng dụng (không cần cài đặt gói — `npx` sẽ tự động khởi chạy máy chủ cục bộ):

```bash
npx serve -l 8080 .
```

Sau khi khởi chạy, hãy mở `http://localhost:8080` trong trình duyệt hiện đại (`Chrome`, `Edge`, `Firefox`, `Safari`). Nên dùng các trình duyệt nhân Chromium để kéo thả thư mục và đạt hiệu năng Canvas tối đa.

> [!WARNING]
> Việc mở trực tiếp `index.html` từ ổ đĩa (`file:///`) sẽ không hoạt động do hạn chế bảo mật của trình duyệt đối với mô-đun ES (`type="module"`).

## Phím tắt

Di chuột qua mục **«Phím tắt»** trên thanh tiêu đề của ứng dụng để xem bảng hướng dẫn đầy đủ cho hệ điều hành của bạn (Windows/Linux hoặc macOS). Các phím cơ bản:

| Phím | Hành động |
| :--- | :--- |
| `↑` / `↓` | LUT trước / tiếp theo trong hàng đợi |
| `Delete` / `Backspace` | Xóa các tệp đã chọn khỏi hàng đợi |
| `Ctrl/Cmd + A` | Chọn tất cả tệp trong hàng đợi |
| `Ctrl/Cmd + Enter` | Bắt đầu chuyển đổi |
| `←` / `→` | Bảng thử nghiệm hoặc ảnh trước / tiếp theo |
| `1` / `2` / `3` | Chế độ màn hình: Chia đôi / Chỉ LUT / Ảnh gốc |
| `0` | Bật / tắt màn hình trực quan |
| `Ctrl/Cmd + S` | Lưu ảnh chụp màn hình |
| `Ctrl/Cmd + Shift + S` | Lưu ảnh chụp ở định dạng khác |
| `H` hoặc `?` | Mở trợ giúp tích hợp |
| `Esc` | Đóng cửa sổ hoặc menu đang mở |

## Cấu trúc dự án

```text
┌── index.html                  # Bố cục giao diện
├── assets/                     # Giao diện, biểu trưng và phông chữ cục bộ
├── js/
│   ├── app.js                  # Khởi tạo và điều phối mô-đun
│   ├── core/                   # Các thành phần cốt lõi
│   ├── codecs/                 # Trình phân tích và tạo định dạng
│   └── ui/                     # Thành phần giao diện và cửa sổ hộp thoại
├── locales/                    # Từ điển bản dịch (20 ngôn ngữ)
└── docs/                       # Trợ giúp tích hợp và lịch sử phiên bản
```

---

> [!NOTE]
> Giao diện và tài liệu gốc được viết bằng tiếng Nga. Bản dịch sang các ngôn ngữ khác được thực hiện với sự hỗ trợ của AI. Nếu bạn phát hiện điểm chưa chính xác hoặc muốn báo lỗi, vui lòng mở **Issue** hoặc **Pull Request** trên GitHub bằng tiếng Anh hoặc tiếng Nga.

Nếu dự án này hữu ích với bạn, hãy tặng một ngôi sao trên GitHub để giúp nhiều người khác biết đến hơn ⭐

Được phát hành theo giấy phép tự do **Mozilla Public License 2.0 (MPL-2.0)**. Xem chi tiết trong tệp [LICENSE](LICENSE).

---

<p align="center">
  Tô màu cho cuộc sống của bạn!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Mở Aura LUT Converter →</a></strong>
</p>

---

*Dự án này không liên kết, hợp tác, được ủy quyền, chứng thực hay có bất kỳ mối liên hệ chính thức nào với Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, v.v. Tất cả tên sản phẩm, tên công ty và biểu trưng đều là nhãn hiệu™ hoặc nhãn hiệu đã đăng ký® của các chủ sở hữu tương ứng.*
