# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> <b>Nederlands</b> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Batchconverter voor 3D/1D-LUT’s, visuele LUT-viewer en generator voor Hald CLUT-referentiebestanden (identity).**

Een gratis, zelfstandige webapplicatie voor fotografen, videografen, retoucheurs, coloristen en streamers. Werkt volledig in uw browser — zonder bestanden naar een server te uploaden, zonder registratie en zonder externe afhankelijkheden.

## Functies

* **Batchconversie & referentiegeneratie.** Converteer tientallen LUT’s tussen `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profiel), `.ICC`, `.COSTYLEPACK` en `OBS CLUT` met tetraëdrische 3D-interpolatie en verpak de resultaten in een gestructureerd ZIP-archief. Genereer verliesvrije 16-bits **Hald CLUT**- (Levels 4–16) en **OBS CLUT**-sjablonen om uw eigen LUT’s vanaf nul op te bouwen.
* **Presets & stijlen uit foto-editors — klaar voor elke video-editor.** Zet kleurcorrecties uit Lightroom, Camera Raw, Capture One, Photoshop of Affinity Photo om in universele 3D-LUT’s voor DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio en cameramonitoren — of bouw andersom `.XMP`-kleurprofielen en `.COSTYLEPACK`-stijlen op basis van bestaande LUT’s.
* **Volwaardige viewer voor LUT-collecties.** Laad een volledige map of een archief met tientallen tabellen in de wachtrij en blader er met de pijltoetsen doorheen op de grote visuele monitor. Vergelijk voor / na, beoordeel kleuren op 9 kalibratiekaarten of uw eigen foto’s, pas de LUT-intensiteit (`0–100%`) aan en sla vergelijkingsopnamen op.
* **Slimme bescherming tegen defecte LUT’s.** De converter controleert elk bestand automatisch op lege (identity-)tabellen, ruis en korrel, verscherpingsartefacten, curve-onderbrekingen en ruimtelijke effecten zoals vignettering.
* **Volledige privacy & directe snelheid.** Alle bestanden worden lokaal in het geheugen van uw browser gedecodeerd en verwerkt. Uw bronbestanden, commerciële presets en testfoto’s verlaten nooit uw computer.
* **Flexibele instellingen & 20 interfacetalen.** Ondersteuning voor de kleurruimten **sRGB** en **Display P3**, optioneel opslaan van instellingen en geüploade foto’s in uw browser en ingebouwde documentatie met stapsgewijze handleidingen.

## Formaatondersteuning

* **Alle open, moderne 3D-LUT- en 1D-LUT-formaten.** De converter leest en converteert gangbare tekst- en binaire 3D- en 1D-tabelformaten (waaronder `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` en diverse 1D-formaten).
* **`.XMP`-bestanden.** Ondersteunt het importeren en exporteren van creatieve profielen voor Adobe Lightroom en Camera Raw met een ingesloten 3D-tabel. Standaard ontwikkelpresets met schuifregelaars (belichting, tooncurven, kleurschuifregelaars) worden **niet direct ondersteund**. Om zo’n preset om te zetten in een LUT, past u deze toe op een **Hald CLUT**-referentiebeeld en laadt u het resultaat in de converter (uitgebreide instructies zijn beschikbaar in de app).

## De applicatie starten

Het wordt sterk aanbevolen om de applicatie online te starten via **GitHub Pages** op **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (voeg de pagina toe aan uw bladwijzers) zodat u altijd de nieuwste versie met alle updates en functies gebruikt.

Voor lokaal gebruik (updatecontroles werken dan niet) is geen build-stap of installatie van afhankelijkheden nodig — start eenvoudig een statische HTTP-server vanuit de hoofdmap van de applicatie:

#### Optie 1: Python 3
In uw terminal vanuit de hoofdmap van de applicatie:

```bash
python -m http.server 8080
```

#### Optie 2: Node.js
In uw terminal vanuit de hoofdmap van de applicatie (geen installatie vereist — `npx` start automatisch een lokale server):

```bash
npx serve -l 8080 .
```

Open daarna `http://localhost:8080` in een moderne browser (`Chrome`, `Edge`, `Firefox`, `Safari`). Browsers op basis van Chromium worden aanbevolen voor het slepen van mappen en maximale Canvas-prestaties.

> [!WARNING]
> Het rechtstreeks openen van `index.html` vanaf de schijf (`file:///`) werkt niet vanwege beveiligingsbeperkingen van browsers voor ES-modules (`type="module"`).

## Sneltoetsen

Plaats de muisaanwijzer op **“Sneltoetsen”** in de kopbalk van de applicatie om het volledige overzicht voor uw besturingssysteem (Windows/Linux of macOS) te bekijken. Belangrijkste sneltoetsen:

| Toets | Actie |
| :--- | :--- |
| `↑` / `↓` | Vorige / volgende LUT in de wachtrij |
| `Delete` / `Backspace` | Geselecteerde bestanden uit de wachtrij verwijderen |
| `Ctrl/Cmd + A` | Alle bestanden in de wachtrij selecteren |
| `Ctrl/Cmd + Enter` | Conversie starten |
| `←` / `→` | Vorige / volgende testkaart of foto |
| `1` / `2` / `3` | Monitormodi: Gesplitste weergave / Alleen LUT / Origineel |
| `0` | Visuele monitor in- / uitschakelen |
| `Ctrl/Cmd + S` | Momentopname opslaan |
| `Ctrl/Cmd + Shift + S` | Momentopname in een ander formaat opslaan |
| `H` of `?` | Ingebouwde help openen |
| `Esc` | Geopend venster of menu sluiten |

## Projectstructuur

```text
┌── index.html                  # Indeling van de interface
├── assets/                     # Stijlen, logo’s en lokale lettertypen
├── js/
│   ├── app.js                  # Initialisatie en modulecoördinatie
│   ├── core/                   # Kerncomponenten
│   ├── codecs/                 # Formaatparsers en -generators
│   └── ui/                     # UI-componenten en modale vensters
├── locales/                    # Vertaalwoordenboeken (20 talen)
└── docs/                       # Ingebouwde help en versiegeschiedenis
```

---

> [!NOTE]
> De oorspronkelijke interface en documentatie zijn in het Russisch geschreven. Vertalingen naar andere talen zijn tot stand gekomen met behulp van AI. Als u een onnauwkeurigheid opmerkt of een bug wilt melden, open dan een **Issue** of **Pull Request** op GitHub in het Engels of Russisch.

Als u dit project nuttig vindt, helpt een ster op GitHub anderen om het te ontdekken ⭐

Uitgebracht onder de vrije licentie **Mozilla Public License 2.0 (MPL-2.0)**. Zie het bestand [LICENSE](LICENSE) voor meer informatie.

---

<p align="center">
  Kleur je leven!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Aura LUT Converter openen →</a></strong>
</p>

---

*Dit project is niet gelieerd aan, geassocieerd met, geautoriseerd door, goedgekeurd door of op enige wijze officieel verbonden met Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, enz. Alle product-, bedrijfsnamen en logo’s zijn handelsmerken™ of geregistreerde® handelsmerken van hun respectieve eigenaars.*
