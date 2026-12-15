# Naslaggids voor&nbsp;LUT-formaten &amp;&nbsp;rastergroottes

Verschillende programma’s, camera’s en&nbsp;streaming-engines gebruiken verschillende formaten voor&nbsp;kleurtabellen en&nbsp;uiteenlopende rasterdichtheden. Hieronder vind je&nbsp;een kort overzicht welk formaat en&nbsp;welke grootte je&nbsp;het&nbsp;beste kunt kiezen voor&nbsp;jouw taak.

## Bestandsformaten

| Formaat | Type | Waar toegepast | Kenmerken |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Tekst (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi en&nbsp;vele andere. | Universele industriestandaard met&nbsp;drijvende komma. Ondersteunt elke rastergrootte. |
| **.3DL** | Tekst (3D) | Oudere versies van&nbsp;Autodesk Flame / Lustre, Nuke en&nbsp;Photoshop, professionele LUT-boxen | Gebruikt gehele getallen (meestal 10- of&nbsp;12-bits). |
| **.VLT** | Tekst (1D&nbsp;/&nbsp;3D) | Panasonic VariCam-camera’s en&nbsp;Lumix-serie (S1H, S5, S5II, GH5, GH6, enz.) | Vast raster **17×17×17** en&nbsp;bestandsnamen tot **8&nbsp;tekens** (de&nbsp;converter past de&nbsp;naam automatisch aan). |
| **Hald CLUT** | Raster (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, overzetten van&nbsp;presets vanuit foto-editors | Kleurenkubus uitgevouwen tot een vierkante afbeelding (Level&nbsp;4–16). |
| **OBS CLUT** | Raster (PNG) | OBS Studio, XSplit Broadcaster | Getegelde **64³**-tabel van&nbsp;**512×512&nbsp;px** (8×8&nbsp;tegels). Wordt direct in&nbsp;het&nbsp;videogeheugen geladen. |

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
