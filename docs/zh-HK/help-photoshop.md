# 從 Adobe Photoshop 調整圖層建立 LUT

許多專業人士會在 Adobe Photoshop 中搭建調色流程以加快照片或影片的處理速度，並使用內建工具（**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**）將結果匯出為 **.CUBE**。然而，Photoshop 常常與自家工具「水土不服」：內建匯出功能經常會忽略複雜的混合模式、巢狀圖層群組或重複圖層，導致儲存出的 LUT 出現錯誤甚至完全空白。

> [!TIP]
> **為什麼透過 Hald CLUT 製作比 Photoshop 內建匯出更可靠：** 內建匯出僅嘗試從數學上「重新計算」位於 *Background* 背景圖層之上的基礎調整圖層。而 **Hald CLUT** 方法的工作方式完全不同：Photoshop 會以 16 位元色深將整個圖層堆疊、混合模式與不透明度忠實算圖至查找表的像素上，從而使最終生成的 LUT 一比一地還原畫面調色效果。

## 1. 完美遷移的項目（放心使用）

所有按逐像素方式改變顏色與亮度的調整圖層與填色圖層，均可無損記錄到 Hald CLUT 中：
* **Curves（曲線）與 Levels（色階）**&nbsp;— 全域亮度曲線以及各獨立色版（Red、Green、Blue）的調整。
* **Selective Color（可選顏色）**&nbsp;— 針對特定顏色範圍及中性色調的精細微調。
* **Color Balance（色彩平衡）**&nbsp;— 陰影、中間調與亮部的獨立平衡調節。
* **Hue/Saturation（色相/飽和度）與 Vibrance（自然飽和度）**&nbsp;— 與 Lightroom 不同，此處 *Vibrance* 會直接算圖進像素中，遷移時不會出現意外偏差。
* **Channel Mixer（色版混合器）與 Black&nbsp;&amp;&nbsp;White（黑白）**&nbsp;— 色版交叉混合與單色轉換。
* **Gradient Map（漸層對應）、Photo Filter（相片濾鏡）、Color Lookup（顏色查找）**&nbsp;— 包括將多個現成 LUT 合併為一個。
* **Solid Color（純色）及帶混合模式的圖層**&nbsp;— 在 *Soft Light*、*Overlay*、*Multiply*、*Screen*、*Color*、*Luminosity* 模式下具備任意不透明度（*Opacity* 與 *Fill*）的填色與調色圖層。

## 2. 匯出前必須關閉的項目

與任何 3D&nbsp;LUT 一樣，依賴像素座標或周圍像素的空間效果在寫入查找表後會變成偽影：
* **圖層遮色片（Layer Masks）**&nbsp;— 調整圖層上的漸層遮色片、放射狀遮色片或筆刷遮色片（請刪除它們，或按住 <kbd>Shift</kbd>&nbsp;+ 點擊遮色片縮圖將其暫時停用）。
* **智慧型濾鏡、模糊、銳利化與雜訊**&nbsp;— 包含紋理、顆粒或暗角的 *Gaussian Blur*、*High Pass*、*Unsharp Mask*、*Add Noise*、*Camera Raw Filter*。
* **暗角與光暈**&nbsp;— 畫面邊緣的放射狀漸層及發光光暈。

## 透過 Hald CLUT 建立 LUT 的分步流程

1. 在 **Aura LUT Converter** 中生成一張基準測試卡（**Identity Hald CLUT**&nbsp;— 絕大多數任務使用 **Level&nbsp;8&nbsp;— 512×512&nbsp;px** 即可達到最佳效果）。
2. 在 **Adobe Photoshop** 中開啟生成的 PNG 檔案，並確保文件處於 **16 位元**模式與 sRGB 描述檔下：
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel**（**16&nbsp;Bits/Channel** 旁必須有勾選標記）。
   * 文件色彩描述檔&nbsp;— **sRGB IEC61966-2.1**。
3. 將工作專案中的調整圖層資料夾或圖層群組拖放至 Hald CLUT 圖層上方（或者在預先關閉 *Texture*、*Clarity*、*Dehaze*、*Sharpening*、*Noise Reduction*、*Vignetting* 與 *Grain* 後，對 Hald 圖層副本套用 **Camera Raw Filter**）。
4. 確保圖層上沒有任何遮色片或空間效果，且影像沒有邊框也未被縮放（畫布尺寸必須嚴格保持為 512×512&nbsp;px）。
5. 透過 **File&nbsp;→ Save a&nbsp;Copy**（或 **File&nbsp;→ Export&nbsp;→ Export As**）無損儲存結果：
   * 格式：**PNG（16 位元）** 或 **TIFF（16 位元，無壓縮或 LZW&nbsp;/ ZIP）**。
   * 若使用 *Export As*：如果描述檔已是 sRGB，請取消勾選 **Convert to&nbsp;sRGB**，並將縮放比例嚴格保持為 **100%**。
6. 將儲存的檔案載入到 **Aura LUT Converter** 中，轉換為 **.CUBE**（推薦使用 **33×33×33** 網格）或任何所需的其他格式。

> [!WARNING]
> **切勿使用 Save for Web (Legacy)：** 舊版 *Save for Web* 匯出會強制將色深降至 **8 位元**，這可能導致最終 LUT 的平滑漸層出現色階斷層。請始終透過 **File&nbsp;→ Save a&nbsp;Copy** 將 Hald CLUT 儲存為 **16 位元** PNG 或 TIFF。
