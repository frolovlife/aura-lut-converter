# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;<b>English</b></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** is a&nbsp;dedicated tool for&nbsp;working with Look-Up Tables (LUTs) used in&nbsp;photo, video, and&nbsp;cinema color grading. It&nbsp;is built for&nbsp;photographers, videographers, retouchers, video editors, colorists, streamers, and&nbsp;content creators.

This standalone web application generates lossless identity Hald&nbsp;CLUTs for&nbsp;creating your own LUTs and&nbsp;performs batch conversion between LUT formats with surgical precision using tetrahedral 3D&nbsp;interpolation. A&nbsp;built-in interactive Before&nbsp;/ After viewer helps you evaluate and&nbsp;pick the right LUT for&nbsp;any shot.

**Aura LUT Converter** runs completely locally in&nbsp;your browser&nbsp;— no files are ever uploaded to&nbsp;a&nbsp;server, and&nbsp;zero external libraries are used.

## Features

* **Lightroom &amp;&nbsp;Photoshop presets&nbsp;— ready for&nbsp;any NLE.** Turn your favorite color presets into universal 3D&nbsp;LUTs for&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio, and&nbsp;on-camera monitors.
* **Complete privacy &amp;&nbsp;instant speed.** Everything is processed locally right inside your browser. Your source images, commercial presets, and&nbsp;test frames never leave your computer.
* **Real-time Before&nbsp;/ After inspection on&nbsp;your photos and&nbsp;test charts.** Compare grades live using the interactive split curtain: inspect skin tones, gradient smoothness, and&nbsp;shadow/highlight clipping on&nbsp;reference charts or&nbsp;your own photos.
* **Smart protection against broken LUTs.** The converter automatically warns you if&nbsp;a&nbsp;LUT accidentally baked in&nbsp;vignetting, film grain, sharpening, or&nbsp;turns out to&nbsp;be an&nbsp;empty identity table.
* **Batch conversion.** Drop dozens of&nbsp;files at&nbsp;once, convert them into multiple formats simultaneously, and&nbsp;download a&nbsp;neatly organized ZIP archive.
* **Fast keyboard workflow.** Step through queued LUTs, switch test charts and&nbsp;photos, toggle preview on/off, and&nbsp;remove files from the list right from your keyboard.

## Full Feature List

* **Identity Reference Generation:**
  * Lossless 16-bit **Hald CLUT** PNG templates for&nbsp;**Level&nbsp;4–16**.
  * Lossless 16-bit **OBS CLUT** template (8×8 tiled layout) for&nbsp;OBS Studio and&nbsp;XSplit.
* **Format Import &amp;&nbsp;Decoding:**
  * Raster **Hald CLUT** and&nbsp;**OBS CLUT** images: **PNG** (8/16-bit, RGB/RGBA) and&nbsp;**TIFF** (8/16-bit, RGB/RGBA, uncompressed as&nbsp;well as&nbsp;**LZW** and&nbsp;**ZIP/Deflate** compressed in&nbsp;both IBM and&nbsp;Macintosh byte order).
  * Text 3D&nbsp;LUTs: **.CUBE** (any cubic grid size and&nbsp;custom input signal range), **.3DL** (auto-detection of&nbsp;8/10/12/16-bit depth and&nbsp;shaper table support), and&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Text 1D&nbsp;LUTs: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, and&nbsp;**.LUT** with automatic curve expansion into a&nbsp;65³ 3D&nbsp;cube.
* **Quality Control &amp;&nbsp;Diagnostics:**
  * Validation of&nbsp;headers, bit depth, color model (rejecting CMYK and&nbsp;Grayscale), square aspect ratio, and&nbsp;supported image resolutions.
  * Automatic 3D&nbsp;cube diagnostics for&nbsp;empty (identity) tables, noise and&nbsp;grain, sharpening&nbsp;/ micro-contrast halos, and&nbsp;spatial unevenness (vignetting, gradients, masks).
