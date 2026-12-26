# Snelstart & interface-overzicht

## Snelstart

Als u gewoon een of meer LUT’s wilt converteren zonder extra instellingen:

1. **Bestanden toevoegen** — sleep de gewenste LUT’s (of een volledige map / ZIP-archief) rechtstreeks naar het importgebied in het linkerpaneel, of klik erop om handmatig bestanden te kiezen.
2. **Uitvoerformaat kiezen** — vink het gewenste formaat aan in de lijst (bijvoorbeeld **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** of **OBS CLUT**).
3. **Klik op “Converteren”** — het programma controleert de LUT’s op fouten, voert de berekening uit voor de gekozen rastergrootte en biedt aan het voltooide bestand of een gestructureerd ZIP-archief op te slaan.

Als u uw eigen LUT vanaf nul wilt maken, conversieparameters nauwkeurig wilt afstemmen of visueel de beste LUT’s wilt selecteren op kalibratiekaarten en uw eigen foto’s, vindt u hieronder een overzicht van alle programmamodules.

---

## Overzicht van programmamodules

Het venster van **Aura LUT Converter** is verdeeld in een bovenste balk met het hoofdmenu en drie panelen met vier werkmodules die de volledige kleurworkflow dekken.

### 1. Hoofdmenu

* **Sneltoetsen** — volledig overzicht van toetscombinaties voor uw besturingssysteem.
* **Instellingen** — keuze van weergavekleurruimte (**sRGB** / **Display P3**), weergave van modules, wachtrij- en meldingsgedrag, formaat en kwaliteit van schermafbeeldingen, opslaan van instellingen en geüploade foto’s tussen sessies, en opties voor LUT-diagnose.
* **Help** — stapsgewijze handleidingen, spiekbriefjes voor foto-editors, technische specificaties en veelgestelde vragen met antwoorden.
* **Over** — korte beschrijving van mogelijkheden, versiegeschiedenis en informatie over de auteur.
* **Taal** — direct wisselen van de taal van interface en documentatie (20 talen).

### 2. Identity Hald CLUT-generator

Deze module bovenaan het linkerpaneel (uit te schakelen in de [instellingen](help-settings.md)) maakt een neutrale referentietabel zonder kleurcorrectie (verliesvrije 16-bits **PNG**) om kleuraanpassingen uit elke editor vast te leggen:

* **Level 4–16** — genereert een vierkante **Hald CLUT** met het equivalent van een 3D-raster van **16³** tot **256³**.
* **OBS CLUT (64³)** — maakt een betegelde **Hald CLUT** (8×8 tegels, 512×512 px) voor OBS Studio en XSplit.

### 3. Converter

De hoofdmodule in het linkerpaneel voor het decoderen, controleren en herberekenen van bestanden via tetraëdrische 3D-interpolatie:

* **Importgebied & bestandswachtrij** — accepteert losse bestanden, volledige mappen en ZIP-archieven via slepen-en-neerzetten of de verkenner, en filtert duplicaten automatisch uit. Bevat functies voor groepsselectie, omkeren, sorteren en wissen, controleert elke LUT en waarschuwt voor lege (identity-)bestanden, ruis, verscherping, curve-onderbrekingen of vignettering.
* **Uitvoer-LUT-formaat** — exportformaat. U kunt meerdere formaten tegelijk kiezen — het programma verdeelt de resultaten dan over submappen binnen één ZIP-archief.
* **Uitvoerrastergrootte** — bepaalt de dichtheid van de uiteindelijke 3D-kubus (“1:1” behoudt de oorspronkelijke dichtheid, voor **.VLT** staat deze vast op **17³** en voor **OBS CLUT** op **64³**).

### 4. Visuele monitor

Interactieve module in het middelste paneel voor directe visuele controle van de in de wachtrij geselecteerde LUT:

* **Weergavevenster** — staat standaard uit; na inschakeling werkt het in drie modi: **“Gordijn”** (gesplitste weergave met gordijn), **“LUT”** en **“Origineel”**.
* **Weergavebediening** — in- en uitschakelen van de weergave en schakelaar voor weergavemodi.
* **LUT-intensiteit (0–100%)** — regelt traploos de sterkte van de LUT. Dubbelklikken op het label of het percentage zet de schuifregelaar terug op 100%.
* **Galerijnavigatie & opname** — knoppen “Vorige” en “Volgende” om door kalibratiekaarten en foto’s in de galerij te bladeren, plus een knop om snel een vergelijkingsopname op te slaan.

### 5. Galerij met kalibratiekaarten & foto’s

Module in het rechterpaneel voor het kiezen van de afbeelding waarop de werking van de LUT wordt getest:

* **Kalibratiekaarten** — 9 ingebouwde kalibratiekaarten voor het beoordelen van huidtinten, vloeiende verlopen en clipping in hooglichten en schaduwen, met gedetailleerde toelichting per kaart.
* **Eigen foto’s** — mogelijkheid om tot 15 eigen opnamen te uploaden om LUT’s op echte beelden te testen en indien gewenst tussen sessies te bewaren.

Elke miniatuur in de galerij heeft een eigen schakelaar die bepaalt of deze meedoet bij opeenvolgend bladeren. Wanneer de schakelaar is ingeschakeld, doet de kaart of foto mee bij het bladeren met de pijltoetsen <kbd>←</kbd> / <kbd>→</kbd> op het toetsenbord en de knoppen “Vorige” / “Volgende” onder het weergavevenster.

Als u overbodige miniaturen uitschakelt, worden ze niet uit de galerij verwijderd, maar overgeslagen bij het bladeren — zo kunt u een compacte werkset van twee of drie geschikte opnamen of kaarten samenstellen en snel alleen daartussen wisselen.

Bovendien bevinden zich in de kopteksten van de subsecties “Kaarten” en “Mijn foto’s” algemene schakelaars waarmee u met één klik alle kaarten of alle geüploade foto’s kunt uitschakelen (mits er in de aangrenzende subsectie ten minste één actief item overblijft) en alle kaarten of foto’s die vóór het uitschakelen actief waren weer tegelijk kunt inschakelen.
<br>

> [!NOTE]
> Beweeg de muisaanwijzer over de pictogrammen <span data-icon="tipInfo"></span> en <span data-icon="tipHelp"></span> naast interface-elementen om gedetailleerde tips over hun werking te bekijken.
