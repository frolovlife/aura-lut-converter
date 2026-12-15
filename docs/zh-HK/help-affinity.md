# 從 Affinity Photo 調整圖層建立 LUT

**Affinity Photo** 提供了非常實用的調整圖層（*Adjustment Layers*）集合，但缺乏將調整堆疊直接匯出為 **.CUBE** 或 **.3DL** 的內建功能（*Infer LUT* 功能僅根據兩張照片估算色彩，無法控制網格尺寸）。借助 **Hald CLUT**，您可以將 Affinity Photo 中的任何調色方案無損儲存為完整的 3D&nbsp;LUT 檔案。

## 1. 完美遷移的項目（放心使用）

所有按逐像素方式改變顏色與亮度的調整圖層（**Adjustment Layers**）與填色圖層，均可無畸變地記錄到 Hald CLUT 中：
* **Curves（曲線）與 Levels（色階）**&nbsp;— 全域亮度曲線（*Master*）以及各獨立色版（*Red*、*Green*、*Blue*）的調整。
* **Selective Color（可選顏色）**&nbsp;— 針對特定顏色範圍及中性色調的精細微調。
* **Color Balance（色彩平衡）**&nbsp;— 陰影、中間調與亮部的獨立平衡調節。
* **HSL（色相&nbsp;/ 飽和度&nbsp;/ 明度）與 Vibrance（自然飽和度）**&nbsp;— 全域與分色域飽和度校正。
* **Channel Mixer（色版混合器）與 Black&nbsp;&amp;&nbsp;White（黑白）**&nbsp;— 色版交叉混合與單色轉換。
* **Gradient Map（漸層對應）、Photo Filter（相片濾鏡）、Recolour 與 LUT**&nbsp;— 包括將多個現成 LUT 合併為一個。
* **Fill Layer（填色圖層）及混合模式**&nbsp;— 在 *Soft Light*、*Overlay*、*Multiply*、*Screen*、*Color*、*Luminosity* 模式下具備任意不透明度（*Opacity*）的調色圖層。

## 2. 匯出前必須關閉的項目

與其他編輯器一樣，依賴像素座標的空間效果與遮色片會在查找表上引發偽影：
* **圖層遮色片（Masks）**&nbsp;— 調整圖層自帶的遮色片以及獨立的遮色片圖層（請刪除它們或在 *Layers* 面板中取消勾選可見性）。
* **即時濾鏡（Live Filter Layers）**&nbsp;— *Clarity*、*Unsharp Mask*、*High Pass*、*Gaussian Blur*、*Add Noise*、*Denoise*、*Vignette*（請徹底關閉或刪除）。
* **圖層效果（Layer Effects / FX）**&nbsp;— 發光、漸層疊加（*Gradient Overlay*）及描邊。

## 透過 Hald CLUT 建立 LUT 的分步流程

1. 在 **Aura LUT Converter** 中生成一張基準測試卡（**Identity Hald CLUT**&nbsp;— 理想選擇為 **Level&nbsp;8&nbsp;— 512×512&nbsp;px** 或 **OBS CLUT**）。
2. 在 **Affinity Photo** 中開啟下載的 PNG 檔案，並透過 **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile** 檢查文件的色深與描述檔：
   * **Color Format：** **RGB/16**（每色版 16 位元）。
   * **Color Profile：** **sRGB IEC61966-2.1**。
3. 將工作文件中的調整圖層群組複製到 Hald CLUT 圖層上方（或者在預先關閉 *Clarity*、*Detail Refinement*、*Noise Reduction*、*Lens Correction* 與 *Post-Crop Vignette* 後，在 **Develop Persona** 模組中進行調色）。
4. 確保所有遮色片與即時濾鏡均已關閉，且畫布尺寸保持不變（512×512&nbsp;px）。
5. 開啟匯出視窗（**File&nbsp;→ Export**）並設定參數：
   * **格式：** **PNG** 或 **TIFF**。
   * **Pixel Format：** **Use document format** 或明確選擇 **RGB 16-bit**（16 位元）。
   * **Size：** 保持原始尺寸（512×512&nbsp;px）不進行縮放。
   * **ICC Profile：** **Use document profile**（*sRGB IEC61966-2.1*）。
6. 將儲存的檔案載入到 **Aura LUT Converter** 的 **«批次轉換器»**模組中，轉換為 **.CUBE**（推薦使用 **33×33×33** 網格）或所需的格式。

> [!TIP]
> 如果您在 **Affinity Photo** 中專門為將來的 LUT 從零開始調色，非常建議在文件底部放置兩個圖層：一張測試照片與 **Hald CLUT** 查找表，然後在它們上方新增一個共用的調整圖層群組。看著照片調整好色彩後，在匯出前只需隱藏照片圖層，即可僅保留處理後的 **Hald CLUT**。
