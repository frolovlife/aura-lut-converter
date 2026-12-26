# Program Settings

A detailed guide to all sections of the **Settings** menu, choosing the preview color space (**sRGB** / **Display P3**), and advanced tonal range handling during LUT conversion.

## 1. Save Settings

This section controls which settings and working data **Aura LUT Converter** remembers in your browser’s local storage across sessions:

* **Grid Size (in generator)** — remembers the selected **Hald CLUT** level (Level 4–16 or OBS CLUT) in the identity generator.
* **Output LUT Format** — saves the export formats you selected (**.CUBE**, **.3DL**, **.XMP**, etc.).
* **Output Grid Size** — remembers the chosen final cube density (17³–65³ or “1:1”).
* **Preview State** — remembers whether the visual monitor is turned on or off, as well as the active view mode (“Split View”, “LUT Only”, or “Original”).
* **Uploaded Photos** — stores your added custom photos (up to 15 shots) in the browser database so you do not have to reload them every time you open the app.
* **Active Charts & Photos** — saves the state of all individual and master toggle switches in the calibration charts and custom photos gallery.
* **Current Test Chart or Photo** — remembers the specific chart or photo that was open in the visual monitor when you closed the tab.

> [!NOTE]
> All saved settings and photos are stored strictly locally in your browser and are never sent over the network. In incognito mode (a private window), the browser clears this data as soon as the window is closed.

## 2. Options

General settings for interface layout, visual monitor color reproduction, and saving comparison snapshots:

* **Show Hald CLUT Generator** — shows or hides the identity generator module in the left panel. Handy to turn off if you only work with existing LUTs and want more space for the file queue.
* **Display P3 instead of sRGB** — switches the visual monitor’s color gamut from standard **sRGB** to wide-gamut **Display P3** (this option is active only when both your display and browser support wide-gamut P3).
* **Snapshot in PNG instead of JPG** — sets the primary snapshot format (for the button below the visual monitor and <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). By default, snapshots are saved as lightweight **JPG** files. Enabling this option makes lossless **PNG** the primary format, while <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> always saves in the alternative format.
* **JPG Quality** — compression quality when saving comparison snapshots in **JPG** format (default: 92 — an optimal balance between visual quality and file size).

### sRGB or Display P3: why you should not enable Display P3 unnecessarily

At first glance, **Display P3** may seem always better whenever your monitor supports it. In practice, standard **sRGB** is the right choice for most workflows:

1. **The vast majority of LUTs are built for Rec.709 / sRGB.** Classic creative LUTs for video, streaming, social media, and web publishing target the **sRGB** color gamut (and the closely related **Rec.709**). Stretching their coordinates into the wider **Display P3** triangle makes saturated reds, greens, and oranges look artificially oversaturated and neon — viewers on standard screens will see something completely different from what you see.
2. **Built-in calibration charts and most photos use the sRGB profile.** Viewing a standard sRGB image in **Display P3** mode visually inflates color saturation on screen, preventing you from seeing the true effect of the LUT being previewed.
3. **When Display P3 is actually needed:** enable this mode only when you are deliberately inspecting LUTs for a wide-gamut pipeline (for example, grading in **Display P3** / **DCI-P3** for Apple devices or cinema projection) and using matching wide-gamut test images.

## 3. Advanced Settings

The options in this block are designed for advanced users working with complex logarithmic (Log), HDR, or non-standard lookup tables. By default, all three toggles are off — this is the optimal and most predictable mode for most tasks.

### Preserve Extended Range

Most standard 3D LUTs operate within a normalized signal range from 0.0 (pure black) to 1.0 (peak white). However, some tables in **.CUBE** and **.CSP** formats use an extended input and output domain (DOMAIN_MIN / DOMAIN_MAX) reaching beyond 0.0–1.0 (for example, from -0.1 to 1.5 to preserve shadow and highlight headroom in Log or HDR footage).

* **When off (default):** the output LUT is normalized to the standard 0.0–1.0 range, ensuring full compatibility with all video editors, cameras, on-camera monitors, and formats that do not support custom signal bounds (such as **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT**, and **OBS CLUT**).
* **When on:** when exporting to floating-point formats (**.CUBE** and **.CSP**), the converter preserves the original extended DOMAIN_MIN / DOMAIN_MAX bounds and values outside 0.0–1.0 without clipping highlight or shadow headroom.

> [!WARNING]
> Enable extended range preservation only if you are sure your editing software or pipeline properly reads DOMAIN_MIN / DOMAIN_MAX and negative / super-white values. Some applications and players ignore non-standard domain headers or introduce contrast and color shifts.

### Soft Knee at Range Boundaries

If a source LUT contains values extending beyond the standard 0.0–1.0 range, yet you are converting it into the standard range (when **Preserve Extended Range** is off or the target format only supports 0.0–1.0), how should out-of-range peaks be handled?

* **When off (Hard Clip, default):** all values below 0.0 and above 1.0 are strictly clipped at the range boundaries. Within the core 0.0–1.0 working range, the curve math remains 100% untouched.
* **When on (Soft Knee):** a smooth compression roll-off is applied near the lower and upper boundaries, gently fitting out-of-range peaks into 0.0–1.0 without abrupt clipping or harsh banding in deep shadows and bright highlights.

> [!TIP]
> If you are converting an artistic Log-to-Rec.709 LUT with super-bright specular highlights into a standard **.CUBE** or **.VLT** for a camera and notice a harsh clipping step in the highlights, try enabling **Soft Knee at Range Boundaries**. Keep this toggle off for technical and calibration LUTs so linearity near the edges remains untouched.

### Exclude 1D Pre-LUT from .CSP

The CineSpace (**.CSP**) format can store not only the 3D cube itself, but also preliminary one-dimensional curves (1D Pre-LUT) applied to the signal *before* it enters the 3D table (often used for Log-to-linear or gamma transforms).

* **When off (default):** when importing a **.CSP** file, the converter applies the preliminary 1D curves and cleanly bakes them together with the main 3D cube so the resulting LUT matches CineSpace’s output.
* **When on:** preliminary 1D curves are ignored when importing **.CSP**, extracting only the raw 3D cube. This is useful when the input 1D Pre-LUT in **.CSP** performs a color space transform (such as Log-to-Lin) that you already handle via a separate node or Color Management setting in your editor.

## 4. Debugging

A utility section in the right column of the Settings menu for diagnosing file parsers and output generation:

* **Log Import Parsers** — records detailed technical information about header recognition, grid size, bit depth, and quality checks of loaded files into an internal log.
* **Log Export & Build** — logs interpolation stages, range transformations, file packaging, and final archive generation.
* **Save Log (.log)** — downloads the accumulated plain-text debug log to your disk. Helpful when troubleshooting unusual behavior with a rare file or filing a bug report (Issue) on GitHub.
