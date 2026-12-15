# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;<b>Čeština</b></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** je&nbsp;specializovaný nástroj pro&nbsp;práci s&nbsp;vyhledávacími tabulkami barev (LUT) používanými při&nbsp;color gradingu fotografií, videa a&nbsp;filmového materiálu. Je&nbsp;navržen pro&nbsp;fotografy, kameramany, retušéry, střihače, koloristy, streamery a&nbsp;tvůrce obsahu.

Tato samostatná webová aplikace generuje bezztrátové neutrální (identity) šablony **Hald&nbsp;CLUT** pro&nbsp;tvorbu vlastních LUT a&nbsp;provádí dávkovou konverzi mezi formáty LUT s&nbsp;chirurgickou přesností pomocí tetraedrální 3D&nbsp;interpolace. Vestavěný interaktivní prohlížeč Před&nbsp;/ Po vám pomůže vyhodnotit a&nbsp;vybrat správnou LUT pro&nbsp;každý záběr.

**Aura LUT Converter** běží zcela lokálně ve&nbsp;vašem prohlížeči&nbsp;— žádné soubory se&nbsp;nikdy nenahrávají na&nbsp;server a&nbsp;nejsou použity žádné externí knihovny.

## Funkce

* **Presety z&nbsp;Lightroomu a&nbsp;Photoshopu&nbsp;— připravené pro&nbsp;jakýkoli střižnový program.** Proměňte své oblíbené barevné presety v&nbsp;univerzální 3D&nbsp;LUT pro&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio a&nbsp;kamerové monitory.
* **Naprosté soukromí a&nbsp;okamžitá rychlost.** Vše se&nbsp;zpracovává lokálně přímo ve&nbsp;vašem prohlížeči. Vaše zdrojové snímky, komerční presety a&nbsp;testovací záběry nikdy neopustí váš počítač.
* **Kontrola Před&nbsp;/ Po v&nbsp;reálném čase na&nbsp;vašich fotografiích a&nbsp;testovacích tabulkách.** Porovnávejte barevné úpravy živě pomocí interaktivní dělicí clony: kontrolujte pleťové tóny, plynulost přechodů i&nbsp;ořez ve&nbsp;stínech a&nbsp;světlech na&nbsp;referenčních tabulkách nebo&nbsp;vlastních fotografiích.
* **Chytrá ochrana proti poškozeným LUT.** Převodník vás automaticky upozorní, pokud se&nbsp;do&nbsp;LUT omylem zapekla vinětace, filmové zrno, doostření nebo&nbsp;pokud jde o&nbsp;prázdnou neutrální tabulku.
* **Dávková konverze.** Přetáhněte desítky souborů najednou, převeďte je&nbsp;současně do&nbsp;více formátů a&nbsp;stáhněte přehledně uspořádaný archiv ZIP.
* **Rychlé ovládání z&nbsp;klávesnice.** Procházejte LUT ve&nbsp;frontě, přepínejte testovací tabulky a&nbsp;fotografie, zapínejte/vypínejte náhled a&nbsp;odebírejte soubory ze&nbsp;seznamu přímo z&nbsp;klávesnice.

## Úplný seznam funkcí

* **Generování neutrálních předloh (Identity):**
  * Bezztrátové 16bitové PNG šablony **Hald CLUT** pro&nbsp;úrovně **Level&nbsp;4–16**.
  * Bezztrátová 16bitová šablona **OBS CLUT** (dlaždicové rozložení 8×8) pro&nbsp;OBS Studio a&nbsp;XSplit.
* **Import a&nbsp;dekódování formátů:**
  * Rastrové obrazy **Hald CLUT** a&nbsp;**OBS CLUT**: **PNG** (8/16bit, RGB/RGBA) a&nbsp;**TIFF** (8/16bit, RGB/RGBA, nekomprimované i&nbsp;komprimované pomocí **LZW** a&nbsp;**ZIP/Deflate** v&nbsp;pořadí bajtů IBM i&nbsp;Macintosh).
  * Textové 3D&nbsp;LUT: **.CUBE** (jakákoli krychlová velikost mřížky a&nbsp;vlastní rozsah vstupního signálu), **.3DL** (automatická detekce 8/10/12/16bitové hloubky a&nbsp;podpora shaper tabulky) a&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Textové 1D&nbsp;LUT: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** a&nbsp;**.LUT** s&nbsp;automatickým rozvinutím křivek do&nbsp;3D&nbsp;krychle 65³.
* **Kontrola kvality a&nbsp;diagnostika:**
  * Ověření hlaviček, bitové hloubky, barevného modelu (odmítnutí CMYK a&nbsp;stupňů šedi), čtvercového poměru stran a&nbsp;podporovaných rozlišení obrazu.
  * Automatická diagnostika 3D&nbsp;krychle na&nbsp;prázdné (identity) tabulky, šum a&nbsp;zrno, kontury doostření&nbsp;/ mikrokontrastu a&nbsp;prostorovou nerovnoměrnost (vinětace, přechody, masky).