* **Batch Conversion &amp;&nbsp;Packaging:**
  * Multi-file loading via Drag&nbsp;&amp;&nbsp;Drop or&nbsp;file picker with automatic duplicate filtering.
  * Input Hald image filtering by&nbsp;level and&nbsp;automatic skipping of&nbsp;no-op conversions (converting a&nbsp;file into the exact same format and&nbsp;grid size).
  * Tetrahedral 3D&nbsp;interpolation of&nbsp;control points (whenever input and&nbsp;output grid sizes differ) for&nbsp;maximum color accuracy.
  * Automatic packaging of&nbsp;batch outputs into a&nbsp;single ZIP archive, sorted into format subfolders when multiple output formats are selected.
* **Export:**
  * **.CUBE**&nbsp;— industry-standard 32-bit floating-point format.
  * **.3DL**&nbsp;— 12-bit integer format (0–4095) with a&nbsp;10-bit shaper table (0–1023).
  * **.VLT**&nbsp;— 12-bit format for&nbsp;Panasonic VariCam and&nbsp;Lumix cameras (fixed 17³ grid and&nbsp;automatic 8.3 filename formatting).
  * **OBS CLUT**&nbsp;— lossless 16-bit PNG (512×512&nbsp;px, 64³ grid in&nbsp;an&nbsp;8×8 tiled layout) for&nbsp;OBS Studio and&nbsp;XSplit.
* **Interactive Preview &amp;&nbsp;Controls:**
  * Selectable preview color gamut (**sRGB**&nbsp;/ **Display P3**) with automatic display capability detection.
  * Real-time Before&nbsp;/ After comparison with a&nbsp;draggable split curtain and&nbsp;quick view modes (Split view, LUT only, Original only).
  * 8&nbsp;procedural test charts with built-in descriptions plus support for&nbsp;up&nbsp;to&nbsp;10&nbsp;user photos with duplicate detection.
  * Full interface and&nbsp;documentation localization with instant live switching.
  * Keyboard shortcuts for&nbsp;navigating the LUT queue, removing items, running conversion, switching test charts/photos, and&nbsp;changing preview modes.

## Supported Grid Sizes

* **Input charts &amp;&nbsp;tables:** **Hald CLUT Level&nbsp;4–16** (16³–256³), text **3D&nbsp;LUTs** of&nbsp;any cubic grid size, and&nbsp;**1D&nbsp;LUTs** (256–4,096+ points automatically expanded to&nbsp;65³).
* **Output tables:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³**, and&nbsp;**Match Source (1:1)**.

## Running the App

It&nbsp;is strongly recommended to&nbsp;run the application online via **GitHub Pages** at&nbsp;**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (bookmark it&nbsp;in&nbsp;your browser) so&nbsp;you always use the latest version.

If&nbsp;needed, you can download the repository and&nbsp;run the application locally using any HTTP server (such as&nbsp;Python's built-in server or&nbsp;Node.js):

#### Option 1: Python 3
In&nbsp;your terminal from the root folder of&nbsp;the project:

```bash
python -m http.server 8080
```

#### Option 2: Node.js
In&nbsp;your terminal from the root folder of&nbsp;the project (no installation required&nbsp;— `npx` will launch a&nbsp;local server automatically):

```bash
npx serve -l 8080 .
```

Once running, open `http://localhost:8080` in&nbsp;any modern browser (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Opening `index.html` directly from disk (`file://`) will not work due to&nbsp;browser security restrictions on&nbsp;ES&nbsp;modules (`type="module"`).

---

> [!NOTE]
> The original interface and&nbsp;documentation were written in&nbsp;Russian. Translations into other languages were created with the help of&nbsp;AI. If&nbsp;you spot an&nbsp;inaccuracy or&nbsp;want to&nbsp;report a&nbsp;bug, please open an&nbsp;**Issue** or&nbsp;**Pull Request** on&nbsp;GitHub in&nbsp;English or&nbsp;Russian.

---

Distributed under the **Mozilla Public License 2.0 (MPL-2.0)**. See [LICENSE](LICENSE) for&nbsp;details.
