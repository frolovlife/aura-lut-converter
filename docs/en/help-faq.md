# FAQ

<details>
<summary>Are my photos and&nbsp;LUTs uploaded to&nbsp;any server?</summary>

No. All processing, table generation, visual monitor rendering, and ZIP archive assembly take place strictly in your browser’s RAM. Your files and custom presets never leave your computer.
</details>

<details>
<summary>Which Hald CLUT level and&nbsp;output LUT size should I&nbsp;choose?</summary>

For&nbsp;the vast majority of&nbsp;photo and&nbsp;video tasks, generating a&nbsp;**Level&nbsp;8 (512×512&nbsp;px)** reference chart and&nbsp;converting to a&nbsp;**33×33×33** grid is&nbsp;ideal. If&nbsp;you work with smooth sky gradients or&nbsp;Log footage in&nbsp;cinema projects, use **Level&nbsp;12** or&nbsp;**Level&nbsp;16** and&nbsp;an&nbsp;output grid of&nbsp;**65×65×65**.
</details>

<details>
<summary>Why use a&nbsp;16-bit PNG instead of&nbsp;an&nbsp;8-bit PNG or&nbsp;JPEG for&nbsp;Hald CLUT?</summary>

An&nbsp;8-bit image stores only 256 brightness levels per channel&nbsp;— when building a&nbsp;dense LUT (**Level&nbsp;8** and&nbsp;above), this is&nbsp;not enough, causing visible steps (banding) across smooth sky and&nbsp;skin gradients. You must also never save a&nbsp;Hald CLUT as a&nbsp;**JPEG**, because lossy compression alters exact pixel values and&nbsp;corrupts the color cube. Always use a&nbsp;**lossless 16-bit PNG or&nbsp;TIFF**.
</details>

<details>
<summary>Why did a&nbsp;warning about vignetting, noise, or&nbsp;sharpening appear when loading a&nbsp;Hald CLUT?</summary>

A&nbsp;3D&nbsp;LUT stores only global color transformations (“input color&nbsp;→ output color”) and&nbsp;cannot physically reproduce spatial or&nbsp;local effects&nbsp;— vignetting, film grain, sharpening, Texture, Clarity, or&nbsp;Dehaze. If&nbsp;these sliders were not disabled in&nbsp;Lightroom, Camera Raw, or&nbsp;Capture One before exporting the Hald chart, they turn into random color blotches and&nbsp;artifacts. The converter warns you about this before you export.
</details>

<details>
<summary>Why does the defect check occasionally give a&nbsp;false positive?</summary>

When resaving existing **.CUBE** or&nbsp;**.3DL** files with a&nbsp;drastic grid density change (for&nbsp;example, from&nbsp;**17³** to&nbsp;**65³**) or&nbsp;with extremely high-contrast creative curves, mathematical interpolation can resemble micro-contrast or&nbsp;grain to&nbsp;the detection algorithm. Even so, it&nbsp;works reliably in&nbsp;the vast majority of&nbsp;cases, and&nbsp;the algorithm is&nbsp;continuously refined.
</details>

<details>
<summary>Why was my .VLT file renamed to&nbsp;an&nbsp;8-character filename with a&nbsp;17³ grid?</summary>

The compact **17³** cube size and&nbsp;short **8.3** filenames (up&nbsp;to&nbsp;8&nbsp;ASCII characters with no&nbsp;spaces) are hardware requirements of&nbsp;earlier **Panasonic VariCam and&nbsp;Lumix** camera models that are still widely used on&nbsp;set. To&nbsp;ensure the firmware reliably recognizes the file from&nbsp;an&nbsp;SD&nbsp;card, the converter automatically conforms both the filename and&nbsp;grid density to&nbsp;this specification.
</details>

<details>
<summary>Why are some files skipped with the “Duplicate” status?</summary>

If an input file already has the exact same format and grid size selected for output (for example, converting **.CUBE 33³** to **.CUBE 33³**), the converter skips it with the **“Duplicate”** status to avoid overwriting an identical file unnecessarily. If you want to re-save the table in another format or change the cube density, select the appropriate format or grid size.
</details>

<details>
<summary>Why might colors in the visual monitor look slightly different from my video editor or player?</summary>

Display appearance depends on your monitor’s color gamut (**sRGB** or **Display P3** — switched in [Settings](help-settings.md)) and the color space of the source footage (**Rec.709** vs. **Log / HLG / PQ**). The visual monitor applies the LUT directly within the selected gamut without hidden system gamma shifts or extra editor color management.
</details>

<details>
<summary>Why does OBS Studio need the OBS CLUT format if&nbsp;it&nbsp;already supports .CUBE?</summary>

The **OBS CLUT** format is&nbsp;OBS Studio’s native **512×512&nbsp;px** texture (64³ grid) that loads directly into GPU video memory without parsing text coordinates or&nbsp;resampling the grid. In&nbsp;practice, this gives three advantages:
1. **Instant scene startup and&nbsp;switching** with zero micro-stutters, even when multiple heavy LUTs are active across sources.
2. **Higher table density (64³)** compared to&nbsp;standard **.CUBE** (33³), eliminating banding on&nbsp;smooth studio backdrops or&nbsp;RGB lighting gradients.
3. **Lower real-time GPU load:** the native PNG/RGBA 2D&nbsp;texture is&nbsp;sampled directly by&nbsp;the OBS shader using hardware bilinear filtering, which makes a&nbsp;noticeable difference on&nbsp;lower-end PCs and&nbsp;laptops with integrated graphics.
</details>

<details>
<summary>Can I&nbsp;convert a&nbsp;Lightroom or&nbsp;Photoshop preset into the OBS Studio format?</summary>

Yes, and&nbsp;without double conversion: select the **OBS CLUT (512×512&nbsp;px)** reference chart directly in&nbsp;the generator, apply your preset to&nbsp;it&nbsp;in&nbsp;Lightroom or&nbsp;Photoshop, and&nbsp;export as&nbsp;a&nbsp;16-bit PNG&nbsp;— the resulting file is&nbsp;ready to&nbsp;load into OBS Studio’s “Apply LUT” filter. See the guides on&nbsp;[Lightroom](help-lightroom.md) and&nbsp;[Photoshop](help-photoshop.md) for&nbsp;step-by-step instructions.
</details>

<details>
<summary>Why are my 1D LUTs converted into a&nbsp;3D cube?</summary>

So that you can use your 1D curves in any software, camera, or streaming player without the slightest loss of tonal smoothness, the converter automatically expands a 1D table into a full 3D cube. When a specific output grid size is chosen, the 1D curve expands directly into it; in **“Match Source (1:1)”** mode, a high-density **65³** grid is used.
</details>
