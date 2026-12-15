# Lightroom ClassicおよびCamera RawのプリセットからLUTを作成する

Hald CLUTを使ってプリセットを3D&nbsp;LUTへ変換する際に、Lightroom Classicの各ツールをどのように扱うべきかをまとめた総合ガイドです。すべての設定項目は、LUTテーブルの数学的演算でどれだけ正確に再現できるかに応じて3つのグループに分類されています。

> [!IMPORTANT]
> **RAWとPNG/TIFFの違い：** Lightroom ClassicとAdobe Camera Rawは、**RAWファイル**とラスター画像（**JPEG、PNG、TIFF**）で異なるカラーエンジンの計算式を使用します。Hald CLUT基準テーブル（PNG）を読み込むとカメラプロファイル（*Adobe Color*、*Camera Vivid*、サードパーティ製DCPプロファイルなど）は利用できず、ホワイトバランスもケルビン（Kelvin）単位から `-100…+100` の相対スケールへ再計算されます。こうしたLightroom自体の技術的仕様により、多くのRAWプリセットは100%の精度で自動的にLUTへ移行できず、書き出し前にわずかな手動微調整が必要になります。

## 1. 完璧に移行できる項目（安心して使用可能）

これらのツールは周囲のピクセルに依存せず、ピクセル単位で特定の色と明るさのみを変更します。最大精度でLUTに記録されます。
* **White Balance（色温度と色かぶり補正&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint）**&nbsp;— カラーバランスの線形シフト（ケルビン変換の仕様に留意、下記参照）。
* **Exposure（露光量）**&nbsp;— 全体的な明るさの線形変化。
* **Saturation（彩度）**&nbsp;— すべての色の彩度を均一に変更。
* **Tone Curve（トーンカーブ）**&nbsp;— 全体のパラメトリック／ポイントカーブ（RGB）と各チャンネル個別カーブ（Red、Green、Blue）の両方。*シャドウおよびハイライトスライダーの代替として最適なツールです。*
* **HSL&nbsp;/ Color Mixer（カラーミキサー）**&nbsp;— すべてのタブ：Hue（色相）、Saturation（彩度）、Luminance（輝度）。
* **Color Grading（カラーグレーディング&nbsp;/ 明暗別色補正）**&nbsp;— Shadows、Midtones、HighlightsのカラーホイールおよびBlending・Balanceスライダー。
* **Calibration（キャリブレーション）**&nbsp;— 最下部の全スライダー（Shadows Tint、Red/Green/Blue Primary HueおよびSaturation）。非常に正確に再現され、多くのクリエイター製プリセットの要となります（最新の処理バージョン **Process Version&nbsp;5/6** が選択されていることを確認してください）。
* **Black&nbsp;&amp;&nbsp;White（白黒ミキサー）**&nbsp;— モノクロ変換および白黒状態での各色の明るさ調整。

## 2. 歪みが生じて移行される項目（置き換えて0にリセット推奨）

これらのツールは適応型または非線形アルゴリズムを使用しています。LUTグリッドに記録されると柔軟性を失い、実際の写真で破綻の原因になります。
* **Contrast（コントラスト）**&nbsp;— 可視ダイナミックレンジを超える適応型カーブを使用します。
  *代替方法：* **Tone Curve** で下部と上部を緩やかに曲げます。
* **Vibrance（自然な彩度）**&nbsp;— 肌色を保護しますが、LUT内ではその保護が簡略化されるため顔がオレンジ色になりすぎることがあります。
  *代替方法：* 0にリセットし、**HSL** で個別の色の彩度を上げます。
* **Highlights と Shadows（ハイライトとシャドウ）**&nbsp;— Lightroomではディテールを保つために周囲の明るさを考慮してローカルに動作します。LUT内では急峻なカーブのように働き、画像が平坦になります。
  *代替方法：* **Tone Curve** で下部と上部を滑らかに整えます。
* **Whites と Blacks（白レベルと黒レベル）**&nbsp;— 輝度クリッピングを行うため、LUT変換時に両端のコントラストが過剰になったり潰れたりしやすくなります。
  *代替方法：* **Tone Curve** で両端のポイントを移動します。
