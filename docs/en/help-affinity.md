# Creating LUTs from&nbsp;Affinity&nbsp;Photo Adjustment Layers

**Affinity&nbsp;Photo** offers a&nbsp;powerful set of&nbsp;*Adjustment Layers*, yet it&nbsp;lacks native export of&nbsp;an&nbsp;adjustment stack to&nbsp;**.CUBE** or&nbsp;**.3DL** (its *Infer&nbsp;LUT* feature only guesses color shifts between two photos and&nbsp;gives you no&nbsp;control over grid size). Using **Hald&nbsp;CLUT**, you can save any color grade from&nbsp;Affinity&nbsp;Photo into a&nbsp;full 3D&nbsp;LUT without quality loss.

## 1. Transfer Perfectly (Safe to Use)

Any **Adjustment Layers** and&nbsp;fill layers that modify color and&nbsp;luminance per pixel are recorded into a&nbsp;Hald&nbsp;CLUT without distortion:
* **Curves &amp;&nbsp;Levels**&nbsp;&mdash; composite *Master* curve and&nbsp;individual channel adjustments (*Red*, *Green*, *Blue*).
* **Selective Color**&nbsp;&mdash; targeted adjustments for&nbsp;specific color ranges and&nbsp;neutrals.
* **Color Balance**&nbsp;&mdash; separate balance for&nbsp;Shadows, Midtones, and&nbsp;Highlights.
* **HSL (Hue&nbsp;/ Saturation&nbsp;/ Luminosity) &amp;&nbsp;Vibrance**&nbsp;&mdash; global and&nbsp;hue-range saturation adjustments.
* **Channel Mixer &amp;&nbsp;Black&nbsp;&amp;&nbsp;White**&nbsp;&mdash; cross-channel mixing and&nbsp;monochrome conversion.
* **Gradient Map, Photo Filter, Recolour &amp;&nbsp;LUT**&nbsp;&mdash; including stacking multiple existing LUTs into one.
* **Fill Layer &amp;&nbsp;Blend Modes**&nbsp;&mdash; color fill layers set to&nbsp;*Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, or&nbsp;*Luminosity* at&nbsp;any *Opacity*.

## 2. Must Disable Before Exporting

As&nbsp;in&nbsp;other editors, spatial effects and&nbsp;masks that depend on&nbsp;pixel coordinates cause artifacts when baked onto the chart:
* **Layer Masks**&nbsp;&mdash; built-in masks on&nbsp;adjustment layers and&nbsp;standalone mask layers (delete them or&nbsp;uncheck their visibility in&nbsp;the *Layers* panel).
* **Live Filter Layers**&nbsp;&mdash; *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (disable or&nbsp;delete completely).
* **Layer Effects (FX)**&nbsp;&mdash; glows, *Gradient Overlay*, and&nbsp;strokes.

## Step-by-Step Workflow Using Hald&nbsp;CLUT

1. Generate a&nbsp;reference (identity) **Hald&nbsp;CLUT** in&nbsp;**Aura LUT Converter** (**Level&nbsp;8&nbsp;&mdash; 512&times;512&nbsp;px** is&nbsp;optimal, or&nbsp;**OBS&nbsp;CLUT**).
2. Open the downloaded PNG in&nbsp;**Affinity&nbsp;Photo** and&nbsp;verify the document bit depth and&nbsp;profile via **Document&nbsp;&rarr; Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bits per channel).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Copy your adjustment layer group from&nbsp;your working document above the Hald&nbsp;CLUT layer (or&nbsp;apply adjustments in&nbsp;**Develop Persona** with *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction*, and&nbsp;*Post-Crop Vignette* disabled).
4. Make sure all masks and&nbsp;live filters are disabled and&nbsp;that the canvas size remains unchanged (512&times;512&nbsp;px).
5. Open the export dialog (**File&nbsp;&rarr; Export**) and&nbsp;configure the settings:
   * **Format:** **PNG** or&nbsp;**TIFF**.
   * **Pixel Format:** **Use document format** or&nbsp;explicitly **RGB 16-bit**.
   * **Size:** keep original dimensions (512&times;512&nbsp;px) without resampling.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Load the saved file into the **Batch Converter** module in&nbsp;**Aura LUT Converter** and&nbsp;convert it&nbsp;to&nbsp;**.CUBE** (**33&times;33&times;33** grid recommended) or&nbsp;your preferred format.

> [!TIP]
> If&nbsp;you are building a&nbsp;color grade from&nbsp;scratch in&nbsp;**Affinity&nbsp;Photo** specifically for&nbsp;a&nbsp;LUT, place two layers at&nbsp;the bottom of&nbsp;your document: a&nbsp;test photo and&nbsp;the **Hald&nbsp;CLUT** chart, with a&nbsp;shared group of&nbsp;adjustment layers on&nbsp;top. Grade while viewing the photo, and&nbsp;before exporting simply hide the photo layer so&nbsp;only the graded **Hald&nbsp;CLUT** remains visible.
