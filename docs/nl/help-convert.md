# LUT-conversie

Met **Aura LUT Converter** kunt u in één keer tientallen of zelfs honderden kleurtabellen van het ene formaat naar het andere converteren en hun rasterdichtheid met hoge precisie wijzigen.

## Ondersteunde bestanden

* **Rastertabellen:** **Hald CLUT** (Level 4–16) en **OBS CLUT** in de formaten **PNG** en **TIFF** (8 of 16 bits).
* **Tekst- en XML-3D-LUT’s:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** en ingesloten 3D-LUT’s uit **.XMP**-profielen (Adobe Lightroom / Camera Raw).
* **Kleurprofielen & stijlpakketten:** **.ICC** / **.ICM** en Capture One-stijlpakketten **.COSTYLEPACK**.
* **Tekstuele 1D-LUT’s:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (worden bij export direct uitgevouwen naar de gekozen 3D-uitvoerrastergrootte, of naar **65³** in de modus **‘Gelijk aan bron (1:1)’**).
* **Mappen & archieven:** volledige mappen bij slepen-en-neerzetten en **ZIP**-archieven met automatische extractie van alle ondersteunde tabellen.

## Hoe de conversie uitvoeren

1. **Voeg bestanden toe aan de wachtrij.**
   Sleep de gewenste bestanden, een volledige map of een **ZIP**-archief naar het importgebied van de module **Converter** of klik erop om handmatig bestanden te kiezen. Dubbele bestanden worden automatisch uitgefilterd.
2. **Kies een of meer uitvoerformaten.**
   Vink in het menu **Uitvoer-LUT-formaat** de gewenste formaten aan:
   * **.CUBE** — universele standaard voor montage en kleurcorrectie.
   * **.3DL** — voor klassieke grading-systemen en professionele LUT-boxen.
   * **.CSP** — CineSpace-formaat met 32-bits drijvendekommaprecisie.
   * **.VLT** — voor Panasonic VariCam- en Lumix-camera’s (vast 17³-raster en bestandsnamen tot 8 tekens).
   * **.XMP** — creatief profiel voor Adobe Lightroom en Camera Raw.
   * **.ICC** — apparaatkleurprofiel.
   * **.COSTYLEPACK** — kant-en-klaar stijlpakket voor Capture One.
   * **OBS CLUT** — kant-en-klaar bestand *_OBS.png voor het filter “LUT toepassen” in OBS Studio.
3. **Stel de uitvoerrastergrootte in.**
   Kies voor de overgrote meerderheid van de taken **33×33×33**. Als u de oorspronkelijke kubusdichtheid ongewijzigd wilt behouden, kiest u **Zoals bron (1:1)**.
4. **Start de conversie.**
   Klik op **“Converteren”** (of druk op <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Als één bestand naar één formaat wordt geconverteerd, biedt het programma aan dit rechtstreeks op te slaan; bij meerdere bestanden of formaten wordt een gestructureerd **ZIP-archief** samengesteld (met submappen wanneer meerdere uitvoerformaten zijn geselecteerd).

> [!NOTE]
> **Kwaliteitscontrole & overslaan van overbodige bewerkingen:** bij het laden wordt elke LUT automatisch gecontroleerd op defecten (lege tabel, ruis, verscherping, curve-onderbrekingen, vignettering) — bij problemen verschijnt er een waarschuwing in de lijst. Daarnaast slaat het programma automatisch “lege” conversies over als het bronbestand al het gekozen formaat en de gekozen rastergrootte heeft.
