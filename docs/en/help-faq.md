# FAQ

<details>
<summary>Are my photos and&nbsp;LUTs uploaded to&nbsp;any server?</summary>

No. All processing, chart generation, preview rendering, and&nbsp;ZIP packaging happen exclusively inside your browser’s memory. Your files and&nbsp;custom presets never leave your computer.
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
<summary>Why are some files skipped with the status “Already .CUBE 33³”?</summary>

If&nbsp;an&nbsp;input file already matches the exact output format and&nbsp;grid size you selected (for&nbsp;instance, converting a&nbsp;**.CUBE 33³** into a&nbsp;**.CUBE 33³**), the converter skips it&nbsp;to&nbsp;avoid creating an&nbsp;identical duplicate. To&nbsp;resave the table in&nbsp;another format or&nbsp;change the cube density, select a&nbsp;different target format or&nbsp;grid size.
</details>

<details>
<summary>Why might colors in&nbsp;the preview look slightly different from my video editor or&nbsp;media player?</summary>

Display appearance depends on&nbsp;your monitor’s color gamut (**sRGB** or&nbsp;**Display P3**&nbsp;— switchable in&nbsp;the converter header) and&nbsp;the color space of&nbsp;your source footage (**Rec.709** vs. **Log / HLG / PQ**). The converter applies the LUT directly in&nbsp;the selected gamut without hidden system gamma shifts or&nbsp;extra color-management transforms applied by&nbsp;editors or&nbsp;players.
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
<summary>Why are my 1D LUTs converted into a&nbsp;65³ 3D cube?</summary>

Formats such as **.3DL**, **.VLT**, **Hald CLUT**, and&nbsp;**OBS CLUT** are inherently three-dimensional (3D). So&nbsp;that you can use your 1D&nbsp;curves in&nbsp;any editor, camera, or&nbsp;streaming app without losing tonal smoothness, the converter automatically expands the 1D&nbsp;table into a&nbsp;high-density **65×65×65** 3D&nbsp;cube.
</details>

<details>
<summary>Why are some of&nbsp;my 1D LUT files not recognized properly?</summary>

Different tools and&nbsp;calibrators may use the same file extension (such as **.lut**, **.1dl**, or&nbsp;**.1dlut**) for&nbsp;structurally different formats&nbsp;— ranging from Iridas text tables to&nbsp;proprietary binary files, curves with non-standard headers, or&nbsp;tables with an&nbsp;embedded shaper. Because there is&nbsp;no&nbsp;single standard governing these extensions, a&nbsp;universal parser cannot always identify rare dialects unambiguously. In&nbsp;such cases, export the table from&nbsp;the original software into the standard **.CUBE** format first.
</details>

