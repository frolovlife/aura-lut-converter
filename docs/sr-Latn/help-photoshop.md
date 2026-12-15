# Kreiranje LUT-a iz&nbsp;slojeva podešavanja u&nbsp;Adobe Photoshop-u

Mnogi stručnjaci sklapaju kolor korekciju u&nbsp;Adobe Photoshop-u kako bi ubrzali rad na&nbsp;fotografijama ili video-zapisima i&nbsp;izvoze rezultat u&nbsp;**.CUBE** pomoću ugrađenog alata (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Međutim, Photoshop se&nbsp;loše snalazi sa&nbsp;sopstvenim alatima: ugrađeni izvoz često ignoriše složene režime mešanja, ugnježdene grupe ili duplikate slojeva, zbog čega se&nbsp;LUT čuva sa&nbsp;greškama ili potpuno prazan.

> [!TIP]
> **Zašto je&nbsp;metod preko Hald CLUT-a pouzdaniji od&nbsp;ugrađenog izvoza u&nbsp;Photoshop-u:** ugrađeni izvoz pokušava da&nbsp;matematički «preračuna» samo jednostavne slojeve podešavanja iznad pozadinskog sloja *Background*. Metod preko **Hald CLUT-a** radi drugačije: Photoshop pošteno iscrtava ceo stek slojeva, režime mešanja i&nbsp;neprozirnosti u&nbsp;16-bitnoj dubini boja direktno na&nbsp;piksele tabele, pa&nbsp;završni LUT reprodukuje kolor korekciju slike jedan na&nbsp;jedan.

## 1. Šta se&nbsp;prenosi savršeno (koristite bez brige)

Svi slojevi podešavanja i&nbsp;slojevi ispune koji menjaju boju i&nbsp;osvetljenost piksel po&nbsp;piksel upisuju se&nbsp;u&nbsp;Hald CLUT bez gubitaka:
* **Curves (Krive) i&nbsp;Levels (Nivoi)**&nbsp;— opšta kriva osvetljenosti i&nbsp;podešavanja po&nbsp;kanalima (Red, Green, Blue).
* **Selective Color (Selektivna boja)**&nbsp;— fino doterivanje pojedinačnih opsega boja i&nbsp;neutralnih tonova.
* **Color Balance (Balans boja)**&nbsp;— odvojeni balans senki, srednjih tonova i&nbsp;svetlih delova.
* **Hue/Saturation (Nijansa/Zasićenost) i&nbsp;Vibrance (Živahnost)**&nbsp;— za&nbsp;razliku od&nbsp;Lightroom-a, ovde se&nbsp;*Vibrance* iscrtava direktno u&nbsp;piksele i&nbsp;prenosi bez iznenađenja.
* **Channel Mixer (Mikser kanala) i&nbsp;Black&nbsp;&amp;&nbsp;White (Crno-belo)**&nbsp;— unakrsni rad sa&nbsp;kanalima i&nbsp;monohromatski prikaz.
* **Gradient Map (Mapa gradijenta), Photo Filter (Foto-filter), Color Lookup (Pretraživanje boja)**&nbsp;— uključujući spajanje više gotovih LUT-ova u&nbsp;jedan.
* **Solid Color (Puna boja) i&nbsp;slojevi sa&nbsp;režimima mešanja**&nbsp;— ispune i&nbsp;tonirajući slojevi u&nbsp;režimima *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* sa&nbsp;bilo kojom neprozirnošću (*Opacity* i&nbsp;*Fill*).

## 2. Šta isključiti pre izvoza

Kao i&nbsp;kod svakog 3D&nbsp;LUT-a, prostorni efekti koji zavise od&nbsp;koordinata ili susednih piksela pretvaraju se&nbsp;u&nbsp;artefakte na&nbsp;tabeli:
* **Maske slojeva (Layer Masks)**&nbsp;— gradijentne, radijalne ili četkicom crtane maske na&nbsp;slojevima podešavanja (uklonite ih&nbsp;ili privremeno isključite pomoću <kbd>Shift</kbd>&nbsp;+ klik na&nbsp;sličicu maske).
* **Pametni filteri, zamućenje, izoštravanje i&nbsp;šum**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* sa&nbsp;teksturom, zrnom ili vinjetiranjem.
* **Vinjetiranje i&nbsp;svetlosni odsjaji**&nbsp;— radijalni gradijenti po&nbsp;ivicama kadra i&nbsp;oreoli.

## Postupak korak po&nbsp;korak za&nbsp;kreiranje LUT-a preko Hald CLUT-a

1. Generišite u&nbsp;programu **Aura LUT Converter** referentnu kartu (**Identity Hald CLUT**&nbsp;— za&nbsp;većinu zadataka optimalan je&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px**).
2. Otvorite generisani PNG u&nbsp;**Adobe Photoshop-u** i&nbsp;proverite da&nbsp;li dokument radi u&nbsp;**16-bitnom** režimu i&nbsp;sRGB profilu:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (mora biti označena opcija **16&nbsp;Bits/Channel**).
   * Profil boja dokumenta&nbsp;— **sRGB IEC61966-2.1**.
3. Prevucite svoju fasciklu ili grupu sa&nbsp;slojevima podešavanja iz&nbsp;radnog projekta iznad sloja Hald CLUT (ili primenite **Camera Raw Filter** na&nbsp;kopiju sloja Hald nakon što ste isključili *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* i&nbsp;*Grain*).
4. Proverite da&nbsp;na&nbsp;slojevima nema maski niti prostornih efekata i&nbsp;da&nbsp;slika nema okvir niti je&nbsp;menjana njena veličina (dimenzija platna ostala je&nbsp;tačno 512×512&nbsp;px).
5. Sačuvajte rezultat bez gubitaka preko **File&nbsp;→ Save a&nbsp;Copy** (ili **File&nbsp;→ Export&nbsp;→ Export As**):
   * Format: **PNG (16&nbsp;bita)** ili **TIFF (16&nbsp;bita, bez kompresije ili LZW&nbsp;/ ZIP)**.
   * Ako koristite *Export As*: odznačite **Convert to&nbsp;sRGB** ako je&nbsp;profil već sRGB i&nbsp;ostavite razmeru strogo na&nbsp;**100%**.
6. Učitajte sačuvanu datoteku u&nbsp;**Aura LUT Converter** i&nbsp;konvertujte je&nbsp;u&nbsp;**.CUBE** (preporučuje se mreža **33×33×33**) ili bilo koji drugi željeni format.

> [!WARNING]
> **Ne&nbsp;koristite Save for Web (Legacy):** zastareli izvoz *Save for Web* prinudno smanjuje dubinu boja na&nbsp;**8&nbsp;bita**, što može izazvati stepenice na&nbsp;glatkim prelazima završnog LUT-a. Uvek čuvajte Hald CLUT preko **File&nbsp;→ Save a&nbsp;Copy** u&nbsp;16-bitni **PNG** ili **TIFF**.
