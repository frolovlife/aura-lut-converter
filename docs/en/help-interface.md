# Quick Start & Interface Overview

## Quick Start

If you just need to convert one or more LUTs without extra configuration:

1. **Add files** — drag and drop the desired LUTs (or an entire folder / ZIP archive) directly into the import area in the left panel, or click it to browse for files manually.
2. **Choose an output format** — select the target format from the list (for example, **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK**, or **OBS CLUT**).
3. **Click “Convert”** — the program will check the LUTs for errors, resample them to the selected grid size, and prompt you to save the output file or a structured ZIP archive.

If you want to build a custom LUT from scratch, fine-tune conversion settings, or visually pick the best LUTs on calibration charts and your own photos, read the overview of all program modules below.

---

## Program Modules Overview

The **Aura LUT Converter** window is divided into a top bar with the main menu and three panels housing four working modules that cover the complete color workflow.

### 1. Main Menu

* **Keyboard Shortcuts** — a complete cheat sheet of keyboard shortcuts for your operating system.
* **Settings** — preview color gamut selection (**sRGB** / **Display P3**), module visibility toggles, queue and notification behavior, screenshot format and quality, persistence of settings and uploaded photos across sessions, and LUT diagnostic options.
* **Help** — step-by-step guides, photo editor cheat sheets, technical specifications, and frequently asked questions with answers.
* **About** — a brief overview of features, version history, and author information.
* **Language** — instant switching of the interface and documentation language (20 languages).

### 2. Identity Hald CLUT Generator

Located at the top of the left panel (can be hidden in [Settings](help-settings.md)), this module generates a neutral reference chart with no color grading (lossless 16-bit **PNG**) for capturing color adjustments from any editor:

* **Level 4–16** — generates a square **Hald CLUT** equivalent to a 3D grid from **16³** to **256³**.
* **OBS CLUT (64³)** — creates a tiled **Hald CLUT** (8×8 tiles, 512×512 px) for OBS Studio and XSplit.

### 3. Converter

The primary working module in the left panel for decoding, validating, and resampling files via tetrahedral 3D interpolation:

* **Import Area & File Queue** — accepts individual files, entire folders, and ZIP archives via drag-and-drop or the file picker, automatically filtering out duplicates. Includes tools for batch selection, inversion, sorting, and clearing, checks each LUT, and warns about empty (identity) files, noise, sharpening, curve discontinuities, or vignetting.
* **Output LUT Format** — export format. You can select multiple formats at once — the program will then organize the results into subfolders inside a single ZIP archive.
* **Output Grid Size** — sets the density of the final 3D cube (“1:1” preserves the source density, **.VLT** is fixed at **17³**, and **OBS CLUT** at **64³**).

### 4. Visual Monitor

An interactive module in the center panel for instant visual inspection of the LUT selected in the queue:

* **Viewport** — turned off by default; once enabled, operates in three modes: **“Split”** (split view with a curtain), **“LUT”**, and **“Original”**.
* **View Controls** — toggles the preview on and off and switches between display modes.
* **LUT Intensity (0–100%)** — smoothly adjusts the strength of the applied LUT. Double-clicking the label or percentage value resets the slider to 100%.
* **Gallery Navigation & Snapshot** — “Previous” and “Next” buttons for stepping through calibration charts and photos in the gallery, plus a button for quickly saving a comparison snapshot.

### 5. Calibration Charts & Photo Gallery

A module in the right panel for choosing the image used to evaluate the LUT:

* **Calibration Charts** — 9 built-in test charts for evaluating skin tones, gradient smoothness, and highlight/shadow clipping, complete with detailed reference notes for each chart.
* **Custom Photos** — load up to 15 of your own photos to test LUTs on real-world shots and optionally keep them saved across sessions.

Each thumbnail in the gallery has its own toggle switch that controls whether it participates in sequential browsing. When the toggle is enabled, the chart or photo is included when stepping with the <kbd>←</kbd> / <kbd>→</kbd> arrow keys or the “Previous” / “Next” buttons below the viewport.

Disabling unneeded thumbnails does not delete them from the gallery, but skips them during sequential browsing — letting you assemble a short working set of two or three suitable shots or charts and switch quickly only between them.

In addition, the “Charts” and “My Photos” subsection headers feature master toggle switches that let you turn off all charts or all uploaded photos in a single click (provided at least one active item remains in the adjacent subsection) and restore all charts or photos that were enabled before the bulk toggle.
<br>

> [!NOTE]
> Hover over the <span data-icon="tipInfo"></span> and <span data-icon="tipHelp"></span> icons next to interface elements to see detailed tooltips explaining how they work.
