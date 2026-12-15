# 从 Adobe Photoshop 调整图层创建 LUT

许多专业人士会在 Adobe Photoshop 中搭建调色流程以加快照片或视频的处理速度，并使用内置工具（**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**）将结果导出为 **.CUBE**。然而，Photoshop 常常与自家工具「水土不服」：内置导出功能经常会忽略复杂的混合模式、嵌套图层组或重复图层，导致保存出的 LUT 出现错误甚至完全空白。

> [!TIP]
> **为什么通过 Hald CLUT 制作比 Photoshop 内置导出更可靠：** 内置导出仅尝试从数学上「重新计算」位于 *Background* 背景图层之上的基础调整图层。而 **Hald CLUT** 方法的工作方式完全不同：Photoshop 会以 16 位色深将整个图层堆栈、混合模式和不透明度忠实渲染到查找表的像素上，从而使最终生成的 LUT 一比一地还原画面调色效果。

## 1. 完美迁移的项目（放心使用）

所有按逐像素方式改变颜色和亮度的调整图层与填充图层，均可无损记录到 Hald CLUT 中：
* **Curves（曲线）和 Levels（色阶）**&nbsp;— 全局亮度曲线以及各独立通道（Red、Green、Blue）的调整。
* **Selective Color（可选颜色）**&nbsp;— 针对特定颜色范围及中性色调的精细微调。
* **Color Balance（色彩平衡）**&nbsp;— 阴影、中间调和高光的独立平衡调节。
* **Hue/Saturation（色相/饱和度）和 Vibrance（自然饱和度）**&nbsp;— 与 Lightroom 不同，此处 *Vibrance* 会直接渲染进像素中，迁移时不会出现意外偏差。
* **Channel Mixer（通道混合器）和 Black&nbsp;&amp;&nbsp;White（黑白）**&nbsp;— 通道交叉混合与单色转换。
* **Gradient Map（渐变映射）、Photo Filter（照片滤镜）、Color Lookup（颜色查找）**&nbsp;— 包括将多个现成 LUT 合并为一个。
* **Solid Color（纯色）及带混合模式的图层**&nbsp;— 在 *Soft Light*、*Overlay*、*Multiply*、*Screen*、*Color*、*Luminosity* 模式下具有任意不透明度（*Opacity* 和 *Fill*）的填充与调色图层。

## 2. 导出前必须关闭的项目

与任何 3D&nbsp;LUT 一样，依赖像素坐标或周围像素的空间效果在写入查找表后会变成伪影：
* **图层蒙版（Layer Masks）**&nbsp;— 调整图层上的渐变蒙版、径向蒙版或画笔蒙版（请删除它们，或按住 <kbd>Shift</kbd>&nbsp;+ 点击蒙版缩略图将其临时停用）。
* **智能滤镜、模糊、锐化与杂色**&nbsp;— 包含纹理、颗粒或暗角的 *Gaussian Blur*、*High Pass*、*Unsharp Mask*、*Add Noise*、*Camera Raw Filter*。
* **暗角与光晕**&nbsp;— 画面边缘的径向渐变及发光光晕。

## 通过 Hald CLUT 创建 LUT 的分步流程

1. 在 **Aura LUT Converter** 中生成一张基准测试卡（**Identity Hald CLUT**&nbsp;— 绝大多数任务使用 **Level&nbsp;8&nbsp;— 512×512&nbsp;px** 即可达到最佳效果）。
2. 在 **Adobe Photoshop** 中打开生成的 PNG 文件，并确保文档处于 **16 位**模式和 sRGB 配置文件下：
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel**（**16&nbsp;Bits/Channel** 旁必须有勾选标记）。
   * 文档色彩配置文件&nbsp;— **sRGB IEC61966-2.1**。
3. 将工作项目中的调整图层文件夹或图层组拖放到 Hald CLUT 图层上方（或者在预先关闭 *Texture*、*Clarity*、*Dehaze*、*Sharpening*、*Noise Reduction*、*Vignetting* 和 *Grain* 后，对 Hald 图层副本应用 **Camera Raw Filter**）。
4. 确保图层上没有任何蒙版或空间效果，且图像没有边框也未被缩放（画布尺寸必须严格保持为 512×512&nbsp;px）。
5. 通过 **File&nbsp;→ Save a&nbsp;Copy**（或 **File&nbsp;→ Export&nbsp;→ Export As**）无损保存结果：
   * 格式：**PNG（16 位）** 或 **TIFF（16 位，无压缩或 LZW&nbsp;/ ZIP）**。
   * 若使用 *Export As*：如果配置文件已是 sRGB，请取消勾选 **Convert to&nbsp;sRGB**，并将缩放比例严格保持为 **100%**。
6. 将保存的文件加载到 **Aura LUT Converter** 中，转换为 **.CUBE**（推荐使用 **33×33×33** 网格）或任何所需的其他格式。

> [!WARNING]
> **切勿使用 Save for Web (Legacy)：** 旧版 *Save for Web* 导出会强制将色深降至 **8 位**，这可能导致最终 LUT 的平滑渐变出现色阶断层。请始终通过 **File&nbsp;→ Save a&nbsp;Copy** 将 Hald CLUT 保存为 **16 位** PNG 或 TIFF。
