# Technische specificaties & formaatreferentie

Uitgebreide beschrijving van de mogelijkheden van **Aura LUT Converter**, ondersteunde bestandsformaten en aanbevelingen voor het kiezen van de 3D-rasterdichtheid.

## Technische specificaties

* **Referentiegeneratie (Identity CLUT):**
  * Verliesvrije 16-bits rastertabellen **Hald CLUT** (**PNG**) voor **Level 4–16** (rasters van 16³ tot 256³).
  * 16-bits referentie **OBS CLUT** (512×512 px, 64³-raster in een 8×8-tegelindeling) voor OBS Studio en XSplit.
* **Import & formaatdecodering:**
  * **Rastertabellen Hald CLUT & OBS CLUT:** **PNG** (8/16-bits, RGB/RGBA) en **TIFF** (8/16-bits, RGB/RGBA, ongecomprimeerd of met **LZW**- en **ZIP/Deflate**-compressie in IBM- en Macintosh-bytevolgorde).
  * **Tekst- en XML-3D-LUT’s:** **.CUBE** (elke kubusgrootte en elk DOMAIN_MIN / DOMAIN_MAX-bereik, inclusief uitgebreid bereik), **.3DL** (automatische detectie van 8/10/12/16-bits kleurdiepte, ondersteuning voor invoer-shapertabel), **.CSP** (CineSpace met ondersteuning voor 1D pre-LUT-curven), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML met 3D-tabel) en **.XMP** (uitsluitend ingesloten 3D-LUT’s uit Adobe Lightroom- en Camera Raw-profielen).
  * **Kleurprofielen & stijlpakketten:** **.ICC** / **.ICM** (apparaatkleurprofielen met A2B0/B2A0 / mft1/mft2/mAB/mBA-tags) en **.COSTYLEPACK** (Capture One-stijlpakketten met ingesloten **.ICC**- en **.COSTYLE**-bestanden) inclusief automatische extractie van alle tabellen uit het pakketarchief.
  * **Tekst-1D-LUT’s:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** met directe uitbreiding van 1D-curven naar het doel-3D-raster bij export (of naar **65³** in de modus **‘Gelijk aan bron (1:1)’**).
  * **Archieven & mappen:** automatisch recursief inlezen van mappen bij slepen-en-neerzetten en uitpakken van **ZIP**-archieven met filtering van duplicaten.
  * **Streaming-pijplijn met minimaal geheugengebruik:** 1D-tabellen worden in de wachtrij bewaard als oorspronkelijke curven en bij export bestand voor bestand uitgevouwen naar het 3D-raster, terwijl zware 3D-tabellen (groter dan 65³) direct na de importcontrole het werkgeheugen vrijgeven en op aanvraag worden geladen.
* **Kwaliteitscontrole & diagnostiek:**
  * Controle van bestandskoppen, bitdiepte, kleurmodel (uitsluiting van CMYK en grijstinten), vierkante verhouding en geldige resoluties van rastertabellen.
  * Automatische analyse van de 3D-kubus op lege (identity-)tabellen, ruis en korrel, verscherpingsartefacten (microcontrast), curve-onderbrekingen en ruimtelijke ongelijkmatigheden (vignettering, verlopen, maskers).
* **Batchconversie & verpakking:**
  * Gelijktijdig laden van meerdere bestanden via slepen-en-neerzetten of de bestandsselector met flexibel wachtrijbeheer (selecteren, omkeren, sorteren, verwijderen) en automatisch overslaan van zinloze bewerkingen (conversie naar exact hetzelfde formaat en dezelfde grootte).
  * Tetraëdrische 3D-interpolatie van referentiepunten (wanneer invoer- en uitvoerrasters verschillen) voor maximale conversienauwkeurigheid.
  * Verpakken van gegenereerde bestanden in één **ZIP**-archief met automatische indeling in submappen wanneer meerdere uitvoerformaten zijn geselecteerd.
* **Export:**
  * **.CUBE** — industriestandaard met 32-bits drijvendekommaprecisie (32-bit float).
  * **.3DL** — 12-bits geheelgetalformaat (0–4095) met een 10-bits shapertabel (0–1023).
  * **.CSP** — CineSpace-formaat met 32-bits drijvendekommaprecisie (alle curven worden rechtstreeks in de 3D-kubus gebakken).
  * **.VLT** — 12-bits formaat voor Panasonic VariCam- en Lumix-camera’s (vast 17³-raster en automatische aanpassing van bestandsnamen naar de 8.3-standaard).
  * **.XMP** — creatief profiel voor Adobe Lightroom en Camera Raw met ingesloten 3D-tabel.
  * **.ICC** — apparaatkleurprofiel met A2B0-conversietabel (mft2).
  * **.COSTYLEPACK** — kant-en-klaar stijlpakket voor Capture One met **.ICC**- en **.COSTYLE**-bestanden.
  * **OBS CLUT** — verliesvrije 16-bits raster-**PNG** (512×512 px, 64³-raster in een 8×8-tegelindeling).
