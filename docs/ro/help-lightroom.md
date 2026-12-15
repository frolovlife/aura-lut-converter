# Crearea LUT din preseturi Lightroom Classic și&nbsp;Camera Raw

Ghid complet al&nbsp;instrumentelor din Lightroom Classic la&nbsp;conversia unui preset într-un fișier 3D&nbsp;LUT prin Hald CLUT. Toate setările sunt împărțite în&nbsp;trei grupe în&nbsp;funcție de&nbsp;precizia cu&nbsp;care matematica tabelelor LUT le&nbsp;poate reproduce.

> [!IMPORTANT]
> **RAW versus PNG/TIFF:** Lightroom Classic și&nbsp;Adobe Camera Raw utilizează o&nbsp;matematică diferită a&nbsp;motorului de&nbsp;culoare pentru&nbsp;**fișierele RAW** și&nbsp;imaginile raster (**JPEG, PNG, TIFF**). La&nbsp;importul mirei de&nbsp;referință Hald CLUT (PNG), profilurile de&nbsp;cameră (de&nbsp;exemplu, *Adobe Color*, *Camera Vivid* sau profiluri DCP terțe) nu&nbsp;sunt disponibile, iar balansul de&nbsp;alb este recalculat din kelvini într-o scară relativă `-100…+100`. Din cauza acestor particularități tehnice ale Lightroom, multe preseturi RAW nu&nbsp;pot fi&nbsp;transferate automat în&nbsp;LUT cu&nbsp;precizie de&nbsp;100%&nbsp;— ele necesită o&nbsp;mică ajustare manuală înainte de&nbsp;export.

## 1. Se&nbsp;transferă perfect (folosește fără griji)

