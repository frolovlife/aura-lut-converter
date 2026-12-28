# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> <b>English</b> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Batch 3D/1D&nbsp;LUT converter, visual LUT viewer, and&nbsp;identity Hald&nbsp;CLUT generator.**

A&nbsp;free standalone web application for&nbsp;photographers, videographers, retouchers, colorists, and&nbsp;streamers. Runs completely in&nbsp;your browser&nbsp;— no file uploads to&nbsp;a&nbsp;server, no registration, and&nbsp;zero external dependencies.

## Features

* **Batch conversion &amp;&nbsp;reference generation.** Convert dozens of&nbsp;LUTs between `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profile), `.ICC`, `.COSTYLEPACK`, and&nbsp;`OBS CLUT` using tetrahedral 3D&nbsp;interpolation, and&nbsp;package the results into a&nbsp;structured ZIP archive. Generate lossless 16-bit **Hald CLUT** (Levels&nbsp;4–16) and&nbsp;**OBS CLUT** templates to&nbsp;build your own LUTs from scratch.
* **Presets &amp;&nbsp;styles from photo editors&nbsp;— ready for&nbsp;any NLE.** Turn color grading from Lightroom, Camera Raw, Capture One, Photoshop, or&nbsp;Affinity Photo into universal 3D&nbsp;LUTs for&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio, and&nbsp;on-camera monitors&nbsp;— or&nbsp;vice versa, build `.XMP` color profiles and&nbsp;`.COSTYLEPACK` styles from existing LUTs.
* **Full-featured LUT collection viewer.** Load an&nbsp;entire folder or&nbsp;archive containing dozens of&nbsp;tables into the queue and&nbsp;step through them with arrow keys on&nbsp;the large visual monitor. Compare before&nbsp;/ after, evaluate color on&nbsp;9&nbsp;calibration charts or&nbsp;your own photos, adjust LUT intensity (`0–100%`), and&nbsp;save comparison snapshots.
* **Smart protection against broken LUTs.** The converter automatically checks every file for&nbsp;empty (identity) tables, noise and&nbsp;grain, sharpening artifacts, curve discontinuities, and&nbsp;spatial effects such as&nbsp;vignetting.
* **Complete privacy &amp;&nbsp;instant speed.** All files are decoded and&nbsp;processed locally in&nbsp;your browser’s memory. Your source files, commercial presets, and&nbsp;test photos never leave your computer.
* **Flexible settings &amp;&nbsp;20&nbsp;interface languages.** Support for&nbsp;**sRGB** and&nbsp;**Display P3** color spaces, optional saving of&nbsp;settings and&nbsp;uploaded photos in&nbsp;your browser, and&nbsp;built-in documentation with step-by-step guides.

## Format Support

* **All open, modern 3D&nbsp;LUT and&nbsp;1D&nbsp;LUT formats.** The converter reads and&nbsp;converts common text and&nbsp;binary 3D and&nbsp;1D table formats (including `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT`, and&nbsp;various 1D&nbsp;formats).
* **`.XMP` files.** Supports importing and&nbsp;exporting creative profiles for&nbsp;Adobe Lightroom and&nbsp;Camera Raw that contain an&nbsp;embedded 3D&nbsp;table. Standard development presets with slider adjustments (exposure, tone curves, color sliders) are **not&nbsp;supported** directly. To&nbsp;convert such a&nbsp;preset into a&nbsp;LUT, apply it&nbsp;to&nbsp;an&nbsp;identity **Hald CLUT** and&nbsp;load the resulting image into the converter (detailed instructions are available inside the app).

## Running the App

It&nbsp;is strongly recommended to&nbsp;run the application online via **GitHub Pages** at&nbsp;**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (be&nbsp;sure to&nbsp;bookmark it&nbsp;in&nbsp;your browser) so&nbsp;you always use the latest version with all updates and&nbsp;new features.

To&nbsp;run the app locally (update checks will not work), no build step or&nbsp;dependency installation is required&nbsp;— simply start any static HTTP server from the root folder of&nbsp;the application:

#### Option 1: Python 3
In&nbsp;your terminal from the root folder of&nbsp;the application:

```bash
python -m http.server 8080
```

#### Option 2: Node.js
In&nbsp;your terminal from the root folder of&nbsp;the application (no package installation required&nbsp;— `npx` will launch a&nbsp;local server automatically):

```bash
npx serve -l 8080 .
```

Once running, open `http://localhost:8080` in&nbsp;a&nbsp;modern browser (`Chrome`, `Edge`, `Firefox`, `Safari`). Chromium-based browsers are recommended for&nbsp;folder drag-and-drop and&nbsp;maximum Canvas performance.

> [!WARNING]
> Opening `index.html` directly from disk (`file:///`) will not work due to&nbsp;browser security restrictions on&nbsp;ES&nbsp;modules (`type="module"`).

## Keyboard Shortcuts

Hover over **"Keyboard Shortcuts"** in&nbsp;the application header to&nbsp;view the full cheat sheet for&nbsp;your OS (Windows/Linux or&nbsp;macOS). Essential shortcuts:

| Key | Action |
| :--- | :--- |
| `↑` / `↓` | Previous / next LUT in&nbsp;the queue |
| `Delete` / `Backspace` | Remove selected files from the queue |
| `Ctrl/Cmd + A` | Select all files in&nbsp;the queue |
| `Ctrl/Cmd + Enter` | Start conversion |
| `←` / `→` | Previous / next test chart or&nbsp;photo |
| `1` / `2` / `3` | Monitor modes: Split view&nbsp;/ LUT only&nbsp;/ Original |
| `0` | Toggle visual monitor on&nbsp;/ off |
| `Ctrl/Cmd + S` | Save snapshot |
| `Ctrl/Cmd + Shift + S` | Save snapshot in&nbsp;another format |
| `H` or `?` | Open built-in help |
| `Esc` | Close open window or&nbsp;menu |

## Project Structure

```text
┌── index.html                  # Interface layout
├── assets/                     # Styles, logos, and local fonts
├── js/
│   ├── app.js                  # Initialization and module coordination
│   ├── core/                   # Core components
│   ├── codecs/                 # Format parsers and generators
│   └── ui/                     # UI components and modal windows
├── locales/                    # Translation dictionaries (20 languages)
└── docs/                       # Built-in help and changelog
```

---

> [!NOTE]
> The original interface and&nbsp;documentation were written in&nbsp;Russian. Translations into other languages were created with the help of&nbsp;AI. If&nbsp;you spot an&nbsp;inaccuracy or&nbsp;want to&nbsp;report a&nbsp;bug, please open an&nbsp;**Issue** or&nbsp;**Pull Request** on&nbsp;GitHub in&nbsp;English or&nbsp;Russian.

If&nbsp;you find this project helpful, giving it&nbsp;a&nbsp;star on&nbsp;GitHub helps others discover it&nbsp;⭐

Distributed under the **Mozilla Public License 2.0 (MPL-2.0)**. See [LICENSE](LICENSE) for&nbsp;details.

---

<p align="center">
  Grade your life!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Open Aura LUT Converter →</a></strong>
</p>

---

*This project is&nbsp;not&nbsp;affiliated, associated, authorized, endorsed by, or&nbsp;in&nbsp;any&nbsp;way officially connected with Adobe, Lightroom, Camera&nbsp;Raw, Photoshop, DaVinci&nbsp;Resolve, Capture&nbsp;One, Panasonic, OBS&nbsp;Studio,&nbsp;etc. All&nbsp;product, company names and&nbsp;logos are&nbsp;trademarks™ or&nbsp;registered® trademarks of&nbsp;their respective owners.*
