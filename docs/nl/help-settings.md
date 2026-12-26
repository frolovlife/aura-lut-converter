# Programma-instellingen

Uitgebreide handleiding voor alle onderdelen van het menu **Instellingen**, de regels voor het kiezen van de weergavekleurruimte (**sRGB** / **Display P3**) en geavanceerde opties voor toonbereikverwerking tijdens LUT-conversie.

## 1. Parameters opslaan

Dit onderdeel bepaalt welke instellingen en werkgegevens **Aura LUT Converter** tussen sessies bewaart in de lokale opslag van uw browser:

* **Rastergrootte (in generator)** — onthoudt het gekozen **Hald CLUT**-niveau (Level 4–16 of OBS CLUT) in de referentiegenerator.
* **Uitvoer-LUT-formaat** — bewaart de door u geselecteerde exportformaten (**.CUBE**, **.3DL**, **.XMP**, enz.).
* **Uitvoerrastergrootte** — onthoudt de gekozen dichtheid van de uiteindelijke kubus (17³–65³ of “1:1”).
* **Weergavestatus** — onthoudt of de visuele monitor in- of uitgeschakeld is, evenals de gekozen weergavemodus (“Gesplitste weergave”, “Alleen LUT” of “Origineel”).
* **Geüploade foto’s** — bewaart uw toegevoegde eigen foto’s (tot 15 opnamen) in de browserdatabase zodat u ze niet bij elke opening opnieuw hoeft te laden.
* **Actieve kaarten & foto’s** — bewaart de status van alle individuele en algemene schakelaars in de galerij met kalibratiekaarten en eigen foto’s.
* **Huidige testkaart of foto** — onthoudt de specifieke kaart of foto die bij het sluiten van het tabblad in de visuele monitor geopend was.

> [!NOTE]
> Alle opgeslagen instellingen en foto’s worden uitsluitend lokaal in uw browser bewaard en nooit naar het internet verzonden. In de incognitomodus (privévenster) wist de browser deze gegevens zodra het venster wordt gesloten.

## 2. Opties

Algemene instellingen voor de weergave van de interface, kleurweergave van de visuele monitor en het opslaan van vergelijkingsopnamen:

