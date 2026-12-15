# Creating Your Own LUT from&nbsp;Scratch

With **Aura LUT Converter**, you can turn color grading from&nbsp;a&nbsp;photo editor or&nbsp;graphics program into a&nbsp;universal 3D&nbsp;LUT file&nbsp;&mdash; even if&nbsp;the editor itself cannot export LUTs. All you need is&nbsp;an&nbsp;application that supports lossless 16-bit image editing in&nbsp;the sRGB color space (such as&nbsp;Photoshop, Lightroom Classic, Capture&nbsp;One, Affinity&nbsp;Photo, GIMP, etc.).

## How It Works

The **Hald&nbsp;CLUT** principle is&nbsp;simple: the app generates a&nbsp;reference square image containing millions of&nbsp;anchor color shades. You apply your color grading to&nbsp;it&nbsp;in&nbsp;your editor, and&nbsp;then **Aura LUT Converter** reads how each color has shifted and&nbsp;encodes that transformation into a&nbsp;3D&nbsp;LUT.

## Step-by-Step Guide

1. **Generate a&nbsp;reference Hald&nbsp;CLUT.**
   In&nbsp;the **Identity Hald CLUT Generator** module, choose the desired precision level and&nbsp;click **Generate &amp;&nbsp;Save PNG**:
   * **Level&nbsp;8 (64&sup3; / 512&times;512&nbsp;px)**&nbsp;&mdash; the optimal standard for&nbsp;the vast majority of&nbsp;photo and&nbsp;video workflows.
   * **Level&nbsp;12 (144&sup3; / 1728&times;1728&nbsp;px)**&nbsp;&mdash; higher precision for&nbsp;delicate gradients and&nbsp;cinema footage (Log).
   * **OBS CLUT (64&sup3; / 512&times;512&nbsp;px)**&nbsp;&mdash; a&nbsp;dedicated tiled reference chart if&nbsp;you are creating a&nbsp;LUT for&nbsp;OBS Studio or&nbsp;XSplit.
2. **Apply your color grading to&nbsp;the reference chart.**
   Open the downloaded PNG in&nbsp;your editor and&nbsp;apply your color and&nbsp;contrast adjustments.
   * Use only global per-pixel tools (curves, color balance, HSL, saturation, calibration).
   * Be&nbsp;sure to&nbsp;disable vignetting, grain, sharpening, noise reduction, and&nbsp;local masks.
   * Detailed editor guides: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md), and&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Save the graded image without quality loss.**
   Export the image strictly as&nbsp;**PNG (16-bit)** or&nbsp;**TIFF (16-bit, uncompressed or&nbsp;LZW&nbsp;/ ZIP)** in&nbsp;the **sRGB** color space without resizing or&nbsp;cropping it.
4. **Convert the file into your target LUT format.**
   Drag and&nbsp;drop the saved PNG/TIFF into the **Batch Converter** module, select the output format (for&nbsp;example, **.CUBE**) and&nbsp;grid size (**33&times;33&times;33** for&nbsp;most editors and&nbsp;cameras), then click **Convert &amp;&nbsp;Save**.

> [!TIP]
> Right after loading your graded Hald&nbsp;CLUT into the converter queue, click on&nbsp;it&nbsp;in&nbsp;the list to&nbsp;inspect the result in&nbsp;the **LUT Preview** module on&nbsp;test charts or&nbsp;your own photos before saving.
