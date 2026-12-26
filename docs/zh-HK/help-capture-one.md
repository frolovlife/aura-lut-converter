# 從 Capture One 樣式與調整建立 LUT

**Capture&nbsp;One** 以其出色的色彩引擎與靈活的色彩編輯器（*Color Editor*）而聞名，但不提供直接匯出為 **.CUBE** 的功能。借助 **Hald CLUT**，您可以將 Capture One 中的樣式與調色方案完整遷移到獨立的 3D&nbsp;LUT 檔案中。

> [!NOTE]
> **Aura LUT Converter** 支援直接匯入 **.COSTYLEPACK** 樣式包以及 **.ICC** / **.ICM** 色彩設定檔。如果您已有現成的樣式或設定檔，只需將其拖放到轉換器中即可。當您希望直接從進行中的 Capture One 專案中將手動調色或設定組合轉換為 LUT 時，以下指南會非常有用。

> [!IMPORTANT]
> **Capture&nbsp;One 色彩引擎的特性：** 與 Lightroom 類似，Capture One 中的 RAW 檔案會使用**相機的輸入 ICC 描述檔**與基礎色調曲線（*Film Standard*、*Film Extra Shadow* 等），而匯入的包含 Hald CLUT 查找表的 PNG 檔案則會作為成品 sRGB 影像進行處理。此外，Capture One 會根據目前啟用的處理配方（**Proof Profile**）生成預覽——因此在開始工作前，務必開啟 **sRGB** 描述檔預覽。

## 1. 完美遷移的項目（放心使用）

這些工具嚴格按逐像素方式工作，不分析周圍區域，並以最高精度記錄到 Hald CLUT 中：
* **White Balance（白平衡）**&nbsp;— *Kelvin* 與 *Tint* 滑桿（在 PNG 檔案上表現為色彩平衡的線性偏移）。
* **Exposure、Brightness、Saturation（曝光、亮度、飽和度）**&nbsp;— 亮度與飽和度的全域變化。
* **Levels（色階）**&nbsp;— 包括全域 *RGB* 色版以及各獨立色版（*Red*、*Green*、*Blue*）的色階。
* **Curve（曲線：RGB 與 Luma）**&nbsp;— 既可遷移經典的 *RGB 曲線*（會同時提升飽和度），也可遷移獨特的 **Luma 曲線**（僅改變亮度而不產生色相偏移）。
* **Color Editor（色彩編輯器：Basic、Advanced、Skin Tone）**&nbsp;— Capture One 的核心工具：*Hue*、*Saturation*、*Lightness* 偏移以及膚色均勻度調整（*Uniformity*）幾乎無損地遷移至 LUT。
* **Color Balance（色彩平衡）**&nbsp;— *Shadow*、*Midtone*、*Highlight* 以及全域 *Master* 的色輪與亮度滑桿。
* **Black&nbsp;&amp;&nbsp;White（黑白）**&nbsp;— 單色轉換與色彩色版混合器。

## 2. 遷移時會產生畸變的項目（建議替代並歸零）

這些工具使用自適應演算法，並依賴於輸入描述檔：
* **Contrast（對比度）**&nbsp;— 使用取決於基礎描述檔的非線性 S 形曲線。
  *替代方法：* 歸零為 0，並在 **Curve**（*RGB* 或 *Luma*）中建構對比度。
* **High Dynamic Range（HDR：Highlight、Shadow、White、Black）**&nbsp;— 在 Capture One 中會參考相鄰像素進行局部處理。在 LUT 中會變成生硬的曲線並使畫面變平。
  *替代方法：* 將全部 4 個滑桿歸零，並在 **Curve** 或 **Levels** 中柔和彎曲兩端。
* **Base Characteristics（基本特性：ICC Profile 與 Curve）**&nbsp;— 在 RAW 畫面上，*Film Standard* 曲線已經新增了明顯的基礎對比度，而在 PNG 查找表上則使用線性 sRGB 描述檔。如果您的樣式是為 *Film Standard* 設計的，在將樣式套用到 Hald CLUT 後，請在 **Curve** 中新增一條輕微的 S 形曲線。

