# Creating LUTs from&nbsp;Capture&nbsp;One Styles &amp;&nbsp;Color Adjustments

**Capture&nbsp;One** is&nbsp;renowned for&nbsp;its color engine and&nbsp;flexible *Color Editor*, yet it&nbsp;lacks native **.CUBE** export. Using **Hald&nbsp;CLUT**, you can capture your Capture&nbsp;One styles and&nbsp;color grades into a&nbsp;full 3D&nbsp;LUT.

> [!NOTE]
> **Aura LUT Converter** supports direct import of **.COSTYLEPACK** style packs and **.ICC** / **.ICM** color profiles. If you already have a ready-made style or profile file, simply drag and drop it into the converter. The guide below is useful when you want to turn manual color grading or a combination of adjustments directly from an active Capture One project into a LUT.

> [!IMPORTANT]
> **Capture&nbsp;One color engine specifics:** just like in&nbsp;Lightroom, RAW files in&nbsp;Capture&nbsp;One use an&nbsp;input **camera ICC profile** and&nbsp;a&nbsp;base tone curve (*Film Standard*, *Film Extra Shadow*, etc.), whereas an&nbsp;imported Hald&nbsp;CLUT PNG is&nbsp;processed as&nbsp;a&nbsp;finished sRGB image. Furthermore, Capture&nbsp;One renders its preview based on&nbsp;the active **Proof Profile**&nbsp;&mdash; so&nbsp;be&nbsp;sure to&nbsp;enable **sRGB** proofing before adjusting colors.

## 1. Transfer Perfectly (Safe to Use)

These tools operate strictly per pixel without analyzing neighboring regions and&nbsp;encode into a&nbsp;Hald&nbsp;CLUT with maximum accuracy:
* **White Balance**&nbsp;&mdash; *Kelvin* and&nbsp;*Tint* sliders (act as&nbsp;linear color-balance shifts on&nbsp;a&nbsp;PNG file).
* **Exposure, Brightness, Saturation**&nbsp;&mdash; global luminance and&nbsp;saturation adjustments.
* **Levels**&nbsp;&mdash; both the composite *RGB* channel and&nbsp;individual channels (*Red*, *Green*, *Blue*).
* **Curve (RGB &amp;&nbsp;Luma)**&nbsp;&mdash; both the classic *RGB Curve* (which also boosts saturation) and&nbsp;Capture&nbsp;One&rsquo;s signature **Luma Curve** (adjusts luminance only without shifting hue or&nbsp;saturation).
* **Color Editor (Basic, Advanced, Skin Tone)**&nbsp;&mdash; Capture&nbsp;One&rsquo;s flagship tool: *Hue*, *Saturation*, and&nbsp;*Lightness* shifts as&nbsp;well as&nbsp;skin-tone *Uniformity* transfer into a&nbsp;LUT virtually intact.
* **Color Balance**&nbsp;&mdash; 3-way color wheels and&nbsp;luminance sliders for&nbsp;*Shadow*, *Midtone*, *Highlight*, plus *Master*.
* **Black&nbsp;&amp;&nbsp;White**&nbsp;&mdash; monochrome conversion and&nbsp;color channel mixer.

## 2. Transfer with Distortion (Replace and Zero Out)

