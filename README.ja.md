# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;<b>日本語</b></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** は、写真・映像・映画のカラーグレーディングで使用されるルックアップテーブル（LUT）を扱うための専用ツールです。フォトグラファー、ビデオグラファー、レタッチャー、映像編集者、カラリスト、ストリーマー、コンテンツクリエイター向けに設計されています。

このスタンドアロン Web アプリケーションは、独自 LUT を作成するための可逆（ロスレス）基準 **Hald&nbsp;CLUT** を生成し、四面体 3D 補間（テトラヘドラル補間）によって LUT 形式間のバッチ変換を高精度に実行します。内蔵のインタラクティブなビフォー・アフター（Before&nbsp;/&nbsp;After）ビューアにより、あらゆるカットに最適な LUT を評価・選択できます。

**Aura LUT Converter** はブラウザ上で完全にローカル動作します。ファイルがサーバーにアップロードされることは一切なく、外部ライブラリも使用していません。

## 主な特徴

* **Lightroom・Photoshop プリセットをあらゆる編集ソフトへ。** お気に入りのカラープリセットを、DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio、カメラ用外部モニターで使える汎用 3D&nbsp;LUT に変換できます。
* **完全なプライバシーと瞬時の処理速度。** すべての処理はお使いのブラウザ内でローカルに完結します。元画像、商用プリセット、テストフレームがパソコンの外へ送信されることはありません。
* **写真やテストチャートでのリアルタイム Before&nbsp;/&nbsp;After 比較。** インタラクティブな分割カーテンでグレーディングをリアルタイムに比較し、リファレンスチャートやご自身の写真でスキントーン、グラデーションの滑らかさ、シャドウ・ハイライトのクリッピングを確認できます。
* **不具合のある LUT を防ぐスマート保護機能。** 周辺減光（ビネット）、フィルムグレイン、シャープネスが誤って焼き込まれている場合や、変化のない空の恒等（Identity）テーブルである場合に自動で警告を表示します。
* **バッチ一括変換。** 数十個のファイルをまとめてドラッグ＆ドロップし、複数の形式へ同時に変換して、整理された ZIP アーカイブとして一括ダウンロードできます。
* **快適なキーボード操作。** キュー内の LUT の切り替え、テストチャートや写真の変更、プレビューのオン／オフ、リストからのファイル削除をキーボードから素早く操作できます。

## 全機能一覧

* **基準リファレンス（Identity）生成：**
  * **Level&nbsp;4–16** 対応の可逆 16-bit **Hald CLUT** PNG テンプレート生成。
  * OBS Studio および XSplit 用の可逆 16-bit **OBS CLUT** テンプレート（8×8 タイル配置）生成。
* **フォーマットの読み込み・デコード：**
  * ラスター **Hald CLUT** / **OBS CLUT** 画像：**PNG**（8/16-bit、RGB/RGBA）および **TIFF**（8/16-bit、RGB/RGBA、無圧縮ならびに IBM / Macintosh バイトオーダーの **LZW**・**ZIP/Deflate** 圧縮に対応）。
  * テキスト 3D&nbsp;LUT：**.CUBE**（任意の立方体グリッドサイズおよびカスタム入力信号レンジに対応）、**.3DL**（8/10/12/16-bit 深度の自動判別およびシェイパーテーブル対応）、**.VLT**（Panasonic VariCam&nbsp;/&nbsp;Lumix）。
  * テキスト 1D&nbsp;LUT：**.CUBE**、**.VLT**、**.1DLUT**、**.1DL**、**.ILUT**、**.LUT**（カーブを 65³ の 3D キューブへ自動展開）。
* **品質チェック・診断機能：**
  * ヘッダー、ビット深度、カラーモデル（CMYK やグレースケールを除外）、正方形アスペクト比、対応解像度の検証。
  * 空の（Identity）テーブル、ノイズやグレイン、シャープネス／マイクロコントラストによるハロ、空間的なムラ（ビネット、グラデーション、マスク）の自動 3D キューブ診断。
