<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** je&nbsp;aplikace pro&nbsp;práci s&nbsp;vyhledávacími tabulkami barev (LUT), které se&nbsp;používají při barevných korekcích (color gradingu) fotografií, videí a&nbsp;filmového materiálu. Je&nbsp;navržena pro&nbsp;fotografy, kameramany, retušéry, střihače, koloristy, streamery a&nbsp;tvůrce obsahu.

Tato samostatná webová aplikace dokáže generovat referenční obrazce Identity Hald CLUT pro&nbsp;tvorbu vlastních LUT a&nbsp;dávkově s&nbsp;vysokou přesností převádět soubory LUT z&nbsp;jednoho formátu do&nbsp;druhého pomocí tetraedrické 3D&nbsp;interpolace. Vestavěný interaktivní náhled Před / Po pomáhá vybrat ten správný LUT pro&nbsp;každý projekt.

**Aura LUT Converter** běží zcela lokálně ve&nbsp;vašem prohlížeči, bez nahrávání souborů na&nbsp;jakýkoli server a&nbsp;bez externích závislostí.

## Hlavní funkce

* **Presety z&nbsp;Lightroomu a&nbsp;Photoshopu&nbsp;— v&nbsp;jakémkoli videoeditoru.** Převeďte své oblíbené barevné presety na&nbsp;univerzální 3D&nbsp;LUT pro&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio a&nbsp;kamerové monitory.
* **Úplné soukromí a&nbsp;okamžitá rychlost.** Všechny soubory jsou zpracovávány přímo ve&nbsp;vašem prohlížeči. Zdrojový materiál, komerční presety ani testovací snímky nikdy neopustí váš počítač.
* **Živý náhled Před / Po na&nbsp;vlastních fotografiích a&nbsp;testovacích obrazcích.** Hodnoťte chování LUT v&nbsp;reálném čase pomocí posuvníku: kontrolujte pleťové tóny, plynulost přechodů a&nbsp;ořez stínů i&nbsp;světel na&nbsp;diagnostických obrazcích nebo vlastních fotografiích.
* **Inteligentní ochrana před vadnými LUT.** Převodník automaticky upozorní, pokud se&nbsp;do&nbsp;LUT omylem dostala vinětace, filmové zrno nebo doostření, případně pokud je&nbsp;tabulka prázdná (identitní).
* **Dávkový převod.** Přetáhněte desítky souborů najednou, převeďte je&nbsp;současně do&nbsp;několika formátů a&nbsp;stáhněte přehledně strukturovaný archiv ZIP.
* **Kompletní ovládání z&nbsp;klávesnice.** Rychle procházejte načtené LUT, přepínejte testovací obrazce a&nbsp;fotografie, zapínejte nebo vypínejte náhled a&nbsp;odstraňujte nepotřebné soubory z&nbsp;fronty klávesovými zkratkami.

## Úplný seznam funkcí

* **Generování referenčních obrazců (Identity Hald CLUT):**
  * Bezztrátové 16bitové PNG obrazce **Hald CLUT** pro&nbsp;**Level&nbsp;4–16**.
  * 16bitový referenční obrazec **OBS CLUT** (dlaždicové rozložení 8×8) pro&nbsp;OBS Studio a&nbsp;XSplit.
* **Import a&nbsp;dekódování formátů:**
  * Rastrové obrazce **Hald CLUT** a&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;bitů, RGB/RGBA) a&nbsp;**TIFF** (8/16&nbsp;bitů, RGB/RGBA, bez komprese nebo komprimovaný pomocí **LZW** a&nbsp;**ZIP/Deflate** v&nbsp;pořadí bajtů IBM a&nbsp;Macintosh).
  * Textové 3D&nbsp;LUT: **.CUBE** (libovolná kubická velikost mřížky a&nbsp;vlastní rozsah signálu/vstupu), **.3DL** (automatická detekce 8/10/12/16bitové hloubky a&nbsp;podpora tabulky shaper) a&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Textové 1D&nbsp;LUT: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** s&nbsp;automatickým rozvinutím křivek do&nbsp;plné 3D&nbsp;krychle 65³.
* **Kontrola kvality a&nbsp;diagnostika:**
  * Ověření hlaviček, bitové hloubky, barevného modelu (odmítnutí CMYK a&nbsp;odstínů šedi), čtvercového poměru stran a&nbsp;podporovaných rozlišení.
  * Automatická analýza 3D&nbsp;krychle na&nbsp;prázdné (identitní) tabulky, šum/zrno, doostření/mikrokontrast a&nbsp;prostorové nerovnoměrnosti (vinětaci, přechody, masky).
