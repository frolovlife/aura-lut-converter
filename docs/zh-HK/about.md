<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** 是一款 3D/1D LUT 批次轉換器、視覺化 LUT 收藏檢視器以及基準（Identity）Hald CLUT 產生器。專為攝影師、錄影師、修圖師、影片剪輯師、調色師、直播主及內容創作者打造。

應用程式完全於您的瀏覽器中本機運作——無需將檔案上傳至伺服器，無需註冊，亦無任何外部依賴庫。所有運算均採用高精度四面體 3D 插值演算法於您的裝置上直接完成。


## 主要功能

* **批次轉換與基準圖產生。** 於 **.CUBE**、**.3DL**、**.CSP**、**.VLT**、**.XMP**（設定檔）、**.ICC**、**.COSTYLEPACK** 及 **OBS CLUT** 等格式之間批次互轉數十個 LUT，並將結果打包為結構清晰的 ZIP 壓縮檔。支援產生無損 16 位元 **Hald CLUT**（Levels 4–16）及 **OBS CLUT** 範本，方便從零建立專屬調色表。
* **相片編輯器預設與樣式——一鍵適配任何影片剪輯軟件。** 將 Lightroom、Camera Raw、Capture One、Photoshop 或 Affinity Photo 的調色效果轉換為適用於 DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio 及機頂監視器的通用 3D LUT；反之，亦可將現有 LUT 封裝為 **.XMP** 創意設定檔或 **.COSTYLEPACK** 樣式包。
* **全功能視覺化 LUT 檢視器。** 將包含數十個查找表的整個資料夾或壓縮檔拖入佇列，於大型視覺化監視器上使用方向鍵快速切換預覽。支援前後分割對比、9 種專業校準測試卡或個人相片效果評估、LUT 強度調節（0–100%）以及對比快照儲存。
* **智能防錯與品質檢測。** 轉換器會自動檢測每個檔案是否存在空表（Identity）、雜訊與顆粒、銳化偽影、曲線斷層以及暗角等空間不均勻現象。
* **徹底的私隱保護與極速回應。** 您的原始素材、商業預設及測試相片絕不會離開您的電腦。支援 **sRGB** 及 **Display P3** 色彩空間，以及於瀏覽器中本機可選儲存設定與上傳的相片。
* **便捷的鍵盤操控與 20 種語言。** 介面與文件均提供即時切換的完整多語言本地化，並配備高效的快速鍵以減少繁瑣點擊。

有關詳細技術規格、格式說明以及網格密度選擇建議，請參閱[技術規格與格式參考](help-specs.md)。

## 版本歷史

您可以在 [版本歷史](changelog.md) 頁面檢視完整的更新日誌。

## 關於作者

**Aura LUT Converter** 由俄羅斯攝影師、修圖師及內容創作者 **Alexey Frolov** 建立。該專案的誕生源於即便在商業軟體中，也缺乏一款同時兼顧輕量、高速且可靠的 LUT 查找表轉換與檢測工具。

專案程式碼儲存庫託管於 [GitHub](https://github.com/frolovlife/aura-lut-converter)。

> [!NOTE]
> 原始介面與文件均使用俄語編寫。其他語言版本在 AI 輔助下翻譯完成。如果您發現任何不準確之處或希望回報錯誤，歡迎在 GitHub 上使用英語或俄語提交 **Issue** 或 **Pull Request**。

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*本專案與 Adobe、Lightroom、Camera Raw、Photoshop、DaVinci Resolve、Capture One、Panasonic、OBS Studio 等公司或產品無任何隸屬、關聯、授權、認可或官方合作關係。所有產品名稱、公司名稱及徽標均為其各自擁有者的商標™或註冊商標®。*
