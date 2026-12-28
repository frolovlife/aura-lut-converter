<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** は、3D/1D LUT 一括変換ツール、ビジュアル LUT コレクションビューアー、およびリファレンス（Identity）Hald CLUT ジェネレーターです。フォトグラファー、ビデオグラファー、レタッチャー、映像編集者、カラリスト、配信者、コンテンツクリエイター向けに開発されました。

アプリはブラウザー内で完全にローカル動作し、サーバーへのファイルアップロード、アカウント登録、外部ライブラリへの依存は一切ありません。すべての演算は高精度な四面体 3D 補間を用いてお使いのデバイス上で直接実行されます。


## 主な機能

* **一括変換とリファレンス生成。** 数十個の LUT を **.CUBE**、**.3DL**、**.CSP**、**.VLT**、**.XMP**（プロファイル）、**.ICC**、**.COSTYLEPACK**、**OBS CLUT** 間で相互変換し、整理された ZIP アーカイブにまとめて出力します。独自の LUT をゼロから作成するためのロスレス 16 ビット **Hald CLUT**（Levels 4–16）および **OBS CLUT** テンプレートも生成できます。
* **写真編集ソフトのプリセットやスタイルをあらゆる動画編集ソフトへ。** Lightroom、Camera Raw、Capture One、Photoshop、Affinity Photo のカラーグレーディングを、DaVinci Resolve、Premiere Pro、Final Cut、OBS Studio、カメラモニター用の汎用 3D LUT に変換します。逆に、既存の LUT から **.XMP** カラープロファイルや **.COSTYLEPACK** スタイルを作成することも可能です。
* **本格的なビジュアル LUT ビューアー。** 数十個のテーブルを含むフォルダーやアーカイブを丸ごとキューに読み込み、大型ビジュアルモニター上で矢印キーを使って素早く切り替えられます。ビフォー / アフター比較、9 種類のキャリブレーションチャートや自身の写真での色確認、LUT 適用量（0–100%）の調整、比較スナップショットの保存に対応しています。
* **破損した LUT を防ぐスマート診断。** 空（Identity）テーブル、ノイズやフィルムグレイン、シャープ処理のアーティファクト、カーブの不連続、周辺減光などの空間的エフェクトを自動的に検出して警告します。
* **完全なプライバシーと高速処理。** ソースファイル、商用プリセット、テスト写真がパソコンの外部へ送信されることはありません。**sRGB** および **Display P3** 色空間のサポートに加え、ブラウザーへの設定とアップロード写真の任意保存にも対応しています。
* **快適なキーボード操作と 20 言語対応。** リアルタイムで切り替え可能なインターフェースとドキュメントの完全多言語化、そして余計なクリックを減らす高速キーボードショートカットを備えています。

詳細な技術仕様、フォーマット解説、グリッド密度の選び方については、[技術仕様とフォーマットリファレンス](help-specs.md)をご覧ください。

## 更新履歴

すべての変更履歴は [更新履歴](changelog.md) ページでご覧いただけます。

## 作者について

**Aura LUT Converter**は、ロシアのフォトグラファー、レタッチャー、コンテンツクリエイターである **Alexey Frolov** によって制作されました。商用ソフトウェアを含めても、LUTテーブルの変換と検証を軽量・高速かつ確実に行えるツールが不足していたことからこのプロジェクトが生まれました。

プロジェクトのリポジトリは [GitHub](https://github.com/frolovlife/aura-lut-converter) で公開されています。

> [!NOTE]
> オリジナルのインターフェースとドキュメントはロシア語で書かれています。他言語への翻訳はAIの支援により作成されました。不正確な点を見つけた場合やバグを報告したい場合は、GitHubにて英語またはロシア語で **Issue** または **Pull Request** を作成してください。

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*本プロジェクトは、Adobe、Lightroom、Camera Raw、Photoshop、DaVinci Resolve、Capture One、Panasonic、OBS Studio などと提携、関連、認可、推奨、またはいかなる形でも公式に関係するものではありません。すべての製品名、会社名、ロゴは、それぞれの所有者の商標™または登録商標®です。*
