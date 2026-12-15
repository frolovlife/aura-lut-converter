# Creating LUTs from&nbsp;Lightroom&nbsp;Classic &amp;&nbsp;Camera&nbsp;Raw Presets

A&nbsp;complete cheat sheet for&nbsp;Lightroom Classic tools when converting a&nbsp;preset into a&nbsp;3D&nbsp;LUT via Hald&nbsp;CLUT. All adjustments are grouped into three categories based on&nbsp;how accurately 3D&nbsp;LUT math can reproduce them.

> [!IMPORTANT]
> **RAW vs. PNG/TIFF:** Lightroom Classic and&nbsp;Adobe Camera Raw use different color-engine math for&nbsp;**RAW files** versus raster images (**JPEG, PNG, TIFF**). When you import a&nbsp;reference Hald&nbsp;CLUT chart (PNG), camera profiles (such as&nbsp;*Adobe Color*, *Camera Vivid*, or&nbsp;third-party DCP profiles) are unavailable, and&nbsp;White Balance is&nbsp;remapped from&nbsp;Kelvin to&nbsp;a&nbsp;relative `-100…+100` scale. Because of&nbsp;these internal Lightroom mechanics, many RAW presets cannot be&nbsp;transferred into a&nbsp;LUT with 100% precision automatically and&nbsp;require minor manual fine-tuning before export.

## 1. Transfer Perfectly (Safe to Use)

These tools operate strictly per pixel&nbsp;&mdash; modifying the color and&nbsp;luminance of&nbsp;a&nbsp;single point without looking at&nbsp;neighboring pixels. They are encoded into a&nbsp;LUT with maximum accuracy:
* **White Balance (Temp &amp;&nbsp;Tint)**&nbsp;&mdash; linear color-balance shift (keep in&nbsp;mind the Kelvin conversion note below).
* **Exposure**&nbsp;&mdash; linear adjustment of&nbsp;overall brightness.
* **Saturation**&nbsp;&mdash; uniform saturation adjustment across all colors.
* **Tone Curve**&nbsp;&mdash; both the master Parametric/Point (RGB) curve and&nbsp;individual channel curves (Red, Green, Blue). *The best tool for&nbsp;replacing Shadows and&nbsp;Highlights sliders.*
* **HSL&nbsp;/ Color Mixer**&nbsp;&mdash; all tabs: Hue, Saturation, and&nbsp;Luminance.
* **Color Grading (Split Toning)**&nbsp;&mdash; color wheels for&nbsp;Shadows, Midtones, and&nbsp;Highlights, as&nbsp;well as&nbsp;Blending and&nbsp;Balance sliders.
* **Calibration**&nbsp;&mdash; all sliders at&nbsp;the bottom (Shadows Tint, Red/Green/Blue Primary Hue and&nbsp;Saturation). Transfers cleanly and&nbsp;is&nbsp;essential for&nbsp;most signature presets (make sure the current **Process Version&nbsp;5/6** is&nbsp;selected).
* **Black&nbsp;&amp;&nbsp;White**&nbsp;&mdash; monochrome conversion and&nbsp;individual color luminance sliders.

## 2. Transfer with Distortion (Replace and Zero Out)

These tools rely on&nbsp;adaptive or&nbsp;nonlinear algorithms. When baked into a&nbsp;LUT grid, they lose adaptability and&nbsp;behave inaccurately on&nbsp;real footage:
* **Contrast**&nbsp;&mdash; uses an&nbsp;adaptive curve that extends beyond the standard display tonal range.
  *What to&nbsp;use instead:* gently shape the lower and&nbsp;upper ends of&nbsp;the **Tone Curve**.
* **Vibrance**&nbsp;&mdash; protects skin tones, but in&nbsp;a&nbsp;LUT that protection is&nbsp;simplified, often turning faces overly orange.
  *What to&nbsp;use instead:* reset to&nbsp;0 and&nbsp;boost individual colors in&nbsp;**HSL**.
* **Highlights &amp;&nbsp;Shadows**&nbsp;&mdash; in&nbsp;Lightroom, these work locally by&nbsp;analyzing neighboring regions to&nbsp;preserve detail. In&nbsp;a&nbsp;LUT, they collapse into a&nbsp;crude curve that flattens the image.
  *What to&nbsp;use instead:* gently shape the lower and&nbsp;upper sections of&nbsp;the **Tone Curve**.
* **Whites &amp;&nbsp;Blacks**&nbsp;&mdash; apply dynamic clipping thresholds that often crush or&nbsp;over-boost contrast near the endpoints when converted to&nbsp;a&nbsp;LUT.
  *What to&nbsp;use instead:* adjust the endpoints in&nbsp;the **Tone Curve**.
