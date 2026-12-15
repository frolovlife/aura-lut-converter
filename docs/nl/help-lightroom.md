# Een LUT maken van&nbsp;Lightroom Classic- &amp;&nbsp;Camera Raw-presets

Uitgebreide handleiding voor&nbsp;de&nbsp;hulpmiddelen in&nbsp;Lightroom Classic bij&nbsp;het&nbsp;converteren van&nbsp;een preset naar een 3D-LUT via Hald CLUT. Alle instellingen zijn onderverdeeld in&nbsp;drie groepen op&nbsp;basis van&nbsp;hoe nauwkeurig de&nbsp;wiskunde van&nbsp;LUT-tabellen ze&nbsp;kan weergeven.

> [!IMPORTANT]
> **RAW versus PNG/TIFF:** Lightroom Classic en&nbsp;Adobe Camera Raw gebruiken een andere kleurenmotor voor&nbsp;**RAW-bestanden** dan voor&nbsp;rasterafbeeldingen (**JPEG, PNG, TIFF**). Bij&nbsp;het&nbsp;importeren van&nbsp;de&nbsp;Hald CLUT-referentiekaart (PNG) zijn cameraprofielen (zoals *Adobe Color*, *Camera Vivid* of&nbsp;DCP-profielen van&nbsp;derden) niet beschikbaar en&nbsp;wordt de&nbsp;witbalans omgerekend van&nbsp;Kelvin naar een relatieve schaal van&nbsp;`-100…+100`. Vanwege deze technische eigenschappen van&nbsp;Lightroom kunnen veel RAW-presets niet automatisch 100% nauwkeurig worden overgezet naar een LUT en&nbsp;vereisen ze&nbsp;een kleine handmatige fijnafstelling vóór export.

## 1. Worden perfect overgezet (zonder bezwaar gebruiken)

