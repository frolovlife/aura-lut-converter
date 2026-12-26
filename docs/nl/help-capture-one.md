# Een LUT maken van&nbsp;stijlen &amp;&nbsp;aanpassingen in&nbsp;Capture One

**Capture&nbsp;One** staat bekend om&nbsp;zijn kleurenmotor en&nbsp;flexibele kleureditor (*Color Editor*), maar heeft geen ingebouwde export naar **.CUBE**. Met&nbsp;**Hald CLUT** kun je&nbsp;je&nbsp;stijlen en&nbsp;kleurgradatie vanuit Capture&nbsp;One overzetten naar een volwaardige 3D-LUT.

> [!NOTE]
> **Aura LUT Converter** ondersteunt de directe import van **.COSTYLEPACK**-stijlpakketten en **.ICC**- / **.ICM**-kleurprofielen. Als u al een kant-en-klaar stijl- of profielbestand hebt, sleept u het eenvoudig naar de converter. De onderstaande handleiding komt van pas wanneer u een handmatige kleurcorrectie of een combinatie van aanpassingen rechtstreeks vanuit een lopend Capture One-project wilt omzetten naar een LUT.

> [!IMPORTANT]
> **Bijzonderheden van&nbsp;de&nbsp;Capture&nbsp;One-kleurenmotor:** net als in&nbsp;Lightroom gebruiken RAW-bestanden in&nbsp;Capture&nbsp;One het&nbsp;**invoer-ICC-profiel van&nbsp;de&nbsp;camera** en&nbsp;een basistintcurve (*Film Standard*, *Film Extra Shadow*, enz.), terwijl een geïmporteerd PNG-bestand met&nbsp;de&nbsp;Hald CLUT-tabel als een afgewerkte sRGB-afbeelding wordt verwerkt. Bovendien bouwt Capture&nbsp;One de&nbsp;voorvertoning op&nbsp;basis van&nbsp;het&nbsp;actieve verwerkingsrecept (**Proof Profile**)&nbsp;— schakel daarom vóór je&nbsp;begint beslist de&nbsp;voorvertoning van&nbsp;het&nbsp;**sRGB**-profiel in.

## 1. Worden perfect overgezet (zonder bezwaar gebruiken)

Deze hulpmiddelen werken strikt pixel voor&nbsp;pixel zonder omliggende gebieden te&nbsp;analyseren en&nbsp;worden met&nbsp;maximale precisie in&nbsp;de&nbsp;Hald CLUT vastgelegd:
* **White Balance (Witbalans)**&nbsp;— regelaars *Kelvin* en&nbsp;*Tint* (werken op&nbsp;PNG-bestanden als lineaire verschuiving van&nbsp;de&nbsp;kleurbalans).
* **Exposure, Brightness, Saturation (Belichting, Helderheid, Verzadiging)**&nbsp;— globale aanpassing van&nbsp;helderheid en&nbsp;verzadiging.
* **Levels (Niveaus)**&nbsp;— zowel het&nbsp;algemene *RGB*-kanaal als de&nbsp;niveaus per kanaal (*Red*, *Green*, *Blue*).
* **Curve (Curven: RGB en&nbsp;Luma)**&nbsp;— zowel de&nbsp;klassieke *RGB-curve* (die ook de&nbsp;verzadiging verhoogt) als de&nbsp;unieke **Luma-curve** (wijzigt alleen de&nbsp;helderheid zonder kleurtoonverschuiving) worden overgezet.
* **Color Editor (Kleureditor: Basic, Advanced, Skin Tone)**&nbsp;— het&nbsp;kerninstrument van&nbsp;Capture&nbsp;One: verschuivingen van&nbsp;*Hue*, *Saturation*, *Lightness* en&nbsp;egalisatie van&nbsp;huidtinten (*Uniformity*) worden vrijwel verliesvrij in&nbsp;de&nbsp;LUT vastgelegd.
* **Color Balance (Kleurbalans)**&nbsp;— kleurenwielen en&nbsp;helderheidsregelaars voor&nbsp;*Shadow*, *Midtone*, *Highlight* en&nbsp;*Master*.
* **Black&nbsp;&amp;&nbsp;White (Zwart-wit)**&nbsp;— omzetting naar monochroom en&nbsp;kleurkanaalmixer.

## 2. Worden met&nbsp;afwijkingen overgezet (beter vervangen en&nbsp;op&nbsp;nul zetten)

