# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> <b>日本語</b> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**3D/1D LUT 一括変換ツール、ビジュアル LUT ビューアー、およびリファレンス（Identity）Hald CLUT ジェネレーター。**

フォトグラファー、ビデオグラファー、レタッチャー、カラリスト、配信者向けの無料スタンドアロン Web アプリです。すべてブラウザー内で完結し、サーバーへのファイルアップロード、アカウント登録、外部ライブラリへの依存は一切ありません。

## 主な機能

* **一括変換とリファレンス生成。** 四面体 3D 補間を用いて、数十個の LUT を `.CUBE`、`.3DL`、`.CSP`、`.VLT`、`.XMP`（プロファイル）、`.ICC`、`.COSTYLEPACK`、`OBS CLUT` 間で相互変換し、整理された ZIP アーカイブにまとめて出力します。独自の LUT をゼロから作成するためのロスレス 16 ビット **Hald CLUT**（Levels 4–16）および **OBS CLUT** テンプレートも生成できます。
* **写真編集ソフトのプリセットやスタイルをあらゆる動画編集ソフトへ。** Lightroom、Camera Raw、Capture One、Photoshop、Affinity Photo のカラーグレーディングを、DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio、カメラモニター用の汎用 3D LUT に変換します。逆に、既存の LUT から `.XMP` カラープロファイルや `.COSTYLEPACK` スタイルを作成することも可能です。
* **本格的な LUT コレクションビューアー。** 数十個のテーブルを含むフォルダーやアーカイブを丸ごとキューに読み込み、大型ビジュアルモニター上で矢印キーを使って素早く切り替えられます。ビフォー / アフター比較、9 種類のキャリブレーションチャートや自身の写真での色確認、LUT 適用量（`0–100%`）の調整、比較スナップショットの保存に対応しています。
* **破損した LUT を防ぐスマート診断。** 空（Identity）テーブル、ノイズやフィルムグレイン、シャープ処理のアーティファクト、カーブの不連続、周辺減光などの空間的エフェクトを自動的に検出して警告します。
* **完全なプライバシーと高速処理。** すべてのファイルはブラウザーのメモリ内でローカルにデコード・処理されます。ソースファイル、商用プリセット、テスト写真がパソコンの外部へ送信されることはありません。
* **柔軟な設定と 20 言語のインターフェース。** **sRGB** および **Display P3** 色空間のサポート、ブラウザーへの設定とアップロード写真の任意保存、ステップバイステップのガイド付き内蔵ヘルプを備えています。

## 対応フォーマット

* **最新のオープンな 3D LUT および 1D LUT フォーマット全般。** 一般的なテキストおよびバイナリ形式の 3D・1D テーブル（`.CUBE`、`.3DL`、`.CSP`、`.VLT`、`.ICC`、`.COSTYLEPACK`、`Hald CLUT`、`OBS CLUT`、各種 1D フォーマットを含む）の読み込みと変換に対応しています。
* **`.XMP` ファイル。** 3D テーブルを内蔵した Adobe Lightroom および Camera Raw 用クリエイティブプロファイルの読み込みと書き出しに対応しています。スライダー調整（露光量、トーンカーブ、カラースライダーなど）で構成される通常の現像プリセットには直接**対応していません**。このようなプリセットを LUT に変換するには、リファレンス用の **Hald CLUT** 画像にプリセットを適用し、書き出した画像をコンバーターに読み込んでください（詳しい手順はアプリ内のヘルプに記載されています）。

## アプリの起動方法

常に最新のアップデートや新機能を利用できるよう、**GitHub Pages**（**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)**）からオンラインで実行することを強くお勧めします（ブラウザーのブックマークに追加してください）。

ローカル環境で実行する場合（アップデート確認機能は動作しません）、ビルド作業や依存パッケージのインストールは不要です。アプリのルートフォルダーから任意の静的 HTTP サーバーを起動してください：

#### 方法 1：Python 3
アプリのルートフォルダーでターミナルから実行：

```bash
python -m http.server 8080
```

#### 方法 2：Node.js
アプリのルートフォルダーでターミナルから実行（パッケージのインストールは不要で、`npx` が自動的にローカルサーバーを起動します）：

```bash
npx serve -l 8080 .
```

起動後、最新のブラウザー（`Chrome`、`Edge`、`Firefox`、`Safari`）で `http://localhost:8080` を開いてください。フォルダーのドラッグ＆ドロップと Canvas の最大パフォーマンスを得るには、Chromium ベースのブラウザーを推奨します。

> [!WARNING]
> ES モジュール（`type="module"`）に対するブラウザーのセキュリティ制限により、ディスクから `index.html` を直接開いても（`file:///`）動作しません。

## キーボードショートカット

アプリ上部ヘッダーの **「キーボードショートカット」** にカーソルを合わせると、お使いの OS（Windows/Linux または macOS）向けの全ショートカット一覧が表示されます。主なキー：

| キー | 操作 |
| :--- | :--- |
| `↑` / `↓` | キュー内の前 / 次の LUT に移動 |
| `Delete` / `Backspace` | 選択したファイルをキューから削除 |
| `Ctrl/Cmd + A` | キュー内のすべてのファイルを選択 |
| `Ctrl/Cmd + Enter` | 変換を開始 |
| `←` / `→` | 前 / 次のテストチャートまたは写真に切り替え |
| `1` / `2` / `3` | モニターモード：分割表示 / LUT のみ / オリジナル |
| `0` | ビジュアルモニターのオン / オフ切り替え |
| `Ctrl/Cmd + S` | スナップショットを保存 |
| `Ctrl/Cmd + Shift + S` | 別形式でスナップショットを保存 |
| `H` または `?` | 内蔵ヘルプを開く |
| `Esc` | 開いているウィンドウまたはメニューを閉じる |

## プロジェクト構成

```text
┌── index.html                  # インターフェースの骨組み
├── assets/                     # スタイル、ロゴ、ローカルフォント
├── js/
│   ├── app.js                  # 初期化とモジュールの連携
│   ├── core/                   # コアコンポーネント
│   ├── codecs/                 # フォーマットのパーサーとジェネレーター
│   └── ui/                     # UI コンポーネントとモーダルウィンドウ
├── locales/                    # 翻訳辞書（20 言語）
└── docs/                       # 内蔵ヘルプと更新履歴
```

---

> [!NOTE]
> オリジナルのインターフェースとドキュメントはロシア語で作成されています。他言語への翻訳は AI の支援を受けて作成されました。誤訳を見つけた場合やバグを報告したい場合は、GitHub で英語またはロシア語にて **Issue** または **Pull Request** を作成してください。

このプロジェクトが役に立ったら、GitHub でスターを付けていただけると他のユーザーも見つけやすくなります ⭐

自由なライセンス **Mozilla Public License 2.0 (MPL-2.0)** のもとで公開されています。詳細は [LICENSE](LICENSE) ファイルをご覧ください。

---

<p align="center">
  あなたの人生に彩りを！<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Aura LUT Converter を開く →</a></strong>
</p>

---

*本プロジェクトは、Adobe、Lightroom、Camera Raw、Photoshop、DaVinci Resolve、Capture One、Panasonic、OBS Studio などと提携、関連、認可、推奨、またはいかなる形でも公式に関係するものではありません。すべての製品名、会社名、ロゴは、それぞれの所有者の商標™または登録商標®です。*
