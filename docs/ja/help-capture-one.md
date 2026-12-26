# Capture Oneのスタイルと調整からLUTを作成する

**Capture&nbsp;One**は優れたカラーエンジンと柔軟なカラーエディター（*Color Editor*）で知られていますが、**.CUBE** への直接書き出し機能はありません。**Hald CLUT**を使用すれば、Capture Oneのスタイルやカラーグレーディングを完全な3D&nbsp;LUTファイルへ移行できます。

> [!NOTE]
> **Aura LUT Converter** は、**.COSTYLEPACK** スタイルパックおよび **.ICC** / **.ICM** カラープロファイルの直接インポートに対応しています。完成済みのスタイルやプロファイルファイルをお持ちの場合は、コンバーターへドラッグ＆ドロップするだけで変換できます。以下の手順は、作業中の Capture One プロジェクトから手動の色調補正や設定の組み合わせを直接 LUT 化したい場合に役立ちます。

> [!IMPORTANT]
> **Capture&nbsp;Oneカラーエンジンの仕様：** Lightroomと同様、Capture OneのRAWファイルは**カメラの入力ICCプロファイル**と基本トーンカーブ（*Film Standard*、*Film Extra Shadow* など）を使用するのに対し、Hald CLUTテーブルを含む読み込んだPNGファイルは完成済みのsRGB画像として処理されます。さらにCapture Oneは有効な処理レシピ（**Proof Profile**）に基づいてプレビューを生成するため、作業を始める前に必ず **sRGB** プロファイルのプレビューを有効にしてください。

## 1. 完璧に移行できる項目（安心して使用可能）

これらのツールは周囲の領域を解析せずピクセル単位でのみ動作し、最大精度でHald CLUTに記録されます。
* **White Balance（ホワイトバランス）**&nbsp;— *Kelvin* および *Tint* スライダー（PNGファイルではカラーバランスの線形シフトとして機能）。
* **Exposure、Brightness、Saturation（露出、明るさ、彩度）**&nbsp;— 明るさと彩度の全体的な変更。
* **Levels（レベル）**&nbsp;— 全体の *RGB* チャンネルおよび各チャンネル別（*Red*、*Green*、*Blue*）のレベル。
* **Curve（カーブ：RGBおよびLuma）**&nbsp;— 彩度も同時に上がる従来の *RGBカーブ* と、色相を歪めずに明るさのみを変える独自の **Lumaカーブ** の両方が移行されます。
* **Color Editor（カラーエディター：Basic、Advanced、Skin Tone）**&nbsp;— Capture Oneの主力ツール：*Hue*、*Saturation*、*Lightness* のシフトおよびスキントーンの均一化（*Uniformity*）がほぼ劣化なしでLUTへ移行されます。
* **Color Balance（カラーバランス）**&nbsp;— *Shadow*、*Midtone*、*Highlight* および全体の *Master* 用のカラーホイールと明るさスライダー。
* **Black&nbsp;&amp;&nbsp;White（白黒）**&nbsp;— モノクロ変換およびカラーチャンネルミキサー。

## 2. 歪みが生じて移行される項目（置き換えて0にリセット推奨）

これらのツールは適応型アルゴリズムを使用しており、入力プロファイルに依存します。
* **Contrast（コントラスト）**&nbsp;— 基本プロファイルに依存する非線形S字カーブを使用します。
  *代替方法：* 0にリセットし、**Curve**（*RGB* または *Luma*）でコントラストを作成します。
* **High Dynamic Range（HDR：Highlight、Shadow、White、Black）**&nbsp;— Capture Oneでは周囲のピクセルを考慮してローカルに動作します。LUT内では急峻なカーブに変わり、画像が平坦になります。
  *代替方法：* 4つのスライダーすべてを0にリセットし、**Curve** または **Levels** で両端を緩やかに曲げます。
