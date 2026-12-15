# 常見問題解答（FAQ）

<details>
<summary>我的照片與 LUT 檔案會上傳到任何伺服器嗎？</summary>

不會。所有的處理、查找表生成、預覽算圖以及 ZIP 打包均完全在您瀏覽器的工作記憶體中本機完成。您的檔案與原創預設集絕不會離開您的電腦。
</details>

<details>
<summary>應該選擇哪個 Hald CLUT 級別與輸出 LUT 尺寸？</summary>

對於絕大多數照片與影片處理任務，最佳選擇是生成 **Level&nbsp;8（512×512&nbsp;px）** 基準測試卡，並在轉換時選擇 **33×33×33** 網格。如果您在電影專案中處理平滑的天空漸層或對數（Log）素材，請使用 **Level&nbsp;12** 或 **Level&nbsp;16** 以及 **65×65×65** 輸出網格。
</details>

<details>
<summary>為什麼 Hald CLUT 必須使用 16 位元 PNG，而不是普通的 8 位元 PNG 或 JPEG？</summary>

8 位元影像每個通道僅儲存 256 個亮度級別——在生成高密度 LUT（**Level&nbsp;8** 及以上）時資訊量遠遠不夠，會導致天空與膚色的平滑過渡區域出現明顯的色階斷層（Banding）。同時嚴禁將 Hald CLUT 儲存為 **JPEG** 格式，因為有損壓縮會破壞精確的像素值並損毀色彩立方體。請務必僅使用**無損 16 位元 PNG 或 TIFF 格式**。
</details>

<details>
<summary>為什麼載入 Hald CLUT 時會出現暗角、雜訊或銳利化警告？</summary>

3D&nbsp;LUT 僅儲存全域色彩變換（「輸入什麼顏色&nbsp;→ 輸出什麼顏色」），在物理上無法還原局部效果——如暗角、底片顆粒、銳利化、Texture、Clarity 或 Dehaze。如果在匯出 Hald 查找表之前未在 Lightroom、Camera Raw 或 Capture One 中關閉這些滑桿，它們就會變成隨機的色斑與偽影。轉換器會在開始工作前向您發出預警。
</details>

<details>
<summary>為什麼缺陷檢測有時會出現誤判？</summary>

在大幅更改網格密度重新儲存現有的 **.CUBE** 或 **.3DL** 檔案時（例如從 **17³** 轉換為 **65³**），或者在使用對比度極高的藝術曲線時，數學插值在演算法看來可能類似於微反差或顆粒感。儘管如此，該檢測在絕大多數情況下都非常準確，且演算法也在持續最佳化中。
</details>

<details>
<summary>為什麼我的 .VLT 檔案被重新命名為 8 個字元的短檔名並設為 17³ 網格？</summary>

緊湊的 **17³** 立方體尺寸與符合 **8.3** 標準的短檔名（不含空格的最多 8 個拉丁字元）是早期 **Panasonic VariCam 與 Lumix** 系列攝影機的技術規範要求，這些機型至今仍在拍攝現場廣泛使用。為確保這些相機的韌體能夠無障礙識別記憶卡中的檔案，轉換器會自動將檔名與網格密度適配為該標準。
</details>

<details>
<summary>為什麼某些檔案會被跳過並顯示 «已是 .CUBE 33³» 狀態？</summary>

如果輸入檔案已經完全符合輸出所選的格式與網格尺寸（例如您將 **.CUBE 33³** 轉換為 **.CUBE 33³**），轉換器會將其跳過，以避免無意義地覆寫完全相同的檔案。如果您希望以其他格式儲存查找表或更改立方體密度，請選擇相應的格式或網格尺寸。
</details>

<details>
<summary>為什麼預覽中的顏色可能與我的影片剪輯軟體或播放器略有不同？</summary>

顯示效果受您顯示器的色域（**sRGB** 或 **Display P3**——可在轉換器頂部列切換）以及來源素材色彩空間（**Rec.709** 對比 **Log / HLG / PQ**）的影響。轉換器直接在所選色域空間內套用 LUT，不存在隱藏的系統伽瑪偏移或剪輯軟體的額外色彩設定。
</details>

<details>
<summary>既然 OBS Studio 已經支援 .CUBE，為什麼還需要 OBS CLUT 格式？</summary>

**OBS CLUT** 格式是專為 OBS Studio 打造的原生紋理（**512×512&nbsp;px**，64³ 網格），可直接載入至顯示記憶體，無需解析文字座標與重新計算網格。在實際使用中它能帶來三大優勢：
1. **瞬時啟動與場景切換**，即使畫面來源上同時啟用了多個複雜 LUT 也不會出現微卡頓。
2. **更高的查找表密度（64³）**，相比標準 **.CUBE**（33³）能消除平滑背景漸層或實況主燈光中的色階斷層。
3. **更低的即時 GPU 負載：** PNG/RGBA 格式的原生 2D 紋理可直接由 OBS 著色器透過硬體雙線性過濾讀取，這在低配備電腦與內建顯示卡筆記型電腦上尤為明顯。
</details>

<details>
<summary>可以將 Lightroom 或 Photoshop 中的預設集轉換為適用於 OBS Studio 的格式嗎？</summary>

完全可以，而且無需二次轉換：在生成器中直接選擇 **OBS CLUT（512×512&nbsp;px）** 基準測試卡，在 Lightroom 或 Photoshop 中對其套用您的預設集並匯出為 16 位元 PNG——生成的檔案即可直接用於 OBS Studio 的 «套用 LUT» 濾鏡。關於正確遷移預設集的更多詳情，請參閱 [Lightroom](help-lightroom.md) 與 [Photoshop](help-photoshop.md) 指南文章。
</details>

<details>
<summary>為什麼我的 1D&nbsp;LUT 會被轉換為 65³ 3D 立方體？</summary>

**.3DL**、**.VLT**、**Hald CLUT** 與 **OBS CLUT** 格式本質上都是三維（3D）結構。為了讓您能夠在任何軟體、相機與直播播放器中使用您的 1D 曲線，同時絲毫不損失色調過渡的平滑度，轉換器會自動將 1D 查找表擴展為 **65×65×65** 的高密度 3D 立方體。
</details>

<details>
<summary>為什麼我的部分 1D&nbsp;LUT 無法被正確識別？</summary>

不同的軟體與校色儀可能會對結構迥異的格式使用相同的副檔名（例如 **.lut**、**.1dl** 或 **.1dlut**）——涵蓋從 Iridas 文字查找表到專有二進位檔案、帶非標準檔頭的曲線或內建 shaper 的查找表。由於這些副檔名缺乏統一標準，通用解析器並非總能準確識別罕見變體。遇到此類情況時，建議先從來源軟體中將查找表匯出為標準的 **.CUBE** 格式。
</details>