* **Profile（最上部のカメラプロファイル）**&nbsp;— カスタムプロファイルやカメラプロファイル（*Camera Standard*、*Vivid* など）には、PNGのHald CLUTテーブルに適用されない隠れたLUTやカーブが含まれています。プリセットがニュートラルな基本プロファイル（**Adobe Standard**&nbsp;/ **Color**）を使っていれば問題ありませんが、カメラプロファイルを使っている場合はPNGへの移行時にコントラストや色調が変化することがあります。
* **ケルビン指定の Temp と Tint（RAWホワイトバランス）**&nbsp;— プリセットがホワイトバランスを絶対ケルビン値（例：*As&nbsp;Shot* や 5500&nbsp;K）で保存している場合、PNGに適用した際に `-100…+100` スケールの **Temp** スライダーがRAWとは異なるずれ方をすることがあります。Haldテーブルの色温度感が基準写真と一致しているか必ず目視で確認してください。

## 3. 移行されない、またはLUTを破損する項目（必ずオフにする）

これらのツールは周囲のピクセルやフレームのジオメトリを解析したり、テクスチャを重ねたりします。Haldテーブルの滑らかなグラデーションにデジタルアーティファクトや不正な色ムラを生じさせます。
* **Texture（テクスチャ）**&nbsp;— ローカルなマイクロコントラスト（**0** にリセット）。
* **Clarity（明瞭度）**&nbsp;— 中間調のローカルコントラスト（**0** にリセット）。
* **Dehaze（かすみの除去）**&nbsp;— 奥行きとコントラストの空間解析（**0** にリセット）。
* **Sharpening（シャープ）および Noise Reduction（ノイズ軽減）**&nbsp;— Detailタブですべて **0** にリセット。
* **Vignetting（周辺光量補正）**&nbsp;— Lens CorrectionsおよびEffectsタブで **0** にリセット。
* **Grain（粒子）**&nbsp;— Haldテーブルにランダムなノイズを加え、LUT内で破損ピクセルになります（**0** にリセット）。
* **Lens Corrections**（歪曲収差・色収差補正）&nbsp;— すべてのチェックボックスをオフにします。
* **マスク（Masks）**&nbsp;— グラデーション、ブラシ、円形フィルター、特に **AIマスク**（空、被写体、人物の選択）は、Haldへ設定をコピーする前に完全に削除してください。

## Lightroom Classicからの高速Hald書き出し手順

1. **Aura LUT Converter** で生成した必要サイズの **Hald CLUT**（または **OBS CLUT**）基準チャートを **Lightroom Classic** に読み込みます。
2. **Develop** モジュールの **Basic&nbsp;→ Profile** セクションで、基本プロファイル **Adobe Standard**（または **Color**）が選択されていることを確認します。
3. 目的のプリセットを適用した後、空間的・適応的な補正項目（**Contrast**、**Vibrance**、**Highlights**、**Shadows**、**Whites**、**Blacks**、**Texture**、**Clarity**、**Dehaze**、**Vignetting**、**Grain**）をすべて0にリセットし、すべてのローカルマスクとAIマスクを削除します。
4. 色とコントラストの微調整には、**White Balance**、**Exposure**、**Saturation**、**Tone Curve**、**HSL&nbsp;/ Color Mixer**、**Color Grading**、**Calibration**、**Black&nbsp;&amp;&nbsp;White** のみを使用します。
5. 書き出しウィンドウ（**File&nbsp;→ Export**）を開き、4つの必須パラメータを確認します。
   * **File Settings&nbsp;→ Image Format：** 厳密に **PNG** または **TIFF**（無圧縮または **LZW&nbsp;/ ZIP** 圧縮）。
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth：** 厳密に **sRGB** および **16&nbsp;bits/component**。
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit：** **オフ**（512×512&nbsp;pxなどテーブルの正確な解像度を維持するため、チェックを外した状態にします）。
   * **Output Sharpening&nbsp;→ Sharpen For：** **オフ**（書き出し時シャープのチェックを外します）。
6. 得られたファイルを **Aura LUT Converter** で **.CUBE**（または他の希望形式）へ変換します。

> [!TIP]
> **精密な色調整のための実践的なヒント：** 人間の目は、Hald CLUTのカラフルなマス目上の色を数学が読み取るようには認識できません。そのため、RAWではなく**ラスター画像（sRGBの16ビットPNGまたはTIFF）**としてLightroomに読み込んだ通常の確認用写真上でプリセットを合わせて微調整する方がはるかに快適です。このような画像はHald CLUTテーブルとまったく同じカラーエンジンを通過します。参照表示モード（**Reference View**、キー <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>）をオンにし、確認用PNG/TIFFのカーブと色調を元のRAWプリセットと完全に一致するまで調整してから、完成した設定を基準Hald CLUTチャートへコピー（Windowsでは <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>、macOSでは <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>）してください。