* **Base Characteristics（基本特性：ICC ProfileおよびCurve）**&nbsp;— RAWフレームでは *Film Standard* カーブがすでに明確な基本コントラストを付加しますが、PNGテーブルではリニアなsRGBプロファイルが使用されます。スタイルが *Film Standard* 前提で作られている場合は、Hald CLUTにスタイルを適用した後に **Curve** で軽いS字カーブを追加してください。

## 3. 移行されない、またはLUTを破損する項目（必ずオフにする）

空間フィルターやテクスチャ効果は、Hald CLUTテーブルに適用すると色アーティファクトやノイズを発生させます。
* **Clarity および Structure（明瞭度とストラクチャ）**&nbsp;— いずれの方式（*Natural*、*Punch*、*Neutral*、*Classic*）でも **0** にオフにします。
* **Dehaze（かすみの除去）**&nbsp;— **0** にオフにします。
* **Sharpening および Noise Reduction（シャープとノイズ軽減）**&nbsp;— *Details* ツールで **0** に設定します。
* **Film Grain（フィルムグレイン）**&nbsp;— オフにします（*Impact* を **0** に設定）。
* **Vignetting および Lens Correction（周辺光量補正とレンズ補正）**&nbsp;— ビネット、歪曲収差、色収差をオフにします。
* **Layers（マスク付きレイヤー）**&nbsp;— マスク、グラデーション、輝度マスクを含むすべての調整レイヤーを削除します。
* **Color Editorの選択マスク**&nbsp;— 書き出し前に **View Selected Color Range** のチェックが外れていることを確認してください（外れていないと、選択した色だけが強調されたモノクロ状態でテーブルが書き出されます！）。

## Capture OneからのステップごとのHald書き出し手順

1. **Aura LUT Converter** で基準チャートを生成します（**Identity Hald CLUT**&nbsp;— 理想的には **Level&nbsp;8&nbsp;— 512×512&nbsp;px**、配信用LUTを作成する場合は **OBS CLUT**）。
2. ファイルを **Capture&nbsp;One** のカタログまたはセッションに読み込み、sRGBプロファイルのプレビューを有効にします：**View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**。
3. 希望のスタイルまたは調整を適用した後、禁止ツール（**Contrast**、**HDR**（*Highlight*、*Shadow*、*White*、*Black*）、**Clarity**、**Structure**、**Dehaze**、**Sharpening**、**Noise Reduction**、**Film Grain**、**Vignetting**）をすべて0にリセットし、マスク付きレイヤーをすべて削除します。
4. 色とコントラストの微調整には、**White Balance**、**Exposure**、**Brightness**、**Saturation**、**Levels**、**Curve**、**Color Editor**、**Color Balance** のみを使用します。
5. 厳密なパラメータで書き出しレシピ（**Export / Process Recipe**）を設定します。
   * **Format：** **PNG** または **TIFF**（無圧縮または **ZIP / LZW**）。
   * **Bit Depth：** **16ビット**（*16&nbsp;bit*）。
   * **ICC Profile：** **sRGB IEC61966-2.1**。
   * **Scale：** **Fixed&nbsp;— 100%**（出力ファイルサイズは正確に 512×512&nbsp;px のままである必要があります）。
   * **Adjustments / Sharpening：** **No Output Sharpening**（書き出し時シャープを完全にオフ）。
6. 書き出したファイルを **コンバーター** の**「一括コンバーター」**モジュールに追加し、**.CUBE**（推奨グリッド **33×33×33**）または他の希望形式へ変換します。

> [!TIP]
> **書き出し前の快適なスタイル微調整：** Lightroomと同様、Hald CLUTのカラフルなマス目上でスタイルを合わせるのは不便です。**sRGBの16ビットPNGまたはTIFF** 形式の確認用写真を Capture&nbsp;One に読み込み、比較モード（**Before / After**、<kbd>Y</kbd> キー）をオンにして、そのフレーム上でカーブと *Color Editor* を元のRAWスタイルと一致するよう調整してから、**Copy Adjustments**（<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>）と **Apply Adjustments**（<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>）で基準Hald CLUTチャートへ設定を転送してください。
