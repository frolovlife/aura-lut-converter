# Je&nbsp;eigen LUT vanaf nul maken

Met&nbsp;**Aura LUT Converter** kun je&nbsp;de&nbsp;kleurcorrectie uit&nbsp;een foto-editor of&nbsp;grafisch programma omzetten in&nbsp;een universeel 3D-LUT-bestand&nbsp;— zelfs als het&nbsp;programma zelf geen LUT-export ondersteunt. Het&nbsp;enige dat nodig is, is&nbsp;dat de&nbsp;editor verliesvrije 16-bits afbeeldingen in&nbsp;de&nbsp;kleurruimte sRGB ondersteunt (bijvoorbeeld Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP, enz.).

## Hoe het&nbsp;werkt

Het&nbsp;principe van&nbsp;**Hald CLUT** is&nbsp;eenvoudig: het&nbsp;programma genereert een vierkante referentieafbeelding met&nbsp;miljoenen kleurtinten. Je&nbsp;past hierop je&nbsp;kleurgradatie toe in&nbsp;de&nbsp;editor, waarna **Aura LUT Converter** uitleest hoe elke kleur is&nbsp;veranderd en&nbsp;die transformatie opslaat in&nbsp;een 3D-LUT.

## Stapsgewijze instructies

1. **Genereer een referentie-Hald CLUT-kaart.**
   Selecteer in&nbsp;de&nbsp;module **Identity Hald CLUT Generator** het&nbsp;gewenste nauwkeurigheidsniveau en&nbsp;klik op&nbsp;**«PNG genereren &amp;&nbsp;opslaan»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— optimale standaard voor&nbsp;de&nbsp;meeste foto- en&nbsp;videotaken.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— hogere precisie voor&nbsp;vloeiende kleurverlopen en&nbsp;filmmateriaal (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— speciale tegel-referentiekaart als je&nbsp;een LUT maakt voor&nbsp;OBS Studio of&nbsp;XSplit.
2. **Pas je&nbsp;kleurcorrectie toe op&nbsp;de&nbsp;referentiekaart.**
   Open het&nbsp;gedownloade PNG-bestand in&nbsp;je&nbsp;editor en&nbsp;pas de&nbsp;gewenste kleur- en&nbsp;contrastinstellingen toe.
   * Gebruik alleen globale hulpmiddelen (curven, kleurbalans, HSL, verzadiging, kalibratie).
   * Schakel vignettering, filmkorrel, verscherping, ruisonderdrukking en&nbsp;lokale maskers beslist uit.
   * Uitgebreide handleidingen per programma: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) en&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Sla het&nbsp;bewerkte bestand verliesvrij op.**
   Exporteer de&nbsp;afbeelding strikt als **PNG (16-bit)** of&nbsp;**TIFF (16-bit, ongecomprimeerd of&nbsp;LZW&nbsp;/ ZIP)** in&nbsp;de&nbsp;kleurruimte **sRGB**, zonder de&nbsp;resolutie te&nbsp;wijzigen.
4. **Converteer het&nbsp;bestand naar het&nbsp;gewenste LUT-formaat.**
   Sleep de&nbsp;opgeslagen PNG/TIFF naar de&nbsp;**Batchconverter**, kies het&nbsp;uitvoerformaat (bijvoorbeeld **.CUBE**) en&nbsp;de&nbsp;rastergrootte (**33×33×33** voor&nbsp;de&nbsp;meeste programma’s en&nbsp;camera’s) en&nbsp;klik op&nbsp;**«Converteren &amp;&nbsp;opslaan»**.

> [!TIP]
> Klik direct na&nbsp;het&nbsp;laden van&nbsp;de&nbsp;bewerkte Hald CLUT in&nbsp;de&nbsp;wachtrij op&nbsp;het&nbsp;bestand in&nbsp;de&nbsp;lijst om&nbsp;het&nbsp;resultaat vóór het&nbsp;opslaan te&nbsp;controleren in&nbsp;de&nbsp;**LUT-voorvertoning** op&nbsp;testkaarten of&nbsp;je&nbsp;eigen foto’s.
