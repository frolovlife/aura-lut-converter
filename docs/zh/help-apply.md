# 如何在不同软件中应用 LUT

以下是关于在最常用的视频剪辑软件、照片编辑器、直播软件及移动应用中加载现成 LUT 查找表的简明指南。

<details>
<summary>Adobe Premiere Pro</summary>

1. 打开 **Color**（颜色）工作区或 **Lumetri Color**（Lumetri 颜色）面板。
2. 若进行基础技术校正（例如从 Log 转换为 Rec.709），请打开 **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** 选项卡并选择 **.CUBE** 文件。
3. 若进行创意调色，请打开 **Creative&nbsp;→ Look&nbsp;→ Browse...** 选项卡，选择 **.CUBE** 文件，并根据需要使用 **Intensity** 滑块调整强度。
</details>

<details>
<summary>DaVinci Resolve</summary>

1. 打开项目设置（**File&nbsp;→ Project Settings** 或右下角的齿轮图标）并进入 **Color Management**（色彩管理）部分。
2. 在 **Lookup Tables** 区域中点击 **Open LUT Folder**，将您的 **.CUBE** 或 **.3DL** 文件复制到打开的文件夹中，然后依次点击 **Update Lists** 和 **Save**。
3. 切换到 **Color**（调色）页面，右键点击目标节点（Node），选择 **LUT** 并指定已添加的文件（或直接从左上角的 **LUTs** 面板将 LUT 拖放至节点上）。
</details>

<details>
<summary>Adobe Photoshop</summary>

1. 打开 **Adjustments**（调整）面板并创建一个 **Color Lookup**（颜色查找）调整图层。
2. 在 **Properties**（属性）面板中点击 **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...** 下拉列表。
3. 选择 **.CUBE** 或 **.3DL** 文件。可以通过调整图层的不透明度（*Opacity*）来平滑控制效果强度。
</details>

<details>
<summary>Affinity Photo</summary>

1. 在 **Layers**（图层）面板底部点击调整图层图标（**Adjustments**）并选择 **LUT**。
2. 在弹出的窗口中点击 **Load LUT...** 并选择 **.CUBE** 或 **.3DL** 文件。
3. 根据需要调整图层不透明度（*Opacity*）或混合模式。
</details>

<details>
<summary>Final Cut Pro</summary>

1. 打开效果浏览器（**Effects**，快捷键 <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>），在 **Color**（颜色）分类中找到 **Custom LUT**（自定 LUT）效果。
2. 将 **Custom LUT** 拖放至时间线上的目标片段或调整图层上。
3. 在右侧检查器中打开 **LUT&nbsp;→ Choose Custom LUT...** 列表，选择 **.CUBE** 文件，并使用 **Mix** 滑块调整混合强度。
</details>

<details>
<summary>OBS Studio</summary>

1. 在 **Sources**（来源）面板中右键点击摄像头、游戏捕获或场景，然后选择 **Filters**（滤镜）。
2. 在 **Effect Filters**（效果滤镜）区域点击 **+** 并添加 **Apply LUT**（应用 LUT）滤镜。
3. 点击 **Browse**（浏览）并选择 **.CUBE** 文件或 **OBS CLUT**（`*_OBS.png`），然后使用 **Amount**（数量）滑块调整强度。
</details>

<details>
<summary>Concat</summary>

**Concat** 的界面在所有平台（Windows、macOS、Linux、Android、iOS）上均采用一致的布局：
1. 打开项目，在时间线上选中目标视频片段，然后打开 **Adjust**（调节）或 **Filters**（滤镜）面板。
2. 进入 **LUT** 分类，点击导入按钮（**+&nbsp;/ Import**）并选择 **.CUBE** 文件。
3. 使用滑块调节 LUT 的应用强度。

*注意：* 在 Concat 的部分最新移动版本中，开发者在升级引擎期间暂时隐藏了自定义 LUT 导入按钮——待功能恢复后，导入方式将保持一致。
</details>

<details>
<summary>Movavi</summary>

1. 切换到 **滤镜**选项卡（左侧面板中的魔棒图标）并打开 **LUT** 分类。
2. 点击 **添加 LUT**（或 **+** 图标）并在电脑上选择 **.CUBE** 或 **.3DL** 文件。
3. 将添加的 LUT 拖放至时间线上的目标视频片段，点击片段上的星形图标即可调整强度。
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. 在左上角菜单中打开 **Adjustment**（调节）选项卡并进入 **LUT** 部分。
2. 点击 **Import**（导入）并加载 **.CUBE** 或 **.3DL** 文件。
3. 将加载的 LUT 拖放至视频上方的轨道上，并使用 **Strength** 滑块调整强度。
</details>

<details>
<summary>VN Video Editor</summary>

1. 在时间线上选中视频，点击底部菜单中的 **Filter**（滤镜），然后点击滤镜列表左侧的 **+**（添加）按钮。
2. 点击 **Import from File App**（从文件 App 导入）或通过系统的「共享」菜单将 **.CUBE** 文件发送至 VN。
3. 创建或选择预设文件夹，将导入的 LUT 应用到片段上并调整其强度。
</details>