* **Visuele monitor & bediening:**
  * Keuze uit weergavekleurruimte (**sRGB** / **Display P3**) met automatische detectie van monitorondersteuning.
  * Realtime voor / na-vergelijking met verschuifbaar gordijn, snelle moduswisseling (“Gordijn”, “LUT”, “Origineel”) en aanpassing van de LUT-intensiteit (0–100%).
  * 9 procedurele kalibratiekaarten met ingebouwde toelichting en laden van maximaal 15 eigen foto’s met optioneel bewaren tussen sessies.
  * Snel opslaan van vergelijkingsopnamen als **JPG** of **PNG** (met instelbare kwaliteit en standaardformaat in Instellingen en direct opslaan in beide formaten via <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> en <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Volledige lokalisatie van de interface en ingebouwde documentatie in 20 talen met directe omschakeling en sneltoetsen.

## Overzicht van bestandsformaten

| Formaat | Type | Waar gebruikt | Kenmerken |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Tekst (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, enz. | Universele drijvendekomma-industriestandaard. Ondersteunt elke rastergrootte. |
| **.3DL** | Tekst (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, professionele LUT-boxen | Gebruikt gehele getallen (meestal 10- of 12-bits) met een shapertabel. |
| **.CSP** | Tekst (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Drijvendekommaformaat met ondersteuning voor voorafgaande 1D-curven (pre-LUT). |
| **.VLT** | Tekst (1D / 3D) | Panasonic VariCam- en Lumix-camera’s (S1H, S5, S5II, GH5, GH6, enz.) | Vast **17×17×17**-raster en bestandsnamen tot **8 tekens** (wordt automatisch aangepast door de converter). |
| **.XMP** | XML / Profiel (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Creatief profiel met ingesloten 3D-LUT. Standaard ontwikkelpresets met schuifregelaars worden niet direct ondersteund. |
| **.ICC / .ICM** | Binair profiel (3D) | Systeemkleurbeheer, Photoshop, Capture One, Affinity Photo | Apparaatkleurprofiel met multidimensionale conversietabel (A2B0 / B2A0). |
| **.COSTYLEPACK** | Stijlpakket (3D) | Capture One | Capture One-stijlpakket met ingesloten **.ICC**- en **.COSTYLE**-bestanden. Bij import worden alle tabellen uit het pakket uitgepakt. |
| **Hald CLUT** | Raster (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, overzetten van presets uit foto-editors | Kleurenkubus uitgevouwen tot een vierkante afbeelding (**Level 4–16**). |
| **OBS CLUT** | Raster (**PNG**) | OBS Studio, XSplit Broadcaster | Getegelde **64³**-tabel van **512×512 px** (8×8 tegels). Laadt direct in het videogeheugen. |

## De&nbsp;uitvoerrastergrootte kiezen (kubusdichtheid)

De&nbsp;rastergrootte bepaalt hoeveel referentiepunten langs elk van&nbsp;de&nbsp;drie assen (Red, Green, Blue) in&nbsp;de&nbsp;3D-LUT worden opgeslagen. Hoe meer punten, hoe nauwkeuriger en&nbsp;vloeiender de&nbsp;overgangen zijn&nbsp;— maar hoe groter het&nbsp;bestand en&nbsp;de&nbsp;systeembelasting bij&nbsp;kleurconversie.

| Raster | Referentiepunten | Doel &amp;&nbsp;compatibiliteit |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Lichte en&nbsp;snelle optie voor&nbsp;camera’s en&nbsp;cameramonitoren (enige grootte voor&nbsp;**.VLT**). Door het&nbsp;lage aantal punten hebben deze LUT’s een lagere kleurnauwkeurigheid. |
| **25×25×25** | 15&nbsp;625 | Compact compromis tussen verwerkingssnelheid en&nbsp;vloeiende toonovergangen wanneer maximale kleurnauwkeurigheid niet kritisch is. |
| **32×32×32** | 32&nbsp;768 | Native even rastergrootte voor&nbsp;Adobe-programma’s (al&nbsp;ondersteunen die ook zonder problemen andere groottes). Wordt hardwarematig zeer snel herberekend. |
| **33×33×33** | 35&nbsp;937 | **Industriestandaard** voor&nbsp;DaVinci Resolve, Final Cut Pro, moderne camera’s en&nbsp;monitoren. Overal gebruikt. Biedt voldoende precisie zonder zichtbare kleurafwijkingen en&nbsp;wordt zowel software- als hardwarematig snel verwerkt. |
| **64×64×64** | 262&nbsp;144 | Hoge nauwkeurigheid met&nbsp;even raster voor&nbsp;realtime hardwareverwerking (typisch voor&nbsp;**Hald CLUT Level&nbsp;8** en&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Maximale precisie voor&nbsp;filmproductie (DaVinci Resolve, Autodesk Flame, Baselight) en&nbsp;archivering van&nbsp;master-LUT’s. Minder geschikt voor&nbsp;realtime vanwege hoge resolutie en&nbsp;oneven zijden. |
| **Zoals bron (1:1)** | Zoals in&nbsp;bronbestand | Behoudt de&nbsp;oorspronkelijke kubusdichtheid zonder herberekening van&nbsp;het&nbsp;raster (handig bij&nbsp;onderlinge conversie tussen **.CUBE** en&nbsp;**.3DL**). |

> [!NOTE]
> **Even of&nbsp;oneven raster?** In&nbsp;programma’s en&nbsp;apparaten worden 3D-LUT-tabellen met&nbsp;even zijden (**32³**, **64³**) op&nbsp;hardwareniveau iets sneller verwerkt dan hun oneven tegenhangers, omdat de&nbsp;grootte een macht van&nbsp;twee is. Tabellen met&nbsp;oneven zijden (**17³**, **33³**, **65³**) zetten kleuren echter nauwkeuriger om, omdat ze&nbsp;een exact referentiepunt voor&nbsp;neutraal grijs (50%) bevatten.
>
> Daardoor zijn oneven tabellen beter geschikt voor&nbsp;foto-, video- en&nbsp;filmmateriaal, terwijl even tabellen ideaal zijn voor&nbsp;livestreaming.

---

> [!TIP]
> **Welk Hald CLUT-niveau kiezen voor&nbsp;export vanuit de&nbsp;editor?** Voor&nbsp;een uitvoerraster van&nbsp;**33³** is&nbsp;**Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** ruim voldoende. Als je&nbsp;een master-LUT van&nbsp;**65³** maakt, gebruik dan **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** of&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
