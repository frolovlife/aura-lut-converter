# Versiegeschiedenis

## v2.1

### Nieuw
* **Streaming-verwerkingspijplijn met minimaal geheugengebruik.** 1D-LUT’s worden bij het importeren niet langer uitgevouwen tot zware 3D-arrays: alleen de oorspronkelijke 1D-curve blijft in het geheugen, wordt direct op de GPU in de monitor weergegeven en pas bij het exporteren bestand voor bestand omgezet naar een 3D-raster. Zware 3D-tabellen (groter dan 65³, waaronder Hald CLUT Level 12/16 en .CUBE 256³) geven het werkgeheugen direct na de importcontrole vrij en worden op aanvraag geladen (met een cache voor de 2 laatste bestanden en een micro-vertraging bij snel bladeren met het toetsenbord). De streamingmodus maakt de conversie en het openen van grote bestanden in de monitor iets trager, maar bespaart drastisch RAM, zodat honderden grote tabellen in de wachtrij kunnen blijven staan zonder DaVinci Resolve, Photoshop of andere zware programma’s te hinderen.
* **Laadindicator voor zware LUT’s in de monitor.** Bij het openen van grote tabellen wordt het voorbeeldvenster (inclusief scheidingslijn en greep) zacht gedimd met een wachticoon in het midden, terwijl de knop en sneltoetsen voor schermafbeeldingen tijdelijk worden vergrendeld totdat het beeld gereed is.

* **Waarschuwing bij het importeren van grote ZIP-archieven.** Bij een poging om een archief groter dan 200&nbsp;MB te laden, waarschuwt het programma vooraf voor het risico op een tekort aan toegewezen browsergeheugen tijdens het uitpakken en vraagt het om bevestiging vóór het openen.
### Wijzigingen
* **Volledige GPU-weergave in de monitor.** Hardwarematige WebGL2-versnelling wordt nu niet alleen gebruikt voor de hoofdengine van de monitor, maar ook voor de gehele procedurele generator van testkaarten.
* **Adaptieve ondersteuning voor 4K-afbeeldingen en HiDPI-schermen.** De resolutielimiet voor eigen foto’s in de monitor is verhoogd naar 3840 px (4K) en de resolutie van testkaarten past zich automatisch aan de pixeldichtheid van het scherm aan.

### Opgelost
* **Import van .CMS (FilmLight Nucoda).** Een fout in de headerherkenning is opgelost waardoor geldige .cms-bestanden als niet-ondersteund werden geweigerd.
* **Valse waarschuwingen bij 1D-LUT’s.** De discontinuïteitsdetector is gekalibreerd voor logaritmische en filmische 1D-curves met een steile beginstijging.
* **Interface-afwerking.** Bestandsrijen in de wachtrij worden nu symmetrisch uitgerekt wanneer er geen schuifbalk is en schuiven netjes in zodra deze verschijnt.

## v2.0

Grote architecturale vernieuwing: **Aura LUT Converter** is geëvolueerd van een eenvoudig hulpprogramma naar een volwaardige studiotool voor kleurbeheer, tabelanalyse en visuele controle.

* **Drieledige studio-interface.** De werkruimte is opnieuw ingericht volgens de logica van professionele kleurcorrectiesystemen: referentietabelgenerator en converter links, een grote visuele monitor in het midden en een galerij met testkaarten en foto’s rechts.
* **Nieuwe formaten, kleurprofielen en archieven.** Import en export toegevoegd voor **.CSP** (met ondersteuning voor 1D Pre-LUT-curves), **XMP-profielen** voor Adobe Lightroom en Camera Raw, **.ICC**- / **.ICM**-kleurprofielen en **.COSTYLEPACK**-stijlpakketten voor Capture One, evenals automatische uitpakking van **ZIP-archieven** bij import.
* **Uitgebreide ondersteuning voor 1D LUT’s.** Import van professionele studio-1D-tabellen: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planair en geïnterlinieerd), **Truelight Cube**, **Digital Vision Nucoda**, evenals **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** en **.TXT**.
* **Flexibel dynamisch-bereikbeheer.** Behoud van uitgebreid HDR-bereik zonder clipping (voor **.CUBE** en **.CSP**), zachte compressie aan de bereikgrenzen (*Soft Knee*) en de optie om 1D-ingangscurves uit te sluiten bij het importeren van **.CSP**.
* **Hardware-GPU-engine voor de visuele monitor.** De weergave van het voorbeeld draait volledig op **WebGL2** met hardwarematige 3D-texturen en drijvende-kommaberekeningen, wat de snelheid bij hoge resoluties en dichte rasters aanzienlijk verhoogt.
* **Nieuwe weergavemogelijkheden.** Testkaart voor neon- en sterk verzadigde kleuren toegevoegd, evenals instelbaar opslaan van opnamen in **JPG / PNG** met kwaliteitsregeling.
* **Hogere diagnosenauwkeurigheid.** De LUT-analysealgoritmen zijn verfijnd zodat defecten en afwijkingen nauwkeuriger worden opgespoord.
* **Uniform instellingenmenu.** Alle parameters voor werkwijze, kleurbereik, opnamen, wiskundige verwerking en foutopsporingslogboeken zijn samengebracht in het hoofdmenu met flexibele opslag van opties.
* **Functionelere bestandswachtrij.** Volgorde wijzigen via slepen en neerzetten, flexibele meervoudige selectie en vernieuwde statustelemetrie.
* **Uitgebreide toetsenbordbediening.** Sneltoetsen sterk uitgebreid voor navigatie door wachtrij en galerij, monitormodi, opnamen opslaan en scrollen door de documentatie.
* **Vernieuwde documentatie.** De ingebouwde handleiding is grondig herzien, uitgebreid en in alle 20 talen afgestemd op de nieuwe architectuur.
* **Vernieuwde visuele stijl en logo.** Het logo is opnieuw ontworpen volgens de principes van puur minimalisme en functionalisme, waarbij vorm strikt de functie volgt: een strakke kubus met gerichte pijlen verbeeldt treffend LUT-conversie en kleurtransformatie.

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
