# 从零开始创建您自己的 LUT

使用 **Aura LUT Converter**，即使照片编辑器或图形软件本身不支持导出 LUT，您也可以将其中制作的调色方案转换为通用的 3D&nbsp;LUT 文件。只需确保编辑器支持 sRGB 色彩空间下的无损 16 位图像即可（例如 Photoshop、Lightroom Classic、Capture One、Affinity Photo、GIMP 等）。

## 工作原理

**Hald CLUT** 的原理非常简单：程序会生成一张包含数百万种色调的正方形基准图像。您在编辑器中对该图像应用调色，然后 **Aura LUT Converter** 会读取每种颜色的变化方式，并将此变换保存为 3D&nbsp;LUT 文件。

## 分步操作指南

1. **生成 Hald CLUT 基准测试卡。**
   在 **Identity Hald CLUT 生成器**模块中选择所需的精度级别，然后点击 **«生成并保存 PNG»**：
   * **Level&nbsp;8（64³ / 512×512&nbsp;px）**&nbsp;— 适合绝大多数照片和视频任务的最佳标准。
   * **Level&nbsp;12（144³ / 1728×1728&nbsp;px）**&nbsp;— 适用于平滑渐变和电影素材（Log）的更高精度选项。
   * **OBS CLUT（64³ / 512×512&nbsp;px）**&nbsp;— 如果您要为 OBS Studio 或 XSplit 创建 LUT，请使用此专用平铺基准测试卡。
2. **在基准测试卡上应用您的调色。**
   在编辑器中打开下载的 PNG 文件，应用所需的色彩和对比度调整。
   * 仅使用全局调整工具（曲线、色彩平衡、HSL、饱和度、校准）。
   * 务必关闭暗角、电影颗粒、锐化、降噪以及局部蒙版。
   * 各软件详细指南：[Lightroom Classic](help-lightroom.md)、[Photoshop](help-photoshop.md)、[Capture&nbsp;One](help-capture-one.md) 和 [Affinity&nbsp;Photo](help-affinity.md)。
3. **无损保存处理后的文件。**
   在 **sRGB** 色彩空间下，严格将图像导出为 **PNG（16 位）** 或 **TIFF（16 位，无压缩或 LZW&nbsp;/ ZIP）**，且不要更改分辨率。
4. **将文件转换为所需的 LUT 格式。**
   将保存的 PNG/TIFF 文件拖入**批量转换器**，选择输出格式（例如 **.CUBE**）和网格尺寸（大多数软件和相机适用 **33×33×33**），然后点击 **«转换并保存»**。

> [!TIP]
> 将处理后的 Hald CLUT 测试卡加载到转换器队列后，立即在列表中点击它，即可在保存前通过 **LUT 预览**在测试卡或您自己的照片上检查实际效果。
