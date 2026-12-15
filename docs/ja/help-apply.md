# 各種プログラムでのLUT適用方法

主要な動画編集ソフト、写真編集ソフト、配信ソフト、モバイルアプリで作成済みのLUTテーブルを読み込む簡単な手順をまとめました。

<details>
<summary>Adobe Premiere Pro</summary>

1. **Color**（カラー）ワークスペースまたは **Lumetri Color**（Lumetriカラー）パネルを開きます。
2. 基本的な技術補正（LogからRec.709への変換など）を行う場合は、**Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** タブを開き、**.CUBE** ファイルを選択します。
3. クリエイティブなカラーグレーディングを行う場合は、**Creative&nbsp;→ Look&nbsp;→ Browse...** タブを開き、**.CUBE** ファイルを選択して、必要に応じて **Intensity** スライダーで強さを調整します。
</details>

<details>
<summary>DaVinci Resolve</summary>

1. プロジェクト設定（**File&nbsp;→ Project Settings** または右下の歯車アイコン）を開き、**Color Management** セクションへ移動します。
2. **Lookup Tables** ブロックで **Open LUT Folder** をクリックし、開いたフォルダに **.CUBE** または **.3DL** ファイルをコピーして、**Update Lists**、続いて **Save** をクリックします。
3. **Color** ページへ移動し、対象のノードを右クリックして **LUT** を選び、追加したファイルを指定します（または左上の **LUTs** パネルからノードへ直接ドラッグ＆ドロップします）。
</details>

<details>
<summary>Adobe Photoshop</summary>

1. **Adjustments**（色調補正）パネルを開き、**Color Lookup**（カラールックアップ）調整レイヤーを作成します。
2. **Properties**（属性）パネルで **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...** のドロップダウンリストをクリックします。
3. **.CUBE** または **.3DL** ファイルを選択します。レイヤーの不透明度（*Opacity*）で効果の強さを滑らかに調整できます。
</details>

<details>
<summary>Affinity Photo</summary>

1. **Layers**（レイヤー）パネル下部の調整レイヤーアイコン（**Adjustments**）をクリックし、**LUT** を選択します。
2. 開いたウィンドウで **Load LUT...** をクリックし、**.CUBE** または **.3DL** ファイルを選択します。
3. 必要に応じてレイヤーの不透明度（*Opacity*）や描画モードを調整します。
</details>

<details>
<summary>Final Cut Pro</summary>

1. エフェクトブラウザ（**Effects**、ショートカット <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>）を開き、**Color** カテゴリ内の **Custom LUT** エフェクトを探します。
2. タイムライン上の目的のクリップまたは調整レイヤーに **Custom LUT** をドラッグ＆ドロップします。
3. 右側のインスペクタで **LUT&nbsp;→ Choose Custom LUT...** リストを開き、**.CUBE** ファイルを選択して、**Mix** スライダーで適用量を調整します。
</details>

<details>
<summary>OBS Studio</summary>

1. **Sources**（ソース）ブロックでカメラ、ゲームキャプチャ、またはシーンを右クリックし、**Filters**（フィルタ）を選択します。
2. **Effect Filters**（エフェクトフィルタ）セクションで **+** をクリックし、**Apply LUT**（LUTを適用）フィルタを追加します。
3. **Browse**（参照）をクリックして **.CUBE** ファイルまたは **OBS CLUT**（`*_OBS.png`）を選択し、**Amount**（量）スライダーで強さを調整します。
</details>

<details>
<summary>Concat</summary>

**Concat** のインターフェースはすべてのプラットフォーム（Windows、macOS、Linux、Android、iOS）で共通の構成になっています：
1. プロジェクトを開き、タイムライン上の対象ビデオクリップを選択して、**Adjust**（調整）または **Filters**（フィルター）パネルを開きます。
2. **LUT** カテゴリに移動し、インポートボタン（**+&nbsp;/ Import**）をタップして **.CUBE** ファイルを選択します。
3. スライダーを使ってLUTの適用強度を調整します。

*注記：* Concatの一部の最新モバイルビルドでは、エンジン更新に伴いカスタムLUTのインポートボタンが一時的に非表示になっています。機能が復活次第、同じ手順でインポートできます。
</details>

<details>
<summary>Movavi</summary>

1. **フィルター**タブ（左パネルの魔法の杖アイコン）へ移動し、**LUT** カテゴリを開きます。
2. **LUTを追加**（または **+** アイコン）をクリックし、パソコン上の **.CUBE** または **.3DL** ファイルを選択します。
3. 追加したLUTをタイムライン上の目的のビデオクリップへドラッグ＆ドロップし、クリップ上の星アイコンをクリックして適用量を調整します。
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. 左上メニューの **Adjustment**（調整）タブを開き、**LUT** セクションへ移動します。
2. **Import**（インポート）をクリックし、**.CUBE** または **.3DL** ファイルを読み込みます。
3. 読み込んだLUTを動画の上のトラックへドラッグ＆ドロップし、**Strength** スライダーで強さを調整します。
</details>

<details>
<summary>VN Video Editor</summary>

1. タイムライン上の動画を選択し、下部メニューの **Filter**（フィルター）をタップしてから、フィルター一覧の左にある **+**（追加）ボタンをタップします。
2. **Import from File App**（ファイルアプリからインポート）をタップするか、システムの「共有」メニューから **.CUBE** ファイルをVNへ送信します。
3. プリセットフォルダを作成または選択し、インポートしたLUTをクリップに適用して強さを調整します。
</details>
