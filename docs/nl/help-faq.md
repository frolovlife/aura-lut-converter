# Veelgestelde vragen (FAQ)

<details>
<summary>Worden mijn foto’s en&nbsp;LUT’s naar een server geüpload?</summary>

Nee. Alle verwerking, het genereren van tabellen, de weergave in de visuele monitor en het samenstellen van ZIP-archieven vinden uitsluitend plaats in het werkgeheugen van uw browser. Uw bestanden en eigen presets verlaten nooit uw computer.
</details>

<details>
<summary>Welk Hald CLUT-niveau en&nbsp;welke uitvoerrastergrootte moet ik kiezen?</summary>

Voor&nbsp;de&nbsp;grote meerderheid van&nbsp;foto- en&nbsp;videotaken is&nbsp;het&nbsp;optimaal om&nbsp;een referentiekaart van&nbsp;**Level&nbsp;8 (512×512&nbsp;px)** te&nbsp;genereren en&nbsp;bij&nbsp;conversie het&nbsp;raster **33×33×33** te&nbsp;kiezen. Werk je&nbsp;met&nbsp;vloeiende luchtverlopen of&nbsp;log-materiaal (Log) in&nbsp;filmprojecten, gebruik dan **Level&nbsp;12** of&nbsp;**Level&nbsp;16** en&nbsp;een uitvoerraster van&nbsp;**65×65×65**.
</details>

<details>
<summary>Waarom 16-bits PNG gebruiken in&nbsp;plaats van&nbsp;standaard 8-bits PNG of&nbsp;JPEG voor&nbsp;Hald CLUT?</summary>

Een 8-bits afbeelding slaat slechts 256&nbsp;helderheidsniveaus per&nbsp;kanaal op&nbsp;— bij&nbsp;het&nbsp;maken van&nbsp;een dichte LUT (**Level&nbsp;8** en&nbsp;hoger) is&nbsp;dat onvoldoende, waardoor zichtbare trappen (banding) ontstaan in&nbsp;zachte overgangen van&nbsp;lucht en&nbsp;huid. Ook wordt het&nbsp;ten stelligste afgeraden om&nbsp;Hald CLUT op&nbsp;te&nbsp;slaan in&nbsp;**JPEG**-formaat, omdat compressie met&nbsp;verlies de&nbsp;exacte pixelwaarden vervormt en&nbsp;de&nbsp;kleurenkubus vernietigt. Gebruik uitsluitend **verliesvrije 16-bits PNG of&nbsp;TIFF**.
</details>

<details>
<summary>Waarom verscheen er&nbsp;een waarschuwing voor&nbsp;vignettering, ruis of&nbsp;verscherping bij&nbsp;het&nbsp;laden van&nbsp;een Hald CLUT?</summary>

Een 3D-LUT slaat alleen een globale kleurtransformatie op&nbsp;(«welke kleur gaat erin&nbsp;→ welke kleur komt eruit») en&nbsp;kan fysiek geen lokale effecten weergeven&nbsp;— vignettering, filmkorrel, verscherping, Texture, Clarity of&nbsp;Dehaze. Als deze schuifregelaars niet zijn uitgeschakeld in&nbsp;Lightroom, Camera Raw of&nbsp;Capture One vóór het&nbsp;exporteren van&nbsp;de&nbsp;Hald-tabel, veranderen ze&nbsp;in&nbsp;willekeurige kleurvlekken en&nbsp;artefacten. De&nbsp;converter waarschuwt hiervoor voordat je&nbsp;begint.
</details>

<details>
<summary>Waarom vergist de&nbsp;defectcontrole zich soms?</summary>

Bij&nbsp;het&nbsp;opnieuw opslaan van&nbsp;bestaande **.CUBE**- of&nbsp;**.3DL**-bestanden met&nbsp;een sterke wijziging van&nbsp;de&nbsp;rasterdichtheid (bijvoorbeeld van&nbsp;**17³** naar **65³**) of&nbsp;met&nbsp;extreem contrastrijke artistieke curven kan de&nbsp;wiskundige interpolatie voor&nbsp;het&nbsp;algoritme lijken op&nbsp;microcontrast of&nbsp;korrel. Toch werkt de&nbsp;controle in&nbsp;de&nbsp;overgrote meerderheid van&nbsp;de&nbsp;gevallen uitstekend en&nbsp;wordt het&nbsp;algoritme voortdurend verbeterd.
</details>

<details>
<summary>Waarom werd mijn .VLT-bestand hernoemd naar een korte naam van&nbsp;8&nbsp;tekens en&nbsp;kreeg het&nbsp;een 17³-raster?</summary>

