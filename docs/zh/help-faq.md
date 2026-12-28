# 常见问题解答（FAQ）

<details>
<summary>我的照片和 LUT 文件会上传到任何服务器吗？</summary>

不会。所有处理、查找表生成、可视化监视器渲染以及 ZIP 压缩包打包均完全在您浏览器的内存（RAM）中完成。您的文件和原创预设绝不会离开您的电脑。
</details>

<details>
<summary>应该选择哪个 Hald CLUT 级别和输出 LUT 尺寸？</summary>

对于绝大多数照片和视频处理任务，最佳选择是生成 **Level&nbsp;8（512×512&nbsp;px）** 基准测试卡，并在转换时选择 **33×33×33** 网格。如果您在电影项目中处理平滑的天空渐变或对数（Log）素材，请使用 **Level&nbsp;12** 或 **Level&nbsp;16** 以及 **65×65×65** 输出网格。
</details>

<details>
<summary>为什么 Hald CLUT 必须使用 16 位 PNG，而不是普通的 8 位 PNG 或 JPEG？</summary>

8 位图像每个通道仅存储 256 个亮度级别——在生成高密度 LUT（**Level&nbsp;8** 及以上）时信息量远远不够，会导致天空和肤色的平滑过渡区域出现明显的色阶断层（Banding）。同时严禁将 Hald CLUT 保存为 **JPEG** 格式，因为有损压缩会破坏精确的像素值并损毁颜色立方体。请务必仅使用**无损 16 位 PNG 或 TIFF 格式**。
</details>

<details>
<summary>为什么加载 Hald CLUT 时会出现暗角、噪点或锐化警告？</summary>

3D&nbsp;LUT 仅存储全局颜色变换（「输入什么颜色&nbsp;→ 输出什么颜色」），在物理上无法还原局部效果——如暗角、电影颗粒、锐化、Texture、Clarity 或 Dehaze。如果在导出 Hald 查找表之前未在 Lightroom、Camera Raw 或 Capture One 中关闭这些滑块，它们就会变成随机的色斑和伪影。转换器会在开始工作前向您发出预警。
</details>

<details>
<summary>为什么缺陷检测有时会出现误判？</summary>

在大幅更改网格密度重新保存现有的 **.CUBE** 或 **.3DL** 文件时（例如从 **17³** 转换为 **65³**），或者在使用对比度极高的艺术曲线时，数学插值在算法看来可能类似于微反差或颗粒感。尽管如此，该检测在绝大多数情况下都非常准确，且算法也在持续优化中。
</details>

<details>
<summary>为什么我的 .VLT 文件被重命名为 8 个字符的短文件名并设为 17³ 网格？</summary>

紧凑的 **17³** 立方体尺寸和符合 **8.3** 标准的短文件名（不含空格的最多 8 个拉丁字符）是早期 **Panasonic VariCam 和 Lumix** 系列摄影机的技术规范要求，这些机型至今仍在拍摄现场广泛使用。为确保这些相机的固件能够无障碍识别存储卡中的文件，转换器会自动将文件名和网格密度适配为该标准。
</details>

<details>
<summary>为什么部分文件会以“重复”状态被跳过？</summary>

如果输入文件已经与所选的输出格式和网格尺寸完全一致（例如将 **.CUBE 33³** 转换为 **.CUBE 33³**），转换器会以 **“重复”** 状态跳过该文件，避免无意义地覆盖相同文件。如果您需要将其另存为其他格式或更改立方体密度，请选择对应的格式或网格尺寸。
</details>

<details>
<summary>为什么可视化监视器中的色彩可能与我的视频剪辑软件或播放器略有差异？</summary>

显示效果受显示器色域（**sRGB** 或 **Display P3** —— 可在[设置](help-settings.md)中切换）以及原始素材色彩空间（**Rec.709** 与 **Log / HLG / PQ**）的影响。可视化监视器直接在所选色域空间内应用 LUT，不包含隐藏的系统伽马偏移或剪辑软件的额外色彩管理设置。
</details>

<details>
<summary>既然 OBS Studio 已经支持 .CUBE，为什么还需要 OBS CLUT 格式？</summary>

**OBS CLUT** 格式是专为 OBS Studio 打造的原生纹理（**512×512&nbsp;px**，64³ 网格），可直接加载至显存，无需解析文本坐标和重新计算网格。在实际使用中它能带来三大优势：
1. **瞬时启动与场景切换**，即使画面来源上同时启用了多个复杂 LUT 也不会出现微卡顿。
2. **更高的查找表密度（64³）**，相比标准 **.CUBE**（33³）能消除平滑背景渐变或主播灯光中的色阶断层。
3. **更低的实时 GPU 负载：** PNG/RGBA 格式的原生 2D 纹理可直接由 OBS 着色器通过硬件双线性过滤读取，这在低配置电脑和集成显卡笔记本上尤为明显。
</details>

<details>
<summary>可以将 Lightroom 或 Photoshop 中的预设转换为适用于 OBS Studio 的格式吗？</summary>

完全可以，而且无需二次转换：在生成器中直接选择 **OBS CLUT（512×512&nbsp;px）** 基准测试卡，在 Lightroom 或 Photoshop 中对其应用您的预设并导出为 16 位 PNG——生成的文件即可直接用于 OBS Studio 的 «应用 LUT» 滤镜。关于正确迁移预设的更多详情，请参阅 [Lightroom](help-lightroom.md) 和 [Photoshop](help-photoshop.md) 指南文章。
</details>

<details>
<summary>为什么我的 1D&nbsp;LUT 会被转换为 3D 立方体？</summary>

为了让您能够在各类软件、相机和直播播放器中使用 1D 曲线，且不损失丝毫色调过渡的平滑度，转换器会自动将 1D 查找表展开为完整的 3D 立方体。选择具体的输出网格尺寸时，1D 曲线会直接展开为该尺寸；在 **“匹配源（1:1）”** 模式下，则使用 **65³** 高密度网格。
</details>