* **バッチ変換・パッケージング：**
  * ドラッグ＆ドロップまたはファイル選択ダイアログによる複数ファイル一括読み込み（重複ファイルの自動除外機能付き）。
  * 入力 Hald 画像のレベル別フィルタリングと、無意味な変換（まったく同じ形式・同じグリッドサイズへの変換）の自動スキップ。
  * 入力と出力のグリッドサイズが異なる場合に四面体 3D 補間を実行し、最大限の色再現精度を確保。
  * 複数の出力形式を選択した場合、形式ごとのサブフォルダに自動整理して単一の ZIP アーカイブに梱包。
* **書き出し（エクスポート）：**
  * **.CUBE**&nbsp;— 業界標準の 32-bit 浮動小数点フォーマット。
  * **.3DL**&nbsp;— 10-bit シェイパーテーブル（0–1023）付き 12-bit 整数フォーマット（0–4095）。
  * **.VLT**&nbsp;— Panasonic VariCam / Lumix カメラ用 12-bit フォーマット（17³ 固定グリッドおよび 8.3 形式ファイル名への自動整形）。
  * **OBS CLUT**&nbsp;— OBS Studio および XSplit 用の可逆 16-bit PNG（512×512&nbsp;px、8×8 タイル配置の 64³ グリッド）。
* **インタラクティブプレビュー・操作：**
  * プレビュー色域の選択（**sRGB**&nbsp;/&nbsp;**Display P3**）とモニター表示能力の自動検出。
  * ドラッグ可能な分割カーテンによるリアルタイム Before&nbsp;/&nbsp;After 比較とクイック表示モード（分割表示、LUT のみ、元画像のみ）。
  * 解説付きの 8 種類のプロシージャルテストチャートと、重複検出機能付きのユーザー写真（最大 10 枚）の読み込みに対応。
  * インターフェースおよび内蔵ドキュメントの完全多言語対応（リアルタイム即時切り替え）。
  * LUT キューの移動、項目の削除、変換の実行、テストチャート／写真の切り替え、プレビューモード変更のキーボードショートカット。

## 対応グリッドサイズ

* **入力チャート・テーブル：** **Hald CLUT Level&nbsp;4–16**（16³–256³）、任意サイズのテキスト **3D&nbsp;LUT**、および **1D&nbsp;LUT**（256–4,096+ ポイントを 65³ へ自動展開）。
* **出力テーブル：** **17³**、**25³**、**32³**、**33³**、**64³**、**65³**、および **ソースに合わせる（1:1）**。

## アプリケーションの起動方法

常に最新バージョンをご利用いただくため、**GitHub Pages**（**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)**）からオンラインで起動し、ブラウザのブックマークに登録することを強くお勧めします。

必要に応じてリポジトリをダウンロードし、任意の HTTP サーバー（Python や Node.js の組み込みサーバーなど）を使ってローカル環境で実行することもできます：

#### 方法 1: Python 3
プロジェクトのルートフォルダからターミナルで実行します：

```bash
python -m http.server 8080
```

#### 方法 2: Node.js
プロジェクトのルートフォルダからターミナルで実行します（事前インストール不要、`npx` が自動的にローカルサーバーを起動します）：

```bash
npx serve -l 8080 .
```

起動後、モダンブラウザ（`Chrome`、`Edge`、`Firefox`、`Safari`）で `http://localhost:8080` を開いてください。

> [!WARNING]
> ブラウザの ES モジュール（`type="module"`）に関するセキュリティ制限のため、ディスク上の `index.html` を直接開く（`file://`）方法では動作しません。

---

> [!NOTE]
> オリジナルのインターフェースおよびドキュメントはロシア語で作成されており、他言語への翻訳は AI を活用して生成されています。誤訳や不具合を見つけた場合は、GitHub にて英語またはロシア語で **Issue** または **Pull Request** を作成してください。

---

**Mozilla Public License 2.0（MPL-2.0）**の下で公開されています。詳細は [LICENSE](LICENSE) をご覧ください。
