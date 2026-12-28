# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> <b>Čeština</b> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Dávkový převodník 3D/1D LUT, vizuální prohlížeč LUT a generátor referenčních obrazců (identity) Hald CLUT.**

Bezplatná samostatná webová aplikace pro fotografy, kameramany, retušéry, koloristy a streamery. Funguje kompletně v prohlížeči — bez nahrávání souborů na server, bez registrace a bez externích závislostí.

## Funkce programu

* **Dávkový převod a generování referencí.** Převádějte desítky LUT mezi formáty `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profil), `.ICC`, `.COSTYLEPACK` a `OBS CLUT` pomocí tetraedrické 3D interpolace a zabalte výsledky do strukturovaného archivu ZIP. Generujte bezztrátové 16bitové šablony **Hald CLUT** (Levels 4–16) a **OBS CLUT** pro tvorbu vlastních tabulek od nuly.
* **Presety a styly z fotoeditorů — připravené pro jakýkoli videoeditor.** Převeďte barevné úpravy z Lightroom, Camera Raw, Capture One, Photoshop nebo Affinity Photo do univerzálních 3D LUT pro DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio a kamerové monitory — nebo naopak vytvářejte barevné profily `.XMP` a styly `.COSTYLEPACK` z existujících LUT.
* **Plnohodnotný prohlížeč kolekcí LUT.** Načtěte do fronty celou složku nebo archiv s desítkami tabulek a procházejte je šipkami na klávesnici na velkém vizuálním monitoru. Porovnávejte před / po, hodnoťte barvy na 9 kalibračních tabulkách nebo vlastních fotografiích, upravujte intenzitu LUT (`0–100%`) a ukládejte srovnávací snímky.
* **Chytrá ochrana proti vadným LUT.** Převodník automaticky kontroluje každý soubor na prázdné (identity) tabulky, šum a zrno, artefakty doostření, nespojitosti křivek a prostorové efekty, jako je vinětace.
* **Naprosté soukromí a okamžitá rychlost.** Všechny soubory jsou dekódovány a zpracovávány lokálně v paměti vašeho prohlížeče. Vaše zdrojové soubory, komerční presety a testovací fotografie nikdy neopustí váš počítač.
* **Flexibilní nastavení a 20 jazyků rozhraní.** Podpora barevných prostorů **sRGB** a **Display P3**, volitelné ukládání nastavení a nahraných fotografií v prohlížeči a vestavěná nápověda s návody krok za krokem.

## Podpora formátů

* **Všechny otevřené a aktuální formáty 3D LUT a 1D LUT.** Převodník čte a převádí běžné textové i binární formáty 3D a 1D tabulek (včetně `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` a různých 1D formátů).
* **Soubory `.XMP`.** Podporuje import a export kreativních profilů pro Adobe Lightroom a Camera Raw obsahujících vloženou 3D tabulku. Běžné presety s parametry vyvolání (expozice, tonální křivky, barevné posuvníky) nejsou přímo **podporovány**. Chcete-li takový preset převést do LUT, aplikujte jej na referenční obraz **Hald CLUT** a nahrajte výsledný obrázek do převodníku (podrobnější návod najdete přímo v aplikaci).

## Spuštění

Důrazně doporučujeme spouštět aplikaci online přes **GitHub Pages** na adrese **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (nezapomeňte si ji přidat do záložek prohlížeče), abyste vždy používali nejnovější verzi se všemi aktualizacemi a novinkami.

Pro lokální spuštění (kontrola aktualizací nebude fungovat) není vyžadováno sestavení ani instalace závislostí — stačí spustit libovolný statický HTTP server z kořenové složky aplikace:

#### Možnost 1: Python 3
V příkazovém řádku z kořenové složky aplikace:

```bash
python -m http.server 8080
```

#### Možnost 2: Node.js
V příkazovém řádku z kořenové složky aplikace (instalace balíčků není nutná — `npx` spustí lokální server automaticky):

```bash
npx serve -l 8080 .
```

Po spuštění otevřete `http://localhost:8080` v moderním prohlížeči (`Chrome`, `Edge`, `Firefox`, `Safari`). Pro přetahování složek a maximální výkon Canvasu jsou nejvhodnější prohlížeče založené na Chromiu.

> [!WARNING]
> Přímé otevření `index.html` z disku (`file:///`) nebude fungovat kvůli bezpečnostním omezením prohlížečů pro ES moduly (`type="module"`).

## Klávesové zkratky

Najeďte kurzorem na položku **„Klávesové zkratky“** v záhlaví aplikace a zobrazí se kompletní přehled pro váš OS (Windows/Linux nebo macOS). Základní klávesy:

| Klávesa | Akce |
| :--- | :--- |
| `↑` / `↓` | Předchozí / další LUT ve frontě |
| `Delete` / `Backspace` | Odstranit vybrané soubory z fronty |
| `Ctrl/Cmd + A` | Vybrat všechny soubory ve frontě |
| `Ctrl/Cmd + Enter` | Spustit převod |
| `←` / `→` | Předchozí / další testovací tabulka nebo fotografie |
| `1` / `2` / `3` | Režimy monitoru: Rozdělené zobrazení / Pouze LUT / Originál |
| `0` | Zapnout / vypnout vizuální monitor |
| `Ctrl/Cmd + S` | Uložit snímek |
| `Ctrl/Cmd + Shift + S` | Uložit snímek v jiném formátu |
| `H` nebo `?` | Otevřít vestavěnou nápovědu |
| `Esc` | Zavřít otevřené okno nebo nabídku |

## Struktura projektu

```text
┌── index.html                  # Kostra rozhraní
├── assets/                     # Styly, loga a lokální písma
├── js/
│   ├── app.js                  # Inicializace a koordinace modulů
│   ├── core/                   # Komponenty jádra
│   ├── codecs/                 # Analyzátory a generátory formátů
│   └── ui/                     # Komponenty rozhraní a modální okna
├── locales/                    # Překladové slovníky (20 jazyků)
└── docs/                       # Vestavěná nápověda a historie verzí
```

---

> [!NOTE]
> Původní rozhraní a dokumentace byly napsány v ruštině. Překlady do ostatních jazyků byly vytvořeny pomocí AI. Pokud si všimnete nepřesnosti nebo chcete nahlásit chybu, otevřete prosím **Issue** nebo **Pull Request** na GitHubu v angličtině nebo ruštině.

Pokud vám tento projekt pomohl, hvězdička na GitHubu ho pomůže najít i ostatním ⭐

Projekt je šířen pod svobodnou licencí **Mozilla Public License 2.0 (MPL-2.0)**. Podrobnosti viz soubor [LICENSE](LICENSE).

---

<p align="center">
  Obarvěte svůj život!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Otevřít Aura LUT Converter →</a></strong>
</p>

---

*Tento projekt není přidružen, spojen, autorizován, schválen ani jakýmkoli způsobem oficiálně propojen se společnostmi Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio atd. Všechny názvy produktů, společností a loga jsou ochrannými známkami™ nebo registrovanými® ochrannými známkami jejich příslušných vlastníků.*
