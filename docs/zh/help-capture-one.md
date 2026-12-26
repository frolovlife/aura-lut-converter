# 从 Capture One 样式与调整创建 LUT

**Capture&nbsp;One** 以其出色的色彩引擎和灵活的色彩编辑器（*Color Editor*）而闻名，但不提供直接导出为 **.CUBE** 的功能。借助 **Hald CLUT**，您可以将 Capture One 中的样式和调色方案完整迁移到独立的 3D&nbsp;LUT 文件中。

> [!NOTE]
> **Aura LUT Converter** 支持直接导入 **.COSTYLEPACK** 样式包以及 **.ICC** / **.ICM** 色彩配置文件。如果您已有现成的样式或配置文件，只需将其拖放到转换器中即可。当您希望直接从正在进行的 Capture One 项目中将手动调色或设置组合转换为 LUT 时，以下指南会非常有用。

> [!IMPORTANT]
> **Capture&nbsp;One 色彩引擎的特性：** 与 Lightroom 类似，Capture One 中的 RAW 文件会使用**相机的输入 ICC 配置文件**和基础色调曲线（*Film Standard*、*Film Extra Shadow* 等），而导入的包含 Hald CLUT 查找表的 PNG 文件则会作为成品 sRGB 图像进行处理。此外，Capture One 会根据当前激活的处理配方（**Proof Profile**）生成预览——因此在开始工作前，务必开启 **sRGB** 配置文件预览。

## 1. 完美迁移的项目（放心使用）

这些工具严格按逐像素方式工作，不分析周围区域，并以最高精度记录到 Hald CLUT 中：
* **White Balance（白平衡）**&nbsp;— *Kelvin* 和 *Tint* 滑块（在 PNG 文件上表现为色彩平衡的线性偏移）。
* **Exposure、Brightness、Saturation（曝光、亮度、饱和度）**&nbsp;— 亮度和饱和度的全局变化。
* **Levels（色阶）**&nbsp;— 包括全局 *RGB* 通道以及各独立通道（*Red*、*Green*、*Blue*）的色阶。
* **Curve（曲线：RGB 和 Luma）**&nbsp;— 既可迁移经典的 *RGB 曲线*（会同时提升饱和度），也可迁移独特的 **Luma 曲线**（仅改变亮度而不产生色相偏移）。
* **Color Editor（色彩编辑器：Basic、Advanced、Skin Tone）**&nbsp;— Capture One 的核心工具：*Hue*、*Saturation*、*Lightness* 偏移以及肤色均匀度调整（*Uniformity*）几乎无损地迁移至 LUT。
* **Color Balance（色彩平衡）**&nbsp;— *Shadow*、*Midtone*、*Highlight* 以及全局 *Master* 的色轮和亮度滑块。
* **Black&nbsp;&amp;&nbsp;White（黑白）**&nbsp;— 单色转换与色彩通道混合器。

## 2. 迁移时会产生畸变的项目（建议替代并归零）

这些工具使用自适应算法，并依赖于输入配置文件：
* **Contrast（对比度）**&nbsp;— 使用取决于基础配置文件的非线性 S 形曲线。
  *替代方法：* 归零为 0，并在 **Curve**（*RGB* 或 *Luma*）中构建对比度。
* **High Dynamic Range（HDR：Highlight、Shadow、White、Black）**&nbsp;— 在 Capture One 中会参考相邻像素进行局部处理。在 LUT 中会变成生硬的曲线并使画面变平。
  *替代方法：* 将全部 4 个滑块归零，并在 **Curve** 或 **Levels** 中柔和弯曲两端。
* **Base Characteristics（基本特性：ICC Profile 和 Curve）**&nbsp;— 在 RAW 画面上，*Film Standard* 曲线已经添加了明显的基础对比度，而在 PNG 查找表上则使用线性 sRGB 配置文件。如果您的样式是为 *Film Standard* 设计的，在将样式应用到 Hald CLUT 后，请在 **Curve** 中添加一条轻微的 S 形曲线。

## 3. 无法迁移或会破坏 LUT 的项目（务必关闭）

空间滤镜和纹理效果在应用到 Hald CLUT 查找表时会产生色彩伪影和噪点：
* **Clarity 和 Structure（清晰度和结构）**&nbsp;— 无论选择哪种模式（*Natural*、*Punch*、*Neutral*、*Classic*），均关闭为 **0**。
* **Dehaze（去朦胧）**&nbsp;— 关闭为 **0**。
* **Sharpening 和 Noise Reduction（锐化和降噪）**&nbsp;— 在 *Details* 工具中全部设为 **0**。
* **Film Grain（电影颗粒）**&nbsp;— 关闭（将 *Impact* 设为 **0**）。
* **Vignetting 和 Lens Correction（暗角和镜头校正）**&nbsp;— 关闭暗角、畸变和色差校正。
* **Layers（带蒙版的图层）**&nbsp;— 删除所有包含蒙版、渐变和亮度蒙版的调整图层。
* **Color Editor 中的选区蒙版**&nbsp;— 导出前请确保已取消勾选 **View Selected Color Range** 选项（否则查找表将以黑白仅高亮所选颜色的状态导出！）。

## 从 Capture One 导出 Hald 的分步流程

1. 在 **Aura LUT Converter** 中生成一张基准测试卡（**Identity Hald CLUT**&nbsp;— 理想选择为 **Level&nbsp;8&nbsp;— 512×512&nbsp;px**，如果制作直播用 LUT 则选择 **OBS CLUT**）。
2. 将文件导入 **Capture&nbsp;One** 目录或会话中，并开启 sRGB 配置文件预览：**View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**。
3. 应用所需的样式或调整，然后将所有禁用工具归零：**Contrast**、**HDR**（*Highlight*、*Shadow*、*White*、*Black*）、**Clarity**、**Structure**、**Dehaze**、**Sharpening**、**Noise Reduction**、**Film Grain**、**Vignetting**，并删除所有带蒙版的图层。
4. 仅使用 **White Balance**、**Exposure**、**Brightness**、**Saturation**、**Levels**、**Curve**、**Color Editor** 和 **Color Balance** 对色彩和对比度进行微调。
5. 配置具有严格参数的导出配方（**Export / Process Recipe**）：
   * **Format：** **PNG** 或 **TIFF**（无压缩或 **ZIP / LZW**）。
   * **Bit Depth：** **16 位**（*16&nbsp;bit*）。
   * **ICC Profile：** **sRGB IEC61966-2.1**。
   * **Scale：** **Fixed&nbsp;— 100%**（输出文件尺寸必须严格保持为 512×512&nbsp;px）。
   * **Adjustments / Sharpening：** **No Output Sharpening**（彻底关闭输出锐化）。
6. 将导出的文件添加到 **转换器** 的 **«批量转换器»**模块中，转换为 **.CUBE**（推荐使用 **33×33×33** 网格）或所需的其他格式。

> [!TIP]
> **导出前便捷微调样式的技巧：** 与 Lightroom 相同，在五颜六色的 Hald CLUT 方格上直接调整样式很不直观。请向 Capture&nbsp;One 中导入一张 **sRGB 下的 16 位 PNG 或 TIFF** 对照照片，开启对比模式（**Before / After**，快捷键 <kbd>Y</kbd>），在该画面上调整曲线和 *Color Editor* 直至与原始 RAW 样式一致，然后通过 **Copy Adjustments**（<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>）和 **Apply Adjustments**（<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>）将设置同步到基准 Hald CLUT 测试卡上即可。