* **Hald CLUT-generator tonen** — toont of verbergt de module van de referentiegenerator in het linkerpaneel. Handig om uit te schakelen als u alleen met kant-en-klare LUT’s werkt en meer ruimte wilt vrijmaken voor de bestandswachtrij.
* **Display P3 in plaats van sRGB** — schakelt het kleurbereik van de visuele monitor om van standaard **sRGB** naar het uitgebreide **Display P3** (alleen actief wanneer uw scherm en browser het brede P3-kleurbereik ondersteunen).
* **Opname als PNG in plaats van JPG** — bepaalt het standaardformaat voor het opslaan van opnamen (voor de knop onder de visuele monitor en <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Standaard worden opnamen opgeslagen als lichte **JPG**-bestanden. Wanneer deze optie is ingeschakeld, wordt verliesvrij **PNG** het hoofdformaat, terwijl <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> altijd opslaat in het alternatieve formaat.
* **JPG-kwaliteit** — compressiegraad bij het opslaan van vergelijkingsopnamen in **JPG**-formaat (standaard: 92 — optimale balans tussen beeldkwaliteit en bestandsgrootte).

### sRGB of Display P3: waarom u Display P3 niet onnodig moet inschakelen

Op het eerste gezicht lijkt **Display P3** altijd beter zodra uw monitor het ondersteunt. In de praktijk is dat niet zo — voor de meeste workflows is standaard **sRGB** de juiste keuze:

1. **De overgrote meerderheid van LUT’s is gemaakt voor Rec.709 / sRGB.** Klassieke creatieve LUT’s voor video, streaming, sociale media en webpublicaties zijn ontworpen voor het kleurbereik **sRGB** (en het nauw verwante **Rec.709**). Als u hun coördinaten geforceerd uitrekt naar de bredere **Display P3**-driehoek, worden verzadigde rode, groene en oranje tinten kunstmatig oververzadigd en neonachtig — kijkers op gewone schermen zien een heel ander beeld dan u.
2. **Ingebouwde kalibratiekaarten en de meeste foto’s hebben een sRGB-profiel.** Als u een gewone sRGB-afbeelding in de modus **Display P3** bekijkt, worden de kleuren op het scherm visueel “opgeblazen” qua verzadiging en ziet u niet het werkelijke effect van de geteste LUT.
3. **Wanneer Display P3 wél nodig is:** schakel deze modus alleen in wanneer u doelbewust LUT’s test voor een wide-gamut-pipeline (bijvoorbeeld grading in **Display P3** / **DCI-P3** voor Apple-apparaten of bioscoopprojectie) en bijpassende wide-gamut-testbeelden gebruikt.

## 3. Geavanceerde instellingen

De parameters in dit blok zijn bedoeld voor gevorderde gebruikers die werken met complexe logaritmische (Log-), HDR- of afwijkende conversietabellen. Standaard staan alle drie de schakelaars uit — dit is de optimale en meest voorspelbare modus voor de meeste taken.

### Uitgebreid bereik behouden

De meeste standaard 3D-LUT’s werken binnen een genormaliseerd signaalbereik van 0.0 (zuiver zwart) tot 1.0 (piekwit). Sommige tabellen in de formaten **.CUBE** en **.CSP** gebruiken echter een uitgebreid invoer- en uitvoerbereik (DOMAIN_MIN / DOMAIN_MAX) dat buiten 0.0–1.0 valt (bijvoorbeeld van -0.1 tot 1.5 voor extra speelruimte in schaduwen en hooglichten bij Log- of HDR-materiaal).

* **Wanneer uitgeschakeld (standaard):** de uitvoer-LUT wordt teruggebracht naar het standaardbereik 0.0–1.0, wat volledige compatibiliteit garandeert met alle video-editors, camera’s, cameramonitoren en formaten die geen afwijkende signaalgrenzen ondersteunen (zoals **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** en **OBS CLUT**).
* **Wanneer ingeschakeld:** bij export naar drijvendekommaformaten (**.CUBE** en **.CSP**) behoudt de converter de oorspronkelijke uitgebreide grenzen DOMAIN_MIN / DOMAIN_MAX en waarden buiten 0.0–1.0 zonder reserve in hooglichten en schaduwen af te snijden.

> [!WARNING]
> Schakel het behouden van uitgebreid bereik alleen in als u zeker weet dat uw montageprogramma of pipeline DOMAIN_MIN / DOMAIN_MAX en negatieve / superwitte waarden correct leest. Sommige programma’s en spelers negeren een afwijkende domeinheader of veroorzaken contrast- en kleurverschuivingen.

### Zachte knie aan bereikgrenzen

Als een bron-LUT waarden bevat die buiten het standaardbereik 0.0–1.0 vallen, maar u deze converteert naar het standaardbereik (wanneer **Uitgebreid bereik behouden** uitstaat of het doelformaat alleen 0.0–1.0 ondersteunt), wat gebeurt er dan met pieken buiten 0.0–1.0?

* **Wanneer uitgeschakeld (harde afkapping / Hard Clip, standaard):** alle waarden onder 0.0 en boven 1.0 worden strikt afgekapt op de bereikgrenzen. Binnen het kernwerkgebied 0.0–1.0 blijft de wiskunde van de curve 100% onaangetast.
* **Wanneer ingeschakeld (zachte knie / Soft Knee):** nabij de onder- en bovengrens wordt een vloeiende compressie-afronding (roll-off) toegepast die pieken buiten het bereik zacht in 0.0–1.0 plaatst zonder abrupte afkapping of harde trappen in diepe schaduwen en felle hooglichten.

> [!TIP]
> Als u een artistieke Log-to-Rec.709-LUT met zeer felle reflecties converteert naar een gewone **.CUBE** of **.VLT** voor een camera en een abrupte afkapping in de hooglichten opmerkt, probeer dan **Zachte knie aan bereikgrenzen** in te schakelen. Laat deze schakelaar uit voor technische en meet-LUT’s zodat de lineariteit aan de randen behouden blijft.

### 1D Pre-LUT uitsluiten uit .CSP

Het CineSpace-formaat (**.CSP**) kan binnen één bestand niet alleen de 3D-kubus opslaan, maar ook voorafgaande eendimensionale curven (1D Pre-LUT) die op het signaal worden toegepast *voordat* het de 3D-tabel binnengaat (vaak gebruikt voor omzetting van Log naar lineair of gamma).

* **Wanneer uitgeschakeld (standaard):** bij het importeren van **.CSP** houdt de converter rekening met de voorafgaande 1D-curven en bakt deze netjes mee met de hoofd-3D-kubus zodat de uiteindelijke LUT exact hetzelfde beeld geeft als in CineSpace.
* **Wanneer ingeschakeld:** voorafgaande 1D-curven worden bij het importeren van **.CSP** genegeerd en alleen de pure 3D-kubus wordt geëxtraheerd. Dit is handig wanneer de invoer-1D Pre-LUT in **.CSP** een kleurruimteconversie uitvoert (bijvoorbeeld Log-to-Lin) die u al via een apart knooppunt of kleurbeheer in uw editor regelt.

## 4. Foutopsporing

Servicegedeelte in de rechterkolom van het menu Instellingen voor het diagnosticeren van importparsers en bestandsopbouw:

* **Importparsers loggen** — legt gedetailleerde technische informatie over koptekstherkenning, rastergrootte, bitdiepte en kwaliteitscontrole van geladen bestanden vast in een intern logboek.
* **Export & opbouw loggen** — registreert interpolatiestappen, bereiktransformaties, bestandsverpakking en het samenstellen van het uiteindelijke archief.
* **Logboek opslaan (.log)** — downloadt het verzamelde tekstuele foutopsporingslogboek naar schijf. Handig bij het onderzoeken van afwijkend gedrag bij een zeldzaam bestand of bij het melden van een probleem (Issue) op GitHub.
