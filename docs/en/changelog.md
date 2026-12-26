# Version History

## v2.0

A major architectural overhaul: **Aura LUT Converter** has evolved from a simple utility into a full-featured studio tool for color work, table analysis, and visual inspection.

* **Three-pane studio interface.** The workspace is redesigned around professional color grading workflows: identity table generator and converter on the left, a large visual monitor in the center, and a gallery of test charts and photos on the right.
* **New formats, color profiles, and archives.** Added import and export for **.CSP** (with 1D Pre-LUT shaper support), **XMP profiles** for Adobe Lightroom and Camera Raw, **.ICC** / **.ICM** color profiles, and **.COSTYLEPACK** style packs for Capture One, as well as automatic **ZIP archive** extraction on import.
* **Expanded 1D LUT support.** Added import of professional studio 1D tables: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planar and interleaved), **Truelight Cube**, **Digital Vision Nucoda**, as well as **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT**, and **.TXT**.
* **Flexible dynamic range control.** Added extended HDR range preservation without clipping (for **.CUBE** and **.CSP**), soft-knee highlight and shadow compression (*Soft Knee*), and an option to exclude input 1D curves when importing **.CSP**.
* **Hardware GPU engine for the visual monitor.** Preview rendering is fully powered by **WebGL2** with hardware 3D textures and floating-point calculations, dramatically boosting speed at high resolutions and dense grids.
* **New viewing capabilities.** Added a neon and high-chroma stress test chart, as well as customizable **JPG / PNG** snapshot saving with adjustable quality.
* **Higher diagnostic accuracy.** Refined LUT analysis algorithms for more accurate defect and anomaly detection.
* **Unified settings menu.** All parameters for workflow preferences, color gamut, snapshots, math processing, and debug logs are consolidated in one place in the header menu with flexible state persistence.
* **More capable file queue.** Added drag-and-drop reordering, flexible multi-selection tools, and updated task status telemetry.
* **Enhanced keyboard control.** Significantly expanded hotkeys for navigating the queue and gallery, switching monitor modes, saving snapshots, and scrolling documentation.
* **Overhauled documentation.** The built-in documentation has been thoroughly rewritten, expanded, and aligned with the new architecture across all 20 languages.
* **Refreshed visual identity and logo.** The logo has been reimagined on principles of pure minimalism and functionalism, where form strictly follows function: a clean cube with directional arrows accurately conveys LUT conversion and color transformation.

## v1.2

### Added
* Add a smooth LUT intensity slider (0%–100%) in the preview panel with hardware-accelerated compositing and double-click reset on the label or percentage value.
* Add a **Remove flawed** button in the queue header to clear files with errors, skipped items, and diagnostic warnings in one click.
* Add new keyboard shortcuts for file queue selection: select all, deselect all, invert selection, toggle the active item, and toggle with step up/down (all shortcuts are listed in the cheat sheet).
* Add a concise **Interface and Module Overview** guide to the **Help** section across all 20 languages.
* Add an automatic new version notification with quick access to the version history.

### Changed
* Display the current version number next to the main title in the header.
* Embed the version number used to create the files into the header comments of exported .CUBE and .3DL files. This helps diagnose conversion issues faster if any are discovered.
* Redesign the **Hotkeys** cheat sheet into a modular two-column layout with mouse action icons and macOS key symbols.
* Move preview on/off toggle to <kbd>0</kbd> and add <kbd>\</kbd> as a shortcut alias for split view mode.
* Refine the delete confirmation dialog layout and backdrop styling.
* Refactor file queue management, confirmation modal, and preview rendering into clean, decoupled modules with instant selection updates.

### Fixed
* Allow preview view-mode shortcuts (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) to work reliably on the main keyboard across any keyboard layout.
* Fix range selection anchoring when using <kbd>Shift</kbd> + Click in the file queue.
* Unify info and help icon sizes across the interface and documentation.

## v1.1

### Added
* Allow selecting invalid/non-LUT files in the queue (via click or keyboard navigation) for quick removal with <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Allow selecting multiple files in the queue via <kbd>Ins</kbd>, mouse, and modifier keys with a selected counter badge and a custom delete confirmation dialog (all shortcuts are listed in the cheat sheet).
* Display a centered error badge over the preview stage when an invalid file is selected.
* Add quick view mode switcher buttons (Split view, With LUT, Without LUT) next to the chart selector.

### Changed
* Replace MPLUSRounded1c with variable Noto Sans JP and unify CJK font family naming across documentation styles.
* Shorten file validation and format error messages across all 20 languages.
* Rebind <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd>, and <kbd>End</kbd> to queue list navigation and move preview mode shortcuts to <kbd>/</kbd>, <kbd>+</kbd>, and <kbd>-</kbd>.
* Redraw preview mascot illustrations.
* Reorder header badges in README files.

### Fixed
* Prevent long error messages from wrapping onto two lines and overlapping icons in the file queue.
* Align left indentation for ordered, unordered, and task lists inside spoilers in documentation.
* Smoothly scroll the file queue without clipping the active item border during keyboard navigation.

## v1.0

Initial public release of **Aura LUT Converter** — a standalone, zero-dependency web application for generating, converting, inspecting, and previewing 3D & 1D LUTs locally in the browser.

### Highlights
* **Identity Reference Generator:** Lossless 16-bit Hald CLUT (Level 4–16) and OBS CLUT (8×8 tiled layout) PNG templates.
* **Multi-Format Import & Export:** Full support for .CUBE, .3DL (with 10-bit shaper table), .VLT (Panasonic VariCam / Lumix with automatic 8.3 filenames), 1D LUTs (.1DLUT, .1DL, .ILUT, .LUT), and 8/16-bit PNG / TIFF Hald & OBS CLUT images.
* **High-Precision 3D Interpolation:** Tetrahedral interpolation across custom grid sizes (17³, 25³, 32³, 33³, 64³, 65³, or 1:1).
* **Smart LUT Diagnostics:** Automatic detection of identity (no-op) tables, film grain/noise, sharpening halos, and spatial unevenness (vignetting/gradients).
* **Real-Time Before / After Previewer:** Interactive split curtain, sRGB / Display P3 gamut support, 8 procedural test charts, and custom user photo loading.
* **20 Languages & Offline Docs:** Full localization of the UI, built-in documentation, and README files.
