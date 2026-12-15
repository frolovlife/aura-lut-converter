# 從 Lightroom Classic 與 Camera Raw 預設集建立 LUT

使用 Hald CLUT 將預設集轉換為 3D&nbsp;LUT 時關於 Lightroom Classic 各項工具的完整指南。所有設定均根據 LUT 查找表數學運算能夠精確還原的程度分為三組。

> [!IMPORTANT]
> **RAW 與 PNG/TIFF 的區別：** Lightroom Classic 與 Adobe Camera Raw 對 **RAW 檔案**與點陣影像（**JPEG、PNG、TIFF**）採用不同的色彩引擎數學演算法。匯入 Hald CLUT 基準查找表（PNG）後，相機描述檔（例如 *Adobe Color*、*Camera Vivid* 或第三方 DCP 描述檔）將不可用，且白平衡會從克耳文（Kelvin）換算為 `-100…+100` 的相對刻度。由於 Lightroom 本身的這些技術特性，許多 RAW 預設集無法以 100% 精度自動遷移到 LUT 中，需要在匯出前進行輕微的手動微調。

## 1. 完美遷移的項目（放心使用）

這些工具嚴格按逐像素方式工作——獨立更改特定像素點的顏色與亮度，而不受相鄰像素影響。它們將以最高精度寫入 LUT：
* **White Balance（色溫與色調&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint）**&nbsp;— 色彩平衡的線性偏移（需注意克耳文換算，詳見下文）。
* **Exposure（曝光度）**&nbsp;— 整體亮度的線性變化。
* **Saturation（飽和度）**&nbsp;— 均勻改變所有顏色的飽和度。
* **Tone Curve（色調曲線）**&nbsp;— 包括全域參數/點曲線（RGB）以及各獨立通道曲線（Red、Green、Blue）。*替代陰影與亮部滑桿的最佳工具。*
* **HSL&nbsp;/ Color Mixer（混色器）**&nbsp;— 所有分頁：Hue（色相）、Saturation（飽和度）、Luminance（明度）。
* **Color Grading（顏色分級&nbsp;/ 分割色調）**&nbsp;— Shadows、Midtones、Highlights 色輪以及 Blending 與 Balance 滑桿。
* **Calibration（校準）**&nbsp;— 最底部的所有滑桿（Shadows Tint、Red/Green/Blue Primary Hue 與 Saturation）。遷移效果極佳，且對絕大多數作者預設集至關重要（請確保已選擇最新的處理版本 **Process Version&nbsp;5/6**）。
* **Black&nbsp;&amp;&nbsp;White（黑白混色器）**&nbsp;— 轉換為單色並調節黑白模式下各顏色的亮度。

## 2. 遷移時會產生畸變的項目（建議替代並歸零）

這些工具使用自適應或非線性演算法。寫入 LUT 網格後會失去靈活性，並在真實照片上造成色彩失真：
* **Contrast（對比度）**&nbsp;— 使用超出可見動態範圍的自適應曲線。
  *替代方法：* 在 **Tone Curve** 中輕微彎曲底部與頂部。
* **Vibrance（鮮豔度）**&nbsp;— 具有膚色保護機制，但在 LUT 中該保護會被簡化，導致人臉可能變得過於偏橙。
  *替代方法：* 歸零為 0，並在 **HSL** 中提高特定顏色的飽和度。
* **Highlights 與 Shadows（亮部與陰影）**&nbsp;— 在 Lightroom 中為局部演算法（會參考周圍區域亮度以保留細節）。在 LUT 中會變成生硬的曲線並使畫面變平。
  *替代方法：* 在 **Tone Curve** 中柔和塑形底部與頂部。
* **Whites 與 Blacks（白色色階與黑色色階）**&nbsp;— 透過亮度裁切工作，轉換為 LUT 時經常在兩端過度拉伸或吞沒對比度。
  *替代方法：* 在 **Tone Curve** 中移動端點。
* **Profile（最頂部的相機描述檔）**&nbsp;— 自訂描述檔或相機描述檔（*Camera Standard*、*Vivid* 等）包含隱藏的 LUT 與曲線，無法套用到 PNG Hald CLUT 查找表上。如果預設集使用的是中性基礎描述檔（**Adobe Standard**&nbsp;/ **Color**）則一切正常；如果使用了相機描述檔，遷移到 PNG 時對比度與色調可能會發生變化。
* **以克耳文為單位的 Temp 與 Tint（RAW 白平衡）**&nbsp;— 如果預設集以絕對克耳文值儲存白平衡（例如 *As&nbsp;Shot* 或 5500&nbsp;K），套用到 PNG 時 `-100…+100` 刻度上的 **Temp** 滑桿偏移效果可能與 RAW 不同。請務必透過肉眼核對 Hald 查找表上的色調冷暖是否與參考照片一致。

