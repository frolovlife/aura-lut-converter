# 從零開始建立您自己的 LUT

使用 **Aura LUT Converter**，即使照片編輯器或繪圖軟體本身不支援匯出 LUT，您也可以將其中製作的調色方案轉換為通用的 3D&nbsp;LUT 檔案。只需確保編輯器支援 sRGB 色彩空間下的無損 16 位元影像即可（例如 Photoshop、Lightroom Classic、Capture One、Affinity Photo、GIMP 等）。

## 運作原理

**Hald CLUT** 的原理非常簡單：程式會生成一張包含數百萬種色調的正方形基準影像。您在編輯器中對該影像套用調色，然後 **Aura LUT Converter** 會讀取每種顏色的變化方式，並將此變換儲存為 3D&nbsp;LUT 檔案。

## 分步操作指南

1. **生成 Hald CLUT 基準測試卡。**
   在 **Identity Hald CLUT 生成器**模組中選擇所需的精度級別，然後點擊 **«生成並儲存 PNG»**：
   * **Level&nbsp;8（64³ / 512×512&nbsp;px）**&nbsp;— 適合絕大多數照片與影片任務的最佳標準。
   * **Level&nbsp;12（144³ / 1728×1728&nbsp;px）**&nbsp;— 適用於平滑漸層與電影素材（Log）的更高精度選項。
   * **OBS CLUT（64³ / 512×512&nbsp;px）**&nbsp;— 如果您要為 OBS Studio 或 XSplit 建立 LUT，請使用此專用拼貼基準測試卡。
2. **在基準測試卡上套用您的調色。**
   在編輯器中開啟下載的 PNG 檔案，套用所需的色彩與對比度調整。
   * 僅使用全域調整工具（曲線、色彩平衡、HSL、飽和度、校準）。
   * 務必關閉暗角、底片顆粒、銳利化、降噪以及局部遮色片。
   * 各軟體詳細指南：[Lightroom Classic](help-lightroom.md)、[Photoshop](help-photoshop.md)、[Capture&nbsp;One](help-capture-one.md) 與 [Affinity&nbsp;Photo](help-affinity.md)。
3. **無損儲存處理後的檔案。**
   在 **sRGB** 色彩空間下，嚴格將影像匯出為 **PNG（16 位元）** 或 **TIFF（16 位元，無壓縮或 LZW&nbsp;/ ZIP）**，且不要更改解析度。
4. **將檔案轉換為所需的 LUT 格式。**
   將儲存的 PNG/TIFF 檔案拖入**批次轉換器**，選擇輸出格式（例如 **.CUBE**）與網格尺寸（大多數軟體與相機適用 **33×33×33**），然後點擊 **«轉換並儲存»**。

> [!TIP]
> 將處理後的 Hald CLUT 測試卡載入轉換器佇列後，立即在清單中點擊它，即可在儲存前透過 **LUT 預覽**在測試卡或您自己的照片上檢查實際效果。
