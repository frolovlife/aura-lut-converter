# 如何在不同軟體中套用 LUT

以下是關於在最常用的影片剪輯軟體、照片編輯器、直播軟體及行動應用程式中載入現成 LUT 查找表的簡明指南。

<details>
<summary>Adobe Premiere Pro</summary>

1. 開啟 **Color**（顏色）工作區或 **Lumetri Color**（Lumetri 顏色）面板。
2. 若進行基礎技術校正（例如從 Log 轉換為 Rec.709），請開啟 **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** 分頁並選擇 **.CUBE** 檔案。
3. 若進行創意調色，請開啟 **Creative&nbsp;→ Look&nbsp;→ Browse...** 分頁，選擇 **.CUBE** 檔案，並根據需要使用 **Intensity** 滑桿調整強度。
</details>

<details>
<summary>DaVinci Resolve</summary>

1. 開啟專案設定（**File&nbsp;→ Project Settings** 或右下角的齒輪圖示）並進入 **Color Management**（色彩管理）部分。
2. 在 **Lookup Tables** 區域中點擊 **Open LUT Folder**，將您的 **.CUBE** 或 **.3DL** 檔案複製到開啟的資料夾中，然後依序點擊 **Update Lists** 與 **Save**。
3. 切換到 **Color**（調色）頁面，右鍵點擊目標節點（Node），選擇 **LUT** 並指定已新增的檔案（或直接從左上角的 **LUTs** 面板將 LUT 拖放至節點上）。
</details>

<details>
<summary>Adobe Photoshop</summary>

1. 開啟 **Adjustments**（調整）面板並建立一個 **Color Lookup**（顏色查找）調整圖層。
2. 在 **Properties**（屬性）面板中點擊 **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...** 下拉清單。
3. 選擇 **.CUBE** 或 **.3DL** 檔案。可以透過調整圖層的不透明度（*Opacity*）來平滑控制效果強度。
</details>

<details>
<summary>Affinity Photo</summary>

1. 在 **Layers**（圖層）面板底部點擊調整圖層圖示（**Adjustments**）並選擇 **LUT**。
2. 在彈出的視窗中點擊 **Load LUT...** 並選擇 **.CUBE** 或 **.3DL** 檔案。
3. 根據需要調整圖層不透明度（*Opacity*）或混合模式。
</details>

<details>
<summary>Final Cut Pro</summary>

1. 開啟效果瀏覽器（**Effects**，快捷鍵 <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>），在 **Color**（顏色）分類中找到 **Custom LUT**（自訂 LUT）效果。
2. 將 **Custom LUT** 拖放至時間軸上的目標片段或調整圖層上。
3. 在右側檢查器中開啟 **LUT&nbsp;→ Choose Custom LUT...** 清單，選擇 **.CUBE** 檔案，並使用 **Mix** 滑桿調整混合強度。
</details>

<details>
<summary>OBS Studio</summary>

1. 在 **Sources**（來源）面板中右鍵點擊攝影機、遊戲擷取或場景，然後選擇 **Filters**（濾鏡）。
2. 在 **Effect Filters**（效果濾鏡）區域點擊 **+** 並新增 **Apply LUT**（套用 LUT）濾鏡。
3. 點擊 **Browse**（瀏覽）並選擇 **.CUBE** 檔案或 **OBS CLUT**（`*_OBS.png`），然後使用 **Amount**（數量）滑桿調整強度。
</details>

<details>
<summary>Concat</summary>

**Concat** 的介面在所有平台（Windows、macOS、Linux、Android、iOS）上均採用一致的配置：
1. 開啟專案，在時間軸上選取目標影片片段，然後開啟 **Adjust**（調整）或 **Filters**（濾鏡）面板。
2. 進入 **LUT** 分類，點擊匯入按鈕（**+&nbsp;/ Import**）並選擇 **.CUBE** 檔案。
3. 使用滑桿調節 LUT 的套用強度。

*注意：* 在 Concat 的部分最新行動版本中，開發者在升級引擎期間暫時隱藏了自訂 LUT 匯入按鈕——待功能恢復後，匯入方式將保持一致。
</details>

<details>
<summary>Movavi</summary>

1. 切換到 **濾鏡**分頁（左側面板中的魔術棒圖示）並開啟 **LUT** 分類。
2. 點擊 **新增 LUT**（或 **+** 圖示）並在電腦上選擇 **.CUBE** 或 **.3DL** 檔案。
3. 將新增的 LUT 拖放至時間軸上的目標影片片段，點擊片段上的星形圖示即可調整強度。
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. 在左上角選單中開啟 **Adjustment**（調整）分頁並進入 **LUT** 部分。
2. 點擊 **Import**（匯入）並載入 **.CUBE** 或 **.3DL** 檔案。
3. 將載入的 LUT 拖放至影片上方的軌道上，並使用 **Strength** 滑桿調整強度。
</details>

<details>
<summary>VN Video Editor</summary>

1. 在時間軸上選取影片，點擊底部選單中的 **Filter**（濾鏡），然後點擊濾鏡清單左側的 **+**（新增）按鈕。
2. 點擊 **Import from File App**（從檔案 App 匯入）或透過系統的「分享」選單將 **.CUBE** 檔案傳送至 VN。
3. 建立或選擇預設集資料夾，將匯入的 LUT 套用到片段上並調整其強度。
</details>
