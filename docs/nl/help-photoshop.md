# Een LUT maken van&nbsp;aanpassingslagen in&nbsp;Adobe Photoshop

Veel specialisten bouwen hun kleurgradatie op&nbsp;in&nbsp;Adobe Photoshop om&nbsp;foto- of&nbsp;videoprojecten te&nbsp;versnellen en&nbsp;exporteren het&nbsp;resultaat als **.CUBE** met&nbsp;de&nbsp;ingebouwde functie (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Toch werkt Photoshop slecht samen met&nbsp;zijn eigen gereedschappen: de&nbsp;ingebouwde export negeert vaak complexe overvloeimodi, geneste groepen of&nbsp;dubbele lagen, waardoor de&nbsp;LUT met&nbsp;fouten of&nbsp;volledig leeg wordt opgeslagen.

> [!TIP]
> **Waarom de&nbsp;methode via Hald CLUT betrouwbaarder is&nbsp;dan de&nbsp;ingebouwde export van&nbsp;Photoshop:** de&nbsp;ingebouwde export probeert alleen eenvoudige aanpassingslagen boven een *Background*-laag wiskundig opnieuw te&nbsp;berekenen. De&nbsp;methode via **Hald CLUT** werkt anders: Photoshop rendert de&nbsp;volledige lagenstapel inclusief alle overvloeimodi en&nbsp;dekkingen in&nbsp;16-bits kleurdiepte rechtstreeks in&nbsp;de&nbsp;pixels van&nbsp;de&nbsp;tabel, zodat de&nbsp;uiteindelijke LUT de&nbsp;kleurgradatie één-op-één weergeeft.

## 1. Wat perfect wordt overgezet (zonder bezwaar gebruiken)

Alle aanpassingslagen en&nbsp;opvullagen die&nbsp;kleur en&nbsp;helderheid pixel voor&nbsp;pixel wijzigen, worden verliesvrij in&nbsp;de&nbsp;Hald CLUT vastgelegd:
* **Curves (Curven) en&nbsp;Levels (Niveaus)**&nbsp;— algemene helderheidscurve en&nbsp;aanpassingen per kanaal (Red, Green, Blue).
* **Selective Color (Selectieve kleur)**&nbsp;— nauwkeurige fijnafstelling van&nbsp;specifieke kleurbereiken en&nbsp;neutrale tinten.
* **Color Balance (Kleurbalans)**&nbsp;— afzonderlijke balans voor&nbsp;schaduwen, middentonen en&nbsp;hooglichten.
* **Hue/Saturation (Kleurtoon/Verzadiging) en&nbsp;Vibrance (Levendigheid)**&nbsp;— in&nbsp;tegenstelling tot Lightroom wordt *Vibrance* hier rechtstreeks in&nbsp;de&nbsp;pixels gerenderd en&nbsp;zonder verrassingen overgezet.
* **Channel Mixer (Kanaalmixer) en&nbsp;Black&nbsp;&amp;&nbsp;White (Zwart-wit)**&nbsp;— kruismenging van&nbsp;kanalen en&nbsp;monochroom.
* **Gradient Map (Verloop toewijzen), Photo Filter (Fotofilter), Color Lookup**&nbsp;— inclusief het&nbsp;combineren van&nbsp;meerdere bestaande LUT’s tot één nieuwe.
* **Solid Color (Effen kleur) en&nbsp;lagen met&nbsp;overvloeimodi**&nbsp;— vullingen en&nbsp;kleurlagen in&nbsp;modi zoals *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* met&nbsp;elke gewenste dekking (*Opacity* en&nbsp;*Fill*).

## 2. Wat je&nbsp;vóór export moet uitschakelen

Net als bij&nbsp;elke 3D-LUT veranderen ruimtelijke effecten die&nbsp;afhangen van&nbsp;pixelcoördinaten of&nbsp;omliggende pixels op&nbsp;de&nbsp;tabel in&nbsp;artefacten:
* **Laagmaskers (Layer Masks)**&nbsp;— verloop-, radiale of&nbsp;penseelmaskers op&nbsp;aanpassingslagen (verwijder ze&nbsp;of&nbsp;schakel ze&nbsp;tijdelijk uit&nbsp;via <kbd>Shift</kbd>&nbsp;+ klik op&nbsp;de&nbsp;maskerminiatuur).
* **Slimme filters, vervaging, verscherping en&nbsp;ruis**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* met&nbsp;textuur, korrel of&nbsp;vignettering.
* **Vignettering en&nbsp;lichtvlekken**&nbsp;— radiale verlopen langs de&nbsp;beeldranden en&nbsp;lichtkransen.

## Stapsgewijze werkwijze via Hald CLUT

1. Genereer in&nbsp;**Aura LUT Converter** een referentiekaart (**Identity Hald CLUT**&nbsp;— voor&nbsp;de&nbsp;meeste taken is&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px** ideaal).
2. Open het&nbsp;gegenereerde PNG-bestand in&nbsp;**Adobe Photoshop** en&nbsp;controleer of&nbsp;het&nbsp;document werkt in&nbsp;de&nbsp;modus **16-bit** en&nbsp;het&nbsp;profiel sRGB:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (het&nbsp;vinkje moet staan bij&nbsp;**16&nbsp;Bits/Channel**).
   * Kleurprofiel van&nbsp;het&nbsp;document:&nbsp;**sRGB IEC61966-2.1**.
3. Sleep je&nbsp;map of&nbsp;groep met&nbsp;aanpassingslagen uit&nbsp;het&nbsp;werkproject boven de&nbsp;Hald CLUT-laag (of&nbsp;pas **Camera Raw Filter** toe op&nbsp;een kopie van&nbsp;de&nbsp;Hald-laag nadat je&nbsp;*Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* en&nbsp;*Grain* hebt uitgeschakeld).
4. Zorg ervoor dat er&nbsp;geen maskers of&nbsp;ruimtelijke effecten op&nbsp;de&nbsp;lagen staan en&nbsp;dat de&nbsp;afbeelding niet is&nbsp;bijgesneden of&nbsp;geschaald (het&nbsp;canvas blijft exact 512×512&nbsp;px).
5. Sla het&nbsp;resultaat verliesvrij op&nbsp;via **File&nbsp;→ Save a&nbsp;Copy** (of&nbsp;**File&nbsp;→ Export&nbsp;→ Export As**):
   * Formaat: **PNG (16-bit)** of&nbsp;**TIFF (16-bit, ongecomprimeerd of&nbsp;LZW&nbsp;/ ZIP)**.
   * Bij&nbsp;*Export As*: verwijder het&nbsp;vinkje bij&nbsp;**Convert to&nbsp;sRGB** als het&nbsp;profiel al&nbsp;sRGB is&nbsp;en&nbsp;laat de&nbsp;schaal strikt op&nbsp;**100%** staan.
6. Laad het&nbsp;opgeslagen bestand in&nbsp;**Aura LUT Converter** en&nbsp;converteer het&nbsp;naar **.CUBE** (raster **33×33×33** wordt aanbevolen) of&nbsp;een ander gewenst formaat.

> [!WARNING]
> **Gebruik geen Save for Web (Legacy):** de&nbsp;verouderde export *Save for Web* verlaagt de&nbsp;kleurdiepte gedwongen naar **8-bit**, waardoor er&nbsp;zichtbare trappen kunnen ontstaan in&nbsp;zachte overgangen van&nbsp;de&nbsp;uiteindelijke LUT. Sla Hald CLUT altijd op&nbsp;via **File&nbsp;→ Save a&nbsp;Copy** als **16-bits** PNG of&nbsp;TIFF.
