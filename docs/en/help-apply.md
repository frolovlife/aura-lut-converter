# How to&nbsp;Apply LUTs in&nbsp;Different Software

Below are quick instructions for&nbsp;loading LUTs in&nbsp;popular video editors, photo editors, streaming tools, and&nbsp;mobile apps.

<details>
<summary>Adobe Premiere Pro</summary>

1. Open the **Color** workspace (or&nbsp;the **Lumetri Color** panel).
2. For&nbsp;technical conversion (such as&nbsp;Log to&nbsp;Rec.709), open **Basic Correction&nbsp;&rarr; Input LUT&nbsp;&rarr; Browse...** and&nbsp;select your **.CUBE** file.
3. For&nbsp;creative grading, open **Creative&nbsp;&rarr; Look&nbsp;&rarr; Browse...**, select your **.CUBE** file, and&nbsp;adjust strength with the **Intensity** slider if&nbsp;needed.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Open **File&nbsp;&rarr; Project Settings** (or&nbsp;click the gear icon at&nbsp;the bottom right) and&nbsp;go&nbsp;to&nbsp;**Color Management**.
2. Under **Lookup Tables**, click **Open LUT Folder**, copy your **.CUBE** or&nbsp;**.3DL** files into that folder, click **Update Lists**, and&nbsp;click **Save**.
3. Switch to&nbsp;the **Color** page, right-click a&nbsp;node, choose **LUT**, and&nbsp;select your added file (or&nbsp;drag it&nbsp;directly from&nbsp;the **LUTs** browser in&nbsp;the top-left panel onto a&nbsp;node).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Open the **Adjustments** panel and&nbsp;add a&nbsp;**Color Lookup** adjustment layer.
2. In&nbsp;the **Properties** panel, open the **3DLUT File** dropdown and&nbsp;click **Load 3D&nbsp;LUT...**.
3. Select your **.CUBE** or&nbsp;**.3DL** file. You can fine-tune the strength of&nbsp;the effect using the layer&rsquo;s *Opacity* slider.
</details>

<details>
<summary>Affinity Photo</summary>

1. At&nbsp;the bottom of&nbsp;the **Layers** panel, click the **Adjustments** icon and&nbsp;choose **LUT**.
2. In&nbsp;the dialog window, click **Load LUT...** and&nbsp;select your **.CUBE** or&nbsp;**.3DL** file.
3. Adjust the layer *Opacity* or&nbsp;blend mode if&nbsp;needed.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Open the **Effects** browser (<kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) and&nbsp;locate the **Custom LUT** effect under the **Color** category.
2. Drag **Custom LUT** onto a&nbsp;clip or&nbsp;adjustment layer on&nbsp;the timeline.
3. In&nbsp;the Video Inspector on&nbsp;the right, open **LUT&nbsp;&rarr; Choose Custom LUT...**, select your **.CUBE** file, and&nbsp;adjust strength with the **Mix** slider.
</details>

<details>
<summary>OBS Studio</summary>

1. In&nbsp;the **Sources** dock, right-click your camera, game capture, or&nbsp;scene and&nbsp;select **Filters**.
2. Under **Effect Filters**, click **+** and&nbsp;add the **Apply LUT** filter.
3. Click **Browse**, select your **.CUBE** or&nbsp;**OBS&nbsp;CLUT** (`*_OBS.png`) file, and&nbsp;adjust strength using the **Amount** slider.
</details>

<details>
<summary>Concat</summary>

**Concat** shares the same interface across all platforms (Windows, macOS, Linux, Android, iOS):
1. Open your project, select a&nbsp;clip on&nbsp;the timeline, and&nbsp;open the **Adjust** or&nbsp;**Filters** panel.
2. Scroll to&nbsp;the **LUT** category, tap the import button (**+&nbsp;/&nbsp;Import**), and&nbsp;select your **.CUBE** file.
3. Adjust the LUT strength with the intensity slider.

*Note:* in&nbsp;some recent mobile builds of&nbsp;Concat, the developers temporarily hid the custom LUT import button while updating the rendering engine&nbsp;&mdash; once re-enabled, importing works via&nbsp;the exact same steps.
</details>

<details>
<summary>Movavi Video Editor</summary>

1. Open the **Filters** tab (the magic wand icon on&nbsp;the left sidebar) and&nbsp;go&nbsp;to&nbsp;the **LUT** category.
2. Click **Add LUT** (or&nbsp;the **+** icon) and&nbsp;select your **.CUBE** or&nbsp;**.3DL** file.
3. Drag the added LUT onto a&nbsp;clip on&nbsp;the timeline and&nbsp;adjust its strength by&nbsp;clicking the star icon on&nbsp;the clip.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Open the **Adjustment** tab in&nbsp;the top-left menu and&nbsp;go&nbsp;to&nbsp;the **LUT** section.
2. Click **Import** and&nbsp;load your **.CUBE** or&nbsp;**.3DL** file.
3. Drag the imported LUT onto a&nbsp;track above your video and&nbsp;adjust its strength with the **Strength** slider.
</details>

<details>
<summary>VN Video Editor</summary>

1. Select a&nbsp;clip on&nbsp;the timeline, tap **Filter** in&nbsp;the bottom toolbar, and&nbsp;tap the **+** (Add) button on&nbsp;the left side of&nbsp;the filter bar.
2. Tap **Import from File App** (or&nbsp;send the **.CUBE** file to&nbsp;VN via&nbsp;your device&rsquo;s Share sheet).
3. Create or&nbsp;select a&nbsp;preset folder, apply the imported LUT to&nbsp;your clip, and&nbsp;adjust its intensity.
</details>