These tools rely on&nbsp;adaptive algorithms or&nbsp;input-profile curves:
* **Contrast**&nbsp;&mdash; applies a&nbsp;nonlinear S-curve tied to&nbsp;the base profile.
  *What to&nbsp;use instead:* reset to&nbsp;0 and&nbsp;shape contrast in&nbsp;**Curve** (*RGB* or&nbsp;*Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;&mdash; works locally by&nbsp;analyzing neighboring pixels in&nbsp;Capture&nbsp;One. In&nbsp;a&nbsp;LUT, it&nbsp;collapses into a&nbsp;flat, low-contrast curve.
  *What to&nbsp;use instead:* reset all 4&nbsp;sliders to&nbsp;0 and&nbsp;gently shape the curve endpoints in&nbsp;**Curve** or&nbsp;**Levels**.
* **Base Characteristics (ICC Profile &amp;&nbsp;Curve)**&nbsp;&mdash; on&nbsp;a&nbsp;RAW file, the *Film Standard* curve adds noticeable baseline contrast, whereas a&nbsp;PNG chart uses a&nbsp;linear sRGB profile. If&nbsp;your style relies on&nbsp;*Film Standard*, add a&nbsp;subtle S-curve in&nbsp;**Curve** after applying the style to&nbsp;your Hald&nbsp;CLUT.

## 3. Do Not Transfer or Break the LUT (Must Disable)

Spatial filters and&nbsp;texture effects introduce color artifacts and&nbsp;noise when baked onto a&nbsp;Hald&nbsp;CLUT chart:
* **Clarity &amp;&nbsp;Structure**&nbsp;&mdash; set to&nbsp;**0** regardless of&nbsp;method (*Natural*, *Punch*, *Neutral*, *Classic*).
* **Dehaze**&nbsp;&mdash; set to&nbsp;**0**.
* **Sharpening &amp;&nbsp;Noise Reduction**&nbsp;&mdash; set all sliders under *Details* to&nbsp;**0**.
* **Film Grain**&nbsp;&mdash; disable (*Impact* set to&nbsp;**0**).
* **Vignetting &amp;&nbsp;Lens Correction**&nbsp;&mdash; disable vignetting, distortion, and&nbsp;chromatic aberration corrections.
* **Layers (Masked Layers)**&nbsp;&mdash; delete any adjustment layers using masks, gradients, or&nbsp;luma masks.
* **Color Editor Selection Masks**&nbsp;&mdash; before exporting, make sure **View Selected Color Range** is&nbsp;unchecked (otherwise the chart will export as&nbsp;black-and-white with only the selected color!).

## Step-by-Step Workflow for Exporting Hald from Capture One

1. Generate a&nbsp;reference (identity) **Hald&nbsp;CLUT** in&nbsp;**Aura LUT Converter** (**Level&nbsp;8&nbsp;&mdash; 512&times;512&nbsp;px** is&nbsp;optimal, or&nbsp;**OBS&nbsp;CLUT** for&nbsp;streaming).
2. Import the file into a&nbsp;**Capture&nbsp;One** catalog or&nbsp;session and&nbsp;enable sRGB proofing: **View&nbsp;&rarr; Proof Profile&nbsp;&rarr; sRGB IEC61966-2.1**.
3. Apply your style or&nbsp;adjustments, then zero out disallowed tools: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting**, and&nbsp;delete all masked layers.
4. For&nbsp;accurate color and&nbsp;contrast tuning, use only **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor**, and&nbsp;**Color Balance**.
5. Configure an&nbsp;**Export / Process Recipe** with strict settings:
   * **Format:** **PNG** or&nbsp;**TIFF** (uncompressed or&nbsp;**ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bit**.
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;&mdash; 100%** (output dimensions must remain exactly 512&times;512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening**.
6. Add the exported file into the **Converter** module in&nbsp;**Aura LUT Converter** and&nbsp;convert it&nbsp;to&nbsp;**.CUBE** (**33&times;33&times;33** grid recommended) or&nbsp;your target format.

> [!TIP]
> **Easy style matching before export:** just like in&nbsp;Lightroom, adjusting a&nbsp;style directly on&nbsp;colored Hald&nbsp;CLUT squares is&nbsp;difficult. Import a&nbsp;reference photo into Capture&nbsp;One as&nbsp;a&nbsp;**16-bit PNG or&nbsp;TIFF in&nbsp;sRGB**, toggle comparison mode (**Before / After**, <kbd>Y</kbd>), fine-tune your curves and&nbsp;*Color Editor* on&nbsp;that raster image until it&nbsp;matches the original RAW style, and&nbsp;then transfer the settings onto your reference Hald&nbsp;CLUT via **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) and&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
