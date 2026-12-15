# Veelgestelde vragen (FAQ)

<details>
<summary>Worden mijn foto’s en&nbsp;LUT’s naar een server geüpload?</summary>

Nee. Alle verwerking, tabelgeneratie, voorvertoningsrendering en&nbsp;ZIP-archivering vinden uitsluitend plaats in&nbsp;het&nbsp;werkgeheugen van&nbsp;je&nbsp;browser. Je&nbsp;bestanden en&nbsp;eigen presets verlaten nooit je&nbsp;computer.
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
<summary>Waarom worden sommige bestanden overgeslagen met&nbsp;de&nbsp;status «Al .CUBE 33³»?</summary>

Als het&nbsp;invoerbestand al&nbsp;exact hetzelfde formaat en&nbsp;dezelfde rastergrootte heeft als bij&nbsp;uitvoer is&nbsp;geselecteerd (bijvoorbeeld bij&nbsp;conversie van&nbsp;**.CUBE 33³** naar **.CUBE 33³**), slaat de&nbsp;converter het&nbsp;over om&nbsp;niet onnodig een identiek bestand te&nbsp;herschrijven. Als je&nbsp;de&nbsp;tabel in&nbsp;een ander formaat wilt opslaan of&nbsp;de&nbsp;kubusdichtheid wilt wijzigen, selecteer dan het&nbsp;bijbehorende formaat of&nbsp;de&nbsp;gewenste rastergrootte.
</details>

<details>
<summary>Waarom kunnen kleuren in&nbsp;de&nbsp;voorvertoning licht afwijken van&nbsp;mijn video-editor of&nbsp;mediaspeler?</summary>

De&nbsp;weergave wordt beïnvloed door het&nbsp;kleurbereik van&nbsp;je&nbsp;monitor (**sRGB** of&nbsp;**Display P3**&nbsp;— omschakelbaar in&nbsp;de&nbsp;koptekst van&nbsp;de&nbsp;converter) en&nbsp;de&nbsp;kleurruimte van&nbsp;het&nbsp;bronmateriaal (**Rec.709** tegenover **Log / HLG / PQ**). De&nbsp;converter past de&nbsp;LUT rechtstreeks toe in&nbsp;de&nbsp;gekozen kleurruimte, zonder verborgen systeem-gammaverschuivingen of&nbsp;extra kleurinstellingen van&nbsp;de&nbsp;editor.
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
<summary>Waarom worden mijn 1D-LUT’s geconverteerd naar een 65³-3D-kubus?</summary>

Formaten zoals **.3DL**, **.VLT**, **Hald CLUT** en&nbsp;**OBS CLUT** zijn van&nbsp;nature driedimensionaal (3D). Zodat je&nbsp;je&nbsp;1D-curven in&nbsp;elk programma, elke camera en&nbsp;elke streamingspeler kunt gebruiken zonder enig verlies aan&nbsp;tonale vloeiendheid, vouwt de&nbsp;converter de&nbsp;1D-tabel automatisch uit&nbsp;tot een 3D-kubus met&nbsp;hoge dichtheid van&nbsp;**65×65×65**.
</details>

<details>
<summary>Waarom worden sommige van&nbsp;mijn 1D-LUT’s niet correct herkend?</summary>

Verschillende programma’s en&nbsp;kalibratie-instrumenten kunnen dezelfde bestandsextensie gebruiken (bijvoorbeeld **.lut**, **.1dl** of&nbsp;**.1dlut**) voor&nbsp;structureel verschillende formaten&nbsp;— van&nbsp;Iridas-teksttabellen tot eigen binaire bestanden, curven met&nbsp;niet-standaard headers of&nbsp;tabellen met&nbsp;ingebouwde shaper. Omdat er&nbsp;geen uniforme standaard bestaat voor&nbsp;deze extensies, kan een universele parser een zeldzaam dialect niet altijd eenduidig herkennen. In&nbsp;dergelijke gevallen wordt aanbevolen de&nbsp;tabel vooraf vanuit het&nbsp;oorspronkelijke programma te&nbsp;exporteren naar het&nbsp;standaardformaat **.CUBE**.
</details>
