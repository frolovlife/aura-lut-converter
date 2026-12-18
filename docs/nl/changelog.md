# Versiegeschiedenis

## v1.2

### Nieuw
* Een vloeiende schuifregelaar voor LUT-intensiteit (0%–100%) toegevoegd in het voorbeeldpaneel met hardwareversnelling en herstel naar 100% door te dubbelklikken op het label of percentage.
* Een knop **Defecte verwijderen** toegevoegd in de koptekst van de wachtrij om bestanden met fouten, overgeslagen items en diagnosewaarschuwingen met één klik te verwijderen.
* Nieuwe sneltoetsen voor bestandsselectie in de wachtrij toegevoegd: alles selecteren, selectie opheffen, selectie omkeren, actieve regel wisselen en wisselen met stap omhoog/omlaag (alle sneltoetsen staan in het spiekbriefje).
* Een beknopte handleiding **Overzicht van interface en modules** toegevoegd aan de sectie **Help** in alle 20 talen.
* Een automatische melding bij een nieuwe versie toegevoegd met snelle toegang tot de versiegeschiedenis.

### Gewijzigd
* Het huidige versienummer wordt nu naast de hoofdtitel in de koptekst weergegeven.
* Het versienummer waarmee de bestanden zijn gemaakt, wordt ingesloten in de koptekstcommentaren van geëxporteerde .CUBE- en .3DL-bestanden. Dit helpt om conversiefouten sneller te diagnosticeren als deze worden ontdekt.
* Het spiekbriefje **Sneltoetsen** opnieuw ontworpen in een modulaire tweekolomsindeling met pictogrammen voor muisacties en macOS-toetssymbolen.
* Het in-/uitschakelen van de voorvertoning verplaatst naar <kbd>0</kbd> en <kbd>\</kbd> toegevoegd als alternatieve sneltoets voor de gesplitste weergave.
* De indeling en achtergrond van het bevestigingsvenster voor verwijderen verfijnd.
* Het beheer van de bestandswachtrij, het bevestigingsvenster en de voorbeeldweergave geherstructureerd in schone, onafhankelijke modules met directe selectie-updates.

### Opgelost
* Sneltoetsen voor de weergavemodi van de voorvertoning (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) werken nu betrouwbaar op het hoofdtoetsenbord bij elke toetsenbordindeling.
* De verankering van bereikselectie bij gebruik van <kbd>Shift</kbd> + Klik in de bestandswachtrij opgelost.
* De grootte van informatie- en helppictogrammen gelijkgetrokken in de interface en documentatie.

## v1.1

### Nieuw
* Ongeldige of niet-LUT-bestanden kunnen nu in de wachtrij worden geselecteerd (via klikken of toetsenbordnavigatie) om ze snel te verwijderen met <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Meervoudige selectie van bestanden in de wachtrij via <kbd>Ins</kbd>, muis en combinatietoetsen met selectieteller en aangepast bevestigingsvenster (alle sneltoetsen staan in het spiekbriefje).
* Een gecentreerde foutbadge boven het voorbeeldvenster weergegeven wanneer een ongeldig bestand is geselecteerd.
* Knoppen voor snelle wisseling van weergavemodus (Gesplitste weergave, Met LUT, Zonder LUT) toegevoegd naast de testkaartselectie.

### Gewijzigd
* MPLUSRounded1c vervangen door het variabele lettertype Noto Sans JP en de naamgeving van CJK-lettertypen geüniformeerd in documentatiestijlen.
* Foutmeldingen voor bestandsvalidatie en bestandsindelingen ingekort in alle 20 talen.
* <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> en <kbd>End</kbd> toegewezen aan navigatie in de wachtrij en weergavemodi verplaatst naar <kbd>/</kbd>, <kbd>+</kbd> en <kbd>-</kbd>.
* De mascotte-illustraties in het voorbeeldvenster opnieuw getekend.
* De volgorde van badges in de koptekst van README-bestanden aangepast.

### Opgelost
* Voorkomen dat lange foutmeldingen over twee regels liepen en pictogrammen overlapten in de bestandswachtrij.
* De linker inspringing voor genummerde lijsten, opsommingslijsten en takenlijsten binnen uitklapblokken in de documentatie uitgelijnd.
* Vloeiend scrollen door de bestandswachtrij zonder de rand van het actieve item af te snijden tijdens toetsenbordnavigatie.

## v1.0

Eerste publieke release van **Aura LUT Converter** — een zelfstandige webapplicatie zonder externe afhankelijkheden voor het lokaal genereren, converteren, inspecteren en bekijken van 3D- en 1D-LUT's in de browser.

### Hoogtepunten
* **Referentiegenerator:** verliesvrije 16-bits Hald CLUT- (niveau 4–16) en OBS CLUT-PNG-sjablonen (8×8-tegelindeling).
* **Import en export van meerdere indelingen:** volledige ondersteuning voor .CUBE, .3DL (met 10-bits shaper-tabel), .VLT (Panasonic VariCam / Lumix met automatische 8.3-bestandsnamen), 1D-LUT's (.1DLUT, .1DL, .ILUT, .LUT) en 8/16-bits PNG- / TIFF-Hald- en OBS CLUT-afbeeldingen.
* **Zeer nauwkeurige 3D-interpolatie:** tetraëdrische interpolatie voor aangepaste rastergroottes (17³, 25³, 32³, 33³, 64³, 65³ of 1:1).
* **Slimme LUT-diagnostiek:** automatische detectie van neutrale tabellen (identity), filmkorrel/ruis, verscherpingshalo's en ruimtelijke ongelijkmatigheid (vignettering/verlopen).
* **Realtime Voor / Na-voorbeeld:** interactief gordijn, ondersteuning voor sRGB / Display P3, 8 procedurele testkaarten en laden van eigen foto's.
* **20 talen en offline documentatie:** volledige lokalisatie van de interface, ingebouwde documentatie en README-bestanden.
