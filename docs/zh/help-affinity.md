# 从 Affinity Photo 调整图层创建 LUT

**Affinity Photo** 提供了非常实用的调整图层（*Adjustment Layers*）集合，但缺乏将调整堆栈直接导出为 **.CUBE** 或 **.3DL** 的内置功能（*Infer LUT* 功能仅根据两张照片估算色彩，无法控制网格尺寸）。借助 **Hald CLUT**，您可以将 Affinity Photo 中的任何调色方案无损保存为完整的 3D&nbsp;LUT 文件。

## 1. 完美迁移的项目（放心使用）

所有按逐像素方式改变颜色和亮度的调整图层（**Adjustment Layers**）与填充图层，均可无畸变地记录到 Hald CLUT 中：
* **Curves（曲线）和 Levels（色阶）**&nbsp;— 全局亮度曲线（*Master*）以及各独立通道（*Red*、*Green*、*Blue*）的调整。
* **Selective Color（可选颜色）**&nbsp;— 针对特定颜色范围及中性色调的精细微调。
* **Color Balance（色彩平衡）**&nbsp;— 阴影、中间调和高光的独立平衡调节。
* **HSL（色相&nbsp;/ 饱和度&nbsp;/ 明度）和 Vibrance（自然饱和度）**&nbsp;— 全局与分色域饱和度校正。
* **Channel Mixer（通道混合器）和 Black&nbsp;&amp;&nbsp;White（黑白）**&nbsp;— 通道交叉混合与单色转换。
* **Gradient Map（渐变映射）、Photo Filter（照片滤镜）、Recolour 与 LUT**&nbsp;— 包括将多个现成 LUT 合并为一个。
* **Fill Layer（填充图层）及混合模式**&nbsp;— 在 *Soft Light*、*Overlay*、*Multiply*、*Screen*、*Color*、*Luminosity* 模式下具有任意不透明度（*Opacity*）的调色图层。

## 2. 导出前必须关闭的项目

与其他编辑器一样，依赖像素坐标的空间效果和蒙版会在查找表上引发伪影：
* **图层蒙版（Masks）**&nbsp;— 调整图层自带的蒙版以及独立的蒙版图层（请删除它们或在 *Layers* 面板中取消勾选可见性）。
* **实时滤镜（Live Filter Layers）**&nbsp;— *Clarity*、*Unsharp Mask*、*High Pass*、*Gaussian Blur*、*Add Noise*、*Denoise*、*Vignette*（请彻底关闭或删除）。
* **图层效果（Layer Effects / FX）**&nbsp;— 发光、渐变叠加（*Gradient Overlay*）及描边。

## 通过 Hald CLUT 创建 LUT 的分步流程

1. 在 **Aura LUT Converter** 中生成一张基准测试卡（**Identity Hald CLUT**&nbsp;— 理想选择为 **Level&nbsp;8&nbsp;— 512×512&nbsp;px** 或 **OBS CLUT**）。
2. 在 **Affinity Photo** 中打开下载的 PNG 文件，并通过 **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile** 检查文档的色深与配置文件：
   * **Color Format：** **RGB/16**（每通道 16 位）。
   * **Color Profile：** **sRGB IEC61966-2.1**。
3. 将工作文档中的调整图层组复制到 Hald CLUT 图层上方（或者在预先关闭 *Clarity*、*Detail Refinement*、*Noise Reduction*、*Lens Correction* 和 *Post-Crop Vignette* 后，在 **Develop Persona** 模块中进行调色）。
4. 确保所有蒙版和实时滤镜均已关闭，且画布尺寸保持不变（512×512&nbsp;px）。
5. 打开导出窗口（**File&nbsp;→ Export**）并设置参数：
   * **格式：** **PNG** 或 **TIFF**。
   * **Pixel Format：** **Use document format** 或明确选择 **RGB 16-bit**（16 位）。
   * **Size：** 保持原始尺寸（512×512&nbsp;px）不进行缩放。
   * **ICC Profile：** **Use document profile**（*sRGB IEC61966-2.1*）。
6. 将保存的文件加载到 **Aura LUT Converter** 的 **«批量转换器»**模块中，转换为 **.CUBE**（推荐使用 **33×33×33** 网格）或所需的格式。

> [!TIP]
> 如果您在 **Affinity Photo** 中专门为将来的 LUT 从零开始调色，非常建议在文档底部放置两个图层：一张测试照片和 **Hald CLUT** 查找表，然后在它们上方添加一个共用的调整图层组。看着照片调整好色彩后，在导出前只需隐藏照片图层，即可仅保留处理后的 **Hald CLUT**。
