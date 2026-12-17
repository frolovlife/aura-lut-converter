# Interface and Module Overview

The **Aura LUT Converter** window is divided into a top bar with the main menu and three workspace modules covering the full workflow: from generating an Identity Hald CLUT template to batch conversion and visual inspection.

## 1. Main Menu

* **Color gamut (`sRGB` / `Display P3`)** — switches the color profile of the preview area (`Display P3` is active on monitors and browsers supporting wide color gamut).
* **Hotkeys** — opens a cheat sheet of keyboard shortcuts and mouse actions for the queue, preview, and documentation window.
* **Help** — step-by-step guides, photo editor cheat sheets, format reference, and FAQ.
* **About** — program capabilities, full feature list, and version information.
* **Language** — instant switching of the interface and all documentation across 20 languages.

## 2. Identity Hald CLUT Generator

The module in the upper-left corner creates a neutral reference chart without color grading (lossless 16-bit PNG) for capturing color adjustments from any editor:

* **Level 4–16** — generates a square Hald CLUT equivalent to a 3D grid from **16³** to **256³** (the optimal balance of speed and precision is **Level 8**, **64³**).
* **OBS CLUT (64³)** — creates a **512×512 px** square chart with a tiled structure ready for the **Apply LUT** filter in OBS Studio.

## 3. Batch LUT Converter

The main workspace module in the left column for decoding, validating, and converting files using tetrahedral interpolation:

* **Input size filter** — filters out raster Hald CLUTs of unwanted dimensions before conversion (`Auto` allows converting all supported sizes).
* **Output formats** — multi-select of `.CUBE`, `.3DL`, `.VLT`, and `OBS CLUT`. When multiple formats are selected at once, the resulting ZIP archive organizes them into separate folders.
* **Output grid size** — sets the density of the target 3D cube (`Auto` preserves the source dimension; `.VLT` is fixed at **17³**, `OBS CLUT` at **64³**).
* **File queue** — supports Drag & Drop, multi-selection, and file removal (all keyboard and mouse shortcuts are listed in the main menu cheat sheet).
* **Diagnostics and cleanup** — automatically highlights invalid files and warns about potential issues (empty LUT with no changes, range clipping, abrupt color jumps). The **Remove invalid** button clears files with errors from the queue in one click.

## 4. LUT Preview

An interactive module in the right column for instant inspection of the LUT selected in the queue:

* **Comparison window** — dragging the split curtain compares the original image (left) and the LUT result (right).
* **LUT intensity (0%–100%)** — smoothly adjusts the strength of the applied LUT. Double-clicking the label or percentage value resets the slider to **100%**.
* **Test charts and custom photos** — 8 built-in calibration charts (cinema mix, skin tones, 24-patch chart, gradients, clipping, zone system, vectorscope, and color gamut) plus loading your own images.
* **View controls** — the eye button toggles the preview on and off, while the mode switcher next to the selector quickly switches between **Split**, **With LUT**, and **Without LUT**.
