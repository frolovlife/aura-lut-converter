# Affinity Photoの調整レイヤーからLUTを作成する

**Affinity Photo**には便利な調整レイヤー（*Adjustment Layers*）セットが用意されていますが、調整スタックを **.CUBE** や **.3DL** へ直接書き出す機能がありません（*Infer LUT* 機能は2枚の写真から色を推定するのみで、グリッドサイズを制御できません）。**Hald CLUT**を使用すれば、Affinity Photoのあらゆるカラーグレーディングを品質劣化なしで完全な3D&nbsp;LUTファイルとして保存できます。

## 1. 完璧に移行できる項目（安心して使用可能）

ピクセル単位で色と明るさを変更するすべての調整レイヤー（**Adjustment Layers**）および塗りつぶしレイヤーは、歪みなくHald CLUTに記録されます。
* **Curves（カーブ）および Levels（レベル）**&nbsp;— 全体の輝度カーブ（*Master*）およびチャンネル別（*Red*、*Green*、*Blue*）の調整。
* **Selective Color（特定色域の選択）**&nbsp;— 特定の色域およびニュートラルトーンの微調整。
* **Color Balance（カラーバランス）**&nbsp;— シャドウ、中間調、ハイライトの個別バランス調整。
* **HSL（色相&nbsp;/ 彩度&nbsp;/ 明度）および Vibrance（自然な彩度）**&nbsp;— 全体および特定色域の彩度補正。
* **Channel Mixer（チャンネルミキサー）および Black&nbsp;&amp;&nbsp;White（白黒）**&nbsp;— チャンネル間のクロス処理およびモノクロ変換。
* **Gradient Map（グラデーションマップ）、Photo Filter（フォトフィルター）、Recolour、LUT**&nbsp;— 複数の既存LUTを1つに統合する処理も含みます。
* **Fill Layer（塗りつぶしレイヤー）および描画モード**&nbsp;— 任意の不透明度（*Opacity*）を設定した *Soft Light*、*Overlay*、*Multiply*、*Screen*、*Color*、*Luminosity* モードの調色レイヤー。

## 2. 書き出し前にオフにすべき項目

他の編集ソフトと同様、ピクセル座標に依存する空間効果やマスクはテーブル上にアーティファクトを生じさせます。
* **レイヤーマスク（Masks）**&nbsp;— 調整レイヤーに内蔵されたマスクおよび独立したマスクレイヤー（削除するか、*Layers* パネルで表示チェックを外してください）。
* **ライブフィルター（Live Filter Layers）**&nbsp;— *Clarity*、*Unsharp Mask*、*High Pass*、*Gaussian Blur*、*Add Noise*、*Denoise*、*Vignette*（完全にオフにするか削除してください）。
* **レイヤーエフェクト（Layer Effects / FX）**&nbsp;— 光彩、グラデーションオーバーレイ（*Gradient Overlay*）、境界線。

## Hald CLUTを使ったステップごとのLUT作成手順

1. **Aura LUT Converter** で基準チャートを生成します（**Identity Hald CLUT**&nbsp;— 理想的には **Level&nbsp;8&nbsp;— 512×512&nbsp;px** または **OBS CLUT**）。
2. ダウンロードしたPNGファイルを **Affinity Photo** で開き、**Document&nbsp;→ Convert Format&nbsp;/ ICC Profile** からドキュメントの色深度とプロファイルを確認します。
   * **Color Format：** **RGB/16**（チャンネルあたり16ビット）。
   * **Color Profile：** **sRGB IEC61966-2.1**。
3. 作業ドキュメントから調整レイヤーのグループをHald CLUTレイヤーの上へコピーします（または *Clarity*、*Detail Refinement*、*Noise Reduction*、*Lens Correction*、*Post-Crop Vignette* をあらかじめオフにしたうえで、**Develop Persona** モジュールで補正を行います）。
4. すべてのマスクとライブフィルターがオフになっており、カンバスサイズが変更されていないこと（512×512&nbsp;px）を確認します。
5. 書き出しウィンドウ（**File&nbsp;→ Export**）を開き、パラメータを設定します。
   * **形式：** **PNG** または **TIFF**。
   * **Pixel Format：** **Use document format** または明示的に **RGB 16-bit**（16ビット）。
   * **Size：** スケーリングせずに元のサイズ（512×512&nbsp;px）を維持。
   * **ICC Profile：** **Use document profile**（*sRGB IEC61966-2.1*）。
6. 保存したファイルを **Aura LUT Converter** の**「一括コンバーター」**モジュールに読み込み、**.CUBE**（推奨グリッド **33×33×33**）または必要な形式へ変換します。

> [!TIP]
> 将来のLUT作成を目的として **Affinity Photo** でゼロからカラーグレーディングを構築する場合は、ドキュメントの最下部にテスト写真と **Hald CLUT** テーブルの2つのレイヤーを配置し、その上に共通の調整レイヤーグループを追加すると非常に便利です。写真を見ながら色を調整し、書き出し前に写真レイヤーを非表示にするだけで、処理済みの **Hald CLUT** のみを残すことができます。