Aceste instrumente acționează strict pixel cu&nbsp;pixel&nbsp;— modifică culoarea și&nbsp;luminozitatea unui anumit punct independent de&nbsp;pixelii vecini. Se&nbsp;salvează în&nbsp;LUT cu&nbsp;precizie maximă:
* **White Balance (Temperatură și&nbsp;nuanță&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— deplasare liniară a&nbsp;balansului de&nbsp;culoare (ținând cont de&nbsp;recalcularea kelvinilor, vezi mai jos).
* **Exposure (Expunere)**&nbsp;— modificare liniară a&nbsp;luminozității generale.
* **Saturation (Saturație)**&nbsp;— modificare uniformă a&nbsp;saturației tuturor culorilor.
* **Tone Curve (Curba tonală)**&nbsp;— atât curba generală parametrică/în puncte (RGB), cât și&nbsp;curbele pe&nbsp;canale individuale (Red, Green, Blue). *Cel mai bun instrument pentru&nbsp;a&nbsp;înlocui glisoarele Umbre și&nbsp;Zone luminoase.*
* **HSL&nbsp;/ Color Mixer (Mixer de&nbsp;culori)**&nbsp;— toate filele: Hue (Nuanță), Saturation (Saturație), Luminance (Luminanță).
* **Color Grading (Gradare culori&nbsp;/ Împărțire tonuri)**&nbsp;— roțile de&nbsp;culori pentru&nbsp;Shadows, Midtones, Highlights, precum și&nbsp;glisoarele Blending și&nbsp;Balance.
* **Calibration (Calibrare)**&nbsp;— toate glisoarele din partea de&nbsp;jos (Shadows Tint, Red/Green/Blue Primary Hue și&nbsp;Saturation). Se&nbsp;transferă excelent și&nbsp;sunt esențiale pentru&nbsp;majoritatea preseturilor de&nbsp;autor (asigură-te că&nbsp;este selectată versiunea actuală de&nbsp;procesare **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Mixer alb-negru)**&nbsp;— conversie la&nbsp;monocrom și&nbsp;reglarea luminozității fiecărei culori în&nbsp;alb-negru.

## 2. Se&nbsp;transferă cu&nbsp;distorsiuni (mai bine înlocuiește și&nbsp;adu la&nbsp;zero)

Aceste instrumente utilizează algoritmi adaptivi sau neliniari. La&nbsp;salvarea în&nbsp;grila LUT își pierd flexibilitatea și&nbsp;denaturează fotografiile reale:
* **Contrast**&nbsp;— folosește o&nbsp;curbă adaptivă care depășește intervalul dinamic vizibil.
  *Cu&nbsp;ce&nbsp;să&nbsp;înlocuiești:* curbează ușor partea de&nbsp;jos și&nbsp;partea de&nbsp;sus în&nbsp;**Tone Curve**.
* **Vibrance (Vibranță)**&nbsp;— protejează tonurile pielii, dar în&nbsp;LUT această protecție este simplificată, iar fețele pot deveni prea portocalii.
  *Cu&nbsp;ce&nbsp;să&nbsp;înlocuiești:* adu la&nbsp;0&nbsp;și&nbsp;crește saturația culorilor individuale în&nbsp;**HSL**.
* **Highlights și&nbsp;Shadows (Zone luminoase și&nbsp;Umbre)**&nbsp;— în&nbsp;Lightroom acționează local (țin cont de&nbsp;luminozitatea zonelor vecine pentru&nbsp;a&nbsp;păstra detaliile). În&nbsp;LUT se&nbsp;comportă ca&nbsp;o&nbsp;curbă bruscă și&nbsp;aplatizează imaginea.
  *Cu&nbsp;ce&nbsp;să&nbsp;înlocuiești:* modelează fin partea de&nbsp;jos și&nbsp;partea de&nbsp;sus în&nbsp;**Tone Curve**.
* **Whites și&nbsp;Blacks (Alburi și&nbsp;Negruri)**&nbsp;— operează cu&nbsp;tăierea luminozității, care la&nbsp;conversia în&nbsp;LUT exagerează sau îngroapă adesea contrastul la&nbsp;extremități.
  *Cu&nbsp;ce&nbsp;să&nbsp;înlocuiești:* mută punctele extreme în&nbsp;**Tone Curve**.
* **Profile (Profilul camerei din partea de&nbsp;sus)**&nbsp;— profilurile proprii sau ale camerei (*Camera Standard*, *Vivid* etc.) conțin LUT-uri și&nbsp;curbe ascunse care nu&nbsp;se&nbsp;aplică pe&nbsp;mira PNG Hald CLUT. Dacă presetul folosește un&nbsp;profil de&nbsp;bază neutru (**Adobe Standard**&nbsp;/ **Color**)&nbsp;— totul este în&nbsp;regulă; dacă folosește un&nbsp;profil de&nbsp;cameră&nbsp;— pe&nbsp;PNG se&nbsp;pot modifica contrastul și&nbsp;nuanțele.
* **Temp și&nbsp;Tint în&nbsp;kelvini (Balansul de&nbsp;alb RAW)**&nbsp;— dacă presetul a&nbsp;salvat balansul de&nbsp;alb în&nbsp;kelvini absoluți (de&nbsp;exemplu, *As&nbsp;Shot* sau 5500&nbsp;K), la&nbsp;aplicarea pe&nbsp;PNG glisorul **Temp** pe&nbsp;scara `-100…+100` se&nbsp;poate deplasa diferit față de&nbsp;RAW. Verifică întotdeauna vizual dacă căldura nuanței de&nbsp;pe&nbsp;mira Hald corespunde fotografiei de&nbsp;referință.

## 3. Nu&nbsp;se&nbsp;transferă sau strică LUT-ul (dezactivează obligatoriu)

Aceste instrumente analizează pixelii vecini, geometria cadrului sau suprapun texturi. Pe&nbsp;gradientul fin al&nbsp;tabelei Hald creează artefacte digitale și&nbsp;dominante parazite de&nbsp;culoare:
* **Texture (Textură)**&nbsp;— microcontrast local (adu la&nbsp;**0**).
* **Clarity (Claritate)**&nbsp;— contrast local al&nbsp;tonurilor medii (adu la&nbsp;**0**).
* **Dehaze (Eliminare ceață)**&nbsp;— analiză spațială a&nbsp;profunzimii și&nbsp;contrastului (adu la&nbsp;**0**).
* **Sharpening (Claritate) și&nbsp;Noise Reduction (Reducere zgomot)**&nbsp;— în&nbsp;fila Detail (adu totul la&nbsp;**0**).
* **Vignetting (Vignetare)**&nbsp;— în&nbsp;filele Lens Corrections și&nbsp;Effects (adu la&nbsp;**0**).
* **Grain (Granulație)**&nbsp;— adaugă zgomot aleatoriu pe&nbsp;mira Hald, care se&nbsp;transformă în&nbsp;pixeli defecți în&nbsp;LUT (adu la&nbsp;**0**).
* **Lens Corrections** (Corecția distorsiunii și&nbsp;a&nbsp;aberațiilor cromatice)&nbsp;— debifează toate casetele.
* **Măști (Masks)**&nbsp;— gradienți, pensule, filtre radiale și&nbsp;mai ales **măști AI** (selectarea cerului, a&nbsp;subiectului, a&nbsp;persoanelor)&nbsp;— elimină complet înainte de&nbsp;a&nbsp;copia ajustările pe&nbsp;mira Hald.

## Algoritm rapid de&nbsp;export Hald din Lightroom Classic

1. Importă în&nbsp;**Lightroom Classic** mira de&nbsp;referință **Hald CLUT** (sau **OBS CLUT**) de&nbsp;dimensiunea necesară generată în&nbsp;**Aura LUT Converter**.
2. În&nbsp;modulul **Develop**, asigură-te că&nbsp;în&nbsp;secțiunea **Basic&nbsp;→ Profile** este selectat profilul de&nbsp;bază **Adobe Standard** (sau **Color**).
3. Aplică presetul dorit, apoi adu la&nbsp;zero corecțiile spațiale și&nbsp;adaptive: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain** și&nbsp;elimină toate măștile locale și&nbsp;AI.
4. Pentru&nbsp;ajustarea fină a&nbsp;culorii și&nbsp;contrastului folosește exclusiv instrumentele **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** și&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Deschide fereastra de&nbsp;export (**File&nbsp;→ Export**) și&nbsp;verifică cei 4&nbsp;parametri obligatorii:
   * **File Settings&nbsp;→ Image Format:** strict **PNG** sau **TIFF** (necomprimat sau cu&nbsp;compresie **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** strict **sRGB** și&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **dezactivează** (caseta trebuie să&nbsp;fie debifată pentru&nbsp;a&nbsp;păstra rezoluția exactă a&nbsp;mirei, de&nbsp;exemplu 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **dezactivează** (caseta de&nbsp;claritate la&nbsp;export debifată).
6. Convertește fișierul obținut în&nbsp;**.CUBE** (sau alt format dorit) în&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Sfat practic pentru&nbsp;ajustarea precisă a&nbsp;culorilor:** ochiul uman nu&nbsp;percepe culoarea pe&nbsp;pătrățelele colorate ale mirei Hald CLUT așa cum o&nbsp;citește matematica. De&nbsp;aceea este mult mai comod să&nbsp;potrivești și&nbsp;să&nbsp;ajustezi presetul pe&nbsp;o&nbsp;fotografie de&nbsp;control obișnuită importată în&nbsp;Lightroom ca&nbsp;**imagine raster (PNG sau TIFF pe&nbsp;16&nbsp;biți în&nbsp;sRGB)**, nu&nbsp;ca&nbsp;RAW. O&nbsp;astfel de&nbsp;imagine trece prin exact același motor de&nbsp;culoare ca&nbsp;mira Hald CLUT: activează modul de&nbsp;comparație cu&nbsp;referința (**Reference View**, tasta <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), potrivește curbele și&nbsp;nuanțele pe&nbsp;fișierul PNG/TIFF de&nbsp;control până la&nbsp;corespondența completă cu&nbsp;presetul RAW original, apoi copiază pur și&nbsp;simplu setările obținute (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> în&nbsp;Windows sau <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> în&nbsp;macOS) pe&nbsp;mira de&nbsp;referință Hald CLUT.
