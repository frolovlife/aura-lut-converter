# Batch Converting Ready-Made LUTs

**Aura LUT Converter** lets you convert dozens and&nbsp;even hundreds of&nbsp;color lookup tables from&nbsp;one format to&nbsp;another and&nbsp;resample their grid density with high precision in&nbsp;a&nbsp;single pass.

## Supported Input Files

* **Raster charts:** **Hald&nbsp;CLUT** (Level&nbsp;4&ndash;16) and&nbsp;**OBS&nbsp;CLUT** in&nbsp;**PNG** and&nbsp;**TIFF** formats (8-bit or&nbsp;16-bit).
* **Text 3D&nbsp;LUTs:** **.CUBE**, **.3DL**, and&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) of&nbsp;any cubic grid size.
* **Text 1D&nbsp;LUTs:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (automatically expanded into a&nbsp;full 65&sup3; 3D&nbsp;cube).

## How to Run a Batch Conversion

1. **Add files to&nbsp;the queue.**
   Drag and&nbsp;drop the files (or&nbsp;an&nbsp;entire folder&rsquo;s contents) into the file list area of&nbsp;the **Batch Converter** module, or&nbsp;click **Add files**. Duplicate files are skipped automatically.
2. **Filter input Hald images if&nbsp;needed.**
   If&nbsp;you loaded a&nbsp;folder of&nbsp;mixed files and&nbsp;only want to&nbsp;convert charts of&nbsp;a&nbsp;specific level (for&nbsp;example, only **Level&nbsp;8**), choose that size in&nbsp;the **Input Hald Filter** dropdown. Ready-made `.CUBE`, `.3DL`, and&nbsp;`.VLT` files are not affected by&nbsp;this filter.
3. **Select one or&nbsp;more output formats.**
   In&nbsp;the **Output LUT Format** menu, check the desired formats:
   * **.CUBE**&nbsp;&mdash; the universal standard for&nbsp;editing and&nbsp;color grading.
   * **.3DL**&nbsp;&mdash; for&nbsp;legacy grading systems and&nbsp;certain hardware LUT boxes.
   * **.VLT**&nbsp;&mdash; for&nbsp;Panasonic VariCam and&nbsp;Lumix cameras (fixed 17&sup3; grid and&nbsp;filenames up&nbsp;to&nbsp;8&nbsp;characters).
   * **OBS CLUT**&nbsp;&mdash; ready-to-use `*_OBS.png` file for&nbsp;the Apply LUT filter in&nbsp;OBS Studio.
4. **Set the output grid size.**
   For&nbsp;most tasks, choose **33&times;33&times;33**. If&nbsp;you want to&nbsp;preserve the original cube density without resampling, choose **Match Source (1:1)**.
5. **Start the conversion.**
   Click **Convert &amp;&nbsp;Save** (or&nbsp;press <kbd>Enter</kbd>). When converting a&nbsp;single file to&nbsp;a&nbsp;single format, it&nbsp;downloads directly; when converting multiple files or&nbsp;formats, the app packages everything into a&nbsp;clean **ZIP archive** (organized into subfolders when multiple output formats are selected).

> [!NOTE]
> **Quality checks &amp;&nbsp;no-op skipping:** upon loading, every LUT is&nbsp;automatically inspected for&nbsp;defects (identity/empty table, grain/noise, sharpening, vignetting)&nbsp;&mdash; if&nbsp;an&nbsp;issue is&nbsp;detected, a&nbsp;warning badge appears in&nbsp;the list. In&nbsp;addition, the converter automatically skips redundant conversions if&nbsp;a&nbsp;source file already matches the target format and&nbsp;grid size.
