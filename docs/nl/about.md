<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** is&nbsp;een applicatie voor&nbsp;het&nbsp;werken met&nbsp;kleur-opzoektabellen (LUT’s) die&nbsp;worden gebruikt bij&nbsp;color grading van&nbsp;foto’s, video’s en&nbsp;filmmateriaal. De&nbsp;app is&nbsp;ontworpen voor&nbsp;fotografen, videografen, retoucheurs, editors, coloristen, streamers en&nbsp;contentmakers.

Deze zelfstandige web-app kan Identity Hald CLUT-kaarten genereren om&nbsp;je&nbsp;eigen LUT’s te&nbsp;maken en&nbsp;LUT-bestanden in&nbsp;batch nauwkeurig van&nbsp;het&nbsp;ene naar het&nbsp;andere formaat converteren met&nbsp;behulp van&nbsp;tetraëdrische 3D-interpolatie. Een ingebouwde interactieve Voor / Na-viewer helpt bij&nbsp;het&nbsp;kiezen van&nbsp;de&nbsp;juiste LUT voor&nbsp;elk project.

**Aura LUT Converter** draait volledig lokaal in&nbsp;je&nbsp;browser, zonder bestanden naar een server te&nbsp;uploaden en&nbsp;zonder externe afhankelijkheden.

## Belangrijkste functies

* **Lightroom- &amp;&nbsp;Photoshop-presets&nbsp;— in&nbsp;elke video-editor.** Zet je&nbsp;favoriete kleurpresets om&nbsp;in&nbsp;universele 3D-LUT’s voor&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio en&nbsp;cameramonitoren.
* **Volledige privacy &amp;&nbsp;directe snelheid.** Alle bestanden worden rechtstreeks in&nbsp;je&nbsp;browser verwerkt. Bronmateriaal, commerciële presets en&nbsp;testbeelden verlaten nooit je&nbsp;computer.
* **Live Voor / Na-inspectie op&nbsp;je&nbsp;eigen foto’s &amp;&nbsp;testkaarten.** Beoordeel de&nbsp;werking van&nbsp;een LUT in&nbsp;realtime met&nbsp;de&nbsp;schuifregelaar: controleer huidtinten, vloeiende kleurovergangen en&nbsp;clipping in&nbsp;schaduwen en&nbsp;hooglichten op&nbsp;diagnosekaarten of&nbsp;je&nbsp;eigen foto’s.
* **Slimme bescherming tegen defecte LUT’s.** De&nbsp;converter waarschuwt automatisch als er&nbsp;per&nbsp;ongeluk vignettering, filmkorrel of&nbsp;verscherping in&nbsp;een LUT is&nbsp;terechtgekomen, of&nbsp;als de&nbsp;tabel leeg (identiteit) is.
* **Batchconversie.** Sleep tientallen bestanden tegelijk naar het&nbsp;venster, converteer ze&nbsp;tegelijkertijd naar meerdere formaten en&nbsp;download een overzichtelijk gestructureerd ZIP-archief.
* **Volledige toetsenbordbediening.** Blader snel door geladen LUT’s, wissel tussen testkaarten en&nbsp;foto’s, schakel het&nbsp;voorbeeld in&nbsp;of&nbsp;uit en&nbsp;verwijder overbodige bestanden uit&nbsp;de&nbsp;wachtrij met&nbsp;sneltoetsen.

## Volledige functielijst

* **Genereren van&nbsp;referentiekaarten (Identity Hald CLUT):**
  * Verliesvrije 16-bits **Hald CLUT**-PNG-kaarten voor&nbsp;**Level&nbsp;4–16**.
  * 16-bits **OBS CLUT**-referentiekaart (8×8-tegelindeling) voor&nbsp;OBS Studio en&nbsp;XSplit.
* **Formaatimport &amp;&nbsp;decodering:**
  * Raster-**Hald CLUT**- en&nbsp;**OBS CLUT**-kaarten: **PNG** (8/16-bit, RGB/RGBA) en&nbsp;**TIFF** (8/16-bit, RGB/RGBA, ongecomprimeerd of&nbsp;gecomprimeerd met&nbsp;**LZW** en&nbsp;**ZIP/Deflate** in&nbsp;IBM- en&nbsp;Macintosh-bytevolgorde).
  * Tekstgebaseerde 3D-LUT’s: **.CUBE** (elke kubische rastergrootte en&nbsp;aangepast signaal-/invoerbereik), **.3DL** (automatische detectie van&nbsp;8/10/12/16-bits diepte en&nbsp;ondersteuning voor&nbsp;shaper-tabellen) en&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Tekstgebaseerde 1D-LUT’s: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** met&nbsp;automatische uitbreiding van&nbsp;curven naar een 65³-3D-kubus.
