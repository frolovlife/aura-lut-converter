# Overzicht van interface en modules

Het venster van **Aura LUT Converter** is opgedeeld in een bovenbalk met het hoofdmenu en drie werkmodules die de volledige workflow dekken: van het genereren van een Identity Hald CLUT-sjabloon tot batchconversie en visuele controle.

## 1. Hoofdmenu

* **Kleurbereik (`sRGB` / `Display P3`)** — schakelt het kleurprofiel van het voorbeeldvenster om (`Display P3` is actief op monitoren en browsers met ondersteuning voor een breed kleurbereik).
* **Sneltoetsen** — opent een overzicht met sneltoetsen en muisacties voor de wachtrij, voorvertoning en documentatie.
* **Help** — stapsgewijze handleidingen, spiekbriefjes voor foto-editors, formaatreferentie en veelgestelde vragen.
* **Over** — mogelijkheden van het programma, volledige functielijst en versie-informatie.
* **Taal** — direct wisselen van de interface en alle documentatie tussen 20 talen.

## 2. Identity Hald CLUT-generator

De module linksboven maakt een neutrale referentiekaart zonder kleurcorrectie (verliesvrije 16-bits PNG) om kleuraanpassingen uit elke editor vast te leggen:

* **Level 4–16** — genereert een vierkante Hald CLUT gelijkwaardig aan een 3D-raster van **16³** tot **256³** (de optimale balans tussen snelheid en precisie is **Level 8**, **64³**).
* **OBS CLUT (64³)** — maakt een vierkante kaart van **512×512 px** met tegelstructuur, klaar voor het filter **LUT toepassen** in OBS Studio.

## 3. Batch LUT-converter

De hoofdmodule in de linkerkolom voor het decoderen, controleren en converteren van bestanden via tetraëdrische interpolatie:

* **Filter invoergrootte** — filtert raster-Hald-CLUT’s met ongewenste afmetingen vóór conversie (`Auto` maakt conversie van alle ondersteunde formaten mogelijk).
* **Uitvoerformaten** — meervoudige selectie van `.CUBE`, `.3DL`, `.VLT` en `OBS CLUT`. Als meerdere formaten tegelijk zijn gekozen, plaatst het ZIP-archief ze in aparte mappen.
* **Uitvoerrastergrootte** — bepaalt de dichtheid van de uiteindelijke 3D-kubus (`Auto` behoudt de oorspronkelijke dimensie; `.VLT` staat vast op **17³**, `OBS CLUT` op **64³**).
* **Bestandswachtrij** — ondersteunt slepen en neerzetten, meervoudige selectie en verwijderen van bestanden (alle sneltoetsen en muisacties staan in het overzicht in het hoofdmenu).
* **Diagnose en opschonen** — markeert ongeldige bestanden automatisch en waarschuwt voor mogelijke problemen (lege LUT zonder wijzigingen, bereikafsnijding, plotselinge kleursprongen). De knop **Ongeldige verwijderen** verwijdert bestanden met fouten met één klik.

## 4. LUT-voorvertoning

Interactieve module in de rechterkolom voor directe controle van de geselecteerde LUT:

* **Vergelijkingsvenster** — door het gordijn te verslepen vergelijkt u het originele beeld (links) met het LUT-resultaat (rechts).
* **LUT-intensiteit (0%–100%)** — regelt vloeiend de sterkte van de toegepaste LUT. Dubbelklikken op het label of percentage zet de schuifregelaar terug naar **100%**.
* **Testkaarten en eigen foto’s** — 8 ingebouwde kalibratiekaarten (bioscoopmix, huidtinten, 24-vlaks kaart, verlopen, clipping, zonesysteem, vectorscoop en kleurbereik) plus het laden van eigen afbeeldingen.
* **Weergavebediening** — de oogknop schakelt de voorvertoning in en uit, en de modusschakelaar naast de lijst wisselt snel tussen **Gesplitst**, **Met LUT** en **Zonder LUT**.