Deze hulpmiddelen gebruiken adaptieve algoritmen en&nbsp;zijn afhankelijk van&nbsp;het&nbsp;invoerprofiel:
* **Contrast**&nbsp;— gebruikt een niet-lineaire S-curve die&nbsp;afhangt van&nbsp;het&nbsp;basisprofiel.
  *Waarmee vervangen:* op&nbsp;0&nbsp;zetten en&nbsp;het&nbsp;contrast opbouwen in&nbsp;**Curve** (*RGB* of&nbsp;*Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— werkt in&nbsp;Capture&nbsp;One lokaal met&nbsp;behulp van&nbsp;omliggende pixels. In&nbsp;een LUT wordt het&nbsp;een grove curve die&nbsp;het&nbsp;beeld vlak maakt.
  *Waarmee vervangen:* alle 4&nbsp;regelaars op&nbsp;nul zetten en&nbsp;de&nbsp;uiteinden voorzichtig buigen in&nbsp;**Curve** of&nbsp;**Levels**.
* **Base Characteristics (Basiskenmerken: ICC Profile en&nbsp;Curve)**&nbsp;— op&nbsp;een RAW-opname voegt de&nbsp;curve *Film Standard* al&nbsp;merkbaar basiscontrast toe, terwijl op&nbsp;de&nbsp;PNG-tabel een lineair sRGB-profiel actief is. Als je&nbsp;stijl is&nbsp;ontworpen voor&nbsp;*Film Standard*, voeg dan na&nbsp;toepassing op&nbsp;de&nbsp;Hald CLUT een lichte S-curve toe in&nbsp;**Curve**.

## 3. Worden niet overgezet of&nbsp;beschadigen de&nbsp;LUT (beslist uitschakelen)

Ruimtelijke filters en&nbsp;textuureffecten veroorzaken kleurartefacten en&nbsp;ruis op&nbsp;de&nbsp;Hald CLUT-tabel:
* **Clarity en&nbsp;Structure (Helderheid en&nbsp;Structuur)**&nbsp;— bij&nbsp;elke methode (*Natural*, *Punch*, *Neutral*, *Classic*) op&nbsp;**0** zetten.
* **Dehaze (Nevel verwijderen)**&nbsp;— op&nbsp;**0** zetten.
* **Sharpening en&nbsp;Noise Reduction (Verscherping en&nbsp;Ruisonderdrukking)**&nbsp;— in&nbsp;het&nbsp;gereedschap *Details* op&nbsp;**0** zetten.
* **Film Grain (Filmkorrel)**&nbsp;— uitschakelen (*Impact* op&nbsp;**0**).
* **Vignetting en&nbsp;Lens Correction (Vignettering en&nbsp;Objectiefcorrectie)**&nbsp;— vignettering, vervorming en&nbsp;chromatische aberratie uitschakelen.
* **Layers (Lagen met&nbsp;maskers)**&nbsp;— alle aanpassingslagen met&nbsp;maskers, verlopen en&nbsp;luminantiemaskers verwijderen.
* **Selectiemaskers in&nbsp;de&nbsp;Color Editor**&nbsp;— controleer vóór export of&nbsp;**View Selected Color Range** is&nbsp;uitgevinkt (anders wordt de&nbsp;tabel zwart-wit met&nbsp;alleen de&nbsp;geïsoleerde kleur geëxporteerd!).

## Stapsgewijze werkwijze voor&nbsp;Hald-export vanuit Capture One

1. Genereer in&nbsp;**Aura LUT Converter** een referentiekaart (**Identity Hald CLUT**&nbsp;— bij&nbsp;voorkeur **Level&nbsp;8&nbsp;— 512×512&nbsp;px** of&nbsp;**OBS CLUT** als je&nbsp;een LUT voor&nbsp;streams maakt).
2. Importeer het&nbsp;bestand in&nbsp;een catalogus of&nbsp;sessie van&nbsp;**Capture&nbsp;One** en&nbsp;schakel de&nbsp;sRGB-voorvertoning in: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Pas de&nbsp;gewenste stijl of&nbsp;aanpassingen toe en&nbsp;zet daarna de&nbsp;niet-toegestane gereedschappen op&nbsp;nul: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** en&nbsp;verwijder alle lagen met&nbsp;maskers.
4. Gebruik voor&nbsp;de&nbsp;fijnafstelling van&nbsp;kleur en&nbsp;contrast uitsluitend **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** en&nbsp;**Color Balance**.
5. Stel een verwerkingsrecept (**Export / Process Recipe**) in&nbsp;met&nbsp;de&nbsp;volgende strikte instellingen:
   * **Format:** **PNG** of&nbsp;**TIFF** (ongecomprimeerd of&nbsp;**ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bits** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%** (de&nbsp;uitvoer moet exact 512×512&nbsp;px blijven).
   * **Adjustments / Sharpening:** **No Output Sharpening** (uitvoerverscherping volledig uitgeschakeld).
6. Voeg het&nbsp;geëxporteerde bestand in&nbsp;de&nbsp;**Converter** van&nbsp;**Aura LUT Converter** en&nbsp;converteer het&nbsp;naar **.CUBE** (raster **33×33×33** wordt aanbevolen) of&nbsp;een ander gewenst formaat.

> [!TIP]
> **Handige stijlafstemming vóór export:** net als in&nbsp;Lightroom is&nbsp;het&nbsp;lastig om&nbsp;een look te&nbsp;beoordelen op&nbsp;de&nbsp;kleurrijke vakjes van&nbsp;een Hald CLUT. Importeer een controlefoto als **16-bits PNG of&nbsp;TIFF in&nbsp;sRGB** in&nbsp;Capture&nbsp;One, schakel de&nbsp;vergelijkingsmodus in&nbsp;(**Before / After**, toets <kbd>Y</kbd>), stem op&nbsp;die foto de&nbsp;curven en&nbsp;de&nbsp;*Color Editor* af&nbsp;op&nbsp;de&nbsp;oorspronkelijke RAW-stijl en&nbsp;zet de&nbsp;aanpassingen daarna over naar de&nbsp;referentie-Hald CLUT met&nbsp;**Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) en&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
