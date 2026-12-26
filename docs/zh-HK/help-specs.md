# 技術規格與格式參考

詳細介紹 **Aura LUT Converter** 的功能特性、支援的檔案格式以及 3D 網格密度選擇建議。

## 技術規格

* **基準圖產生（Identity CLUT）：**
  * 適用於 **Level 4–16**（16³ 至 256³ 網格）的無損 16 位元光柵 **Hald CLUT** 查找表（**PNG**）。
  * 適用於 OBS Studio 及 XSplit 的 16 位元 **OBS CLUT** 基準圖（512×512 px，8×8 平鋪佈局的 64³ 網格）。
* **匯入與格式解碼：**
  * **Hald CLUT 與 OBS CLUT 光柵表：** **PNG**（8/16 位元，RGB/RGBA）及 **TIFF**（8/16 位元，RGB/RGBA，無壓縮或採用 IBM 與 Macintosh 位元組順序的 **LZW** 及 **ZIP/Deflate** 壓縮）。
  * **文字與 XML 3D LUT：** **.CUBE**（任意立方體尺寸以及包含擴展範圍在內的 DOMAIN_MIN / DOMAIN_MAX 範圍）、**.3DL**（自動識別 8/10/12/16 位元色深，支援輸入 shaper 表）、**.CSP**（支援 1D pre-LUT 曲線的 CineSpace）、**.VLT**（Panasonic VariCam / Lumix）、**.LOOK**（內含 3D 表的 Iridas / SpeedGrade XML）以及 **.XMP**（僅限 Adobe Lightroom 及 Camera Raw 設定檔中內嵌的 3D LUT）。
  * **色彩設定檔與樣式包：** **.ICC** / **.ICM**（帶有 A2B0/B2A0 / mft1/mft2/mAB/mBA 標籤的裝置色彩設定檔）及 **.COSTYLEPACK**（內嵌 **.ICC** 和 **.COSTYLE** 檔案的 Capture One 樣式包，支援自動解包提取其中的所有查找表）。
  * **文字 1D LUT：** **.CUBE**、**.CSP**、**.VLT**、**.1DLUT**、**.1DL**、**.ILUT**、**.LUT**、**.ALUT**、**.TXT**、**.DAT**，自動將 1D 曲線展開為 65³ 3D 立方體。
  * **壓縮檔與資料夾：** 拖放時自動遞迴讀取資料夾，以及解壓 **ZIP** 壓縮檔並自動過濾重複項目。
* **品質控制與診斷：**
  * 檢查檔案標頭、色深、色彩模式（排除 CMYK 及灰階圖）、正方形比例以及光柵表的有效解像度。
  * 自動分析 3D 立方體以檢測空表（Identity）、雜訊與顆粒、銳化（微反差）、曲線斷層以及空間不均勻性（暗角、漸層、遮色片）。
* **批次轉換與打包：**
  * 透過拖放或檔案選擇對話方塊同時載入多個檔案，支援靈活的佇列管理（選取、反選、排序、移除），並自動跳過無效操作（將檔案轉換為完全相同的格式和尺寸）。
  * 當輸入和輸出網格不同時，採用參考點四面體 3D 插值演算法以實現最高轉換精度。
  * 選擇多個輸出格式時，自動按子資料夾分類並將產生的檔案打包為單一 **ZIP** 壓縮檔。
* **匯出：**
  * **.CUBE** — 具備 32 位元浮點精度（32-bit float）的行業標準格式。
  * **.3DL** — 帶有 10 位元 shaper 表（0–1023）的 12 位元整數格式（0–4095）。
  * **.CSP** — 具備 32 位元浮點精度的 CineSpace 格式（所有曲線均直接烘焙進 3D 立方體中）。
  * **.VLT** — 適用於 Panasonic VariCam 及 Lumix 相機的 12 位元格式（固定 17³ 網格並自動將檔案名稱規範為 8.3 標準）。
  * **.XMP** — 內嵌 3D 表的 Adobe Lightroom 及 Camera Raw 創意設定檔。
  * **.ICC** — 帶有 A2B0（mft2）轉換表的裝置色彩設定檔。
  * **.COSTYLEPACK** — 包含 **.ICC** 和 **.COSTYLE** 檔案的 Capture One 成品樣式包。
  * **OBS CLUT** — 無損 16 位元光柵 **PNG**（512×512 px，8×8 平鋪佈局的 64³ 網格）。
* **視覺化監視器與控制：**
  * 預覽色域選擇（**sRGB** / **Display P3**），自動檢測顯示器支援情況。
  * 帶可拖動捲簾的即時前後對比、快速切換顯示模式（「分割」、「LUT」、「原圖」）以及調節 LUT 強度（0–100%）。
  * 9 種內置說明的程序化校準測試卡，以及載入最多 15 張自訂相片並支援跨工作階段可選儲存。
  * 快速將對比快照儲存為 **JPG** 或 **PNG**（可於設定中配置畫質與預設格式，並透過 <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> 及 <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> 儲存為兩種格式）。
  * 介面與內置文件完整本地化為 20 種語言，支援即時切換與快速鍵操作。

