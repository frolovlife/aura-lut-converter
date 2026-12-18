# Overzicht van interface en modules

Het venster van **Aura LUT Converter** is opgedeeld in een bovenbalk met het hoofdmenu en drie werkmodules die de volledige workflow dekken: van het genereren van een Hald CLUT-sjabloon tot batchconversie en visuele controle.

## 1. Hoofdmenu

* **Kleurbereik (`sRGB` / `Display P3`)** — schakelaar voor het kleurprofiel van het voorbeeldvenster.
* **Sneltoetsen** — spiekbriefje voor sneltoetsen.
* **Help** — stapsgewijze handleidingen, spiekbriefjes voor foto-editors, formaatreferentie en veelgestelde vragen.
* **Over** — mogelijkheden van het programma, volledige functielijst en versie-informatie.
* **Taal** — taalkiezer voor de interface en documentatie.

## 2. Identity Hald CLUT-generator

De module linksboven maakt een neutrale referentiekaart zonder kleurcorrectie (verliesvrije 16-bits PNG) om kleuraanpassingen uit elke editor vast te leggen:

* **Level 4–16** — genereert een vierkante Hald CLUT gelijkwaardig aan een 3D-raster van **16³** tot **256³**.
* **OBS CLUT (64³)** — maakt een Hald CLUT met tegelstructuur voor OBS Studio en XSplit.

## 3. Batch LUT-converter

De hoofdmodule in de linkerkolom voor het decoderen, controleren en converteren van bestanden via tetraëdrische interpolatie:

* **Filter invoer-Hald** — filtert raster-Hald-CLUT’s met ongewenste afmetingen vóór conversie (`Auto` maakt conversie van alle ondersteunde formaten mogelijk).
* **Uitvoer-LUT-formaat** — LUT-formaat bij export. U kunt meerdere opties tegelijk kiezen.
* **Uitvoerrastergrootte** — bepaalt de dichtheid van de uiteindelijke 3D-kubus (`Auto` behoudt de oorspronkelijke dimensie, `.VLT` staat vast op **17³**, `OBS CLUT` op **64³**).
* **Wachtrij geïmporteerde bestanden** — ondersteunt slepen en neerzetten, meervoudige selectie en het verwijderen van bestanden uit de wachtrij. Markeert afgekeurde bestanden en waarschuwt voor mogelijke problemen.

## 4. LUT-voorvertoning

Interactieve module in de rechterkolom voor directe controle van de geselecteerde LUT:

* **Voorbeeldvenster** — heeft drie modi: met gordijn (standaard), met LUT en zonder LUT.
* **LUT-intensiteit (0%–100%)** — regelt vloeiend de sterkte van de toegepaste LUT. Dubbelklikken op het label of percentage zet de schuifregelaar terug naar 100%.
* **Weergavebediening** — knop voor het in- en uitschakelen van de voorvertoning en een modusschakelaar.
* **Testkaarten en foto’s** — ingebouwde kalibratiekaarten en uw geüploade foto’s.

<br>

> [!NOTE]
> Beweeg de muisaanwijzer over de pictogrammen <span data-icon="info"></span> en <span data-icon="help"></span> naast bedieningselementen om gedetailleerde tips over hun werking te bekijken.
