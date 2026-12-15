# 从 Lightroom Classic 和 Camera Raw 预设创建 LUT

使用 Hald CLUT 将预设转换为 3D&nbsp;LUT 时关于 Lightroom Classic 各项工具的完整指南。所有设置均根据 LUT 查找表数学运算能够精确还原的程度分为三组。

> [!IMPORTANT]
> **RAW 与 PNG/TIFF 的区别：** Lightroom Classic 和 Adobe Camera Raw 对 **RAW 文件**与光栅图像（**JPEG、PNG、TIFF**）采用不同的色彩引擎数学算法。导入 Hald CLUT 基准查找表（PNG）后，相机配置文件（例如 *Adobe Color*、*Camera Vivid* 或第三方 DCP 配置文件）将不可用，且白平衡会从开尔文（Kelvin）换算为 `-100…+100` 的相对刻度。由于 Lightroom 本身的这些技术特性，许多 RAW 预设无法以 100% 精度自动迁移到 LUT 中，需要在导出前进行轻微的手动微调。

## 1. 完美迁移的项目（放心使用）

这些工具严格按逐像素方式工作——独立更改特定像素点的颜色和亮度，而不受相邻像素影响。它们将以最高精度写入 LUT：
* **White Balance（色温与色调&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint）**&nbsp;— 色彩平衡的线性偏移（需注意开尔文换算，详见下文）。
* **Exposure（曝光度）**&nbsp;— 整体亮度的线性变化。
* **Saturation（饱和度）**&nbsp;— 均匀改变所有颜色的饱和度。
* **Tone Curve（色调曲线）**&nbsp;— 包括全局参数/点曲线（RGB）以及各独立通道曲线（Red、Green、Blue）。*替代阴影和高光滑块的最佳工具。*
* **HSL&nbsp;/ Color Mixer（混色器）**&nbsp;— 所有选项卡：Hue（色相）、Saturation（饱和度）、Luminance（明亮度）。
* **Color Grading（颜色分级&nbsp;/ 分离色调）**&nbsp;— Shadows、Midtones、Highlights 色轮以及 Blending 和 Balance 滑块。
* **Calibration（校准）**&nbsp;— 最底部的所有滑块（Shadows Tint、Red/Green/Blue Primary Hue 和 Saturation）。迁移效果极佳，且对绝大多数作者预设至关重要（请确保已选择最新的处理版本 **Process Version&nbsp;5/6**）。
* **Black&nbsp;&amp;&nbsp;White（黑白混色器）**&nbsp;— 转换为单色并调节黑白模式下各颜色的亮度。

## 2. 迁移时会产生畸变的项目（建议替代并归零）

这些工具使用自适应或非线性算法。写入 LUT 网格后会失去灵活性，并在真实照片上造成色彩失真：
* **Contrast（对比度）**&nbsp;— 使用超出可见动态范围的自适应曲线。
  *替代方法：* 在 **Tone Curve** 中轻微弯曲底部和顶部。
* **Vibrance（鲜艳度）**&nbsp;— 具有肤色保护机制，但在 LUT 中该保护会被简化，导致人脸可能变得过于偏橙。
  *替代方法：* 归零为 0，并在 **HSL** 中提高特定颜色的饱和度。
* **Highlights 和 Shadows（高光和阴影）**&nbsp;— 在 Lightroom 中为局部算法（会参考周围区域亮度以保留细节）。在 LUT 中会变成生硬的曲线并使画面变平。
  *替代方法：* 在 **Tone Curve** 中柔和塑形底部和顶部。
* **Whites 和 Blacks（白色色阶和黑色色阶）**&nbsp;— 通过亮度裁切工作，转换为 LUT 时经常在两端过度拉伸或吞没对比度。
  *替代方法：* 在 **Tone Curve** 中移动端点。
* **Profile（最顶部的相机配置文件）**&nbsp;— 自定义配置文件或相机配置文件（*Camera Standard*、*Vivid* 等）包含隐藏的 LUT 和曲线，无法应用到 PNG Hald CLUT 查找表上。如果预设使用的是中性基础配置文件（**Adobe Standard**&nbsp;/ **Color**）则一切正常；如果使用了相机配置文件，迁移到 PNG 时对比度和色调可能会发生变化。
* **以开尔文为单位的 Temp 和 Tint（RAW 白平衡）**&nbsp;— 如果预设以绝对开尔文值保存白平衡（例如 *As&nbsp;Shot* 或 5500&nbsp;K），应用到 PNG 时 `-100…+100` 刻度上的 **Temp** 滑块偏移效果可能与 RAW 不同。请务必通过肉眼核对 Hald 查找表上的色调冷暖是否与参考照片一致。

