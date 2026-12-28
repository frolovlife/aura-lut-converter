# Technical Specifications &amp;&nbsp;Format Reference

Detailed overview of&nbsp;**Aura LUT Converter** capabilities, supported file formats, and&nbsp;recommendations for&nbsp;choosing 3D&nbsp;grid density.

## Technical Specifications

* **Reference Generation (Identity CLUT):**
  * Lossless 16-bit **Hald CLUT** raster tables (**PNG**) for&nbsp;**Level&nbsp;4–16** (grids from 16³ to&nbsp;256³).
  * 16-bit **OBS CLUT** reference (512×512&nbsp;px, 64³ grid in&nbsp;an&nbsp;8×8&nbsp;tile layout) for&nbsp;OBS Studio and&nbsp;XSplit.
* **Import &amp;&nbsp;Format Decoding:**
  * **Hald CLUT &amp;&nbsp;OBS CLUT raster tables:** **PNG** (8/16-bit, RGB/RGBA) and&nbsp;**TIFF** (8/16-bit, RGB/RGBA, uncompressed or&nbsp;with **LZW** and&nbsp;**ZIP/Deflate** compression in&nbsp;IBM and&nbsp;Macintosh byte orders).
  * **Text &amp;&nbsp;XML 3D&nbsp;LUTs:** **.CUBE** (any cubic size and&nbsp;DOMAIN_MIN / DOMAIN_MAX range, including extended range), **.3DL** (automatic 8/10/12/16-bit depth detection, input shaper table support), **.CSP** (CineSpace with 1D&nbsp;pre-LUT curve support), **.VLT** (Panasonic VariCam&nbsp;/ Lumix), **.LOOK** (Iridas&nbsp;/ SpeedGrade XML with 3D&nbsp;table), and&nbsp;**.XMP** (embedded 3D&nbsp;LUTs from Adobe Lightroom and&nbsp;Camera Raw profiles only).
  * **Color profiles &amp;&nbsp;style packs:** **.ICC**&nbsp;/ **.ICM** (device color profiles with A2B0/B2A0 / mft1/mft2/mAB/mBA tags) and&nbsp;**.COSTYLEPACK** (Capture One style packs with embedded **.ICC** and&nbsp;**.COSTYLE** files) with automatic extraction of&nbsp;all tables from the pack archive.
  * **Text 1D&nbsp;LUTs:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** with direct expansion of&nbsp;1D&nbsp;curves into the&nbsp;target 3D&nbsp;grid on&nbsp;export (or&nbsp;**65³** in&nbsp;**“Match Source (1:1)”** mode).
  * **Archives &amp;&nbsp;folders:** automatic recursive folder reading on&nbsp;drag-and-drop and&nbsp;**ZIP** archive extraction with duplicate filtering.
  * **Low-memory streaming pipeline:** 1D&nbsp;tables are kept in&nbsp;the&nbsp;queue as&nbsp;raw curves and&nbsp;expanded into a&nbsp;3D&nbsp;grid one file at&nbsp;a&nbsp;time during export, while heavy 3D&nbsp;tables (above 65³) release RAM immediately after import validation and&nbsp;reload on&nbsp;demand.
* **Quality Control &amp;&nbsp;Diagnostics:**
  * Validation of&nbsp;file headers, bit depth, color model (rejecting CMYK and&nbsp;Grayscale), square aspect ratio, and&nbsp;supported raster resolutions.
  * Automatic 3D&nbsp;cube analysis for&nbsp;empty (identity) tables, noise and&nbsp;grain, sharpening artifacts (microcontrast), curve discontinuities, and&nbsp;spatial non-uniformity (vignetting, gradients, masks).
* **Batch Conversion &amp;&nbsp;Packaging:**
  * Simultaneous loading of&nbsp;multiple files via drag-and-drop or&nbsp;file picker with flexible queue management (selection, inversion, sorting, removal) and&nbsp;automatic skipping of&nbsp;no-op tasks (converting a&nbsp;file to&nbsp;the&nbsp;exact same format and&nbsp;size).
  * Tetrahedral 3D&nbsp;interpolation of&nbsp;sample points (when input and&nbsp;output grids differ) for&nbsp;maximum conversion precision.
  * Packaging generated files into a&nbsp;single **ZIP** archive with automatic subfolder organization when multiple output formats are selected.