* **Dávkový převod a&nbsp;balení:**
  * Hromadné načítání přetažením nebo přes dialogové okno s&nbsp;automatickým filtrováním duplicit.
  * Filtrování podle vstupní úrovně Hald a&nbsp;automatické přeskakování zbytečných převodů (převod souboru do&nbsp;naprosto stejného formátu a&nbsp;velikosti mřížky).
  * Tetraedrická 3D&nbsp;interpolace uzlů (když se&nbsp;velikosti vstupní a&nbsp;výstupní mřížky liší) pro&nbsp;maximální barevnou věrnost.
  * Zabalení převedených souborů do&nbsp;jednoho archivu ZIP s&nbsp;automatickým rozdělením do&nbsp;podsložek při výběru více výstupních formátů.
* **Export:**
  * **.CUBE**&nbsp;— oborový standard s&nbsp;32bitovou přesností s&nbsp;plovoucí desetinnou čárkou.
  * **.3DL**&nbsp;— 12bitový formát (0–4095) s&nbsp;10bitovou tabulkou shaper (0–1023).
  * **.VLT**&nbsp;— 12bitový formát pro&nbsp;kamery Panasonic VariCam a&nbsp;Lumix (pevná mřížka 17³ a&nbsp;automatická normalizace názvů souborů na&nbsp;standard 8.3).
  * **OBS CLUT**&nbsp;— bezztrátový 16bitový rastrový PNG (512×512&nbsp;px, mřížka 64³ v&nbsp;dlaždicovém rozložení 8×8).
* **Interaktivní náhled a&nbsp;ovládání:**
  * Výběr barevného gamutu náhledu (**sRGB**&nbsp;/ **Display P3**) s&nbsp;automatickou detekcí podpory monitoru.
  * Posuvník porovnání Před / Po v&nbsp;reálném čase a&nbsp;okamžité přepínání režimů (Rozdělený pohled, Pouze LUT, Pouze originál).
  * 8&nbsp;procedurálních diagnostických obrazců s&nbsp;vestavěnými popisy a&nbsp;podpora až 10&nbsp;vlastních fotografií s&nbsp;detekcí duplicit.
  * Kompletní lokalizace rozhraní a&nbsp;vestavěné dokumentace s&nbsp;okamžitým přepínáním.
  * Ovládání z&nbsp;klávesnice: procházení LUT ve&nbsp;frontě, odstraňování položek, spuštění převodu, přepínání testovacích obrazců a&nbsp;fotografií a&nbsp;ovládání režimů zobrazení.

## Podporované velikosti mřížky

* **Vstupní obrazce a&nbsp;tabulky:** **Hald CLUT Level&nbsp;4–16** (16³–256³), textové **3D&nbsp;LUT** libovolné kubické velikosti a&nbsp;**1D&nbsp;LUT** (256–4&nbsp;096+ bodů automaticky rozvinutých na&nbsp;65³).
* **Výstupní tabulky:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** a&nbsp;**Jako zdroj (1:1)**. Podrobné specifikace a&nbsp;doporučení pro&nbsp;výběr mřížky najdete v&nbsp;[Příručce formátů a&nbsp;velikostí mřížky LUT](help-formats.md).

## Historie verzí

Úplný seznam změn si můžete přečíst na stránce [Historie verzí](changelog.md).

## O autorovi

**Aura LUT Converter** vytvořil **Alexey Frolov**, ruský fotograf, retušér a&nbsp;tvůrce obsahu. Projekt vznikl z&nbsp;nedostatku nástroje, který by byl zároveň lehký, rychlý a&nbsp;spolehlivý při převodu a&nbsp;kontrole tabulek LUT&nbsp;— a&nbsp;to i&nbsp;mezi komerčním softwarem.

Repozitář projektu je&nbsp;dostupný na&nbsp;[GitHubu](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Původní rozhraní a&nbsp;dokumentace byly napsány v&nbsp;ruštině. Překlady do&nbsp;ostatních jazyků vznikly s&nbsp;pomocí AI. Pokud narazíte na&nbsp;nepřesnost nebo chcete nahlásit chybu, založte prosím **Issue** nebo **Pull Request** na&nbsp;GitHubu v&nbsp;angličtině nebo ruštině.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
