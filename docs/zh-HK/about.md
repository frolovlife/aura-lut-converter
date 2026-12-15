<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** 是一款用於處理照片、影片與電影素材調色（Color Grading）中使用的色彩查找表（LUT）的應用程式。專為攝影師、錄影師、修圖師、剪輯師、調色師、實況主及內容創作者打造。

這款獨立的 Web 應用程式可以生成用於建立自訂 LUT 的 Identity Hald CLUT 基準測試卡，並採用四面體（Tetrahedral）3D 插值演算法在不同格式之間高精度批次轉換 LUT 檔案。內建的互動式前 / 後（Before / After）對比預覽器可協助您為每個專案挑選最適合的 LUT。

**Aura LUT Converter** 完全在您的瀏覽器本機執行，無需將檔案上傳至任何伺服器，也不依賴任何外部元件。

## 核心功能

* **在任何影片剪輯軟體中使用 Lightroom 與 Photoshop 預設集。** 將您喜愛的調色預設集轉換為適用於 DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio 以及機頂監視器的通用 3D&nbsp;LUT。
* **完全隱私保護與極速處理。** 所有檔案均直接在您的瀏覽器中處理。原始素材、商業預設集與測試影格絕不會離開您的電腦。
* **在您的照片與測試卡上進行即時前 / 後對比檢查。** 使用滑桿即時評估 LUT 的實際表現：在診斷測試卡或您自己的照片上檢查膚色還原、漸層平滑度以及暗部與亮部裁切情況。
* **智慧防護異常 LUT。** 如果暗角、底片顆粒或銳利化效果意外混入 LUT，或者查找表為空（恆等表），轉換器會自動發出警告。
* **批次轉換。** 一次性拖入數十個檔案，同時轉換為多種格式，並打包下載結構清晰的 ZIP 壓縮檔。
* **全鍵盤快捷操作。** 使用快捷鍵快速瀏覽已載入的 LUT、切換測試卡與照片、開啟或關閉預覽以及從佇列中移除多餘檔案。

## 完整功能列表

* **基準測試卡生成（Identity Hald CLUT）：**
  * 適用於 **Level&nbsp;4–16** 的無損 16 位元 **Hald CLUT** PNG 測試卡。
  * 適用於 OBS Studio 與 XSplit 的 16 位元 **OBS CLUT** 基準測試卡（8×8 拼貼配置）。
* **格式匯入與解碼：**
  * 點陣 **Hald CLUT** 與 **OBS CLUT** 測試卡：**PNG**（8/16 位元，RGB/RGBA）以及 **TIFF**（8/16 位元，RGB/RGBA，無壓縮或採用 IBM 與 Macintosh 位元組序的 **LZW** 與 **ZIP/Deflate** 壓縮）。
  * 文字型 3D&nbsp;LUT：**.CUBE**（任意立方網格尺寸及自訂訊號/輸入範圍）、**.3DL**（自動偵測 8/10/12/16 位元深度並支援 shaper 查找表）以及 **.VLT**（Panasonic VariCam&nbsp;/ Lumix）。
  * 文字型 1D&nbsp;LUT：自動將曲線擴展為完整 65³ 3D 立方體的 **.CUBE**、**.VLT**、**.1DLUT**、**.1DL**、**.ILUT**、**.LUT**。
* **品質控制與診斷：**
  * 驗證檔頭、位元深度、色彩模式（拒絕 CMYK 與灰階圖）、正方形長寬比以及受支援的解析度。
  * 自動分析 3D 立方體是否存在空表（恆等表）、雜訊/顆粒、銳利化/微反差以及空間不均勻性（暗角、漸層、遮色片）。
* **批次轉換與打包：**
  * 透過拖放或檔案選擇對話方塊批次載入，並自動過濾重複檔案。
  * 依輸入 Hald 級別過濾，並自動跳過冗餘轉換（將檔案轉換為完全相同的格式與網格尺寸時）。
  * 採用節點四面體（Tetrahedral）3D 插值（當輸入與輸出網格尺寸不同時），實現最高色彩還原精度。
  * 將轉換後的檔案打包為單一 ZIP 壓縮檔，選擇多種輸出格式時自動依子資料夾分類整理。
* **匯出：**
  * **.CUBE**&nbsp;— 具備 32 位元浮點數精度的業界標準格式。
  * **.3DL**&nbsp;— 帶 10 位元 shaper 表（0–1023）的 12 位元格式（0–4095）。
  * **.VLT**&nbsp;— 適用於 Panasonic VariCam 與 Lumix 相機的 12 位元格式（固定 17³ 網格並自動將檔名規範化為 8.3 標準）。
  * **OBS CLUT**&nbsp;— 無損 16 位元點陣 PNG（512×512&nbsp;px，8×8 拼貼配置的 64³ 網格）。
* **互動式預覽與控制：**
  * 預覽色域選擇（**sRGB**&nbsp;/ **Display P3**），自動偵測顯示器支援情況。
  * 即時前 / 後對比滑桿與即時模式切換（分割檢視、僅 LUT、僅原圖）。
  * 8 張內建說明的程序化診斷測試卡，並支援最多 10 張自訂照片（附重複偵測）。
  * 介面與內建文件的完整在地化，支援即時切換語言。
  * 鍵盤導覽：切換佇列中的 LUT、移除項目、啟動轉換、切換測試卡與照片以及控制顯示模式。

## 支援的網格尺寸

* **輸入測試卡與查找表：** **Hald CLUT Level&nbsp;4–16**（16³–256³）、任意立方尺寸的文字型 **3D&nbsp;LUT** 以及 **1D&nbsp;LUT**（256–4,096+ 個取樣點，自動擴展至 65³）。
* **輸出查找表：** **17³**、**25³**、**32³**、**33³**、**64³**、**65³** 以及 **與來源一致（1:1）**。詳細規格與選擇建議請參閱 [LUT 格式與網格尺寸參考指南](help-formats.md)。

## 關於作者

**Aura LUT Converter** 由俄羅斯攝影師、修圖師及內容創作者 **Alexey Frolov** 建立。該專案的誕生源於即便在商業軟體中，也缺乏一款同時兼顧輕量、高速且可靠的 LUT 查找表轉換與檢測工具。

專案程式碼儲存庫託管於 [GitHub](https://github.com/frolovlife/aura-lut-converter)。

> [!NOTE]
> 原始介面與文件均使用俄語編寫。其他語言版本在 AI 輔助下翻譯完成。如果您發現任何不準確之處或希望回報錯誤，歡迎在 GitHub 上使用英語或俄語提交 **Issue** 或 **Pull Request**。

---

![Version](https://img.shields.io/badge/version-{{VERSION}}-blue) ![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