* **Export:**
  * **.CUBE**&nbsp;— industry standard with 32-bit floating-point precision (32-bit float).
  * **.3DL**&nbsp;— 12-bit integer format (0–4095) with a&nbsp;10-bit shaper table (0–1023).
  * **.CSP**&nbsp;— CineSpace format with 32-bit floating-point precision (all curves are baked directly into the&nbsp;3D&nbsp;cube).
  * **.VLT**&nbsp;— 12-bit format for&nbsp;Panasonic VariCam and&nbsp;Lumix cameras (fixed 17³ grid and&nbsp;automatic filename sanitization to&nbsp;the&nbsp;8.3 standard).
  * **.XMP**&nbsp;— creative profile for&nbsp;Adobe Lightroom and&nbsp;Camera Raw with an&nbsp;embedded 3D&nbsp;table.
  * **.ICC**&nbsp;— device color profile with an&nbsp;A2B0 (mft2) lookup table.
  * **.COSTYLEPACK**&nbsp;— ready-to-use Capture One style pack containing **.ICC** and&nbsp;**.COSTYLE** files.
  * **OBS CLUT**&nbsp;— lossless 16-bit raster **PNG** (512×512&nbsp;px, 64³ grid in&nbsp;an&nbsp;8×8&nbsp;tile layout).
* **Visual Monitor &amp;&nbsp;Controls:**
  * Selectable preview color gamut (**sRGB**&nbsp;/ **Display P3**) with automatic display capability detection.
  * Real-time before&nbsp;/ after comparison with a&nbsp;draggable split curtain, instant view mode switching (“Split”, “LUT”, “Original”), and&nbsp;LUT intensity adjustment (0–100%).
  * 9&nbsp;procedural calibration charts with built-in descriptions and&nbsp;support for&nbsp;loading up&nbsp;to&nbsp;15&nbsp;custom photos with optional persistence across sessions.
  * Fast comparison snapshot saving to&nbsp;**JPG** or&nbsp;**PNG** (with quality and&nbsp;default format configurable in&nbsp;Settings, and&nbsp;direct saving to&nbsp;both formats via <kbd>Ctrl/Cmd</kbd>&nbsp;+&nbsp;<kbd>S</kbd> and&nbsp;<kbd>Ctrl/Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>S</kbd>).
  * Full localization of&nbsp;the&nbsp;interface and&nbsp;built-in documentation into 20&nbsp;languages with instant switching and&nbsp;keyboard shortcuts.

## File Formats Reference

