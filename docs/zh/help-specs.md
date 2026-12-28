# 技术规格与格式参考

详细介绍 **Aura LUT Converter** 的功能特性、支持的文件格式以及 3D 网格密度选择建议。

## 技术规格

* **基准图生成（Identity CLUT）：**
  * 适用于 **Level 4–16**（16³ 至 256³ 网格）的无损 16 位光栅 **Hald CLUT** 查找表（**PNG**）。
  * 适用于 OBS Studio 和 XSplit 的 16 位 **OBS CLUT** 基准图（512×512 px，8×8 平铺布局的 64³ 网格）。
* **导入与格式解码：**
  * **Hald CLUT 与 OBS CLUT 光栅表：** **PNG**（8/16 位，RGB/RGBA）和 **TIFF**（8/16 位，RGB/RGBA，无压缩或采用 IBM 与 Macintosh 字节序的 **LZW** 和 **ZIP/Deflate** 压缩）。
  * **文本与 XML 3D LUT：** **.CUBE**（任意立方体尺寸以及包含扩展范围在内的 DOMAIN_MIN / DOMAIN_MAX 范围）、**.3DL**（自动识别 8/10/12/16 位色深，支持输入 shaper 表）、**.CSP**（支持 1D pre-LUT 曲线的 CineSpace）、**.VLT**（Panasonic VariCam / Lumix）、**.LOOK**（内含 3D 表的 Iridas / SpeedGrade XML）以及 **.XMP**（仅限 Adobe Lightroom 和 Camera Raw 配置文件中内嵌的 3D LUT）。
  * **色彩配置文件与样式包：** **.ICC** / **.ICM**（带有 A2B0/B2A0 / mft1/mft2/mAB/mBA 标签的设备色彩配置文件）和 **.COSTYLEPACK**（内嵌 **.ICC** 和 **.COSTYLE** 文件的 Capture One 样式包，支持自动解包提取其中的所有查找表）。
  * **文本 1D LUT：** **.CUBE**、**.CSP**、**.VLT**、**.1DLUT**、**.1DL**、**.ILUT**、**.LUT**、**.CMS**、**.ALUT**、**.TXT**、**.DAT**，导出时将 1D 曲线直接展开为目标 3D 网格（在 **“匹配源（1:1）”** 模式下展开为 **65³**）。
  * **压缩包与文件夹：** 拖拽时自动递归读取文件夹，以及解压 **ZIP** 压缩包并自动过滤重复项。
  * **极低内存占用的流式管线：** 1D 查找表在队列中以原始曲线形式保存，导出时逐个文件展开为 3D 网格；大型 3D 查找表（超过 65³）在导入检测完成后立即释放内存，仅在需要时按需加载。
* **质量控制与诊断：**
  * 检查文件头、色深、色彩模式（排除 CMYK 和灰度图）、正方形比例以及光栅表的有效分辨率。
  * 自动分析 3D 立方体以检测空表（Identity）、噪点与颗粒、锐化（微反差）、曲线断层以及空间不均匀性（暗角、渐变、蒙版）。
* **批量转换与打包：**
  * 通过拖放或文件选择对话框同时加载多个文件，支持灵活的队列管理（选择、反选、排序、移除），并自动跳过无效操作（将文件转换为完全相同的格式和尺寸）。
  * 当输入和输出网格不同时，采用参考点四面体 3D 插值算法以实现最高转换精度。
  * 选择多个输出格式时，自动按子文件夹分类并将生成的文件打包为单个 **ZIP** 压缩包。
* **导出：**
  * **.CUBE** — 具备 32 位浮点精度（32-bit float）的行业标准格式。
  * **.3DL** — 带有 10 位 shaper 表（0–1023）的 12 位整数格式（0–4095）。
  * **.CSP** — 具备 32 位浮点精度的 CineSpace 格式（所有曲线均直接烘焙进 3D 立方体中）。
  * **.VLT** — 适用于 Panasonic VariCam 和 Lumix 相机的 12 位格式（固定 17³ 网格并自动将文件名规范为 8.3 标准）。
  * **.XMP** — 内嵌 3D 表的 Adobe Lightroom 和 Camera Raw 创意配置文件。
  * **.ICC** — 带有 A2B0（mft2）转换表的设备色彩配置文件。
  * **.COSTYLEPACK** — 包含 **.ICC** 和 **.COSTYLE** 文件的 Capture One 成品样式包。
  * **OBS CLUT** — 无损 16 位光栅 **PNG**（512×512 px，8×8 平铺布局的 64³ 网格）。
* **可视化监视器与控制：**
  * 预览色域选择（**sRGB** / **Display P3**），自动检测显示器支持情况。
  * 带可拖动卷帘的实时前后对比、快速切换显示模式（“分屏”、“LUT”、“原图”）以及调节 LUT 强度（0–100%）。
  * 9 种内置说明的程序化校准测试卡，以及加载最多 15 张自定义照片并支持跨会话可选保存。
  * 快速将对比快照保存为 **JPG** 或 **PNG**（可在设置中配置画质和默认格式，并通过 <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> 和 <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> 保存为两种格式）。
  * 界面与内置文档完整本地化为 20 种语言，支持即时切换与快捷键操作。

