# Batchconversie van&nbsp;bestaande LUT’s

Met&nbsp;**Aura LUT Converter** kun je&nbsp;in&nbsp;één keer tientallen of&nbsp;zelfs honderden kleurtabellen van&nbsp;het&nbsp;ene formaat naar het&nbsp;andere converteren en&nbsp;de&nbsp;rasterdichtheid met&nbsp;hoge nauwkeurigheid wijzigen.

## Welke bestanden kunnen worden geladen

* **Rasterkaarten:** **Hald CLUT** (Level&nbsp;4–16) en&nbsp;**OBS CLUT** in&nbsp;de&nbsp;formaten **PNG** en&nbsp;**TIFF** (8- of&nbsp;16-bit).
* **Tekstgebaseerde 3D-LUT’s:** **.CUBE**, **.3DL** en&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) van&nbsp;elke kubische grootte.
* **Tekstgebaseerde 1D-LUT’s:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (worden automatisch uitgebreid tot een volledige 65³-3D-kubus).

## Een batchconversie uitvoeren

1. **Voeg bestanden toe aan&nbsp;de&nbsp;wachtrij.**
   Sleep de&nbsp;gewenste bestanden (of&nbsp;de&nbsp;volledige inhoud van&nbsp;een map) naar het&nbsp;lijstgedeelte van&nbsp;de&nbsp;**Batchconverter** of&nbsp;klik op&nbsp;**«Bestanden toevoegen»**. Dubbele bestanden worden automatisch uitgefilterd.
2. **Filter indien nodig invoer-Hald-afbeeldingen.**
   Als je&nbsp;een map met&nbsp;gemengde bestanden hebt geladen en&nbsp;alleen kaarten van&nbsp;een bepaald niveau wilt converteren (bijvoorbeeld alleen **Level&nbsp;8**), selecteer dan de&nbsp;gewenste grootte bij&nbsp;**«Invoer-Hald-filter»**. Dit filter heeft geen invloed op&nbsp;kant-en-klare **.CUBE**-, **.3DL**- en&nbsp;**.VLT**-bestanden.
3. **Kies één of&nbsp;meerdere uitvoerformaten.**
   Vink in&nbsp;het&nbsp;menu **«Uitvoer-LUT-formaat»** de&nbsp;gewenste formaten aan:
   * **.CUBE**&nbsp;— universele standaard voor&nbsp;montage en&nbsp;color grading.
   * **.3DL**&nbsp;— voor&nbsp;klassieke gradingsystemen en&nbsp;bepaalde LUT-boxen.
   * **.VLT**&nbsp;— voor&nbsp;Panasonic VariCam- en&nbsp;Lumix-camera’s (vast 17³-raster en&nbsp;bestandsnamen tot 8&nbsp;tekens).
   * **OBS CLUT**&nbsp;— kant-en-klaar bestand `*_OBS.png` voor&nbsp;het&nbsp;filter «LUT toepassen» in&nbsp;OBS Studio.
4. **Stel de&nbsp;uitvoerrastergrootte in.**
   Kies voor&nbsp;de&nbsp;overgrote meerderheid van&nbsp;taken **33×33×33**. Als de&nbsp;oorspronkelijke kubusdichtheid ongewijzigd moet blijven, kies dan **Zoals bron (1:1)**.
5. **Start de&nbsp;conversie.**
   Klik op&nbsp;**«Converteren &amp;&nbsp;opslaan»** (of&nbsp;druk op&nbsp;<kbd>Enter</kbd>). Als één bestand naar één formaat wordt geconverteerd, wordt het&nbsp;direct gedownload; bij&nbsp;meerdere bestanden of&nbsp;formaten maakt het&nbsp;programma een overzichtelijk **ZIP-archief** (ingedeeld in&nbsp;submappen wanneer meerdere uitvoerformaten zijn gekozen).

> [!NOTE]
> **Kwaliteitscontrole &amp;&nbsp;overslaan van&nbsp;overbodige bewerkingen:** bij&nbsp;het&nbsp;laden wordt elke LUT automatisch gecontroleerd op&nbsp;defecten (lege tabel, ruis, verscherping, vignettering)&nbsp;— bij&nbsp;problemen verschijnt er&nbsp;een waarschuwing in&nbsp;de&nbsp;lijst. Daarnaast slaat het&nbsp;programma overbodige conversies automatisch over als het&nbsp;bronbestand al&nbsp;het&nbsp;geselecteerde formaat en&nbsp;de&nbsp;gekozen rastergrootte heeft.
