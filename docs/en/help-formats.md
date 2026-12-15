# LUT Formats &amp;&nbsp;Grid Sizes Reference

Different editors, cameras, and&nbsp;streaming engines use different lookup table formats and&nbsp;grid densities. Below is&nbsp;a&nbsp;quick reference to&nbsp;help you pick the right format and&nbsp;grid size for&nbsp;your workflow.

## File Formats

| Format | Type | Where Used | Key Details |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Text (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi, and&nbsp;many others | Universal floating-point industry standard. Supports any cubic grid size. |
| **.3DL** | Text (3D) | Legacy versions of&nbsp;Autodesk Flame / Lustre, Nuke, and&nbsp;Photoshop; hardware LUT boxes | Uses integer values (typically 10-bit or&nbsp;12-bit). |
| **.VLT** | Text (1D&nbsp;/&nbsp;3D) | Panasonic VariCam and&nbsp;Lumix cameras (S1H, S5, S5II, GH5, GH6, etc.) | Fixed **17×17×17** grid and&nbsp;filenames up&nbsp;to&nbsp;**8&nbsp;characters** (sanitized automatically by&nbsp;the converter). |
| **Hald CLUT** | Raster (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, capturing presets from&nbsp;photo editors | A&nbsp;3D&nbsp;color cube unfolded into a&nbsp;square image (Level&nbsp;4–16). |
| **OBS CLUT** | Raster (PNG) | OBS Studio, XSplit Broadcaster | A&nbsp;**64³** tiled chart sized **512×512&nbsp;px** (8×8&nbsp;tiles). Loads straight into GPU memory. |

## Choosing an Output Grid Size (Cube Density)

The grid size defines how many sample points along each of&nbsp;the three axes (Red, Green, Blue) a&nbsp;3D&nbsp;LUT stores. More points yield smoother and&nbsp;more accurate tonal transitions, at&nbsp;the cost of&nbsp;a&nbsp;larger file size and&nbsp;higher system load during color processing.

| Grid Size | Sample Points | Purpose &amp;&nbsp;Compatibility |
| :--- | :--- | :--- |
| **17×17×17** | 4,913 | Lightweight and&nbsp;fast option for&nbsp;cameras and&nbsp;on-camera monitors (the only grid size supported by&nbsp;`.VLT`). Due to&nbsp;the low number of&nbsp;sample points, these LUTs have low color-transformation accuracy. |
| **25×25×25** | 15,625 | Compact balance between processing speed and&nbsp;smooth tonal transitions. Used where maximum color accuracy is&nbsp;not critical. |
| **32×32×32** | 32,768 | Native even-grid size for&nbsp;Adobe applications (though they support other grid sizes without issue). Hardware recalculates it&nbsp;quite fast. |
| **33×33×33** | 35,937 | **The industry standard** for&nbsp;DaVinci Resolve, Final Cut Pro, modern cameras, and&nbsp;monitors. Used everywhere. Accurate enough to&nbsp;avoid noticeable color-transformation errors while remaining fast in&nbsp;both software and&nbsp;hardware processing. |
| **64×64×64** | 262,144 | High-precision even grid for&nbsp;real-time hardware processing (typical size of&nbsp;`Hald CLUT Level&nbsp;8` and&nbsp;`OBS CLUT`). |
| **65×65×65** | 274,625 | Maximum precision for&nbsp;cinema production (DaVinci Resolve, Autodesk Flame, Baselight) and&nbsp;archiving master LUTs. Poorly suited for&nbsp;real-time playback, as&nbsp;its high resolution and&nbsp;odd-numbered sides require longer color calculation times. |
| **Match Source (1:1)** | Same as&nbsp;input | Keeps the original cube density without resampling (useful for&nbsp;cross-converting between `.CUBE` and&nbsp;`.3DL`). |

> [!NOTE]
> **Even vs. odd grid sizes:** in&nbsp;software and&nbsp;hardware engines, 3D&nbsp;LUTs with even-numbered sides (**32³**, **64³**) are processed slightly faster at&nbsp;the hardware level than their odd-numbered counterparts, since their size is&nbsp;a&nbsp;power of&nbsp;two. However, tables with odd-numbered sides (**17³**, **33³**, **65³**) transform colors more accurately than their even counterparts because they contain a&nbsp;central anchor point for&nbsp;50% neutral gray.
>
> As&nbsp;a&nbsp;result, odd-numbered grids are better suited for&nbsp;photo, video, and&nbsp;cinema work, while even-numbered grids work best for&nbsp;live streaming.

---

> [!TIP]
> **Which Hald&nbsp;CLUT level should I&nbsp;use when exporting from&nbsp;an&nbsp;editor?** For&nbsp;a&nbsp;**33³** output LUT, **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** provides more than enough precision. If&nbsp;you are building a&nbsp;**65³** master LUT, use **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** or&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
