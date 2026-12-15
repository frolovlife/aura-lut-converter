# Cách áp dụng LUT trong các phần mềm khác nhau

Dưới đây là hướng dẫn ngắn gọn cách tải các bảng LUT có&nbsp;sẵn trong những trình dựng phim, trình chỉnh sửa ảnh, phần mềm phát trực tiếp và&nbsp;ứng dụng di động phổ biến nhất.

<details>
<summary>Adobe Premiere Pro</summary>

1. Mở không gian làm việc **Color** (Màu sắc) hoặc bảng **Lumetri Color**.
2. Để&nbsp;chỉnh kỹ thuật cơ bản (ví dụ: chuyển đổi từ&nbsp;Log sang Rec.709), mở thẻ **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** và&nbsp;chọn tệp **.CUBE**.
3. Để&nbsp;chỉnh màu sáng tạo, mở thẻ **Creative&nbsp;→ Look&nbsp;→ Browse...**, chọn tệp **.CUBE** và&nbsp;điều chỉnh cường độ bằng thanh trượt **Intensity** nếu cần.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Mở cài đặt dự án (**File&nbsp;→ Project Settings** hoặc biểu tượng bánh răng ở&nbsp;góc dưới bên phải) và&nbsp;đi tới mục **Color Management**.
2. Trong khối **Lookup Tables**, nhấp vào **Open LUT Folder**, sao chép các tệp **.CUBE** hoặc **.3DL** của bạn vào thư mục vừa mở, sau đó nhấp vào **Update Lists** rồi **Save**.
3. Chuyển sang trang **Color**, nhấp chuột phải vào nút (node) mong muốn, chọn **LUT** và&nbsp;chọn tệp đã&nbsp;thêm (hoặc kéo trực tiếp LUT từ&nbsp;bảng **LUTs** ở&nbsp;góc trên bên trái thả vào nút).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Mở bảng **Adjustments** (Điều chỉnh) và&nbsp;tạo một lớp điều chỉnh **Color Lookup** (Tra cứu màu).
2. Trong bảng **Properties** (Thuộc tính), nhấp vào danh sách thả xuống **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...**.
3. Chọn tệp **.CUBE** hoặc **.3DL**. Cường độ hiệu ứng có&nbsp;thể điều chỉnh mượt mà thông qua độ mờ đục của lớp (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. Ở&nbsp;phần dưới của bảng **Layers** (Lớp), nhấp vào biểu tượng lớp điều chỉnh (**Adjustments**) và&nbsp;chọn **LUT**.
2. Trong cửa sổ mở ra, nhấp vào **Load LUT...** và&nbsp;chọn tệp **.CUBE** hoặc **.3DL**.
3. Nếu cần, hãy điều chỉnh độ mờ đục của lớp (*Opacity*) hoặc chế độ hòa trộn.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Mở trình duyệt hiệu ứng (**Effects**, phím tắt <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) và&nbsp;tìm hiệu ứng **Custom LUT** trong danh mục **Color**.
2. Kéo **Custom LUT** thả vào clip mong muốn hoặc lớp điều chỉnh trên dòng thời gian.
3. Trong trình kiểm tra ở&nbsp;bên phải, mở danh sách **LUT&nbsp;→ Choose Custom LUT...**, chọn tệp **.CUBE** và&nbsp;điều chỉnh cường độ bằng thanh trượt **Mix**.
</details>

<details>
<summary>OBS Studio</summary>

1. Trong khối **Sources** (Nguồn), nhấp chuột phải vào camera, nguồn quay trò chơi hoặc cảnh và&nbsp;chọn **Filters** (Bộ lọc).
2. Trong mục **Effect Filters** (Bộ lọc hiệu ứng), nhấp vào **+** và&nbsp;thêm bộ lọc **Apply LUT** (Áp dụng LUT).
3. Nhấp vào **Browse** (Duyệt) và&nbsp;chọn tệp **.CUBE** hoặc **OBS CLUT** (`*_OBS.png`), sau đó điều chỉnh cường độ bằng thanh trượt **Amount** (Mức độ).
</details>

<details>
<summary>Concat</summary>

Giao diện của **Concat** được bố trí giống nhau trên mọi nền tảng (Windows, macOS, Linux, Android, iOS):
1. Mở dự án, chọn video clip mong muốn trên dòng thời gian và&nbsp;mở bảng **Adjust** (Điều chỉnh) hoặc **Filters** (Bộ lọc).
2. Đi tới danh mục **LUT**, chạm vào nút nhập (**+&nbsp;/ Import**) và&nbsp;chọn tệp **.CUBE**.
3. Điều chỉnh cường độ áp dụng LUT bằng thanh trượt.

*Lưu ý:* trong một số bản dựng di động gần đây của Concat, nhà phát triển đã&nbsp;tạm thời ẩn nút nhập LUT tùy chỉnh trong quá trình nâng cấp engine&nbsp;— ngay khi tính năng quay trở lại, việc nhập sẽ hoạt động theo cách tương tự.
</details>

<details>
<summary>Movavi</summary>

1. Chuyển sang thẻ **Bộ lọc** (biểu tượng cây đũa thần ở&nbsp;bảng bên trái) và&nbsp;mở danh mục **LUT**.
2. Nhấp vào **Thêm LUT** (hoặc biểu tượng **+**) và&nbsp;chọn tệp **.CUBE** hoặc **.3DL** trên máy tính.
3. Kéo LUT vừa thêm thả vào đoạn video mong muốn trên dòng thời gian và&nbsp;điều chỉnh cường độ bằng cách nhấp vào biểu tượng ngôi sao trên clip.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Mở thẻ **Adjustment** (Điều chỉnh) ở&nbsp;menu trên cùng bên trái và&nbsp;đi tới mục **LUT**.
2. Nhấp vào **Import** (Nhập) và&nbsp;tải tệp **.CUBE** hoặc **.3DL** lên.
3. Kéo LUT đã&nbsp;tải lên thả vào rãnh phía trên video và&nbsp;điều chỉnh độ mạnh bằng thanh trượt **Strength**.
</details>

<details>
<summary>VN Video Editor</summary>

1. Chọn video trên dòng thời gian, chạm vào **Filter** (Bộ lọc) ở&nbsp;menu dưới cùng, sau đó chạm vào nút **+** (Thêm) ở&nbsp;bên trái danh sách bộ lọc.
2. Chạm vào **Import from File App** (Nhập từ&nbsp;ứng dụng Tệp) hoặc gửi tệp **.CUBE** sang VN qua menu hệ thống «Chia sẻ».
3. Tạo hoặc chọn thư mục preset, áp dụng LUT đã&nbsp;nhập vào clip và&nbsp;điều chỉnh cường độ của nó.
</details>
