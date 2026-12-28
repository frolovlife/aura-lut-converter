# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> <b>繁體中文（香港）</b></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**3D/1D LUT 批次轉換器、視覺化 LUT 檢視器以及基準（Identity）Hald CLUT 產生器。**

一款專為攝影師、錄影師、修圖師、調色師及直播主打造的免費獨立 Web 應用程式。完全於瀏覽器本機運作——無需將檔案上傳至伺服器，無需註冊，亦無任何外部依賴。

## 主要功能

* **批次轉換與基準圖產生。** 採用四面體 3D 插值演算法，在 `.CUBE`、`.3DL`、`.CSP`、`.VLT`、`.XMP`（設定檔）、`.ICC`、`.COSTYLEPACK` 及 `OBS CLUT` 等格式之間批次互轉數十個 LUT，並將結果自動打包為結構清晰的 ZIP 壓縮檔。支援產生無損 16 位元 **Hald CLUT**（Levels 4–16）及 **OBS CLUT** 範本，方便從零建立專屬調色表。
* **相片編輯器預設與樣式——一鍵適配任何影片剪輯軟件。** 將 Lightroom、Camera Raw、Capture One、Photoshop 或 Affinity Photo 的調色效果轉換為適用於 DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio 及機頂監視器的通用 3D LUT；反之，亦可將現有 LUT 封裝為 `.XMP` 創意設定檔或 `.COSTYLEPACK` 樣式包。
* **全功能 LUT 收藏檢視器。** 將包含數十個查找表的整個資料夾或壓縮檔拖入佇列，在大型視覺化監視器上使用方向鍵快速切換預覽。支援前後分割對比、9 種專業校準測試卡或個人相片效果評估、LUT 強度調節（`0–100%`）以及對比快照儲存。
* **智能防錯與品質檢測。** 轉換器會自動檢測每個檔案是否存在空表（Identity）、雜訊與顆粒、銳化偽影、曲線斷層以及暗角等空間不均勻現象。
* **徹底的私隱保護與極速回應。** 所有檔案均於瀏覽器記憶體中本機解碼與處理。您的原始素材、商業預設及測試相片絕不會離開您的電腦。
* **靈活配置與 20 種介面語言。** 支援 **sRGB** 及 **Display P3** 色彩空間，可選於瀏覽器中本機儲存設定與上傳的相片，並內置分步操作指南。

## 格式支援

* **支援所有主流開放的 3D LUT 和 1D LUT 格式。** 可讀取並轉換常見的文字與二進位 3D 及 1D 查找表格式（包括 `.CUBE`、`.3DL`、`.CSP`、`.VLT`、`.ICC`、`.COSTYLEPACK`、`Hald CLUT`、`OBS CLUT` 以及多種 1D 格式）。
* **`.XMP` 檔案。** 支援匯入及匯出內嵌 3D 查找表的 Adobe Lightroom 與 Camera Raw 創意設定檔。**不直接支援**僅包含滑桿參數（曝光、色調曲線、顏色滑桿等）的常規顯影預設。如需將此類預設轉換為 LUT，請將其套用至基準 **Hald CLUT** 影像，再將匯出的影像載入轉換器（應用程式內置有詳細圖文教學）。

## 執行方式

強烈建議透過 **GitHub Pages** 線上存取 **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)**（建議加入瀏覽器書籤），以便隨時使用包含最新更新與功能的版本。

如需本機執行（本機模式下版本更新檢查將無法運作），無需建置或安裝任何依賴——只需於專案根目錄啟動任何靜態 HTTP 伺服器即可：

#### 方式 1：Python 3
於專案根目錄開啟終端機並執行：

```bash
python -m http.server 8080
```

#### 方式 2：Node.js
於專案根目錄開啟終端機並執行（無需預先安裝套件，`npx` 會自動啟動本機伺服器）：

```bash
npx serve -l 8080 .
```

啟動後，於現代瀏覽器（`Chrome`、`Edge`、`Firefox`、`Safari`）中開啟 `http://localhost:8080`。建議使用基於 Chromium 的瀏覽器以獲得資料夾拖放支援及最佳 Canvas 效能。

> [!WARNING]
> 由於瀏覽器對 ES 模組（`type="module"`）的安全限制，直接從磁碟雙擊開啟 `index.html`（`file:///`）將無法執行。

## 快速鍵

將滑鼠游標停留在應用程式頂欄的 **「快速鍵」** 按鈕上，即可檢視適配您作業系統（Windows/Linux 或 macOS）的完整快速鍵速查表。常用快速鍵：

| 快速鍵 | 功能說明 |
| :--- | :--- |
| `↑` / `↓` | 切換佇列中的上一個 / 下一個 LUT |
| `Delete` / `Backspace` | 從佇列中移除所選檔案 |
| `Ctrl/Cmd + A` | 全選佇列中的所有檔案 |
| `Ctrl/Cmd + Enter` | 開始批次轉換 |
| `←` / `→` | 切換上一張 / 下一張測試圖或相片 |
| `1` / `2` / `3` | 監視器模式：分割對比 / 僅 LUT / 原圖 |
| `0` | 開啟 / 關閉視覺化監視器 |
| `Ctrl/Cmd + S` | 儲存目前快照 |
| `Ctrl/Cmd + Shift + S` | 以另一格式儲存快照 |
| `H` 或 `?` | 開啟內置說明 |
| `Esc` | 關閉目前視窗或選單 |

## 專案結構

```text
┌── index.html                  # 介面骨架
├── assets/                     # 樣式、圖示與本機字型
├── js/
│   ├── app.js                  # 初始化與模組協調
│   ├── core/                   # 核心引擎元件
│   ├── codecs/                 # 格式解析器與產生器
│   └── ui/                     # UI 元件與互動視窗
├── locales/                    # 多語言詞典（20 種語言）
└── docs/                       # 內置說明文件與更新日誌
```

---

> [!NOTE]
> 原始介面與文件均使用俄語編寫，其餘語言版本借助 AI 翻譯產生。如果您發現翻譯不準確或希望回報問題，歡迎在 GitHub 上使用英語或俄語提交 **Issue** 或 **Pull Request**。

如果這個專案對您有所幫助，歡迎在 GitHub 上點亮 Star，讓更多人發現它 ⭐

本專案基於自由開源授權條款 **Mozilla Public License 2.0 (MPL-2.0)** 發佈。詳情請參閱 [LICENSE](LICENSE) 檔案。

---

<p align="center">
  為你的生活調色！<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">開啟 Aura LUT Converter →</a></strong>
</p>

---

*本專案與 Adobe、Lightroom、Camera Raw、Photoshop、DaVinci Resolve、Capture One、Panasonic、OBS Studio 等公司或產品無任何隸屬、關聯、授權、認可或官方合作關係。所有產品名稱、公司名稱及徽標均為其各自擁有者的商標™或註冊商標®。*