| Format | Type | Where Used | Key Details |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Text (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, etc. | Universal floating-point industry standard. Supports any cubic grid size. |
| **.3DL** | Text (3D) | Autodesk Flame&nbsp;/ Lustre, Nuke, Photoshop; hardware LUT boxes | Uses integer values (typically 10-bit or&nbsp;12-bit) with a&nbsp;shaper table. |
| **.CSP** | Text (1D&nbsp;/&nbsp;3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Floating-point format with support for&nbsp;1D&nbsp;pre-LUT curves. |
| **.VLT** | Text (1D&nbsp;/&nbsp;3D) | Panasonic VariCam and&nbsp;Lumix cameras (S1H, S5, S5II, GH5, GH6, etc.) | Fixed **17×17×17** grid and&nbsp;filenames up&nbsp;to&nbsp;**8&nbsp;characters** (sanitized automatically by&nbsp;the&nbsp;converter). |
| **.XMP** | XML&nbsp;/ Profile (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Creative profile with an&nbsp;embedded 3D&nbsp;LUT. Standard development presets with sliders are not&nbsp;supported directly. |
| **.ICC&nbsp;/ .ICM** | Binary Profile (3D) | System color management, Photoshop, Capture One, Affinity Photo | Device color profile with a&nbsp;multidimensional lookup table (A2B0&nbsp;/ B2A0). |
| **.COSTYLEPACK** | Style Pack (3D) | Capture One | Capture One style pack with embedded **.ICC** and&nbsp;**.COSTYLE** files. All&nbsp;tables are extracted automatically on&nbsp;import. |
| **Hald CLUT** | Raster (**PNG**&nbsp;/&nbsp;**TIFF**) | RawTherapee, Darktable, ImageMagick, capturing presets from&nbsp;photo editors | A&nbsp;3D&nbsp;color cube unfolded into a&nbsp;square image (**Level&nbsp;4–16**). |
| **OBS CLUT** | Raster (**PNG**) | OBS Studio, XSplit Broadcaster | A&nbsp;**64³** tiled chart sized **512×512&nbsp;px** (8×8&nbsp;tiles). Loads straight into GPU memory. |

## Choosing an Output Grid Size (Cube Density)

The grid size defines how many sample points along each of&nbsp;the three axes (Red, Green, Blue) a&nbsp;3D&nbsp;LUT stores. More points yield smoother and&nbsp;more accurate tonal transitions, at&nbsp;the cost of&nbsp;a&nbsp;larger file size and&nbsp;higher system load during color processing.

| Grid Size | Sample Points | Purpose &amp;&nbsp;Compatibility |
| :--- | :--- | :--- |
| **17×17×17** | 4,913 | Lightweight and&nbsp;fast option for&nbsp;cameras and&nbsp;on-camera monitors (the only grid size supported by&nbsp;**.VLT**). Due to&nbsp;the low number of&nbsp;sample points, these LUTs have low color-transformation accuracy. |
| **25×25×25** | 15,625 | Compact balance between processing speed and&nbsp;smooth tonal transitions. Used where maximum color accuracy is&nbsp;not critical. |
| **32×32×32** | 32,768 | Native even-grid size for&nbsp;Adobe applications (though they support other grid sizes without issue). Hardware recalculates it&nbsp;quite fast. |
| **33×33×33** | 35,937 | **The industry standard** for&nbsp;DaVinci Resolve, Final Cut Pro, modern cameras, and&nbsp;monitors. Used everywhere. Accurate enough to&nbsp;avoid noticeable color-transformation errors while remaining fast in&nbsp;both software and&nbsp;hardware processing. |
| **64×64×64** | 262,144 | High-precision even grid for&nbsp;real-time hardware processing (typical size of&nbsp;Hald&nbsp;CLUT Level&nbsp;8 and&nbsp;OBS&nbsp;CLUT). |
| **65×65×65** | 274,625 | Maximum precision for&nbsp;cinema production (DaVinci Resolve, Autodesk Flame, Baselight) and&nbsp;archiving master LUTs. Poorly suited for&nbsp;real-time playback, as&nbsp;its high resolution and&nbsp;odd-numbered sides require longer color calculation times. |
| **Match Source (1:1)** | Same as&nbsp;input | Keeps the original cube density without resampling (useful for&nbsp;cross-converting between different formats). |

> [!NOTE]
> **Even vs. odd grid sizes:** in&nbsp;software and&nbsp;hardware engines, 3D&nbsp;LUTs with even-numbered sides (**32³**, **64³**) are processed slightly faster at&nbsp;the hardware level than their odd-numbered counterparts, since their size is&nbsp;a&nbsp;power of&nbsp;two. However, tables with odd-numbered sides (**17³**, **33³**, **65³**) transform colors more accurately than their even counterparts because they contain a&nbsp;central anchor point for&nbsp;50% neutral gray.
>
> As&nbsp;a&nbsp;result, odd-numbered grids are better suited for&nbsp;photo, video, and&nbsp;cinema work, while even-numbered grids work best for&nbsp;live streaming.

---

> [!TIP]
> **Which Hald&nbsp;CLUT level should I&nbsp;use when exporting from&nbsp;an&nbsp;editor?** For&nbsp;a&nbsp;**33³** output LUT, **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** provides more than enough precision. If&nbsp;you are building a&nbsp;**65³** master LUT, use **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** or&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
