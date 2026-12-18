<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** is&nbsp;an&nbsp;application for&nbsp;working with color lookup tables (LUTs) used in&nbsp;grading photos, video, and&nbsp;cinema footage. It&nbsp;is&nbsp;built for&nbsp;photographers, videographers, retouchers, editors, colorists, streamers, and&nbsp;content creators.

This standalone web app can generate identity Hald CLUTs for&nbsp;creating your own LUTs and&nbsp;batch-convert LUTs from&nbsp;one format to&nbsp;another with high precision powered by&nbsp;tetrahedral 3D&nbsp;interpolation. A&nbsp;built-in interactive Before / After viewer helps you choose the right LUT for&nbsp;any project.

**Aura LUT Converter** runs completely locally in&nbsp;your browser without uploading files to&nbsp;any server and&nbsp;without external dependencies.

## Key Features

* **Lightroom &amp;&nbsp;Photoshop presets&nbsp;— in&nbsp;any video editor.** Turn your favorite color presets into universal 3D&nbsp;LUTs for&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio, and&nbsp;on-camera monitors.
* **Complete privacy &amp;&nbsp;instant speed.** All files are processed right inside your browser. Source footage, commercial presets, and&nbsp;test stills never leave your computer.
* **Live Before / After inspection on&nbsp;your photos &amp;&nbsp;test charts.** Evaluate LUT behavior in&nbsp;real time with a&nbsp;split-screen slider: check skin tones, gradient smoothness, and&nbsp;shadow/highlight clipping on&nbsp;diagnostic charts or&nbsp;your own photographs.
* **Smart protection against broken LUTs.** The converter automatically warns you if&nbsp;vignetting, film grain, or&nbsp;sharpening accidentally crept into a&nbsp;LUT, or&nbsp;if&nbsp;the table is&nbsp;empty (identity).
* **Batch conversion.** Drop dozens of&nbsp;files at&nbsp;once, convert them into multiple formats simultaneously, and&nbsp;download a&nbsp;clean, structured ZIP archive.
* **Full keyboard workflow.** Quickly step through loaded LUTs, switch test charts and&nbsp;photos, toggle the preview on&nbsp;or&nbsp;off, and&nbsp;remove unwanted files from&nbsp;the queue using keyboard shortcuts.

## Full Feature List

* **Reference Chart Generation (Identity Hald CLUT):**
  * Lossless 16-bit **Hald CLUT** PNG charts for&nbsp;**Level&nbsp;4–16**.
  * 16-bit **OBS CLUT** reference chart (8×8 tiled layout) for&nbsp;OBS Studio and&nbsp;XSplit.
* **Format Import &amp;&nbsp;Decoding:**
  * Raster **Hald CLUT** and&nbsp;**OBS CLUT** charts: **PNG** (8/16-bit, RGB/RGBA) and&nbsp;**TIFF** (8/16-bit, RGB/RGBA, uncompressed or&nbsp;compressed with **LZW** and&nbsp;**ZIP/Deflate** in&nbsp;IBM and&nbsp;Macintosh byte order).
  * Text 3D&nbsp;LUTs: **.CUBE** (any cubic grid size and&nbsp;custom signal/input range), **.3DL** (auto-detection of&nbsp;8/10/12/16-bit depth and&nbsp;shaper table support), and&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Text 1D&nbsp;LUTs: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** with automatic curve expansion into a&nbsp;65³ 3D&nbsp;cube.
* **Quality Control &amp;&nbsp;Diagnostics:**
  * Validation of&nbsp;headers, bit depth, color model (rejecting CMYK and&nbsp;Grayscale), square aspect ratio, and&nbsp;supported raster chart dimensions.
  * Automatic 3D&nbsp;cube analysis for&nbsp;identity (empty) tables, noise/grain, sharpening/micro-contrast, and&nbsp;spatial unevenness (vignetting, gradients, masks).
* **Batch Conversion &amp;&nbsp;Packaging:**
  * Multi-file Drag&nbsp;&amp;&nbsp;Drop or&nbsp;file-picker loading with automatic duplicate filtering.
  * Input Hald level filtering and&nbsp;automatic skipping of&nbsp;no-op conversions (converting a&nbsp;file into the exact same format and&nbsp;grid size).
  * Tetrahedral 3D&nbsp;interpolation of&nbsp;grid nodes (whenever input and&nbsp;output grid sizes differ) for&nbsp;maximum color accuracy.
  * Packaging converted files into a&nbsp;single ZIP archive automatically organized into subfolders when multiple output formats are selected.
* **Export:**
  * **.CUBE**&nbsp;— industry standard with 32-bit floating-point precision.
  * **.3DL**&nbsp;— 12-bit format (0–4095) with a&nbsp;10-bit shaper table (0–1023).
  * **.VLT**&nbsp;— 12-bit format for&nbsp;Panasonic VariCam and&nbsp;Lumix cameras (fixed 17³ grid and&nbsp;automatic 8.3 filename sanitization).
  * **OBS CLUT**&nbsp;— lossless 16-bit raster PNG (512×512&nbsp;px, 64³ grid in&nbsp;an&nbsp;8×8 tiled layout).
* **Interactive Preview &amp;&nbsp;Controls:**
  * Preview color gamut selection (**sRGB**&nbsp;/ **Display P3**) with automatic display-capability detection.
  * Real-time Before / After split-view slider and&nbsp;instant mode switching (Split View, LUT Only, Original Only).
  * 8&nbsp;procedural diagnostic test charts with built-in descriptions and&nbsp;support for&nbsp;up&nbsp;to&nbsp;10&nbsp;custom photos with duplicate detection.
  * Full interface and&nbsp;built-in documentation localization with instant on-the-fly switching.
  * Keyboard navigation: step through queued LUTs, remove items from&nbsp;the queue, run conversion, switch test charts and&nbsp;photos, and&nbsp;control preview modes.

## Supported Grid Sizes

* **Input charts &amp;&nbsp;tables:** **Hald CLUT Level&nbsp;4–16** (16³–256³), text **3D&nbsp;LUTs** of&nbsp;any cubic grid size, and&nbsp;**1D&nbsp;LUTs** (256–4,096+ points automatically expanded to&nbsp;65³).
* **Output tables:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³**, and&nbsp;**Match Source (1:1)**. See the [LUT Formats &amp;&nbsp;Grid Sizes Reference](help-formats.md) for&nbsp;detailed format specs and&nbsp;grid selection advice.

## Version History

You can read the full changelog on the [Version History](changelog.md) page.

## About the Author

**Aura LUT Converter** was created by&nbsp;**Alexey Frolov**, a&nbsp;Russian photographer, retoucher, and&nbsp;content creator. The project was born out of&nbsp;the lack of&nbsp;a&nbsp;lightweight, fast, and&nbsp;reliable tool for&nbsp;converting and&nbsp;inspecting LUTs&nbsp;— even among commercial software.

The project repository is&nbsp;available on&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> The original interface and&nbsp;documentation were written in&nbsp;Russian. Translations into other languages were created with the help of&nbsp;AI. If&nbsp;you spot an&nbsp;inaccuracy or&nbsp;want to&nbsp;report a&nbsp;bug, please open an&nbsp;**Issue** or&nbsp;**Pull Request** on&nbsp;GitHub in&nbsp;English or&nbsp;Russian.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