* **Kwaliteitscontrole &amp;&nbsp;diagnose:**
  * Validatie van&nbsp;headers, bitdiepte, kleurmodel (afwijzing van&nbsp;CMYK en&nbsp;grijstinten), vierkante beeldverhouding en&nbsp;ondersteunde resoluties.
  * Automatische 3D-kubusanalyse op&nbsp;lege (identiteits-)tabellen, ruis/korrel, verscherping/microcontrast en&nbsp;ruimtelijke ongelijkmatigheden (vignettering, kleurverlopen, maskers).
* **Batchconversie &amp;&nbsp;archivering:**
  * Meervoudig laden via slepen en&nbsp;neerzetten of&nbsp;bestandsdialoog met&nbsp;automatische duplicaatfiltering.
  * Filtering op&nbsp;invoer-Hald-niveau en&nbsp;automatisch overslaan van&nbsp;overbodige conversies (een bestand converteren naar exact hetzelfde formaat en&nbsp;dezelfde rastergrootte).
  * Tetraëdrische 3D-interpolatie van&nbsp;knooppunten (wanneer invoer- en&nbsp;uitvoerraster verschillen) voor&nbsp;maximale kleurnauwkeurigheid.
  * Verpakken van&nbsp;geconverteerde bestanden in&nbsp;één ZIP-archief dat automatisch in&nbsp;submappen wordt ingedeeld bij&nbsp;selectie van&nbsp;meerdere uitvoerformaten.
* **Export:**
  * **.CUBE**&nbsp;— industriestandaard met&nbsp;32-bits drijvende-kommaprecisie.
  * **.3DL**&nbsp;— 12-bits formaat (0–4095) met&nbsp;10-bits shaper-tabel (0–1023).
  * **.VLT**&nbsp;— 12-bits formaat voor&nbsp;Panasonic VariCam- en&nbsp;Lumix-camera’s (vast 17³-raster en&nbsp;automatische normalisatie naar 8.3-bestandsnamen).
  * **OBS CLUT**&nbsp;— verliesvrije 16-bits raster-PNG (512×512&nbsp;px, 64³-raster in&nbsp;8×8-tegelindeling).
* **Interactieve voorvertoning &amp;&nbsp;bediening:**
  * Keuze van&nbsp;kleurbereik voor&nbsp;voorvertoning (**sRGB**&nbsp;/ **Display P3**) met&nbsp;automatische detectie van&nbsp;monitorondersteuning.
  * Realtime Voor / Na-schuifregelaar en&nbsp;directe moduswisseling (Gesplitste weergave, Alleen LUT, Alleen origineel).
  * 8&nbsp;procedurele diagnostische testkaarten met&nbsp;ingebouwde beschrijvingen en&nbsp;ondersteuning voor&nbsp;maximaal 10&nbsp;eigen foto’s met&nbsp;duplicaatdetectie.
  * Volledige lokalisatie van&nbsp;interface en&nbsp;ingebouwde documentatie met&nbsp;directe omschakeling.
  * Toetsenbordnavigatie: door LUT’s in&nbsp;de&nbsp;wachtrij bladeren, items verwijderen, conversie starten, wisselen tussen testkaarten en&nbsp;foto’s en&nbsp;weergavemodi bedienen.

## Ondersteunde rastergroottes

* **Invoerkaarten &amp;&nbsp;-tabellen:** **Hald CLUT Level&nbsp;4–16** (16³–256³), tekstgebaseerde **3D-LUT’s** van&nbsp;elke kubische grootte en&nbsp;**1D-LUT’s** (256–4.096+ punten automatisch uitgebreid naar 65³).
* **Uitvoertabellen:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** en&nbsp;**Zoals bron (1:1)**. Raadpleeg de&nbsp;[Naslaggids voor&nbsp;LUT-formaten &amp;&nbsp;rastergroottes](help-formats.md) voor&nbsp;gedetailleerde specificaties en&nbsp;keuzeadvies.

## Versiegeschiedenis

U kunt het volledige wijzigingslogboek lezen op de pagina [Versiegeschiedenis](changelog.md).

## Over de&nbsp;auteur

**Aura LUT Converter** is&nbsp;gemaakt door&nbsp;**Alexey Frolov**, een Russische fotograaf, retoucheur en&nbsp;contentmaker. Het&nbsp;project is&nbsp;ontstaan uit&nbsp;het&nbsp;gebrek aan&nbsp;een hulpmiddel dat tegelijk licht, snel en&nbsp;betrouwbaar is&nbsp;voor&nbsp;het&nbsp;converteren en&nbsp;inspecteren van&nbsp;LUT’s&nbsp;— zelfs onder commerciële software.

De&nbsp;projectrepository is&nbsp;beschikbaar op&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> De&nbsp;oorspronkelijke interface en&nbsp;documentatie zijn in&nbsp;het&nbsp;Russisch geschreven. Vertalingen naar andere talen zijn tot stand gekomen met&nbsp;behulp van&nbsp;AI. Als&nbsp;je&nbsp;een onnauwkeurigheid opmerkt of&nbsp;een bug wilt melden, open dan een&nbsp;**Issue** of&nbsp;**Pull Request** op&nbsp;GitHub in&nbsp;het&nbsp;Engels of&nbsp;Russisch.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
