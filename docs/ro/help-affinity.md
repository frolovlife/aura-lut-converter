# Crearea LUT din straturi de&nbsp;ajustare Affinity Photo

În&nbsp;**Affinity Photo** este disponibil un&nbsp;set practic de&nbsp;straturi de&nbsp;ajustare (*Adjustment Layers*), dar lipsește exportul nativ al&nbsp;stivei de&nbsp;corecții în&nbsp;**.CUBE** sau **.3DL** (funcția *Infer LUT* servește doar la&nbsp;estimarea culorilor din două fotografii, fără control asupra grilei). Cu&nbsp;**Hald CLUT** poți salva orice gradare de&nbsp;culoare din Affinity Photo într-un fișier 3D&nbsp;LUT complet, fără pierderi de&nbsp;calitate.

## 1. Ce&nbsp;se&nbsp;transferă perfect (folosește fără griji)

Orice straturi de&nbsp;ajustare (**Adjustment Layers**) și&nbsp;straturi de&nbsp;umplere care modifică culoarea și&nbsp;luminozitatea pixel cu&nbsp;pixel se&nbsp;salvează în&nbsp;Hald CLUT fără distorsiuni:
* **Curves (Curbe) și&nbsp;Levels (Niveluri)**&nbsp;— curba generală de&nbsp;luminozitate (*Master*) și&nbsp;ajustările pe&nbsp;canale individuale (*Red*, *Green*, *Blue*).
* **Selective Color (Culoare selectivă)**&nbsp;— ajustarea fină a&nbsp;intervalelor specifice de&nbsp;culoare și&nbsp;a&nbsp;tonurilor neutre.
* **Color Balance (Balans de&nbsp;culori)**&nbsp;— echilibrarea separată a&nbsp;umbrelor, tonurilor medii și&nbsp;zonelor luminoase.
* **HSL (Nuanță&nbsp;/ Saturație&nbsp;/ Luminozitate) și&nbsp;Vibrance (Vibranță)**&nbsp;— corecția globală și&nbsp;selectivă a&nbsp;saturației.
* **Channel Mixer (Mixer de&nbsp;canale) și&nbsp;Black&nbsp;&amp;&nbsp;White (Alb-negru)**&nbsp;— combinarea canalelor și&nbsp;monocrom.
* **Gradient Map (Hartă de&nbsp;gradient), Photo Filter (Filtru foto), Recolour și&nbsp;LUT**&nbsp;— inclusiv combinarea mai multor LUT-uri gata pregătite într-unul singur.
* **Fill Layer (Straturi de&nbsp;umplere) și&nbsp;moduri de&nbsp;amestecare**&nbsp;— straturi de&nbsp;tonifiere în&nbsp;modurile *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* cu&nbsp;orice opacitate (*Opacity*).

## 2. Ce&nbsp;trebuie dezactivat înainte de&nbsp;export

La&nbsp;fel ca&nbsp;în&nbsp;alte editoare, efectele spațiale și&nbsp;măștile care depind de&nbsp;coordonatele pixelilor provoacă artefacte pe&nbsp;miră:
* **Măștile de&nbsp;strat (Masks)**&nbsp;— măști integrate în&nbsp;straturile de&nbsp;ajustare și&nbsp;straturi-mască separate (elimină-le sau debifează vizibilitatea în&nbsp;panoul *Layers*).
* **Filtre live (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (dezactivează complet sau elimină).
* **Efecte de&nbsp;strat (Layer Effects / FX)**&nbsp;— străluciri, suprapuneri de&nbsp;gradient (*Gradient Overlay*) și&nbsp;contururi.

## Algoritm pas cu&nbsp;pas de&nbsp;creare a&nbsp;LUT-ului prin Hald CLUT

1. Generează în&nbsp;**Aura LUT Converter** o&nbsp;miră de&nbsp;referință (**Identity Hald CLUT**&nbsp;— optim **Level&nbsp;8&nbsp;— 512×512&nbsp;px** sau **OBS CLUT**).
2. Deschide fișierul PNG descărcat în&nbsp;**Affinity Photo** și&nbsp;verifică adâncimea de&nbsp;culoare și&nbsp;profilul documentului prin **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;biți pe&nbsp;canal).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Copiază grupul tău de&nbsp;straturi de&nbsp;ajustare din documentul de&nbsp;lucru deasupra stratului cu&nbsp;Hald CLUT (sau aplică ajustările în&nbsp;modulul **Develop Persona**, dezactivând în&nbsp;prealabil *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* și&nbsp;*Post-Crop Vignette*).
4. Asigură-te că&nbsp;toate măștile și&nbsp;filtrele live sunt dezactivate și&nbsp;că&nbsp;dimensiunea pânzei a&nbsp;rămas neschimbată (512×512&nbsp;px).
5. Deschide fereastra de&nbsp;export (**File&nbsp;→ Export**) și&nbsp;setează parametrii:
   * **Format:** **PNG** sau **TIFF**.
   * **Pixel Format:** **Use document format** sau explicit **RGB 16-bit** (16&nbsp;biți).
   * **Size:** păstrează dimensiunea originală (512×512&nbsp;px) fără redimensionare.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Încarcă fișierul salvat în&nbsp;modulul **«Convertor în&nbsp;lot»** din **Aura LUT Converter** și&nbsp;convertește-l în&nbsp;**.CUBE** (se&nbsp;recomandă grila **33×33×33**) sau în&nbsp;formatul dorit.

> [!TIP]
> Dacă creezi o&nbsp;gradare de&nbsp;culoare în&nbsp;**Affinity Photo** de&nbsp;la&nbsp;zero special pentru&nbsp;un&nbsp;viitor LUT, este foarte practic să&nbsp;așezi în&nbsp;document două straturi inferioare: o&nbsp;fotografie de&nbsp;test și&nbsp;tabela **Hald CLUT**, iar deasupra lor să&nbsp;adaugi un&nbsp;grup comun de&nbsp;straturi de&nbsp;ajustare. Potrivește culoarea privind fotografia, iar înainte de&nbsp;export ascunde pur și&nbsp;simplu stratul fotografiei pentru&nbsp;a&nbsp;rămâne doar mira **Hald CLUT** prelucrată.
