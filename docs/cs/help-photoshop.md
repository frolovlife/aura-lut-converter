# Tvorba LUT z&nbsp;vrstev úprav Adobe Photoshop

Mnoho specialistů sestavuje barevnou korekci v&nbsp;Adobe Photoshopu pro&nbsp;urychlení práce s&nbsp;fotografiemi nebo videem a&nbsp;výsledek exportuje do&nbsp;**.CUBE** pomocí vestavěného nástroje (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Kupodivu si však Photoshop špatně rozumí se&nbsp;svými vlastními nástroji: vestavěný export často ignoruje složité režimy prolnutí, vnořené skupiny nebo duplikáty vrstev, takže se&nbsp;LUT uloží s&nbsp;chybami nebo zcela prázdná.

> [!TIP]
> **Proč je&nbsp;metoda přes Hald CLUT spolehlivější než vestavěný export Photoshopu:** vestavěný export se&nbsp;pokouší matematicky «přepočítat» pouze jednoduché vrstvy úprav nad vrstvou pozadí *Background*. Metoda přes **Hald CLUT** funguje jinak: Photoshop poctivě vykreslí celý zásobník vrstev, režimy prolnutí i&nbsp;krytí v&nbsp;16bitové hloubce barev přímo do&nbsp;pixelů tabulky, takže výsledná LUT reprodukuje barevnou korekci obrazu jedna ku jedné.

## 1. Co se&nbsp;přenáší dokonale (používejte bez obav)

Jakékoli vrstvy úprav a&nbsp;výplňové vrstvy měnící barvu a&nbsp;jas pixel po&nbsp;pixelu se&nbsp;do&nbsp;Hald CLUT zapisují beze ztrát:
* **Curves (Křivky) a&nbsp;Levels (Úrovně)**&nbsp;— celková křivka jasu i&nbsp;úpravy po&nbsp;kanálech (Red, Green, Blue).
* **Selective Color (Selektivní barva)**&nbsp;— jemné doladění jednotlivých barevných rozsahů a&nbsp;neutrálních tónů.
* **Color Balance (Vyvážení barev)**&nbsp;— oddělené vyvážení stínů, středních tónů a&nbsp;světel.
* **Hue/Saturation (Odstín/Sytost) a&nbsp;Vibrance (Živost)**&nbsp;— na&nbsp;rozdíl od&nbsp;Lightroomu se&nbsp;zde *Vibrance* vykresluje přímo do&nbsp;pixelů a&nbsp;přenáší bez překvapení.
* **Channel Mixer (Míchání kanálů) a&nbsp;Black&nbsp;&amp;&nbsp;White (Černobílý)**&nbsp;— křížová práce s&nbsp;kanály a&nbsp;monochrom.
* **Gradient Map (Mapování přechodu), Photo Filter (Fotografický filtr), Color Lookup (Vyhledávání barev)**&nbsp;— včetně sloučení několika hotových LUT do&nbsp;jedné.
* **Solid Color (Plná barva) a&nbsp;vrstvy s&nbsp;režimy prolnutí**&nbsp;— výplně a&nbsp;tónovací vrstvy v&nbsp;režimech *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* s&nbsp;libovolným krytím (*Opacity* a&nbsp;*Fill*).

## 2. Co vypnout před exportem

Stejně jako v&nbsp;jakékoli 3D&nbsp;LUT se&nbsp;prostorové efekty závislé na&nbsp;souřadnicích nebo okolních pixelech po&nbsp;přenosu do&nbsp;tabulky mění v&nbsp;artefakty:
* **Masky vrstev (Layer Masks)**&nbsp;— přechodové, radiální nebo štětcem malované masky na&nbsp;vrstvách úprav (odstraňte je&nbsp;nebo dočasně vypněte pomocí <kbd>Shift</kbd>&nbsp;+ kliknutí na&nbsp;miniaturu masky).
* **Inteligentní filtry, rozostření, doostření a&nbsp;šum**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* s&nbsp;texturou, zrnem nebo vinětací.
* **Vinětace a&nbsp;světelné odlesky**&nbsp;— radiální přechody po&nbsp;okrajích záběru a&nbsp;záře.

## Postup krok za&nbsp;krokem při tvorbě LUT přes Hald CLUT

1. Vygenerujte v&nbsp;**Aura LUT Converter** referenční obrazec (**Identity Hald CLUT**&nbsp;— pro&nbsp;většinu úloh je&nbsp;optimální **Level&nbsp;8&nbsp;— 512×512&nbsp;px**).
2. Otevřete vygenerované PNG v&nbsp;**Adobe Photoshopu** a&nbsp;ujistěte se, že&nbsp;dokument pracuje v&nbsp;**16bitovém** režimu a&nbsp;profilu sRGB:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (musí být zaškrtnuta položka **16&nbsp;Bits/Channel**).
   * Barevný profil dokumentu&nbsp;— **sRGB IEC61966-2.1**.
3. Přetáhněte svou složku nebo skupinu s&nbsp;vrstvami úprav z&nbsp;pracovního projektu nad vrstvu Hald CLUT (nebo použijte **Camera Raw Filter** na&nbsp;kopii vrstvy Hald po&nbsp;předchozím vypnutí *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* a&nbsp;*Grain*).
4. Ujistěte se, že&nbsp;na&nbsp;vrstvách nejsou masky ani prostorové efekty a&nbsp;obrázek nemá rámeček ani nebyl změněn jeho rozměr (velikost plátna zůstala přesně 512×512&nbsp;px).
5. Uložte výsledek bezztrátově přes **File&nbsp;→ Save a&nbsp;Copy** (nebo **File&nbsp;→ Export&nbsp;→ Export As**):
   * Formát: **PNG (16&nbsp;bitů)** nebo **TIFF (16&nbsp;bitů, bez komprese nebo LZW&nbsp;/ ZIP)**.
   * Při použití *Export As*: zrušte zaškrtnutí **Convert to&nbsp;sRGB**, pokud je&nbsp;profil již sRGB, a&nbsp;ponechte měřítko přísně na&nbsp;**100%**.
6. Přidejte uložený soubor do&nbsp;**Aura LUT Converter** a&nbsp;převeďte jej do&nbsp;**.CUBE** (doporučuje se mřížka **33×33×33**) nebo jakéhokoli jiného požadovaného formátu.

> [!WARNING]
> **Nepoužívejte Save for Web (Legacy):** zastaralý export *Save for Web* nuceně snižuje barevnou hloubku na&nbsp;**8&nbsp;bitů**, což může způsobit viditelné schody na&nbsp;jemných přechodech výsledné LUT. Vždy ukládejte Hald CLUT přes **File&nbsp;→ Save a&nbsp;Copy** do&nbsp;PNG nebo TIFF s&nbsp;hloubkou **16&nbsp;bitů**.
