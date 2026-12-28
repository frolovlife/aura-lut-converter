# LUT Conversion

**Aura LUT Converter** lets you convert dozens or even hundreds of color lookup tables from one format to another and change their grid density with high precision in a single pass.

## Supported Files

* **Raster tables:** **Hald CLUT** (Level 4–16) and **OBS CLUT** in **PNG** and **TIFF** formats (8-bit or 16-bit).
* **Text & XML 3D LUTs:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK**, and embedded 3D LUTs from **.XMP** profiles (Adobe Lightroom / Camera Raw).
* **Color profiles & style packs:** **.ICC** / **.ICM** and Capture One **.COSTYLEPACK** style packs.
* **Text 1D LUTs:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (expanded directly into the selected output 3D grid size on export, or into **65³** in **“Match Source (1:1)”** mode).
* **Folders & archives:** entire folders via drag-and-drop and **ZIP** archives with automatic extraction of all supported tables.

## How to Convert LUTs

1. **Add files to the queue.**
   Drag and drop the desired files, an entire folder, or a **ZIP** archive into the import area of the **Converter** module, or click it to select files manually. Duplicate files are filtered out automatically.
2. **Choose one or more output formats.**
   In the **Output LUT Format** menu, check the formats you need:
   * **.CUBE** — universal industry standard for editing and color grading.
   * **.3DL** — for classic grading systems and professional LUT boxes.
   * **.CSP** — CineSpace format with 32-bit floating-point precision.
   * **.VLT** — for Panasonic VariCam and Lumix cameras (fixed 17³ grid and filenames up to 8 characters).
   * **.XMP** — creative profile for Adobe Lightroom and Camera Raw.
   * **.ICC** — device color profile.
   * **.COSTYLEPACK** — ready-to-use Capture One style pack.
   * **OBS CLUT** — ready-to-use *_OBS.png file for the “Apply LUT” filter in OBS Studio.
3. **Set the output grid size.**
   For the vast majority of tasks, choose **33×33×33**. If you want to preserve the source cube density without resampling, choose **Match Source (1:1)**.
4. **Start the conversion.**
   Click **“Convert”** (or press <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). If converting a single file into a single format, the program will prompt you to save it directly; if multiple files or formats are selected, it will build a structured **ZIP archive** (organized into subfolders when multiple output formats are chosen).

> [!NOTE]
> **Quality checks & skipping no-op tasks:** upon loading, every LUT is automatically checked for defects (empty identity table, noise, sharpening, curve discontinuities, vignetting) — if issues are detected, a warning appears in the list. In addition, the program automatically skips “no-op” conversions if the source file already has the selected format and grid size.