* **Profile (Camera Profile at&nbsp;the top)**&nbsp;&mdash; custom profiles or&nbsp;camera-matching profiles (*Camera Standard*, *Vivid*, etc.) contain hidden embedded LUTs and&nbsp;curves that do&nbsp;not apply to&nbsp;a&nbsp;PNG Hald&nbsp;CLUT chart. If&nbsp;the preset uses the neutral base profile (**Adobe Standard**&nbsp;/ **Color**), everything matches; if&nbsp;it&nbsp;uses a&nbsp;camera profile, contrast and&nbsp;hues may shift on&nbsp;PNG.
* **Temp &amp;&nbsp;Tint in&nbsp;Kelvin (RAW White Balance)**&nbsp;&mdash; if&nbsp;the preset saved White Balance in&nbsp;absolute Kelvin values (such as&nbsp;*As&nbsp;Shot* or&nbsp;5500&nbsp;K), applying it&nbsp;to&nbsp;a&nbsp;PNG may shift the `-100…+100` **Temp** slider differently than on&nbsp;RAW. Always verify visually that the warmth on&nbsp;your Hald chart matches your reference photo.

## 3. Do Not Transfer or Break the LUT (Must Disable)

These tools analyze neighboring pixels, lens geometry, or&nbsp;overlay textures. On&nbsp;a&nbsp;smooth Hald gradient, they generate digital artifacts and&nbsp;parasitic colors:
* **Texture**&nbsp;&mdash; local micro-contrast (set to&nbsp;**0**).
* **Clarity**&nbsp;&mdash; local midtone contrast (set to&nbsp;**0**).
* **Dehaze**&nbsp;&mdash; spatial depth and&nbsp;contrast estimation (set to&nbsp;**0**).
* **Sharpening &amp;&nbsp;Noise Reduction**&nbsp;&mdash; under the Detail panel (set all to&nbsp;**0**).
* **Vignetting**&nbsp;&mdash; under Lens Corrections and&nbsp;Effects (set to&nbsp;**0**).
* **Grain**&nbsp;&mdash; adds random noise to&nbsp;the Hald chart, turning into corrupted pixels in&nbsp;the LUT (set to&nbsp;**0**).
* **Lens Corrections** (distortion and&nbsp;chromatic aberration corrections)&nbsp;&mdash; uncheck all boxes.
* **Masks**&nbsp;&mdash; linear gradients, brushes, radial filters, and&nbsp;especially **AI&nbsp;Masks** (Select Sky, Subject, People)&nbsp;&mdash; delete all masks before syncing settings to&nbsp;the Hald chart.

## Quick Workflow for Exporting Hald from Lightroom Classic

1. Import a&nbsp;reference (identity) **Hald&nbsp;CLUT** of&nbsp;the required size (or&nbsp;**OBS&nbsp;CLUT**, if&nbsp;needed) generated in&nbsp;**Aura LUT Converter** into **Lightroom Classic**.
2. In&nbsp;the **Develop** module, make sure **Basic&nbsp;&rarr; Profile** is&nbsp;set to&nbsp;**Adobe Standard** (or&nbsp;**Color**).
3. Apply your preset, then zero out all spatial and&nbsp;adaptive adjustments: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, and&nbsp;remove all local and&nbsp;AI&nbsp;masks.
4. For&nbsp;accurate color and&nbsp;contrast matching, use only **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration**, and&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Open the export dialog (**File&nbsp;&rarr; Export**) and&nbsp;verify 4&nbsp;mandatory settings:
   * **File Settings&nbsp;&rarr; Image Format:** strictly **PNG** or&nbsp;**TIFF** (uncompressed or&nbsp;**LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;&rarr; Color Space &amp;&nbsp;Bit Depth:** strictly **sRGB** and&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;&rarr; Resize to&nbsp;Fit:** **unchecked** (must be&nbsp;disabled so&nbsp;the exact chart resolution is&nbsp;preserved, e.g., 512&times;512&nbsp;px).
   * **Output Sharpening&nbsp;&rarr; Sharpen For:** **unchecked** (output sharpening disabled).
6. Convert the exported file into **.CUBE** (or&nbsp;another target format) in&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Practical tip for&nbsp;accurate color matching:** the human eye cannot judge color on&nbsp;the colored squares of&nbsp;a&nbsp;Hald&nbsp;CLUT the way math reads it. Therefore, it&nbsp;is&nbsp;much easier to&nbsp;fine-tune your preset on&nbsp;a&nbsp;regular test photo imported into Lightroom as&nbsp;a&nbsp;**raster image (16-bit PNG or&nbsp;TIFF in&nbsp;sRGB)** rather than RAW. That image is&nbsp;processed by&nbsp;the exact same color engine as&nbsp;the Hald&nbsp;CLUT chart: enable **Reference View** (<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), adjust the curves and&nbsp;hues on&nbsp;the control PNG/TIFF until it&nbsp;matches the original RAW preset, and&nbsp;then copy and&nbsp;paste those settings (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;&rarr; <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> on&nbsp;Windows, or&nbsp;<kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;&rarr; <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> on&nbsp;macOS) onto your reference Hald&nbsp;CLUT.
