# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> <b>简体中文</b> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**3D/1D LUT 批量转换器、可视化 LUT 浏览器以及基准（Identity）Hald CLUT 生成器。**

一款面向摄影师、摄像师、修图师、调色师和主播的免费独立 Web 应用。完全在您的浏览器中本地运行——无需向服务器上传文件，无需注册，也无任何外部依赖。

## 核心功能

* **批量转换与基准图生成。** 采用四面体 3D 插值算法，在 `.CUBE`、`.3DL`、`.CSP`、`.VLT`、`.XMP`（配置文件）、`.ICC`、`.COSTYLEPACK` 和 `OBS CLUT` 等格式之间批量互转数十个 LUT，并将结果自动打包为结构清晰的 ZIP 压缩包。支持生成无损 16 位 **Hald CLUT**（Levels 4–16）和 **OBS CLUT** 模板，方便从零创建专属调色表。
* **照片编辑器预设与样式——一键适配任意视频剪辑软件。** 将 Lightroom、Camera Raw、Capture One、Photoshop 或 Affinity Photo 的调色效果转换为适用于 DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio 及机顶监视器的通用 3D LUT；反之，也可将现有 LUT 封装为 `.XMP` 创意配置文件或 `.COSTYLEPACK` 样式包。
* **全功能 LUT 集合浏览器。** 将包含数十个查找表的整个文件夹或压缩包拖入队列，在大型可视化监视器上使用方向键快速切换预览。支持前后分屏对比、9 种专业校准测试卡或个人照片效果评估、LUT 强度调节（`0–100%`）以及对比快照保存。
* **智能防错与质量检测。** 转换器会自动检测每个文件是否存在空表（Identity）、噪点与颗粒、锐化伪影、曲线断层以及暗角等空间不均匀现象。
* **彻底的隐私保护与极速响应。** 所有文件均在浏览器内存中本地解码与处理。您的原始素材、商业预设和测试照片绝不会离开您的电脑。
* **灵活配置与 20 种界面语言。** 支持 **sRGB** 和 **Display P3** 色彩空间，可选在浏览器中本地保存设置与上传的照片，并内置分步操作指南。

## 格式支持

* **支持所有主流开放的 3D LUT 和 1D LUT 格式。** 可读取并转换常见的文本与二进制 3D 及 1D 查找表格式（包括 `.CUBE`、`.3DL`、`.CSP`、`.VLT`、`.ICC`、`.COSTYLEPACK`、`Hald CLUT`、`OBS CLUT` 以及多种 1D 格式）。
* **`.XMP` 文件。** 支持导入和导出内嵌 3D 查找表的 Adobe Lightroom 与 Camera Raw 创意配置文件。**不直接支持**仅包含滑块参数（曝光、色调曲线、颜色滑块等）的常规显影预设。如需将此类预设转换为 LUT，请将其应用于基准 **Hald CLUT** 图像，再将导出的图像载入转换器（应用内置有详细图文教程）。

## 运行方式

强烈建议通过 **GitHub Pages** 在线访问 **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)**（建议添加到浏览器书签），以便始终使用包含最新更新与功能的版本。

如需本地运行（本地模式下版本更新检查将不可用），无需构建或安装任何依赖——只需在项目根目录启动任意静态 HTTP 服务器即可：

#### 方式 1：Python 3
在项目根目录打开终端并运行：

```bash
python -m http.server 8080
```

#### 方式 2：Node.js
在项目根目录打开终端并运行（无需提前安装包，`npx` 会自动启动本地服务器）：

```bash
npx serve -l 8080 .
```

启动后，在现代浏览器（`Chrome`、`Edge`、`Firefox`、`Safari`）中打开 `http://localhost:8080`。推荐使用基于 Chromium 的浏览器以获得文件夹拖拽支持和最佳 Canvas 性能。

> [!WARNING]
> 由于浏览器对 ES 模块（`type="module"`）的安全限制，直接从磁盘双击打开 `index.html`（`file:///`）将无法运行。

## 快捷键

将鼠标悬停在应用顶栏的 **“快捷键”** 按钮上，即可查看适配您操作系统（Windows/Linux 或 macOS）的完整快捷键速查表。常用快捷键：

| 快捷键 | 功能说明 |
| :--- | :--- |
| `↑` / `↓` | 切换队列中的上一个 / 下一个 LUT |
| `Delete` / `Backspace` | 从队列中移除所选文件 |
| `Ctrl/Cmd + A` | 全选队列中的所有文件 |
| `Ctrl/Cmd + Enter` | 开始批量转换 |
| `←` / `→` | 切换上一张 / 下一张测试图或照片 |
| `1` / `2` / `3` | 监视器模式：分屏对比 / 仅 LUT / 原图 |
| `0` | 开启 / 关闭可视化监视器 |
| `Ctrl/Cmd + S` | 保存当前快照 |
| `Ctrl/Cmd + Shift + S` | 以另一格式保存快照 |
| `H` 或 `?` | 打开内置帮助 |
| `Esc` | 关闭当前窗口或菜单 |

## 项目结构

```text
┌── index.html                  # 界面骨架
├── assets/                     # 样式、图标与本地字体
├── js/
│   ├── app.js                  # 初始化与模块协调
│   ├── core/                   # 核心引擎组件
│   ├── codecs/                 # 格式解析器与生成器
│   └── ui/                     # UI 组件与模态窗口
├── locales/                    # 多语言词典（20 种语言）
└── docs/                       # 内置帮助文档与更新日志
```

---

> [!NOTE]
> 原始界面与文档均使用俄语编写，其余语言版本借助 AI 翻译生成。如果您发现翻译不准确或希望反馈问题，欢迎在 GitHub 上使用英语或俄语提交 **Issue** 或 **Pull Request**。

如果这个项目对您有所帮助，欢迎在 GitHub 上点亮 Star，让更多人发现它 ⭐

本项目基于自由开源协议 **Mozilla Public License 2.0 (MPL-2.0)** 发布。详情请参阅 [LICENSE](LICENSE) 文件。

---

<p align="center">
  为你的生活调色！<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">打开 Aura LUT Converter →</a></strong>
</p>

---

*本项目与 Adobe、Lightroom、Camera Raw、Photoshop、DaVinci Resolve、Capture One、Panasonic、OBS Studio 等公司或产品无任何隶属、关联、授权、认可或官方合作关系。所有产品名称、公司名称及徽标均为其各自所有者的商标™或注册商标®。*