## 3. 無法遷移或會破壞 LUT 的項目（務必關閉）

空間濾鏡與紋理效果在套用到 Hald CLUT 查找表時會產生色彩偽影與雜訊：
* **Clarity 與 Structure（清晰度與結構）**&nbsp;— 無論選擇哪種模式（*Natural*、*Punch*、*Neutral*、*Classic*），均關閉為 **0**。
* **Dehaze（去朦朧）**&nbsp;— 關閉為 **0**。
* **Sharpening 與 Noise Reduction（銳利化與降噪）**&nbsp;— 在 *Details* 工具中全部設為 **0**。
* **Film Grain（底片顆粒）**&nbsp;— 關閉（將 *Impact* 設為 **0**）。
* **Vignetting 與 Lens Correction（暗角與鏡頭校正）**&nbsp;— 關閉暗角、畸變與色差校正。
* **Layers（帶遮色片的圖層）**&nbsp;— 刪除所有包含遮色片、漸層與亮度遮色片的調整圖層。
* **Color Editor 中的選取遮色片**&nbsp;— 匯出前請確保已取消勾選 **View Selected Color Range** 選項（否則查找表將以黑白僅突顯所選顏色的狀態匯出！）。

## 從 Capture One 匯出 Hald 的分步流程

1. 在 **Aura LUT Converter** 中生成一張基準測試卡（**Identity Hald CLUT**&nbsp;— 理想選擇為 **Level&nbsp;8&nbsp;— 512×512&nbsp;px**，如果製作直播用 LUT 則選擇 **OBS CLUT**）。
2. 將檔案匯入 **Capture&nbsp;One** 目錄或工作階段中，並開啟 sRGB 描述檔預覽：**View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**。
3. 套用所需的樣式或調整，然後將所有停用工具歸零：**Contrast**、**HDR**（*Highlight*、*Shadow*、*White*、*Black*）、**Clarity**、**Structure**、**Dehaze**、**Sharpening**、**Noise Reduction**、**Film Grain**、**Vignetting**，並刪除所有帶遮色片的圖層。
4. 僅使用 **White Balance**、**Exposure**、**Brightness**、**Saturation**、**Levels**、**Curve**、**Color Editor** 與 **Color Balance** 對色彩與對比度進行微調。
5. 設定具備嚴格參數的匯出配方（**Export / Process Recipe**）：
   * **Format：** **PNG** 或 **TIFF**（無壓縮或 **ZIP / LZW**）。
   * **Bit Depth：** **16 位元**（*16&nbsp;bit*）。
   * **ICC Profile：** **sRGB IEC61966-2.1**。
   * **Scale：** **Fixed&nbsp;— 100%**（輸出檔案尺寸必須嚴格保持為 512×512&nbsp;px）。
   * **Adjustments / Sharpening：** **No Output Sharpening**（徹底關閉輸出銳利化）。
6. 將匯出的檔案新增到 **轉換器** 的 **«批次轉換器»**模組中，轉換為 **.CUBE**（推薦使用 **33×33×33** 網格）或所需的其他格式。

> [!TIP]
> **匯出前便捷微調樣式的技巧：** 與 Lightroom 相同，在五顏六色的 Hald CLUT 方格上直接調整樣式很不直覺。請向 Capture&nbsp;One 中匯入一張 **sRGB 下的 16 位元 PNG 或 TIFF** 對照照片，開啟對比模式（**Before / After**，快捷鍵 <kbd>Y</kbd>），在該畫面上調整曲線與 *Color Editor* 直至與原始 RAW 樣式一致，然後透過 **Copy Adjustments**（<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>）與 **Apply Adjustments**（<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>）將設定同步到基準 Hald CLUT 測試卡上即可。
