# Een LUT maken van&nbsp;aanpassingslagen in&nbsp;Affinity Photo

**Affinity Photo** biedt een handige reeks aanpassingslagen (*Adjustment Layers*), maar heeft geen ingebouwde export van&nbsp;je&nbsp;correctiestapel naar **.CUBE** of&nbsp;**.3DL** (de&nbsp;functie *Infer LUT* schat alleen kleuren op&nbsp;basis van&nbsp;twee foto’s zonder controle over het&nbsp;raster). Met&nbsp;**Hald CLUT** kun je&nbsp;elke kleurgradatie uit&nbsp;Affinity Photo verliesvrij opslaan als volwaardige 3D-LUT.

## 1. Wat perfect wordt overgezet (zonder bezwaar gebruiken)

Alle aanpassingslagen (**Adjustment Layers**) en&nbsp;opvullagen die&nbsp;kleur en&nbsp;helderheid pixel voor&nbsp;pixel wijzigen, worden zonder vervorming in&nbsp;de&nbsp;Hald CLUT vastgelegd:
* **Curves (Curven) en&nbsp;Levels (Niveaus)**&nbsp;— algemene helderheidscurve (*Master*) en&nbsp;aanpassingen per kanaal (*Red*, *Green*, *Blue*).
* **Selective Color (Selectieve kleur)**&nbsp;— nauwkeurige afstemming van&nbsp;specifieke kleurbereiken en&nbsp;neutrale tinten.
* **Color Balance (Kleurbalans)**&nbsp;— afzonderlijke balans voor&nbsp;schaduwen, middentonen en&nbsp;hooglichten.
* **HSL (Kleurtoon&nbsp;/ Verzadiging&nbsp;/ Luminantie) en&nbsp;Vibrance (Levendigheid)**&nbsp;— globale en&nbsp;gerichte verzadigingscorrectie.
* **Channel Mixer (Kanaalmixer) en&nbsp;Black&nbsp;&amp;&nbsp;White (Zwart-wit)**&nbsp;— kruismenging van&nbsp;kanalen en&nbsp;monochroom.
* **Gradient Map (Verloop toewijzen), Photo Filter (Fotofilter), Recolour en&nbsp;LUT**&nbsp;— inclusief het&nbsp;combineren van&nbsp;meerdere bestaande LUT’s tot één geheel.
* **Fill Layer (Opvullagen) en&nbsp;overvloeimodi**&nbsp;— kleurlagen in&nbsp;modi zoals *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* met&nbsp;elke dekking (*Opacity*).

## 2. Wat je&nbsp;vóór export moet uitschakelen

Net als in&nbsp;andere editors veroorzaken ruimtelijke effecten en&nbsp;maskers die&nbsp;afhangen van&nbsp;pixelcoördinaten artefacten op&nbsp;de&nbsp;tabel:
* **Laagmaskers (Masks)**&nbsp;— ingebouwde maskers op&nbsp;aanpassingslagen en&nbsp;losse maskerlagen (verwijder ze&nbsp;of&nbsp;zet de&nbsp;zichtbaarheid uit&nbsp;in&nbsp;het&nbsp;paneel *Layers*).
* **Live-filters (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (volledig uitschakelen of&nbsp;verwijderen).
* **Laageffecten (Layer Effects / FX)**&nbsp;— gloed, verloopbedekkingen (*Gradient Overlay*) en&nbsp;omlijningen.

## Stapsgewijze werkwijze via Hald CLUT

1. Genereer in&nbsp;**Aura LUT Converter** een referentiekaart (**Identity Hald CLUT**&nbsp;— bij&nbsp;voorkeur **Level&nbsp;8&nbsp;— 512×512&nbsp;px** of&nbsp;**OBS CLUT**).
2. Open het&nbsp;gedownloade PNG-bestand in&nbsp;**Affinity Photo** en&nbsp;controleer kleurdiepte en&nbsp;profiel via **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bits per&nbsp;kanaal).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Kopieer je&nbsp;groep met&nbsp;aanpassingslagen uit&nbsp;het&nbsp;werkdocument boven de&nbsp;laag met&nbsp;de&nbsp;Hald CLUT (of&nbsp;pas bewerkingen toe in&nbsp;de&nbsp;**Develop Persona** nadat je&nbsp;*Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* en&nbsp;*Post-Crop Vignette* hebt uitgeschakeld).
4. Zorg ervoor dat alle maskers en&nbsp;live-filters zijn uitgeschakeld en&nbsp;dat het&nbsp;canvas ongewijzigd 512×512&nbsp;px blijft.
5. Open het&nbsp;exportvenster (**File&nbsp;→ Export**) en&nbsp;stel de&nbsp;volgende parameters in:
   * **Formaat:** **PNG** of&nbsp;**TIFF**.
   * **Pixel Format:** **Use document format** of&nbsp;expliciet **RGB 16-bit** (16&nbsp;bits).
   * **Size:** behoud de&nbsp;oorspronkelijke grootte (512×512&nbsp;px) zonder schalen.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Laad het&nbsp;opgeslagen bestand in&nbsp;de&nbsp;**Batchconverter** van&nbsp;**Aura LUT Converter** en&nbsp;converteer het&nbsp;naar **.CUBE** (raster **33×33×33** wordt aanbevolen) of&nbsp;het&nbsp;gewenste formaat.

> [!TIP]
> Als je&nbsp;in&nbsp;**Affinity Photo** vanaf nul een kleurgradatie maakt speciaal voor&nbsp;een toekomstige LUT, is&nbsp;het&nbsp;erg handig om&nbsp;onderaan in&nbsp;het&nbsp;document twee lagen te&nbsp;plaatsen: een testfoto en&nbsp;de&nbsp;**Hald CLUT**-tabel, met&nbsp;daarboven een gedeelde groep aanpassingslagen. Stem de&nbsp;kleur af&nbsp;op&nbsp;de&nbsp;foto en&nbsp;verberg vóór het&nbsp;exporteren eenvoudig de&nbsp;fotolaag zodat alleen de&nbsp;bewerkte **Hald CLUT** zichtbaar blijft.
