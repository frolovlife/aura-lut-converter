# Adobe Photoshopの調整レイヤーからLUTを作成する

多くの専門家は写真や動画の作業を効率化するためにAdobe Photoshopでカラーグレーディングを組み上げ、内蔵ツール（**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**）を使って結果を **.CUBE** として書き出します。しかし、Photoshopは自社ツール同士の相性が悪く、内蔵の書き出し機能は複雑な描画モード、入れ子になったグループ、複製レイヤーを無視することが多く、その結果LUTがエラー付きで保存されたり完全に空になったりします。

> [!TIP]
> **Hald CLUT方式がPhotoshopの内蔵書き出しより信頼できる理由：** 内蔵書き出しは、背景レイヤー（*Background*）の上にある単純な調整レイヤーのみを数学的に「再計算」しようとします。一方、**Hald CLUT** 方式では、Photoshopがすべてのレイヤースタック、描画モード、不透明度を16ビットの色深度でテーブルのピクセルへ直接忠実にレンダリングするため、最終的なLUTが画像のカラーグレーディングを一対一で再現します。

## 1. 完璧に移行できる項目（安心して使用可能）

ピクセル単位で色と明るさを変更するすべての調整レイヤーおよび塗りつぶしレイヤーは、損失なくHald CLUTに記録されます。
* **Curves（トーンカーブ）および Levels（レベル補正）**&nbsp;— 全体の輝度カーブおよびチャンネル別（Red、Green、Blue）の調整。
* **Selective Color（特定色域の選択）**&nbsp;— 特定の色域およびニュートラルトーンの微調整。
* **Color Balance（カラーバランス）**&nbsp;— シャドウ、中間調、ハイライトの個別バランス調整。
* **Hue/Saturation（色相・彩度）および Vibrance（自然な彩度）**&nbsp;— Lightroomとは異なり、ここでは *Vibrance* がピクセルへ直接レンダリングされるため予想外の変化なく移行されます。
* **Channel Mixer（チャンネルミキサー）および Black&nbsp;&amp;&nbsp;White（白黒）**&nbsp;— チャンネル間のクロスミキシングおよびモノクロ変換。
* **Gradient Map（グラデーションマップ）、Photo Filter（レンズフィルター）、Color Lookup（カラールックアップ）**&nbsp;— 複数の既存LUTを1つに統合する処理も含みます。
* **Solid Color（べた塗り）および描画モード付きレイヤー**&nbsp;— 任意の不透明度（*Opacity* および *Fill*）を設定した *Soft Light*、*Overlay*、*Multiply*、*Screen*、*Color*、*Luminosity* モードの塗りつぶし・調色レイヤー。

## 2. 書き出し前にオフにすべき項目

他のあらゆる3D&nbsp;LUTと同様、座標や周囲のピクセルに依存する空間効果はテーブルへ記録されるとアーティファクトに変わります。
* **レイヤーマスク（Layer Masks）**&nbsp;— 調整レイヤー上のグラデーションマスク、円形マスク、ブラシマスク（削除するか、マスクサムネイルを <kbd>Shift</kbd>&nbsp;+ クリックして一時的に無効化してください）。
* **スマートフィルター、ぼかし、シャープ、ノイズ**&nbsp;— テクスチャ、粒子、ビネットを含む *Gaussian Blur*、*High Pass*、*Unsharp Mask*、*Add Noise*、*Camera Raw Filter*。
* **ビネットおよび光のフレア**&nbsp;— フレーム端の円形グラデーションや光輪効果。

## Hald CLUTを使ったステップごとのLUT作成手順

1. **Aura LUT Converter** で基準チャートを生成します（**Identity Hald CLUT**&nbsp;— ほとんどの用途には **Level&nbsp;8&nbsp;— 512×512&nbsp;px** が最適です）。
2. 生成したPNGファイルを **Adobe Photoshop** で開き、ドキュメントが **16ビット** モードおよびsRGBプロファイルで動作していることを確認します。
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel**（**16&nbsp;Bits/Channel** にチェックが入っている必要があります）。
   * ドキュメントのカラープロファイル&nbsp;— **sRGB IEC61966-2.1**。
3. 作業プロジェクトから調整レイヤーの入ったフォルダまたはグループをHald CLUTレイヤーの上へドラッグ＆ドロップします（または *Texture*、*Clarity*、*Dehaze*、*Sharpening*、*Noise Reduction*、*Vignetting*、*Grain* をあらかじめオフにしたうえで、Haldレイヤーの複製に **Camera Raw Filter** を適用します）。
4. レイヤーにマスクや空間効果がなく、画像に枠線が付いておらずリサイズもされていないことを確認します（カンバスサイズは正確に 512×512&nbsp;px のままである必要があります）。
5. **File&nbsp;→ Save a&nbsp;Copy**（または **File&nbsp;→ Export&nbsp;→ Export As**）で結果をロスレス保存します。
   * 形式：**PNG（16ビット）** または **TIFF（16ビット、無圧縮またはLZW&nbsp;/ ZIP）**。
   * *Export As* を使用する場合：プロファイルがすでにsRGBであれば **Convert to&nbsp;sRGB** のチェックを外し、拡大・縮小率は厳密に **100%** のままにします。
6. 保存したファイルを **Aura LUT Converter** に読み込み、**.CUBE**（推奨グリッド **33×33×33**）または任意の必要形式へ変換します。

> [!WARNING]
> **Save for Web (Legacy) は使用しないでください：** 旧式の *Save for Web* 書き出しは色深度を強制的に **8ビット** へ下げるため、最終的なLUTの滑らかなグラデーションに段差が生じる恐れがあります。Hald CLUTは必ず **File&nbsp;→ Save a&nbsp;Copy** から **16ビット** のPNGまたはTIFFで保存してください。