De&nbsp;compacte kubusgrootte **17³** en&nbsp;korte namen volgens de&nbsp;**8.3**-standaard (tot 8&nbsp;Latijnse tekens zonder spaties) zijn technische vereisten van&nbsp;oudere camera’s uit&nbsp;de&nbsp;series **Panasonic VariCam en&nbsp;Lumix**, die&nbsp;nog steeds veel bij&nbsp;opnamen worden gebruikt. Om&nbsp;ervoor te&nbsp;zorgen dat de&nbsp;firmware van&nbsp;deze camera’s het&nbsp;bestand betrouwbaar vanaf de&nbsp;geheugenkaart herkent, past de&nbsp;converter de&nbsp;naam en&nbsp;rasterdichtheid automatisch aan&nbsp;deze standaard aan.
</details>

<details>
<summary>Waarom worden sommige bestanden overgeslagen met de status “Duplicaat”?</summary>

Als een invoerbestand al precies hetzelfde formaat en dezelfde rastergrootte heeft als voor de uitvoer is geselecteerd (bijvoorbeeld bij het converteren van **.CUBE 33³** naar **.CUBE 33³**), slaat de converter het over met de status **“Duplicaat”** om een identiek bestand niet onnodig te overschrijven. Als u de tabel in een ander formaat wilt opslaan of de kubusdichtheid wilt wijzigen, kiest u het juiste formaat of de gewenste rastergrootte.
</details>

<details>
<summary>Waarom kunnen kleuren in de visuele monitor licht afwijken van mijn video-editor of speler?</summary>

De weergave wordt beïnvloed door het kleurbereik van uw monitor (**sRGB** of **Display P3** — om te schakelen in de [instellingen](help-settings.md)) en de kleurruimte van het bronmateriaal (**Rec.709** versus **Log / HLG / PQ**). De visuele monitor past de LUT rechtstreeks toe binnen het gekozen kleurbereik zonder verborgen systeem-gammaverschuivingen of extra kleurinstellingen van een editor.
</details>

<details>
<summary>Waarom heeft OBS Studio het&nbsp;OBS CLUT-formaat nodig als het&nbsp;al .CUBE ondersteunt?</summary>

Het&nbsp;**OBS CLUT**-formaat is&nbsp;een native textuur voor&nbsp;OBS Studio van&nbsp;**512×512&nbsp;px** (64³-raster), die&nbsp;rechtstreeks in&nbsp;het&nbsp;videogeheugen wordt geladen zonder tekstcoördinaten te&nbsp;parseren of&nbsp;het&nbsp;raster opnieuw te&nbsp;berekenen. In&nbsp;de&nbsp;praktijk biedt dit drie voordelen:
1. **Directe start en&nbsp;scènewisseling** zonder haperingen, zelfs wanneer er&nbsp;meerdere zware LUT’s actief zijn op&nbsp;bronnen.
2. **Hogere tabeldichtheid (64³)** vergeleken met&nbsp;standaard **.CUBE**-bestanden (33³), waardoor trappen in&nbsp;zachte achtergrondverlopen of&nbsp;streamerbelichting worden voorkomen.
3. **Lagere GPU-belasting in&nbsp;realtime:** de&nbsp;native 2D-textuur in&nbsp;PNG/RGBA-formaat wordt rechtstreeks door de&nbsp;OBS-shader gelezen met&nbsp;hardwarematige bilineaire filtering, wat vooral merkbaar is&nbsp;op&nbsp;eenvoudigere pc’s en&nbsp;laptops met&nbsp;geïntegreerde graphics.
</details>

<details>
<summary>Kan ik een preset uit&nbsp;Lightroom of&nbsp;Photoshop overzetten naar het&nbsp;formaat voor&nbsp;OBS Studio?</summary>

Ja, en&nbsp;zonder dubbele herconversie: selecteer in&nbsp;de&nbsp;generator direct de&nbsp;referentiekaart **OBS CLUT (512×512&nbsp;px)**, pas daarop je&nbsp;preset toe in&nbsp;Lightroom of&nbsp;Photoshop en&nbsp;exporteer als 16-bits PNG&nbsp;— het&nbsp;verkregen bestand is&nbsp;klaar voor&nbsp;gebruik in&nbsp;het&nbsp;filter «LUT toepassen» in&nbsp;OBS Studio. Lees meer over het&nbsp;correct overzetten van&nbsp;presets in&nbsp;de&nbsp;artikelen over [Lightroom](help-lightroom.md) en&nbsp;[Photoshop](help-photoshop.md).
</details>

<details>
<summary>Waarom worden mijn 1D-LUT’s geconverteerd naar een 3D-kubus?</summary>

Zodat u uw 1D-curven in elke software, camera en streaming-speler kunt gebruiken zonder het minste verlies aan vloeiende toonovergangen, vouwt de converter een 1D-tabel automatisch uit tot een volwaardige 3D-kubus. Wanneer een specifieke uitvoerrastergrootte is gekozen, wordt de 1D-curve daar direct in uitgevouwen; in de modus **‘Gelijk aan bron (1:1)’** wordt een raster met hoge dichtheid van **65³** gebruikt.
</details>
