# Tvorba LUT z&nbsp;presetů Lightroom Classic a&nbsp;Camera Raw

Kompletní průvodce nástroji v&nbsp;Lightroom Classic při převodu presetu do&nbsp;3D&nbsp;LUT pomocí Hald CLUT. Všechna nastavení jsou rozdělena do&nbsp;tří skupin podle toho, jak přesně je&nbsp;dokáže matematika tabulek LUT reprodukovat.

> [!IMPORTANT]
> **RAW versus PNG/TIFF:** Lightroom Classic a&nbsp;Adobe Camera Raw používají jinou matematiku barevného enginu pro&nbsp;**soubory RAW** a&nbsp;rastrové obrázky (**JPEG, PNG, TIFF**). Po&nbsp;importu referenční tabulky Hald CLUT (PNG) nejsou k&nbsp;dispozici profily fotoaparátu (např.&nbsp;*Adobe Color*, *Camera Vivid* nebo profily DCP třetích stran) a&nbsp;vyvážení bílé se&nbsp;přepočítává z&nbsp;kelvinů na&nbsp;relativní stupnici `-100…+100`. Kvůli těmto technickým vlastnostem samotného Lightroomu nelze mnoho RAW presetů přenést do&nbsp;LUT automaticky se&nbsp;100% přesností a&nbsp;vyžadují drobné ruční doladění před exportem.

## 1. Přenášejí se dokonale (používejte bez obav)

