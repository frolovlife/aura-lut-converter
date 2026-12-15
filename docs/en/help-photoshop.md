# Creating LUTs from&nbsp;Adobe&nbsp;Photoshop Adjustment Layers

Many creators build their color grading in&nbsp;Adobe Photoshop to&nbsp;speed up&nbsp;photo or&nbsp;video workflows and&nbsp;export the result to&nbsp;**.CUBE** using Photoshop&rsquo;s built-in tool (**File&nbsp;&rarr; Export&nbsp;&rarr; Color Lookup Tables**). Oddly enough, Photoshop often struggles with its own features: the built-in exporter frequently ignores complex blend modes, nested groups, or&nbsp;duplicate layers, resulting in&nbsp;broken or&nbsp;completely empty LUTs.

> [!TIP]
> **Why the Hald&nbsp;CLUT method is&nbsp;more reliable than Photoshop&rsquo;s built-in export:** the built-in exporter tries to&nbsp;mathematically &ldquo;recalculate&rdquo; only basic adjustment layers above a&nbsp;*Background* layer. The **Hald&nbsp;CLUT** workflow works differently: Photoshop renders your entire layer stack, blend modes, and&nbsp;opacities in&nbsp;16-bit color directly onto the chart pixels, so&nbsp;the resulting LUT reproduces your grade one-to-one.

## 1. Transfer Perfectly (Safe to Use)

Any adjustment layers and&nbsp;fill layers that alter color and&nbsp;luminance per pixel are recorded into a&nbsp;Hald&nbsp;CLUT with zero loss:
* **Curves &amp;&nbsp;Levels**&nbsp;&mdash; composite luminance curves and&nbsp;individual channel adjustments (Red, Green, Blue).
* **Selective Color**&nbsp;&mdash; fine-tuning specific color ranges and&nbsp;neutral tones.
* **Color Balance**&nbsp;&mdash; separate balance for&nbsp;Shadows, Midtones, and&nbsp;Highlights.
* **Hue/Saturation &amp;&nbsp;Vibrance**&nbsp;&mdash; unlike Lightroom, Photoshop renders *Vibrance* directly into pixels and&nbsp;transfers it&nbsp;predictably.
* **Channel Mixer &amp;&nbsp;Black&nbsp;&amp;&nbsp;White**&nbsp;&mdash; cross-channel mixing and&nbsp;monochrome conversions.
* **Gradient Map, Photo Filter, Color Lookup**&nbsp;&mdash; including combining multiple existing LUTs into a&nbsp;single new LUT.
* **Solid Color &amp;&nbsp;Blend-Mode Layers**&nbsp;&mdash; color fills and&nbsp;tonal layers set to&nbsp;*Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, or&nbsp;*Luminosity* at&nbsp;any *Opacity* and&nbsp;*Fill*.

## 2. Must Disable Before Exporting

As&nbsp;with any 3D&nbsp;LUT, spatial effects that depend on&nbsp;pixel coordinates or&nbsp;neighboring pixels turn into artifacts when baked onto the chart:
* **Layer Masks**&nbsp;&mdash; gradient, radial, or&nbsp;hand-painted masks on&nbsp;adjustment layers (delete them or&nbsp;temporarily disable via <kbd>Shift</kbd>&nbsp;+ click on&nbsp;the mask thumbnail).
* **Smart Filters, Blur, Sharpening &amp;&nbsp;Noise**&nbsp;&mdash; *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, or&nbsp;*Camera Raw Filter* with Texture, Grain, or&nbsp;Vignetting enabled.
* **Vignetting &amp;&nbsp;Light Leaks**&nbsp;&mdash; radial edge gradients and&nbsp;simulated light flares.

## Step-by-Step Workflow Using Hald&nbsp;CLUT

1. Generate a&nbsp;reference (identity) **Hald&nbsp;CLUT** in&nbsp;**Aura LUT Converter** (**Level&nbsp;8&nbsp;&mdash; 512&times;512&nbsp;px** is&nbsp;optimal for&nbsp;most tasks).
2. Open the generated PNG in&nbsp;**Adobe Photoshop** and&nbsp;verify that the document is&nbsp;set to&nbsp;**16-bit** mode and&nbsp;sRGB:
   * **Image&nbsp;&rarr; Mode&nbsp;&rarr; 16&nbsp;Bits/Channel** (ensure **16&nbsp;Bits/Channel** is&nbsp;checked).
   * Document color profile&nbsp;&mdash; **sRGB IEC61966-2.1**.
3. Drag your adjustment layer group from&nbsp;your working project onto the Hald&nbsp;CLUT layer (or&nbsp;apply **Camera Raw Filter** to&nbsp;a&nbsp;copy of&nbsp;the Hald layer with *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting*, and&nbsp;*Grain* disabled).
4. Make sure there are no&nbsp;masks or&nbsp;spatial effects active, and&nbsp;that the chart has not been cropped or&nbsp;scaled (canvas dimensions must remain exactly 512&times;512&nbsp;px).
5. Save the result losslessly via **File&nbsp;&rarr; Save a&nbsp;Copy** (or&nbsp;**File&nbsp;&rarr; Export&nbsp;&rarr; Export As**):
   * Format: **PNG (16-bit)** or&nbsp;**TIFF (16-bit, uncompressed or&nbsp;LZW&nbsp;/ ZIP)**.
   * If&nbsp;using *Export As*: uncheck **Convert to&nbsp;sRGB** if&nbsp;the document is&nbsp;already sRGB, and&nbsp;keep scale at&nbsp;**100%**.
6. Load the saved file into **Aura LUT Converter** and&nbsp;convert it&nbsp;to&nbsp;**.CUBE** (**33&times;33&times;33** grid recommended) or&nbsp;any other target format.

> [!WARNING]
> **Do not use Save for&nbsp;Web (Legacy):** the legacy *Save for&nbsp;Web* exporter forces **8-bit** color depth, which can introduce banding on&nbsp;smooth gradients in&nbsp;your final LUT. Always save your Hald&nbsp;CLUT via **File&nbsp;&rarr; Save a&nbsp;Copy** as&nbsp;a&nbsp;**16-bit** PNG or&nbsp;TIFF.
