# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;<b>简体中文</b></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** 是一款专为照片、视频和电影调色中的颜色查找表（LUT）处理而打造的专用工具，面向摄影师、摄像师、修图师、视频剪辑师、调色师、主播及内容创作者设计。

这款独立的 Web 应用程序可生成无损基准（Identity）**Hald&nbsp;CLUT** 模板以便创建您自己的 LUT，并采用四面体 3D 插值算法以极高精度执行 LUT 格式之间的批量转换。内置的交互式“前后对比”（Before&nbsp;/&nbsp;After）查看器可帮助您评估并为每个镜头挑选最合适的 LUT。

**Aura LUT Converter** 完全在您的浏览器本地运行——绝不向任何服务器上传文件，也不依赖任何外部第三方库。

## 核心特性

* **Lightroom 与 Photoshop 预设——适用于任何剪辑软件。** 将您喜爱的调色预设转换为适用于 DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio 及机顶监视器的通用 3D&nbsp;LUT。
* **完全隐私与瞬时速度。** 所有处理均在浏览器本地直接完成。您的原始图像、商业预设和测试帧绝不会离开您的电脑。
* **在您的照片与测试图卡上实时进行 Before&nbsp;/&nbsp;After 检视。** 使用交互式分割帘实时对比调色效果：在标准参考图卡或您自己的照片上检查肤色还原、渐变平滑度以及高光/阴影裁切。
* **智能防护，远离问题 LUT。** 如果某个 LUT 意外烘培进了暗角、胶片颗粒、锐化效果，或者本身只是一个无变化的空基准表，转换器会自动发出警告。
* **批量转换。** 一次性拖入数十个文件，同时转换为多种格式，并下载整理井然的 ZIP 压缩包。
* **高效的键盘工作流。** 直接通过键盘浏览队列中的 LUT、切换测试图卡与照片、开启/关闭预览以及从列表中移除文件。

## 完整功能列表

* **基准参考图（Identity）生成：**
  * 生成支持 **Level&nbsp;4–16** 的无损 16 位 **Hald CLUT** PNG 模板。
  * 生成适用于 OBS Studio 和 XSplit 的无损 16 位 **OBS CLUT** 模板（8×8 平铺布局）。
* **格式导入与解码：**
  * 光栅 **Hald CLUT** 与 **OBS CLUT** 图像：**PNG**（8/16 位，RGB/RGBA）以及 **TIFF**（8/16 位，RGB/RGBA，支持无压缩及 IBM / Macintosh 字节序的 **LZW** 和 **ZIP/Deflate** 压缩）。
  * 文本 3D&nbsp;LUT：**.CUBE**（任意立方网格尺寸及自定义输入信号范围）、**.3DL**（自动识别 8/10/12/16 位色深并支持 shaper 表）以及 **.VLT**（Panasonic VariCam&nbsp;/&nbsp;Lumix）。
  * 文本 1D&nbsp;LUT：**.CUBE**、**.VLT**、**.1DLUT**、**.1DL**、**.ILUT** 和 **.LUT**，自动将曲线扩展为 65³ 3D 立方体。
* **质量控制与诊断：**
  * 校验文件头、位深度、色彩模型（自动排除 CMYK 和灰度图像）、正方形宽高比及受支持的图像分辨率。
  * 自动对 3D 立方体进行诊断，检测空表（Identity）、噪点与颗粒、锐化/微反差光晕以及空间不均匀性（暗角、渐变、蒙版）。
* **批量转换与打包：**
  * 支持拖放（Drag&nbsp;&amp;&nbsp;Drop）或文件选择器批量加载多个文件，并自动过滤重复项。
  * 按级别筛选输入的 Hald 图像，并自动跳过无效转换（将文件转换为完全相同的格式与网格尺寸）。
  * 当输入与输出网格尺寸不同时，对控制点执行四面体 3D 插值以实现最高色彩精度。
  * 自动将批量输出结果打包为单个 ZIP 压缩包；当选择多种输出格式时，自动按格式分类存入子文件夹。
* **导出：**
  * **.CUBE**&nbsp;— 行业标准的 32 位浮点数格式。
  * **.3DL**&nbsp;— 附带 10 位 shaper 表（0–1023）的 12 位整数格式（0–4095）。
  * **.VLT**&nbsp;— 适用于 Panasonic VariCam 和 Lumix 摄像机的 12 位格式（固定 17³ 网格并自动格式化为 8.3 文件名）。
  * **OBS CLUT**&nbsp;— 适用于 OBS Studio 和 XSplit 的无损 16 位 PNG（512×512&nbsp;px，8×8 平铺布局的 64³ 网格）。
* **交互式预览与控制：**
  * 可选择预览色域（**sRGB**&nbsp;/&nbsp;**Display P3**），并自动检测显示器支持能力。
  * 配备可拖动分割帘的实时 Before&nbsp;/&nbsp;After 对比及快速视图模式（分屏视图、仅 LUT、仅原图）。
  * 内置 8 种带详细说明的程序化测试图卡，并支持加载最多 10 张用户照片（带重复检测）。
  * 界面与内置文档完整本地化，支持即时切换。
  * 提供键盘快捷键，用于切换 LUT 队列、删除条目、执行转换、切换测试图卡/照片以及更改预览模式。

## 支持的网格尺寸

* **输入图卡与查找表：** **Hald CLUT Level&nbsp;4–16**（16³–256³）、任意立方尺寸的文本 **3D&nbsp;LUT**，以及 **1D&nbsp;LUT**（256–4,096+ 个点自动扩展为 65³）。
* **输出查找表：** **17³**、**25³**、**32³**、**33³**、**64³**、**65³** 以及 **与源一致（1:1）**。

## 运行应用

强烈建议通过 **GitHub Pages**（**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)**）在线运行本应用（建议添加到浏览器书签），以便始终使用最新版本。

如有需要，您也可以下载仓库并通过任意 HTTP 服务器（例如 Python 或 Node.js 内置服务器）在本地运行应用：

#### 方式 1：Python 3
在项目根目录打开终端并运行：

```bash
python -m http.server 8080
```

#### 方式 2：Node.js
在项目根目录打开终端并运行（无需提前安装，`npx` 会自动启动本地服务器）：

```bash
npx serve -l 8080 .
```

启动后，在现代浏览器（`Chrome`、`Edge`、`Firefox`、`Safari`）中打开 `http://localhost:8080` 即可。

> [!WARNING]
> 由于浏览器对 ES 模块（`type="module"`）的安全限制，直接从磁盘打开 `index.html`（`file://`）将无法正常运行。

---

> [!NOTE]
> 原始界面与文档均使用俄语编写，其余语言版本由 AI 协助翻译。如果您发现翻译不够准确或希望反馈问题，欢迎在 GitHub 上使用英语或俄语提交 **Issue** 或 **Pull Request**。

---

基于 **Mozilla Public License 2.0（MPL-2.0）** 发布。详情请参阅 [LICENSE](LICENSE)。