## 3. 无法迁移或会破坏 LUT 的项目（务必关闭）

这些工具会分析相邻像素、画面几何结构或叠加纹理。在 Hald 查找表的平滑渐变上会产生数字伪影和杂色斑块：
* **Texture（纹理）**&nbsp;— 局部微反差（归零为 **0**）。
* **Clarity（清晰度）**&nbsp;— 中间调局部对比度（归零为 **0**）。
* **Dehaze（去朦胧）**&nbsp;— 深度与对比度的空间分析（归零为 **0**）。
* **Sharpening（锐化）和 Noise Reduction（减少杂色）**&nbsp;— 在 Detail 选项卡中全部归零为 **0**。
* **Vignetting（暗角）**&nbsp;— 在 Lens Corrections 和 Effects 选项卡中归零为 **0**。
* **Grain（颗粒）**&nbsp;— 会在 Hald 查找表上添加随机噪点，进而在 LUT 中变成损坏像素（归零为 **0**）。
* **Lens Corrections**（镜头畸变和色差校正）&nbsp;— 取消勾选所有复选框。
* **蒙版（Masks）**&nbsp;— 渐变、画笔、径向滤镜，尤其是 **AI 蒙版**（选择天空、主体、人物）—— 在将设置复制到 Hald 之前务必全部删除。

## 从 Lightroom Classic 快速导出 Hald 的流程

1. 将 **Aura LUT Converter** 中生成的所需尺寸的 **Hald CLUT**（或 **OBS CLUT**）基准测试卡导入 **Lightroom Classic**。
2. 在 **Develop**（修改照片）模块中，确保 **Basic&nbsp;→ Profile** 下已选择基础配置文件 **Adobe Standard**（或 **Color**）。
3. 应用所需预设，然后将所有空间与自适应调整归零：**Contrast**、**Vibrance**、**Highlights**、**Shadows**、**Whites**、**Blacks**、**Texture**、**Clarity**、**Dehaze**、**Vignetting**、**Grain**，并删除所有局部蒙版和 AI 蒙版。
4. 仅使用 **White Balance**、**Exposure**、**Saturation**、**Tone Curve**、**HSL&nbsp;/ Color Mixer**、**Color Grading**、**Calibration** 和 **Black&nbsp;&amp;&nbsp;White** 对色彩和对比度进行微调。
5. 打开导出窗口（**File&nbsp;→ Export**）并核对 4 项必填参数：
   * **File Settings&nbsp;→ Image Format：** 严格选择 **PNG** 或 **TIFF**（无压缩或 **LZW&nbsp;/ ZIP** 压缩）。
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth：** 严格选择 **sRGB** 和 **16&nbsp;bits/component**。
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit：** **关闭**（必须取消勾选该复选框，以保留测试卡的精确分辨率，例如 512×512&nbsp;px）。
   * **Output Sharpening&nbsp;→ Sharpen For：** **关闭**（取消勾选输出锐化复选框）。
6. 将获得的文件放入 **Aura LUT Converter** 中转换为 **.CUBE**（或您所需的其他格式）。

> [!TIP]
> **精准微调色彩的实用技巧：** 人眼无法像数学算法那样在五颜六色的 Hald CLUT 方格上直观判断色彩。因此，将一张普通对照照片以**光栅图像（sRGB 下的 16 位 PNG 或 TIFF）**而非 RAW 格式导入 Lightroom，在该照片上匹配并微调预设会方便得多。此类光栅图像会经过与 Hald CLUT 查找表完全相同的色彩引擎处理：开启参考对比视图（**Reference View**，快捷键 <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>），在对照 PNG/TIFF 上调整曲线和色调直至与原始 RAW 预设完全一致，然后只需将调好的设置复制（Windows 下按 <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>，macOS 下按 <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>）到基准 Hald CLUT 测试卡上即可。
