# Interface and Module Overview

The **Aura LUT Converter** window is divided into a top bar with the main menu and three workspace modules covering the full workflow: from generating a Hald CLUT template to batch conversion and visual inspection.

## 1. Main Menu

* **Color gamut (`sRGB` / `Display P3`)** — switches the color profile of the preview area.
* **Hotkeys** — keyboard shortcuts cheat sheet.
* **Help** — step-by-step guides, photo editor cheat sheets, format reference, and FAQ.
* **About** — program capabilities, full feature list, and version information.
* **Language** — language switcher for the interface and documentation.

## 2. Identity Hald CLUT Generator

The module in the upper-left corner creates a neutral reference chart without color grading (lossless 16-bit PNG) for capturing color adjustments from any editor:

* **Level 4–16** — generates a square Hald CLUT equivalent to a 3D grid from **16³** to **256³**.
* **OBS CLUT (64³)** — creates a Hald CLUT with a tiled structure for OBS Studio and XSplit.

## 3. Batch LUT Converter

The main workspace module in the left column for decoding, validating, and converting files using tetrahedral interpolation:

* **Input Hald filter** — filters out raster Hald CLUTs of unwanted dimensions before conversion (`Auto` allows converting all supported sizes).
* **Output LUT format** — LUT format for export. Multiple options can be selected at once.
* **Output grid size** — sets the density of the target 3D cube (`Auto` preserves the source dimension, `.VLT` is fixed at **17³**, `OBS CLUT` at **64³**).
* **Imported file queue** — supports Drag & Drop, multi-selection, and removing files from the queue. Highlights rejected files and warns about potential issues with them.

## 4. LUT Preview

An interactive module in the right column for instant inspection of the LUT selected in the queue:

* **Preview window** — has three modes: split curtain (default), with LUT, and without LUT.
* **LUT intensity (0%–100%)** — smoothly adjusts the strength of the applied LUT. Double-clicking the label or percentage value resets the slider to 100%.
* **View controls** — button to toggle the preview on and off and a mode switcher.
* **Test charts and photos** — built-in calibration charts and your uploaded photos.

<br>

> [!NOTE]
> Hover over the <span data-icon="info"></span> and <span data-icon="help"></span> icons next to interface controls to see detailed tips on how they work.