## 檔案格式參考

| 格式 | 類型 | 適用軟件與裝置 | 特性說明 |
| :--- | :--- | :--- | :--- |
| **.CUBE** | 文字（1D / 3D） | DaVinci Resolve、Premiere Pro、Final Cut Pro、Photoshop、Affinity Photo、OBS Studio、CapCut、VN 等 | 通用浮點行業標準，支援任意網格尺寸。 |
| **.3DL** | 文字（3D） | Autodesk Flame / Lustre、Nuke、Photoshop、專業硬件 LUT 盒 | 使用整數值（通常為 10 位元或 12 位元）及 shaper 表。 |
| **.CSP** | 文字（1D / 3D） | Rising Sun CineSpace、Assimilate Scratch、DaVinci Resolve、Nuke | 支援前置 1D 曲線（pre-LUT）的浮點格式。 |
| **.VLT** | 文字（1D / 3D） | Panasonic VariCam 及 Lumix 系列相機（S1H、S5、S5II、GH5、GH6 等） | 固定 **17×17×17** 網格，檔案名稱最長 **8 個字元**（轉換器會自動調整名稱）。 |
| **.XMP** | XML / 設定檔（3D） | Adobe Lightroom Classic、Lightroom、Adobe Camera Raw（Photoshop） | 內嵌 3D LUT 的創意設定檔，不直接支援純滑桿顯影預設。 |
| **.ICC / .ICM** | 二進位設定檔（3D） | 系統色彩管理、Photoshop、Capture One、Affinity Photo | 帶有多元轉換表（A2B0 / B2A0）的裝置色彩設定檔。 |
| **.COSTYLEPACK** | 樣式包（3D） | Capture One | 內嵌 **.ICC** 和 **.COSTYLE** 的 Capture One 樣式包，匯入時自動提取包內所有查找表。 |
| **Hald CLUT** | 光柵（**PNG** / **TIFF**） | RawTherapee、Darktable、ImageMagick、從相片編輯器遷移預設 | 展開為正方形影像的色彩立方體（**Level 4–16**）。 |
| **OBS CLUT** | 光柵（**PNG**） | OBS Studio、XSplit Broadcaster | 尺寸為 **512×512 px**（8×8 拼塊）的 **64³** 平鋪查找表，可瞬間載入顯示卡記憶體。 |

## 如何選擇輸出網格尺寸（立方體密度）

網格尺寸決定了 3D&nbsp;LUT 查找表沿三條軸（Red、Green、Blue）各自儲存的控制點數量。控制點越多，過渡越精準平滑——但檔案體積以及色彩重算時的系統負載也會隨之增加。

| 網格 | 控制點數 | 用途與相容性 |
| :--- | :--- | :--- |
| **17×17×17** | 4,913 | 適用於相機與機頂監視器的輕量快速選項（**.VLT** 的唯一尺寸）。由於取樣點較少，色彩還原精度較低。 |
| **25×25×25** | 15,625 | 在對最高色彩精度要求不嚴苛的場景下，兼顧處理速度與色調過渡平滑度的緊湊折衷方案。 |
| **32×32×32** | 32,768 | Adobe 軟體的原生偶數網格尺寸（但也完全支援其他尺寸），硬體計算速度極快。 |
| **33×33×33** | 35,937 | DaVinci Resolve、Final Cut Pro、現代相機與監視器的**業界標準**。在保持高速處理的同時提供無明顯色偏的高精度。 |
| **64×64×64** | 262,144 | 適用於即時硬體處理的偶數網格高精度選項（常見於 **Hald CLUT Level&nbsp;8** 與 **OBS CLUT**）。 |
| **65×65×65** | 274,625 | 電影製作（DaVinci Resolve、Autodesk Flame、Baselight）與母版 LUT 歸檔的最高精度。由於密度高且為奇數邊，不太適合即時處理。 |
| **與來源一致（1:1）** | 與來源檔案相同 | 保留原始立方體密度而不重新計算網格（在 **.CUBE** 與 **.3DL** 之間互轉時非常實用）。 |

> [!NOTE]
> **偶數網格還是奇數網格？** 在軟體與硬體設備中，偶數邊長的 3D&nbsp;LUT 查找表（**32³**、**64³**）由於尺寸是 2 的冪次方，硬體處理速度略快於奇數邊長查找表。然而，奇數邊長查找表（**17³**、**33³**、**65³**）擁有中性灰（50%）的精確控制點，因此色彩轉換更加準確。
>
> 因此，照片、影片與電影素材更適合使用奇數查找表，而直播串流則非常適合使用偶數查找表。

---

> [!TIP]
> **從編輯器匯出時應選擇哪個 Hald CLUT 級別？** 對於 **33³** 輸出網格，**Level&nbsp;8（64³&nbsp;/ 512×512&nbsp;px）** 基準卡已綽綽有餘。如果您正在製作 **65³** 母版 LUT，請使用 **Level&nbsp;12（144³&nbsp;/ 1728×1728&nbsp;px）** 或 **Level&nbsp;16（256³&nbsp;/ 4096×4096&nbsp;px）**。