Deze hulpmiddelen werken strikt pixel voor&nbsp;pixel&nbsp;— ze&nbsp;wijzigen kleur en&nbsp;helderheid van&nbsp;een specifiek punt zonder afhankelijkheid van&nbsp;omliggende pixels en&nbsp;worden met&nbsp;maximale precisie in&nbsp;de&nbsp;LUT vastgelegd:
* **White Balance (Temperatuur en&nbsp;Tint&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— lineaire verschuiving van&nbsp;de&nbsp;kleurbalans (rekening houdend met&nbsp;de&nbsp;Kelvin-omrekening, zie hieronder).
* **Exposure (Belichting)**&nbsp;— lineaire aanpassing van&nbsp;de&nbsp;algehele helderheid.
* **Saturation (Verzadiging)**&nbsp;— gelijkmatige wijziging van&nbsp;de&nbsp;verzadiging van&nbsp;alle kleuren.
* **Tone Curve (Tintcurve)**&nbsp;— zowel de&nbsp;algemene parametrische/puntcurve (RGB) als de&nbsp;curven per kanaal (Red, Green, Blue). *Het&nbsp;beste hulpmiddel ter vervanging van&nbsp;de&nbsp;regelaars Schaduwen en&nbsp;Hooglichten.*
* **HSL&nbsp;/ Color Mixer (Kleurmixer)**&nbsp;— alle tabbladen: Hue (Kleurtoon), Saturation (Verzadiging), Luminance (Luminantie).
* **Color Grading (Kleurgradatie&nbsp;/ Gesplitste tinten)**&nbsp;— kleurenwielen voor&nbsp;Shadows, Midtones, Highlights en&nbsp;de&nbsp;regelaars Blending en&nbsp;Balance.
* **Calibration (Kalibratie)**&nbsp;— alle regelaars helemaal onderaan (Shadows Tint, Red/Green/Blue Primary Hue en&nbsp;Saturation). Worden uitstekend overgezet en&nbsp;zijn cruciaal voor&nbsp;de&nbsp;meeste creatieve presets (controleer of&nbsp;de&nbsp;huidige **Process Version&nbsp;5/6** is&nbsp;geselecteerd).
* **Black&nbsp;&amp;&nbsp;White (Zwart-witmixer)**&nbsp;— omzetting naar monochroom en&nbsp;helderheidsregeling per kleur.

## 2. Worden met&nbsp;afwijkingen overgezet (beter vervangen en&nbsp;op&nbsp;nul zetten)

Deze hulpmiddelen gebruiken adaptieve of&nbsp;niet-lineaire algoritmen. Bij&nbsp;opslag in&nbsp;een LUT-raster verliezen ze&nbsp;hun flexibiliteit en&nbsp;vervormen ze&nbsp;echte foto’s:
* **Contrast**&nbsp;— gebruikt een adaptieve curve die&nbsp;buiten het&nbsp;zichtbare helderheidsbereik uitkomt.
  *Waarmee vervangen:* de&nbsp;onder- en&nbsp;bovenkant voorzichtig buigen in&nbsp;**Tone Curve**.
* **Vibrance (Levendigheid)**&nbsp;— beschermt huidtinten, maar in&nbsp;een LUT wordt die&nbsp;bescherming vereenvoudigd, waardoor gezichten te&nbsp;oranje kunnen worden.
  *Waarmee vervangen:* op&nbsp;0&nbsp;zetten en&nbsp;de&nbsp;verzadiging van&nbsp;afzonderlijke kleuren verhogen in&nbsp;**HSL**.
* **Highlights en&nbsp;Shadows (Hooglichten en&nbsp;Schaduwen)**&nbsp;— werken in&nbsp;Lightroom lokaal (houden rekening met&nbsp;omliggende pixels om&nbsp;details te&nbsp;behouden). In&nbsp;een LUT gedragen ze&nbsp;zich als een grove curve die&nbsp;het&nbsp;beeld vlak maakt.
  *Waarmee vervangen:* de&nbsp;uiteinden voorzichtig vormgeven in&nbsp;**Tone Curve**.
* **Whites en&nbsp;Blacks (Witte en&nbsp;Zwarte tinten)**&nbsp;— werken met&nbsp;helderheidsclipping, wat bij&nbsp;conversie naar een LUT vaak het&nbsp;contrast aan&nbsp;de&nbsp;randen overdrijft of&nbsp;afvlakt.
  *Waarmee vervangen:* de&nbsp;uiterste punten verplaatsen in&nbsp;**Tone Curve**.
* **Profile (Cameraprofiel bovenaan)**&nbsp;— aangepaste profielen of&nbsp;cameraprofielen (*Camera Standard*, *Vivid*, enz.) bevatten verborgen LUT’s en&nbsp;curven die&nbsp;niet op&nbsp;de&nbsp;PNG-kaart Hald CLUT worden toegepast. Gebruikt de&nbsp;preset een neutraal basisprofiel (**Adobe Standard**&nbsp;/ **Color**), dan klopt alles; bij&nbsp;een cameraprofiel kunnen contrast en&nbsp;kleurtinten op&nbsp;de&nbsp;PNG veranderen.
* **Temp en&nbsp;Tint in&nbsp;Kelvin (RAW-witbalans)**&nbsp;— als de&nbsp;preset de&nbsp;witbalans in&nbsp;absolute Kelvin-waarden heeft opgeslagen (bijvoorbeeld *As&nbsp;Shot* of&nbsp;5500&nbsp;K), kan de&nbsp;regelaar **Temp** op&nbsp;de&nbsp;`-100…+100`-schaal bij&nbsp;toepassing op&nbsp;PNG anders verschuiven dan bij&nbsp;RAW. Controleer altijd visueel of&nbsp;de&nbsp;warmte van&nbsp;de&nbsp;Hald-tabel overeenkomt met&nbsp;de&nbsp;referentiefoto.

## 3. Worden niet overgezet of&nbsp;beschadigen de&nbsp;LUT (beslist uitschakelen)

Deze hulpmiddelen analyseren omliggende pixels, de&nbsp;beeldgeometrie of&nbsp;leggen texturen over het&nbsp;beeld. Op&nbsp;het&nbsp;vloeiende verloop van&nbsp;een Hald-tabel veroorzaken ze&nbsp;digitale artefacten en&nbsp;valse kleuren:
* **Texture (Textuur)**&nbsp;— lokaal microcontrast (op&nbsp;**0** zetten).
* **Clarity (Helderheid)**&nbsp;— lokaal middentooncontrast (op&nbsp;**0** zetten).
* **Dehaze (Nevel verwijderen)**&nbsp;— ruimtelijke diepte- en&nbsp;contrastanalyse (op&nbsp;**0** zetten).
* **Sharpening (Verscherping) en&nbsp;Noise Reduction (Ruisonderdrukking)**&nbsp;— op&nbsp;het&nbsp;tabblad Detail alles op&nbsp;**0** zetten.
* **Vignetting (Vignettering)**&nbsp;— onder Lens Corrections en&nbsp;Effects op&nbsp;**0** zetten.
* **Grain (Korrel)**&nbsp;— voegt willekeurige ruis toe op&nbsp;de&nbsp;Hald-tabel, wat in&nbsp;de&nbsp;LUT resulteert in&nbsp;pixelfouten (op&nbsp;**0** zetten).
* **Lens Corrections** (Objectiefcorrecties voor&nbsp;vervorming en&nbsp;chromatische aberratie)&nbsp;— alle vinkjes verwijderen.
* **Maskers (Masks)**&nbsp;— verlopen, penselen, radiale filters en&nbsp;vooral **AI-maskers** (lucht-, onderwerp- en&nbsp;personenselectie)&nbsp;— volledig verwijderen voordat je&nbsp;de&nbsp;instellingen naar de&nbsp;Hald kopieert.

## Snelle werkwijze voor&nbsp;Hald-export vanuit Lightroom Classic

1. Importeer in&nbsp;**Lightroom Classic** de&nbsp;referentiekaart **Hald CLUT** (of&nbsp;**OBS CLUT**) van&nbsp;het&nbsp;gewenste formaat, gegenereerd in&nbsp;**Aura LUT Converter**.
2. Controleer in&nbsp;de&nbsp;module **Develop** onder **Basic&nbsp;→ Profile** of&nbsp;het&nbsp;basisprofiel **Adobe Standard** (of&nbsp;**Color**) is&nbsp;geselecteerd.
3. Pas de&nbsp;gewenste preset toe en&nbsp;zet daarna alle ruimtelijke en&nbsp;adaptieve regelaars op&nbsp;nul: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, en&nbsp;verwijder alle lokale en&nbsp;AI-maskers.
4. Gebruik voor&nbsp;de&nbsp;fijnafstelling van&nbsp;kleur en&nbsp;contrast uitsluitend **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** en&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Open het&nbsp;exportvenster (**File&nbsp;→ Export**) en&nbsp;controleer 4&nbsp;verplichte instellingen:
   * **File Settings&nbsp;→ Image Format:** strikt **PNG** of&nbsp;**TIFF** (ongecomprimeerd of&nbsp;gecomprimeerd met&nbsp;**LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** strikt **sRGB** en&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **uitschakelen** (het&nbsp;vinkje moet uitstaan om&nbsp;de&nbsp;exacte resolutie van&nbsp;de&nbsp;tabel te&nbsp;behouden, bijvoorbeeld 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **uitschakelen** (uitvoerverscherping uitgevinkt).
6. Converteer het&nbsp;verkregen bestand naar **.CUBE** (of&nbsp;een ander gewenst formaat) in&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Praktische tip voor&nbsp;nauwkeurige kleurafstemming:** het&nbsp;menselijk oog ziet kleur op&nbsp;de&nbsp;kleurrijke vakjes van&nbsp;een Hald CLUT niet zoals wiskunde die&nbsp;leest. Daarom is&nbsp;het&nbsp;veel prettiger om&nbsp;de&nbsp;preset af&nbsp;te&nbsp;stemmen op&nbsp;een gewone controlefoto die&nbsp;als **rasterafbeelding (16-bits PNG of&nbsp;TIFF in&nbsp;sRGB)** en&nbsp;niet als RAW in&nbsp;Lightroom is&nbsp;geïmporteerd. Zo’n afbeelding doorloopt exact dezelfde kleurenmotor als de&nbsp;Hald CLUT-tabel: schakel de&nbsp;referentieweergave in&nbsp;(**Reference View**, toets <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), breng curven en&nbsp;tinten op&nbsp;de&nbsp;controle-PNG/TIFF in&nbsp;overeenstemming met&nbsp;de&nbsp;oorspronkelijke RAW-preset en&nbsp;kopieer daarna eenvoudig de&nbsp;instellingen (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> onder Windows of&nbsp;<kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> onder macOS) naar de&nbsp;referentie-Hald CLUT.