Tyto nástroje pracují přísně pixel po&nbsp;pixelu&nbsp;— mění barvu a&nbsp;jas konkrétního bodu bez závislosti na&nbsp;okolních pixelech. Do&nbsp;LUT se&nbsp;zapisují s&nbsp;maximální přesností:
* **White Balance (Teplota a&nbsp;odstín&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— lineární posun vyvážení barev (s&nbsp;ohledem na&nbsp;přepočet kelvinů, viz níže).
* **Exposure (Expozice)**&nbsp;— lineární změna celkového jasu.
* **Saturation (Sytost)**&nbsp;— rovnoměrná změna sytosti všech barev.
* **Tone Curve (Tonální křivka)**&nbsp;— jak celková parametrická/bodová křivka (RGB), tak křivky jednotlivých kanálů (Red, Green, Blue). *Nejlepší nástroj nahrazující posuvníky Stíny a&nbsp;Světla.*
* **HSL&nbsp;/ Color Mixer (Míchání barev)**&nbsp;— všechny karty: Hue (Odstín), Saturation (Sytost), Luminance (Světlost).
* **Color Grading (Barevné tónování&nbsp;/ Rozdělení tónů)**&nbsp;— barevná kola pro&nbsp;Shadows, Midtones, Highlights a&nbsp;posuvníky Blending a&nbsp;Balance.
* **Calibration (Kalibrace)**&nbsp;— všechny posuvníky úplně dole (Shadows Tint, Red/Green/Blue Primary Hue a&nbsp;Saturation). Přenášejí se skvěle a&nbsp;jsou klíčové pro&nbsp;většinu autorských presetů (ujistěte se, že je&nbsp;vybrána aktuální verze procesu **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Černobílý mixér)**&nbsp;— převod do&nbsp;monochromu a&nbsp;řízení jasu jednotlivých barev v&nbsp;ČB.

## 2. Přenášejí se se&nbsp;zkreslením (raději nahradit a&nbsp;vynulovat)

Tyto nástroje používají adaptivní nebo nelineární algoritmy. Při zápisu do&nbsp;mřížky LUT ztrácejí pružnost a&nbsp;na&nbsp;reálných fotografiích zkreslují:
* **Contrast (Kontrast)**&nbsp;— používá adaptivní křivku přesahující viditelný dynamický rozsah.
  *Čím nahradit:* jemně prohnout spodní a&nbsp;horní část v&nbsp;**Tone Curve**.
* **Vibrance (Živost)**&nbsp;— chrání pleťové tóny, ale v&nbsp;LUT je&nbsp;tato ochrana zjednodušena a&nbsp;obličeje mohou být příliš oranžové.
  *Čím nahradit:* vynulovat na&nbsp;0&nbsp;a&nbsp;zvýšit sytost jednotlivých barev v&nbsp;**HSL**.
* **Highlights a&nbsp;Shadows (Světla a&nbsp;Stíny)**&nbsp;— v&nbsp;Lightroomu fungují lokálně (zohledňují jas okolních oblastí pro&nbsp;zachování detailů). V&nbsp;LUT se&nbsp;chovají jako hrubá křivka a&nbsp;obraz zplošťují.
  *Čím nahradit:* jemně vytvarovat spodní a&nbsp;horní část v&nbsp;**Tone Curve**.
* **Whites a&nbsp;Blacks (Bílé a&nbsp;Černé)**&nbsp;— pracují s&nbsp;ořezem jasu, který při převodu do&nbsp;LUT často přehání nebo utápí kontrast na&nbsp;okrajích.
  *Čím nahradit:* posunout krajní body v&nbsp;**Tone Curve**.
* **Profile (Profil fotoaparátu úplně nahoře)**&nbsp;— vlastní profily nebo profily fotoaparátu (*Camera Standard*, *Vivid* atd.) obsahují skryté LUT a&nbsp;křivky, které se&nbsp;na&nbsp;PNG tabulku Hald CLUT neaplikují. Používá-li preset neutrální základní profil (**Adobe Standard**&nbsp;/ **Color**)&nbsp;— vše je&nbsp;v&nbsp;pořádku; používá-li profil fotoaparátu&nbsp;— při přenosu na&nbsp;PNG se&nbsp;mohou změnit kontrast i&nbsp;odstíny.
* **Temp a&nbsp;Tint v&nbsp;kelvinech (Vyvážení bílé RAW)**&nbsp;— pokud preset ukládal vyvážení bílé v&nbsp;absolutních kelvinech (např.&nbsp;*As&nbsp;Shot* nebo 5500&nbsp;K), při aplikaci na&nbsp;PNG se&nbsp;posuvník **Temp** na&nbsp;stupnici `-100…+100` může posunout jinak než u&nbsp;RAW. Vždy vizuálně zkontrolujte, zda teplost odstínu na&nbsp;tabulce Hald odpovídá referenční fotografii.

## 3. Nepřenášejí se nebo poškozují LUT (bezpodmínečně vypnout)

Tyto nástroje analyzují okolní pixely, geometrii záběru nebo překrývají textury. Na&nbsp;hladkém přechodu tabulky Hald vytvářejí digitální artefakty a&nbsp;parazitní barvy:
* **Texture (Textura)**&nbsp;— lokální mikrokontrast (vynulovat na&nbsp;**0**).
* **Clarity (Zřetelnost)**&nbsp;— lokální kontrast středních tónů (vynulovat na&nbsp;**0**).
* **Dehaze (Odstranění oparu)**&nbsp;— prostorová analýza hloubky a&nbsp;kontrastu (vynulovat na&nbsp;**0**).
* **Sharpening (Doostření) a&nbsp;Noise Reduction (Redukce šumu)**&nbsp;— na&nbsp;kartě Detail (vynulovat vše na&nbsp;**0**).
* **Vignetting (Vinětace)**&nbsp;— na&nbsp;kartách Lens Corrections a&nbsp;Effects (vynulovat na&nbsp;**0**).
* **Grain (Zrno)**&nbsp;— přidává náhodný šum na&nbsp;tabulku Hald, který se&nbsp;v&nbsp;LUT promění v&nbsp;vadné pixely (vynulovat na&nbsp;**0**).
* **Lens Corrections** (Korekce zkreslení a&nbsp;chromatické aberace)&nbsp;— zrušit všechna zaškrtnutí.
* **Masky (Masks)**&nbsp;— přechody, štětce, radiální filtry a&nbsp;zejména **AI masky** (výběr oblohy, objektu, osob)&nbsp;— zcela odstranit před kopírováním úprav na&nbsp;Hald.

## Rychlý postup exportu Hald z&nbsp;Lightroom Classic

1. Importujte do&nbsp;**Lightroom Classic** referenční obrazec **Hald CLUT** (nebo **OBS CLUT**) požadované velikosti vygenerovaný v&nbsp;**Aura LUT Converter**.
2. V&nbsp;modulu **Develop** se&nbsp;ujistěte, že&nbsp;v&nbsp;části **Basic&nbsp;→ Profile** je&nbsp;vybrán základní profil **Adobe Standard** (nebo **Color**).
3. Použijte požadovaný preset a&nbsp;poté vynulujte prostorové a&nbsp;adaptivní korekce: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, a&nbsp;odstraňte všechny lokální a&nbsp;AI masky.
4. Pro&nbsp;jemné doladění barev a&nbsp;kontrastu používejte výhradně **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** a&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Otevřete okno exportu (**File&nbsp;→ Export**) a&nbsp;zkontrolujte 4&nbsp;povinné parametry:
   * **File Settings&nbsp;→ Image Format:** přísně **PNG** nebo **TIFF** (bez komprese nebo s&nbsp;kompresí **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** přísně **sRGB** a&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **vypnout** (zaškrtávací políčko musí být zrušeno, aby zůstalo zachováno přesné rozlišení tabulky, např.&nbsp;512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **vypnout** (zaškrtávací políčko výstupního doostření zrušeno).
6. Převeďte výsledný soubor do&nbsp;**.CUBE** (nebo jiného požadovaného formátu) v&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Praktický tip pro&nbsp;přesné doladění barev:** lidské oko nevidí barvu na&nbsp;barevných čtverečcích Hald CLUT tak, jak ji&nbsp;čte matematika. Proto je&nbsp;mnohem pohodlnější preset doladit na&nbsp;běžné kontrolní fotografii importované do&nbsp;Lightroomu jako **rastrový obrázek (16bitové PNG nebo TIFF v&nbsp;sRGB)**, nikoli RAW. Takový snímek prochází naprosto stejným barevným enginem jako tabulka Hald CLUT: zapněte režim porovnání s&nbsp;referencí (**Reference View**, klávesa <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), dolaďte křivky a&nbsp;odstíny na&nbsp;kontrolním PNG/TIFF do&nbsp;úplné shody s&nbsp;původním RAW presetem a&nbsp;poté jednoduše zkopírujte hotová nastavení (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> ve&nbsp;Windows nebo <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> v&nbsp;macOS) na&nbsp;referenční Hald CLUT.
