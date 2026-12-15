# Kreiranje LUT-a iz&nbsp;slojeva podešavanja u&nbsp;Affinity Photo-u

U&nbsp;programu **Affinity Photo** dostupan je&nbsp;praktičan skup slojeva podešavanja (*Adjustment Layers*), ali nedostaje ugrađeni izvoz steka korekcija u&nbsp;**.CUBE** ili **.3DL** (funkcija *Infer LUT* služi samo za&nbsp;procenu boja na&nbsp;osnovu dve fotografije bez kontrole nad mrežom). Pomoću **Hald CLUT-a** možete sačuvati bilo koju kolor korekciju iz&nbsp;Affinity Photo-a u&nbsp;punopravnu 3D&nbsp;LUT datoteku bez gubitka kvaliteta.

## 1. Šta se&nbsp;prenosi savršeno (koristite bez brige)

Svi slojevi podešavanja (**Adjustment Layers**) i&nbsp;slojevi ispune koji menjaju boju i&nbsp;osvetljenost piksel po&nbsp;piksel upisuju se&nbsp;u&nbsp;Hald CLUT bez izobličenja:
* **Curves (Krive) i&nbsp;Levels (Nivoi)**&nbsp;— opšta kriva osvetljenosti (*Master*) i&nbsp;podešavanja po&nbsp;kanalima (*Red*, *Green*, *Blue*).
* **Selective Color (Selektivna boja)**&nbsp;— fino doterivanje pojedinačnih opsega boja i&nbsp;neutralnih tonova.
* **Color Balance (Balans boja)**&nbsp;— odvojeni balans senki, srednjih tonova i&nbsp;svetlih delova.
* **HSL (Nijansa&nbsp;/ Zasićenost&nbsp;/ Svetlina) i&nbsp;Vibrance (Živahnost)**&nbsp;— globalna i&nbsp;sektorska korekcija zasićenosti.
* **Channel Mixer (Mikser kanala) i&nbsp;Black&nbsp;&amp;&nbsp;White (Crno-belo)**&nbsp;— unakrsni rad sa&nbsp;kanalima i&nbsp;monohromatski prikaz.
* **Gradient Map (Mapa gradijenta), Photo Filter (Foto-filter), Recolour i&nbsp;LUT**&nbsp;— uključujući spajanje više gotovih LUT-ova u&nbsp;jedan.
* **Fill Layer (Slojevi ispune) i&nbsp;režimi mešanja**&nbsp;— tonirajući slojevi u&nbsp;režimima *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* sa&nbsp;bilo kojom neprozirnošću (*Opacity*).

## 2. Šta isključiti pre izvoza

Kao i&nbsp;u&nbsp;drugim editorima, prostorni efekti i&nbsp;maske koji zavise od&nbsp;koordinata piksela izazivaju artefakte na&nbsp;tabeli:
* **Maske slojeva (Masks)**&nbsp;— maske ugrađene u&nbsp;slojeve podešavanja i&nbsp;zasebni slojevi maski (uklonite ih&nbsp;ili odznačite vidljivost u&nbsp;panelu *Layers*).
* **Filteri uživo (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (potpuno isključite ili uklonite).
* **Efekti sloja (Layer Effects / FX)**&nbsp;— sjaj, preklapanje gradijentom (*Gradient Overlay*) i&nbsp;konture.

## Postupak korak po&nbsp;korak za&nbsp;kreiranje LUT-a preko Hald CLUT-a

1. Generišite u&nbsp;programu **Aura LUT Converter** referentnu kartu (**Identity Hald CLUT**&nbsp;— optimalno **Level&nbsp;8&nbsp;— 512×512&nbsp;px** ili **OBS CLUT**).
2. Otvorite preuzeti PNG u&nbsp;**Affinity Photo-u** i&nbsp;proverite dubinu boja i&nbsp;profil dokumenta preko **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bita po&nbsp;kanalu).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Kopirajte svoju grupu slojeva podešavanja iz&nbsp;radnog dokumenta iznad sloja sa&nbsp;Hald CLUT-om (ili primenite podešavanja u&nbsp;modulu **Develop Persona** nakon što ste isključili *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* i&nbsp;*Post-Crop Vignette*).
4. Proverite da&nbsp;su&nbsp;sve maske i&nbsp;filteri uživo isključeni i&nbsp;da&nbsp;je&nbsp;veličina platna ostala nepromenjena (512×512&nbsp;px).
5. Otvorite prozor za&nbsp;izvoz (**File&nbsp;→ Export**) i&nbsp;podesite parametre:
   * **Format:** **PNG** ili **TIFF**.
   * **Pixel Format:** **Use document format** ili izričito **RGB 16-bit** (16&nbsp;bita).
   * **Size:** zadržite originalnu veličinu (512×512&nbsp;px) bez skaliranja.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Učitajte sačuvanu datoteku u&nbsp;modul **«Serijski konvertor»** u&nbsp;programu **Aura LUT Converter** i&nbsp;konvertujte je&nbsp;u&nbsp;**.CUBE** (preporučuje se mreža **33×33×33**) ili u&nbsp;željeni format.

> [!TIP]
> Ako pravite kolor korekciju u&nbsp;**Affinity Photo-u** od&nbsp;nule specijalno za&nbsp;budući LUT, veoma je&nbsp;praktično da&nbsp;u&nbsp;dokument postavite dva donja sloja: probnu fotografiju i&nbsp;tabelu **Hald CLUT**, a&nbsp;iznad njih dodate zajedničku grupu slojeva podešavanja. Podesite boju gledajući fotografiju, a&nbsp;pre izvoza jednostavno sakrijte sloj fotografije tako da&nbsp;ostane samo obrađeni **Hald CLUT**.
