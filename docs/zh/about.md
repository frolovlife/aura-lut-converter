<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** 是一款用于处理照片、视频和电影素材调色（Color Grading）中使用的颜色查找表（LUT）的应用程序。专为摄影师、摄像师、修图师、剪辑师、调色师、主播及内容创作者打造。

这款独立的 Web 应用程序可以生成用于创建自定义 LUT 的 Identity Hald CLUT 基准测试卡，并采用四面体（Tetrahedral）3D 插值算法在不同格式之间高精度批量转换 LUT 文件。内置的交互式前 / 后（Before / After）对比预览器可帮助您为每个项目挑选最合适的 LUT。

**Aura LUT Converter** 完全在您的浏览器本地运行，无需将文件上传到任何服务器，也不依赖任何外部组件。

## 核心功能

* **在任何视频剪辑软件中使用 Lightroom 和 Photoshop 预设。** 将您喜爱的调色预设转换为适用于 DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio 以及机顶监视器的通用 3D&nbsp;LUT。
* **完全隐私保护与极速处理。** 所有文件均直接在您的浏览器中处理。原始素材、商业预设和测试帧绝不会离开您的电脑。
* **在您的照片和测试卡上进行实时前 / 后对比检查。** 使用滑块实时评估 LUT 的实际表现：在诊断测试卡或您自己的照片上检查肤色还原、渐变平滑度以及暗部和高光裁切情况。
* **智能防护异常 LUT。** 如果暗角、电影颗粒或锐化效果意外混入 LUT，或者查找表为空（恒等表），转换器会自动发出警告。
* **批量转换。** 一次性拖入数十个文件，同时转换为多种格式，并打包下载结构清晰的 ZIP 压缩包。
* **全键盘快捷操作。** 使用快捷键快速浏览已加载的 LUT、切换测试卡和照片、开启或关闭预览以及从队列中移除多余文件。

## 完整功能列表

* **基准测试卡生成（Identity Hald CLUT）：**
  * 适用于 **Level&nbsp;4–16** 的无损 16 位 **Hald CLUT** PNG 测试卡。
  * 适用于 OBS Studio 和 XSplit 的 16 位 **OBS CLUT** 基准测试卡（8×8 平铺布局）。
* **格式导入与解码：**
  * 光栅 **Hald CLUT** 和 **OBS CLUT** 测试卡：**PNG**（8/16 位，RGB/RGBA）以及 **TIFF**（8/16 位，RGB/RGBA，无压缩或采用 IBM 与 Macintosh 字节序的 **LZW** 和 **ZIP/Deflate** 压缩）。
  * 文本型 3D&nbsp;LUT：**.CUBE**（任意立方网格尺寸及自定义信号/输入范围）、**.3DL**（自动检测 8/10/12/16 位深度并支持 shaper 查找表）以及 **.VLT**（Panasonic VariCam&nbsp;/ Lumix）。
  * 文本型 1D&nbsp;LUT：自动将曲线扩展为完整 65³ 3D 立方体的 **.CUBE**、**.VLT**、**.1DLUT**、**.1DL**、**.ILUT**、**.LUT**。
* **质量控制与诊断：**
  * 校验文件头、位深度、色彩模式（拒绝 CMYK 和灰度图）、正方形长宽比以及受支持的分辨率。
  * 自动分析 3D 立方体是否存在空表（恒等表）、噪点/颗粒、锐化/微反差以及空间不均匀性（暗角、渐变、蒙版）。
* **批量转换与打包：**
  * 通过拖放或文件选择对话框批量加载，并自动过滤重复文件。
  * 按输入 Hald 级别过滤，并自动跳过冗余转换（将文件转换为完全相同的格式和网格尺寸时）。
  * 采用节点四面体（Tetrahedral）3D 插值（当输入和输出网格尺寸不同时），实现最高色彩还原精度。
  * 将转换后的文件打包为单个 ZIP 压缩包，选择多种输出格式时自动按子文件夹分类整理。
* **导出：**
  * **.CUBE**&nbsp;— 具有 32 位浮点精度的行业标准格式。
  * **.3DL**&nbsp;— 带 10 位 shaper 表（0–1023）的 12 位格式（0–4095）。
  * **.VLT**&nbsp;— 适用于 Panasonic VariCam 和 Lumix 相机的 12 位格式（固定 17³ 网格并自动将文件名规范化为 8.3 标准）。
  * **OBS CLUT**&nbsp;— 无损 16 位光栅 PNG（512×512&nbsp;px，8×8 平铺布局的 64³ 网格）。
* **交互式预览与控制：**
  * 预览色域选择（**sRGB**&nbsp;/ **Display P3**），自动检测显示器支持情况。
  * 实时前 / 后对比滑块与即时模式切换（分屏视图、仅 LUT、仅原图）。
  * 8 张内置说明的程序化诊断测试卡，并支持最多 10 张自定义照片（带重复检测）。
  * 界面与内置文档的完整本地化，支持即时切换语言。
  * 键盘导航：切换队列中的 LUT、移除条目、启动转换、切换测试卡和照片以及控制显示模式。

## 支持的网格尺寸

* **输入测试卡与查找表：** **Hald CLUT Level&nbsp;4–16**（16³–256³）、任意立方尺寸的文本型 **3D&nbsp;LUT** 以及 **1D&nbsp;LUT**（256–4,096+ 个采样点，自动扩展至 65³）。
* **输出查找表：** **17³**、**25³**、**32³**、**33³**、**64³**、**65³** 以及 **与源文件一致（1:1）**。详细规格和选择建议请参阅 [LUT 格式与网格尺寸参考指南](help-formats.md)。

## 关于作者

**Aura LUT Converter** 由俄罗斯摄影师、修图师及内容创作者 **Alexey Frolov** 创建。该项目的诞生源于即便在商业软件中，也缺乏一款同时兼顾轻量、高速且可靠的 LUT 查找表转换与检测工具。

项目代码仓库托管于 [GitHub](https://github.com/frolovlife/aura-lut-converter)。

> [!NOTE]
> 原始界面和文档均使用俄语编写。其他语言版本在 AI 辅助下翻译完成。如果您发现任何不准确之处或希望报告错误，欢迎在 GitHub 上使用英语或俄语提交 **Issue** 或 **Pull Request**。

---

![Version](https://img.shields.io/badge/version-{{VERSION}}-blue) ![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