## 3. 無法遷移或會破壞 LUT 的項目（務必關閉）

這些工具會分析相鄰像素、畫面幾何結構或疊加紋理。在 Hald 查找表的平滑漸層上會產生數位偽影與雜色斑塊：
* **Texture（紋理）**&nbsp;— 局部微反差（歸零為 **0**）。
* **Clarity（清晰度）**&nbsp;— 中間調局部對比度（歸零為 **0**）。
* **Dehaze（去朦朧）**&nbsp;— 深度與對比度的空間分析（歸零為 **0**）。
* **Sharpening（銳利化）與 Noise Reduction（減少雜訊）**&nbsp;— 在 Detail 分頁中全部歸零為 **0**。
* **Vignetting（暗角）**&nbsp;— 在 Lens Corrections 與 Effects 分頁中歸零為 **0**。
* **Grain（顆粒）**&nbsp;— 會在 Hald 查找表上新增隨機雜訊，進而在 LUT 中變成損壞像素（歸零為 **0**）。
* **Lens Corrections**（鏡頭變形與色差校正）&nbsp;— 取消勾選所有核取方塊。
* **遮色片（Masks）**&nbsp;— 漸層、筆刷、放射狀濾鏡，尤其是 **AI 遮色片**（選取天空、主體、人物）—— 在將設定複製到 Hald 之前務必全部刪除。

## 從 Lightroom Classic 快速匯出 Hald 的流程

1. 將 **Aura LUT Converter** 中生成的所需尺寸的 **Hald CLUT**（或 **OBS CLUT**）基準測試卡匯入 **Lightroom Classic**。
2. 在 **Develop**（編輯相片）模組中，確保 **Basic&nbsp;→ Profile** 下已選擇基礎描述檔 **Adobe Standard**（或 **Color**）。
3. 套用所需預設集，然後將所有空間與自適應調整歸零：**Contrast**、**Vibrance**、**Highlights**、**Shadows**、**Whites**、**Blacks**、**Texture**、**Clarity**、**Dehaze**、**Vignetting**、**Grain**，並刪除所有局部遮色片與 AI 遮色片。
4. 僅使用 **White Balance**、**Exposure**、**Saturation**、**Tone Curve**、**HSL&nbsp;/ Color Mixer**、**Color Grading**、**Calibration** 與 **Black&nbsp;&amp;&nbsp;White** 對色彩與對比度進行微調。
5. 開啟匯出視窗（**File&nbsp;→ Export**）並核對 4 項必填參數：
   * **File Settings&nbsp;→ Image Format：** 嚴格選擇 **PNG** 或 **TIFF**（無壓縮或 **LZW&nbsp;/ ZIP** 壓縮）。
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth：** 嚴格選擇 **sRGB** 與 **16&nbsp;bits/component**。
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit：** **關閉**（必須取消勾選該核取方塊，以保留測試卡的精確解析度，例如 512×512&nbsp;px）。
   * **Output Sharpening&nbsp;→ Sharpen For：** **關閉**（取消勾選輸出銳利化核取方塊）。
6. 將獲得的檔案放入 **Aura LUT Converter** 中轉換為 **.CUBE**（或您所需的其他格式）。

> [!TIP]
> **精準微調色彩的實用技巧：** 人眼無法像數學演算法那樣在五顏六色的 Hald CLUT 方格上直觀判斷色彩。因此，將一張普通對照照片以**點陣影像（sRGB 下的 16 位元 PNG 或 TIFF）**而非 RAW 格式匯入 Lightroom，在該照片上匹配並微調預設集會方便得多。此類點陣影像會經過與 Hald CLUT 查找表完全相同的色彩引擎處理：開啟參考對比檢視（**Reference View**，快捷鍵 <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>），在對照 PNG/TIFF 上調整曲線與色調直至與原始 RAW 預設集完全一致，然後只需將調好的設定複製（Windows 下按 <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>，macOS 下按 <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>）到基準 Hald CLUT 測試卡上即可。