## 文件格式参考

| 格式 | 类型 | 适用软件与设备 | 特性说明 |
| :--- | :--- | :--- | :--- |
| **.CUBE** | 文本（1D / 3D） | DaVinci Resolve、Premiere Pro、Final Cut Pro、Photoshop、Affinity Photo、OBS Studio、CapCut、VN 等 | 通用浮点行业标准，支持任意网格尺寸。 |
| **.3DL** | 文本（3D） | Autodesk Flame / Lustre、Nuke、Photoshop、专业硬件 LUT 盒 | 使用整数值（通常为 10 位或 12 位）及 shaper 表。 |
| **.CSP** | 文本（1D / 3D） | Rising Sun CineSpace、Assimilate Scratch、DaVinci Resolve、Nuke | 支持前置 1D 曲线（pre-LUT）的浮点格式。 |
| **.VLT** | 文本（1D / 3D） | Panasonic VariCam 及 Lumix 系列相机（S1H、S5、S5II、GH5、GH6 等） | 固定 **17×17×17** 网格，文件名最长 **8 个字符**（转换器会自动调整名称）。 |
| **.XMP** | XML / 配置文件（3D） | Adobe Lightroom Classic、Lightroom、Adobe Camera Raw（Photoshop） | 内嵌 3D LUT 的创意配置文件，不直接支持纯滑块显影预设。 |
| **.ICC / .ICM** | 二进制配置文件（3D） | 系统色彩管理、Photoshop、Capture One、Affinity Photo | 带有多维转换表（A2B0 / B2A0）的设备色彩配置文件。 |
| **.COSTYLEPACK** | 样式包（3D） | Capture One | 内嵌 **.ICC** 和 **.COSTYLE** 的 Capture One 样式包，导入时自动提取包内所有查找表。 |
| **Hald CLUT** | 光栅（**PNG** / **TIFF**） | RawTherapee、Darktable、ImageMagick、从照片编辑器迁移预设 | 展开为正方形图像的色彩立方体（**Level 4–16**）。 |
| **OBS CLUT** | 光栅（**PNG**） | OBS Studio、XSplit Broadcaster | 尺寸为 **512×512 px**（8×8 拼块）的 **64³** 平铺查找表，可瞬间载入显存。 |

## 如何选择输出网格尺寸（立方体密度）

网格尺寸决定了 3D&nbsp;LUT 查找表沿三条轴（Red、Green、Blue）各自存储的控制点数量。控制点越多，过渡越精准平滑——但文件体积以及色彩重算时的系统负载也会随之增加。

| 网格 | 控制点数 | 用途与兼容性 |
| :--- | :--- | :--- |
| **17×17×17** | 4,913 | 适用于相机和机顶监视器的轻量快速选项（**.VLT** 的唯一尺寸）。由于采样点较少，色彩还原精度较低。 |
| **25×25×25** | 15,625 | 在对最高色彩精度要求不严苛的场景下，兼顾处理速度与色调过渡平滑度的紧凑折中方案。 |
| **32×32×32** | 32,768 | Adobe 软件的原生偶数网格尺寸（但也完全支持其他尺寸），硬件计算速度极快。 |
| **33×33×33** | 35,937 | DaVinci Resolve、Final Cut Pro、现代相机和监视器的**行业标准**。在保持高速处理的同时提供无明显色偏的高精度。 |
| **64×64×64** | 262,144 | 适用于实时硬件处理的偶数网格高精度选项（常见于 **Hald CLUT Level&nbsp;8** 和 **OBS CLUT**）。 |
| **65×65×65** | 274,625 | 电影制作（DaVinci Resolve、Autodesk Flame、Baselight）和母版 LUT 归档的最高精度。由于密度高且为奇数边，不太适合实时处理。 |
| **与源文件一致（1:1）** | 与源文件相同 | 保留原始立方体密度而不重新计算网格（在 **.CUBE** 与 **.3DL** 之间互转时非常实用）。 |

> [!NOTE]
> **偶数网格还是奇数网格？** 在软件和硬件设备中，偶数边长的 3D&nbsp;LUT 查找表（**32³**、**64³**）由于尺寸是 2 的幂次方，硬件处理速度略快于奇数边长查找表。然而，奇数边长查找表（**17³**、**33³**、**65³**）拥有中性灰（50%）的精确控制点，因此色彩转换更加准确。
>
> 因此，照片、视频和电影素材更适合使用奇数查找表，而直播推流则非常适合使用偶数查找表。

---

> [!TIP]
> **从编辑器导出时应选择哪个 Hald CLUT 级别？** 对于 **33³** 输出网格，**Level&nbsp;8（64³&nbsp;/ 512×512&nbsp;px）** 基准卡已绰绰有余。如果您正在制作 **65³** 母版 LUT，请使用 **Level&nbsp;12（144³&nbsp;/ 1728×1728&nbsp;px）** 或 **Level&nbsp;16（256³&nbsp;/ 4096×4096&nbsp;px）**。
