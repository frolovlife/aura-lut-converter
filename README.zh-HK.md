# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;<b>繁體中文（香港）</b></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** 是一款專為相片、影片及電影調色中的顏色查找表（LUT）處理而設的專用工具，專為攝影師、攝錄師、修圖師、剪接師、調色師、直播主及內容創作者而打造。

這款獨立的 Web 應用程式可生成無損基準（Identity）**Hald&nbsp;CLUT** 範本以便製作您自己的 LUT，並採用四面體 3D 插值演算法以極高精度執行 LUT 格式之間的批次轉換。內置的互動式「前後對比」（Before&nbsp;/&nbsp;After）檢視器可協助您評估並為每個鏡頭挑選最合適的 LUT。

**Aura LUT Converter** 完全在您的瀏覽器本機運行——絕不會將任何檔案上傳至伺服器，亦不使用任何外部第三方程式庫。

## 核心特色

* **Lightroom 與 Photoshop 預設——適用於任何剪接軟件。** 將您喜愛的調色預設轉換為適用於 DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio 及機頂監視器的通用 3D&nbsp;LUT。
* **完全私隱與即時速度。** 所有處理均在瀏覽器本機直接完成。您的原始影像、商業預設及測試畫面絕不會離開您的電腦。
* **在您的相片與測試圖卡上即時進行 Before&nbsp;/&nbsp;After 檢視。** 使用互動式分割簾即時對比調色效果：在標準參考圖卡或您自己的相片上檢查膚色還原、漸變平滑度以及高光／陰影裁切。
* **智能防護，遠離問題 LUT。** 如果某個 LUT 意外烘焙進了暗角、菲林顆粒、銳化效果，或者本身只是一個無變化的空基準表，轉換器會自動發出警告。
* **批次轉換。** 一次拖入數十個檔案，同時轉換為多種格式，並下載整理井然的 ZIP 壓縮檔。
* **高效的鍵盤工作流程。** 直接透過鍵盤瀏覽佇列中的 LUT、切換測試圖卡與相片、開啟／關閉預覽以及從清單中移除檔案。

## 完整功能列表

* **基準參考圖（Identity）生成：**
  * 生成支援 **Level&nbsp;4–16** 的無損 16 位元 **Hald CLUT** PNG 範本。
  * 生成適用於 OBS Studio 及 XSplit 的無損 16 位元 **OBS CLUT** 範本（8×8 平鋪佈局）。
* **格式匯入與解碼：**
  * 光柵 **Hald CLUT** 與 **OBS CLUT** 影像：**PNG**（8/16 位元，RGB/RGBA）以及 **TIFF**（8/16 位元，RGB/RGBA，支援無壓縮及 IBM／Macintosh 位元組順序的 **LZW** 與 **ZIP/Deflate** 壓縮）。
  * 文字 3D&nbsp;LUT：**.CUBE**（任意立方網格尺寸及自訂輸入訊號範圍）、**.3DL**（自動識別 8/10/12/16 位元色深並支援 shaper 表）以及 **.VLT**（Panasonic VariCam&nbsp;/&nbsp;Lumix）。
  * 文字 1D&nbsp;LUT：**.CUBE**、**.VLT**、**.1DLUT**、**.1DL**、**.ILUT** 及 **.LUT**，自動將曲線擴展為 65³ 3D 立方體。
* **品質控制與診斷：**
  * 校驗檔案標頭、位元深度、色彩模型（自動排除 CMYK 及灰階影像）、正方形長寬比及受支援的影像解像度。
  * 自動對 3D 立方體進行診斷，偵測空表（Identity）、雜訊與顆粒、銳化／微反差光暈以及空間不均勻性（暗角、漸變、遮罩）。
* **批次轉換與打包：**
  * 支援拖放（Drag&nbsp;&amp;&nbsp;Drop）或檔案選擇器批次載入多個檔案，並自動過濾重複項目。
  * 按級別篩選輸入的 Hald 影像，並自動略過無效轉換（將檔案轉換為完全相同的格式與網格尺寸）。
  * 當輸入與輸出網格尺寸不同時，對控制點執行四面體 3D 插值以實現最高色彩精準度。
  * 自動將批次輸出結果打包為單一 ZIP 壓縮檔；當選擇多種輸出格式時，自動按格式分類存入子資料夾。
* **匯出：**
  * **.CUBE**&nbsp;— 行業標準的 32 位元浮點數格式。
  * **.3DL**&nbsp;— 附帶 10 位元 shaper 表（0–1023）的 12 位元整數格式（0–4095）。
  * **.VLT**&nbsp;— 適用於 Panasonic VariCam 及 Lumix 攝影機的 12 位元格式（固定 17³ 網格並自動格式化為 8.3 檔案名稱）。
  * **OBS CLUT**&nbsp;— 適用於 OBS Studio 及 XSplit 的無損 16 位元 PNG（512×512&nbsp;px，8×8 平鋪佈局的 64³ 網格）。
* **互動式預覽與控制：**
  * 可選擇預覽色域（**sRGB**&nbsp;/&nbsp;**Display P3**），並自動偵測顯示器支援能力。
  * 配備可拖動分割簾的即時 Before&nbsp;/&nbsp;After 對比及快速檢視模式（分割檢視、僅 LUT、僅原圖）。
  * 內置 8 種附詳細說明的程序化測試圖卡，並支援載入最多 10 張用戶相片（附重複偵測）。
  * 介面與內置文件完整本地化，支援即時切換。
  * 提供鍵盤快捷鍵，用於切換 LUT 佇列、刪除項目、執行轉換、切換測試圖卡／相片以及變更預覽模式。

## 支援的網格尺寸

* **輸入圖卡與查找表：** **Hald CLUT Level&nbsp;4–16**（16³–256³）、任意立方尺寸的文字 **3D&nbsp;LUT**，以及 **1D&nbsp;LUT**（256–4,096+ 個點自動擴展為 65³）。
* **輸出查找表：** **17³**、**25³**、**32³**、**33³**、**64³**、**65³** 以及 **與來源一致（1:1）**。

## 執行應用程式

強烈建議透過 **GitHub Pages**（**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)**）線上執行本應用程式（建議加入瀏覽器書籤），以便始終使用最新版本。

如有需要，您亦可以下載儲存庫並透過任何 HTTP 伺服器（例如 Python 或 Node.js 內置伺服器）在本機執行應用程式：

#### 方式 1：Python 3
在專案根目錄開啟終端機並執行：

```bash
python -m http.server 8080
```

#### 方式 2：Node.js
在專案根目錄開啟終端機並執行（無需預先安裝，`npx` 會自動啟動本機伺服器）：

```bash
npx serve -l 8080 .
```

啟動後，在現代瀏覽器（`Chrome`、`Edge`、`Firefox`、`Safari`）中開啟 `http://localhost:8080` 即可。

> [!WARNING]
> 由於瀏覽器對 ES 模組（`type="module"`）的安全限制，直接從磁碟開啟 `index.html`（`file://`）將無法正常運作。

---

> [!NOTE]
> 原始介面與文件均使用俄語撰寫，其餘語言版本由 AI 協助翻譯。如果您發現翻譯不夠準確或希望回報問題，歡迎在 GitHub 上使用英語或俄語提交 **Issue** 或 **Pull Request**。

---

基於 **Mozilla Public License 2.0（MPL-2.0）** 釋出。詳情請參閱 [LICENSE](LICENSE)。
