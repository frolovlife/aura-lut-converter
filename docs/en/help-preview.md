# Visual Inspection & LUT Selection

The built-in **Visual Monitor** module lets you evaluate any added LUT in real time before conversion — both on professional calibration charts and on your own photos.

## Calibration Charts & Custom Photos

* **9 Built-in Calibration Charts.** Select specialized charts in the right-panel gallery to quickly diagnose exposure, contrast, white balance, skin tones, gradient smoothness, and color gamuts. Hover over the <span data-icon="tipInfo"></span> icon next to a thumbnail to see tips on what to look for.
* **Adding Your Own Photos.** Click the **“+ Photo”** button in the **“My Photos”** subsection of the right panel, or drag and drop up to **15 images** directly into the gallery. Your photos are never uploaded online and are processed on the **GPU (WebGL2)** in real time. You can optionally save them between sessions in [settings](help-settings.md). Photos above **4K (3840 px)** are automatically scaled down to this limit on load.
* **Choosing the preview color gamut.** In settings, you can switch between **sRGB** and **Display P3** (if your monitor and browser support wide color gamut). For more details on working with both gamuts, see the [program settings](help-settings.md) page.

## Comparison Modes

* **Enabling Preview & Choosing a Mode.** By default, the visual monitor is turned off — enable it using the toggle switch at the bottom left of the viewport and choose one of three modes: **“Split”** (split view with a draggable curtain), **“LUT”** (LUT across the entire viewport), or **“Original”** (source image across the entire viewport).
* **LUT Intensity (0–100%).** The slider below the viewport smoothly adjusts the strength of the applied LUT. Double-clicking the label or percentage value resets the strength to 100%.
* **Quick Comparison Snapshot.** Click the **“Save Snapshot”** button below the viewport to save the current comparison frame as **JPG** or **PNG**.
* **Keyboard Shortcuts.** Keyboard shortcuts are available for quickly stepping through LUTs, switching charts and photos, changing view modes, and saving snapshots. You can view the full cheat sheet in the **Keyboard Shortcuts** item of the main menu.

> [!TIP]
> **Saving resources on low-end PCs:** if you are working on a slower computer or simply browsing and sorting a large file queue without needing to inspect every single item, turn off the preview and enable it only when you want to check how a specific LUT behaves. This eliminates the overhead of redrawing 4K photos and loading heavy tables (**Hald CLUT Level 12/16**, **.CUBE 256³**) from disk, which softly dims the preview for 1–2 seconds with a centered waiting indicator.