* **Dávková konverze a&nbsp;balení:**
  * Hromadné načítání souborů přetažením (Drag&nbsp;&amp;&nbsp;Drop) nebo&nbsp;výběrem souborů s&nbsp;automatickým filtrováním duplicit.
  * Filtrování vstupních Hald snímků podle úrovně a&nbsp;automatické přeskakování zbytečných konverzí (převod souboru do&nbsp;naprosto stejného formátu a&nbsp;velikosti mřížky).
  * Tetraedrální 3D&nbsp;interpolace řídicích bodů (když se&nbsp;velikosti vstupní a&nbsp;výstupní mřížky liší) pro&nbsp;maximální barevnou přesnost.
  * Automatické zabalení dávkových výstupů do&nbsp;jednoho archivu ZIP, roztříděného do&nbsp;podsložek podle formátů při&nbsp;výběru více výstupních formátů.
* **Export:**
  * **.CUBE**&nbsp;— průmyslový standard ve&nbsp;32bitovém formátu s&nbsp;plovoucí desetinnou čárkou.
  * **.3DL**&nbsp;— 12bitový celočíselný formát (0–4095) s&nbsp;10bitovou shaper tabulkou (0–1023).
  * **.VLT**&nbsp;— 12bitový formát pro&nbsp;kamery Panasonic VariCam a&nbsp;Lumix (pevná mřížka 17³ a&nbsp;automatické formátování názvů souborů 8.3).
  * **OBS CLUT**&nbsp;— bezztrátový 16bitový PNG (512×512&nbsp;px, mřížka 64³ v&nbsp;dlaždicovém rozložení 8×8) pro&nbsp;OBS Studio a&nbsp;XSplit.
* **Interaktivní náhled a&nbsp;ovládání:**
  * Volitelný barevný prostor náhledu (**sRGB**&nbsp;/ **Display P3**) s&nbsp;automatickou detekcí možností monitoru.
  * Srovnání Před&nbsp;/ Po v&nbsp;reálném čase s&nbsp;posuvnou clonou a&nbsp;režimy rychlého zobrazení (Rozdělené zobrazení, Pouze LUT, Pouze originál).
  * 8&nbsp;procedurálních testovacích tabulek s&nbsp;vestavěnými popisy a&nbsp;podpora až 10&nbsp;uživatelských fotografií s&nbsp;detekcí duplicit.
  * Úplná lokalizace rozhraní a&nbsp;dokumentace s&nbsp;okamžitým živým přepínáním.
  * Klávesové zkratky pro&nbsp;procházení fronty LUT, odebírání položek, spuštění konverze, přepínání testovacích tabulek/fotografií a&nbsp;změnu režimů náhledu.

## Podporované velikosti mřížky

* **Vstupní tabulky:** **Hald CLUT Level&nbsp;4–16** (16³–256³), textové **3D&nbsp;LUT** jakékoli krychlové velikosti a&nbsp;**1D&nbsp;LUT** (256–4&nbsp;096+ bodů automaticky rozvinutých na&nbsp;65³).
* **Výstupní tabulky:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** a&nbsp;**Podle zdroje (1:1)**.

## Spuštění aplikace

Důrazně doporučujeme spouštět aplikaci online přes **GitHub Pages** na&nbsp;adrese **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (uložte si&nbsp;ji&nbsp;do&nbsp;záložek prohlížeče), abyste vždy používali nejnovější verzi.

V&nbsp;případě potřeby si&nbsp;můžete repozitář stáhnout a&nbsp;spustit aplikaci lokálně pomocí libovolného HTTP serveru (například vestavěného serveru Pythonu nebo&nbsp;Node.js):

#### Možnost 1: Python 3
V&nbsp;terminálu z&nbsp;kořenové složky projektu:

```bash
python -m http.server 8080
```

#### Možnost 2: Node.js
V&nbsp;terminálu z&nbsp;kořenové složky projektu (instalace není nutná&nbsp;— `npx` automaticky spustí lokální server):

```bash
npx serve -l 8080 .
```

Po&nbsp;spuštění otevřete `http://localhost:8080` v&nbsp;moderním prohlížeči (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Přímé otevření souboru `index.html` z&nbsp;disku (`file://`) nebude fungovat kvůli bezpečnostním omezením prohlížečů pro&nbsp;ES moduly (`type="module"`).

---

> [!NOTE]
> Původní rozhraní a&nbsp;dokumentace byly napsány v&nbsp;ruštině. Překlady do&nbsp;ostatních jazyků vznikly s&nbsp;pomocí AI. Pokud narazíte na&nbsp;nepřesnost nebo&nbsp;chcete nahlásit chybu, otevřete prosím **Issue** nebo&nbsp;**Pull Request** na&nbsp;GitHubu v&nbsp;angličtině nebo&nbsp;ruštině.

---

Šířeno pod&nbsp;**Mozilla Public License 2.0 (MPL-2.0)**. Podrobnosti naleznete v&nbsp;souboru [LICENSE](LICENSE).
