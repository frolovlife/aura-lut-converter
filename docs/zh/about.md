<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** 是一款 3D/1D LUT 批量转换器、可视化 LUT 集合浏览器以及基准（Identity）Hald CLUT 生成器。专为摄影师、摄像师、修图师、视频剪辑师、调色师、主播和内容创作者打造。

应用程序完全在您的浏览器中本地运行——无需向服务器上传文件，无需注册，也无任何外部依赖库。所有计算均采用高精度四面体 3D 插值算法在您的设备上直接完成。


## 核心功能

* **批量转换与基准图生成。** 在 **.CUBE**、**.3DL**、**.CSP**、**.VLT**、**.XMP**（配置文件）、**.ICC**、**.COSTYLEPACK** 和 **OBS CLUT** 等格式之间批量互转数十个 LUT，并将结果打包为结构清晰的 ZIP 压缩包。支持生成无损 16 位 **Hald CLUT**（Levels 4–16）和 **OBS CLUT** 模板，方便从零创建专属调色表。
* **照片编辑器预设与样式——一键适配任意视频剪辑软件。** 将 Lightroom、Camera Raw、Capture One、Photoshop 或 Affinity Photo 的调色效果转换为适用于 DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio 及机顶监视器的通用 3D LUT；反之，也可将现有 LUT 封装为 **.XMP** 创意配置文件或 **.COSTYLEPACK** 样式包。
* **全功能可视化 LUT 浏览器。** 将包含数十个查找表的整个文件夹或压缩包拖入队列，在大型可视化监视器上使用方向键快速切换预览。支持前后分屏对比、9 种专业校准测试卡或个人照片效果评估、LUT 强度调节（0–100%）以及对比快照保存。
* **智能防错与质量检测。** 转换器会自动检测每个文件是否存在空表（Identity）、噪点与颗粒、锐化伪影、曲线断层以及暗角等空间不均匀现象。
* **彻底的隐私保护与极速响应。** 您的原始素材、商业预设和测试照片绝不会离开您的电脑。支持 **sRGB** 和 **Display P3** 色彩空间，以及在浏览器中本地可选保存设置与上传的照片。
* **便捷的键盘操控与 20 种语言。** 界面与文档均提供即时切换的完整多语言本地化，并配备高效的键盘快捷键以减少繁琐点击。

有关详细技术规格、格式说明以及网格密度选择建议，请参阅[技术规格与格式参考](help-specs.md)。

## 版本历史

您可以在 [版本历史](changelog.md) 页面查看完整的更新日志。

## 关于作者

**Aura LUT Converter** 由俄罗斯摄影师、修图师及内容创作者 **Alexey Frolov** 创建。该项目的诞生源于即便在商业软件中，也缺乏一款同时兼顾轻量、高速且可靠的 LUT 查找表转换与检测工具。

项目代码仓库托管于 [GitHub](https://github.com/frolovlife/aura-lut-converter)。

> [!NOTE]
> 原始界面和文档均使用俄语编写。其他语言版本在 AI 辅助下翻译完成。如果您发现任何不准确之处或希望报告错误，欢迎在 GitHub 上使用英语或俄语提交 **Issue** 或 **Pull Request**。

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*本项目与 Adobe、Lightroom、Camera Raw、Photoshop、DaVinci Resolve、Capture One、Panasonic、OBS Studio 等公司或产品无任何隶属、关联、授权、认可或官方合作关系。所有产品名称、公司名称及徽标均为其各自所有者的商标™或注册商标®。*
