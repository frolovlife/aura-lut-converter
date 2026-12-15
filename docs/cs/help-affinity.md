# Tvorba LUT z&nbsp;vrstev úprav Affinity Photo

V&nbsp;**Affinity Photo** je&nbsp;k&nbsp;dispozici praktická sada vrstev úprav (*Adjustment Layers*), ale chybí vestavěný export zásobníku korekcí do&nbsp;**.CUBE** nebo **.3DL** (funkce *Infer LUT* slouží pouze k&nbsp;odhadu barev ze dvou fotografií bez kontroly nad mřížkou). Pomocí **Hald CLUT** můžete uložit jakoukoli barevnou korekci z&nbsp;Affinity Photo jako plnohodnotný soubor 3D&nbsp;LUT bez ztráty kvality.

## 1. Co se&nbsp;přenáší dokonale (používejte bez obav)

Jakékoli vrstvy úprav (**Adjustment Layers**) a&nbsp;výplňové vrstvy měnící barvu a&nbsp;jas pixel po&nbsp;pixelu se&nbsp;do&nbsp;Hald CLUT zapisují bez zkreslení:
* **Curves (Křivky) a&nbsp;Levels (Úrovně)**&nbsp;— celková křivka jasu (*Master*) a&nbsp;úpravy po&nbsp;kanálech (*Red*, *Green*, *Blue*).
* **Selective Color (Selektivní barva)**&nbsp;— jemné doladění jednotlivých barevných rozsahů a&nbsp;neutrálních tónů.
* **Color Balance (Vyvážení barev)**&nbsp;— oddělené vyvážení stínů, středních tónů a&nbsp;světel.
* **HSL (Odstín&nbsp;/ Sytost&nbsp;/ Světlost) a&nbsp;Vibrance (Živost)**&nbsp;— globální a&nbsp;sektorová korekce sytosti.
* **Channel Mixer (Míchání kanálů) a&nbsp;Black&nbsp;&amp;&nbsp;White (Černobílý)**&nbsp;— křížová práce s&nbsp;kanály a&nbsp;monochrom.
* **Gradient Map (Mapování přechodu), Photo Filter (Fotografický filtr), Recolour a&nbsp;LUT**&nbsp;— včetně sloučení několika hotových LUT do&nbsp;jedné.
* **Fill Layer (Výplňové vrstvy) a&nbsp;režimy prolnutí**&nbsp;— tónovací vrstvy v&nbsp;režimech *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* s&nbsp;libovolným krytím (*Opacity*).

## 2. Co vypnout před exportem

Stejně jako v&nbsp;jiných editorech vyvolávají prostorové efekty a&nbsp;masky závislé na&nbsp;souřadnicích pixelů artefakty na&nbsp;tabulce:
* **Masky vrstev (Masks)**&nbsp;— masky vestavěné ve&nbsp;vrstvách úprav i&nbsp;samostatné maskovací vrstvy (odstraňte je&nbsp;nebo zrušte zaškrtnutí viditelnosti v&nbsp;panelu *Layers*).
* **Živé filtry (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (zcela vypněte nebo odstraňte).
* **Efekty vrstvy (Layer Effects / FX)**&nbsp;— záře, překrytí přechodem (*Gradient Overlay*) a&nbsp;obrysy.

## Postup krok za&nbsp;krokem při tvorbě LUT přes Hald CLUT

1. Vygenerujte v&nbsp;**Aura LUT Converter** referenční obrazec (**Identity Hald CLUT**&nbsp;— optimálně **Level&nbsp;8&nbsp;— 512×512&nbsp;px** nebo **OBS CLUT**).
2. Otevřete stažené PNG v&nbsp;**Affinity Photo** a&nbsp;zkontrolujte barevnou hloubku a&nbsp;profil dokumentu přes **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bitů na&nbsp;kanál).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Zkopírujte svou skupinu vrstev úprav z&nbsp;pracovního dokumentu nad vrstvu s&nbsp;Hald CLUT (nebo proveďte úpravy v&nbsp;modulu **Develop Persona** po&nbsp;předchozím vypnutí *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* a&nbsp;*Post-Crop Vignette*).
4. Ujistěte se, že&nbsp;všechny masky a&nbsp;živé filtry jsou vypnuté a&nbsp;velikost plátna zůstala nezměněna (512×512&nbsp;px).
5. Otevřete okno exportu (**File&nbsp;→ Export**) a&nbsp;nastavte parametry:
   * **Formát:** **PNG** nebo **TIFF**.
   * **Pixel Format:** **Use document format** nebo výslovně **RGB 16-bit** (16&nbsp;bitů).
   * **Size:** ponechte původní velikost (512×512&nbsp;px) bez změny měřítka.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Načtěte uložený soubor do&nbsp;modulu **«Dávkový převodník»** v&nbsp;**Aura LUT Converter** a&nbsp;převeďte jej do&nbsp;**.CUBE** (doporučuje se mřížka **33×33×33**) nebo do&nbsp;požadovaného formátu.

> [!TIP]
> Pokud vytváříte barevnou korekci v&nbsp;**Affinity Photo** od&nbsp;nuly speciálně pro&nbsp;budoucí LUT, je&nbsp;velmi praktické umístit v&nbsp;dokumentu dvě spodní vrstvy: testovací fotografii a&nbsp;tabulku **Hald CLUT**, a&nbsp;nad ně přidat společnou skupinu vrstev úprav. Dolaďte barvu při pohledu na&nbsp;fotografii a&nbsp;před exportem jednoduše skryjte vrstvu fotografie, aby zůstala pouze upravená **Hald CLUT**.
