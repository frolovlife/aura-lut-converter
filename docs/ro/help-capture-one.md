# Crearea LUT din stiluri și&nbsp;ajustări Capture One

**Capture&nbsp;One** este renumit pentru&nbsp;motorul său de&nbsp;culoare și&nbsp;editorul flexibil de&nbsp;culori (*Color Editor*), dar nu&nbsp;dispune de&nbsp;export nativ în&nbsp;**.CUBE**. Cu&nbsp;**Hald CLUT** poți transfera stilurile și&nbsp;gradarea ta de&nbsp;culoare din Capture&nbsp;One într-un fișier 3D&nbsp;LUT complet.

> [!NOTE]
> **Aura LUT Converter** acceptă importul direct al pachetelor de stiluri **.COSTYLEPACK** și al profilurilor de culoare **.ICC** / **.ICM**. Dacă aveți deja un fișier de stil sau de profil pregătit, este suficient să îl trageți în convertor. Instrucțiunile de mai jos sunt utile atunci când doriți să transformați într-un LUT o corecție de culoare manuală sau o combinație de reglaje direct dintr-un proiect de lucru Capture One.

> [!IMPORTANT]
> **Particularitățile motorului de&nbsp;culoare Capture&nbsp;One:** la&nbsp;fel ca&nbsp;în&nbsp;Lightroom, fișierele RAW în&nbsp;Capture&nbsp;One utilizează **profilul ICC de&nbsp;intrare al&nbsp;camerei** și&nbsp;o&nbsp;curbă tonală de&nbsp;bază (*Film Standard*, *Film Extra Shadow* etc.), în&nbsp;timp ce&nbsp;un fișier PNG importat cu&nbsp;tabela Hald CLUT este procesat ca&nbsp;o&nbsp;imagine sRGB gata pregătită. În&nbsp;plus, Capture&nbsp;One construiește previzualizarea pe&nbsp;baza rețetei active de&nbsp;procesare (**Proof Profile**)&nbsp;— de&nbsp;aceea, înainte de&nbsp;a&nbsp;începe, activează obligatoriu previzualizarea profilului **sRGB**.

## 1. Se&nbsp;transferă perfect (folosește fără griji)

Aceste instrumente funcționează strict pixel cu&nbsp;pixel fără a&nbsp;analiza zonele vecine și&nbsp;se&nbsp;salvează în&nbsp;Hald CLUT cu&nbsp;precizie maximă:
* **White Balance (Balans de&nbsp;alb)**&nbsp;— glisoarele *Kelvin* și&nbsp;*Tint* (pe&nbsp;fișierul PNG acționează ca&nbsp;deplasare liniară a&nbsp;balansului de&nbsp;culoare).
* **Exposure, Brightness, Saturation (Expunere, Luminozitate, Saturație)**&nbsp;— modificarea globală a&nbsp;luminozității și&nbsp;saturației.
* **Levels (Niveluri)**&nbsp;— atât canalul general *RGB*, cât și&nbsp;nivelurile pe&nbsp;canale individuale (*Red*, *Green*, *Blue*).
* **Curve (Curbe: RGB și&nbsp;Luma)**&nbsp;— se&nbsp;transferă atât *curba RGB* clasică (care mărește simultan saturația), cât și&nbsp;unica **curbă Luma** (modifică exclusiv luminozitatea fără a&nbsp;denatura nuanțele).
* **Color Editor (Editor de&nbsp;culori: Basic, Advanced, Skin Tone)**&nbsp;— instrumentul principal din Capture&nbsp;One: deplasările *Hue*, *Saturation*, *Lightness* și&nbsp;uniformizarea tonurilor pielii (*Uniformity*) se&nbsp;transferă în&nbsp;LUT aproape fără pierderi.
* **Color Balance (Balans de&nbsp;culori)**&nbsp;— roțile de&nbsp;culori și&nbsp;glisoarele de&nbsp;luminozitate pentru&nbsp;*Shadow*, *Midtone*, *Highlight*, precum și&nbsp;generalul *Master*.
* **Black&nbsp;&amp;&nbsp;White (Alb-negru)**&nbsp;— conversie la&nbsp;monocrom și&nbsp;mixer de&nbsp;canale de&nbsp;culoare.

## 2. Se&nbsp;transferă cu&nbsp;distorsiuni (mai bine înlocuiește și&nbsp;adu la&nbsp;zero)

Aceste instrumente utilizează algoritmi adaptivi și&nbsp;depind de&nbsp;profilul de&nbsp;intrare:
* **Contrast**&nbsp;— utilizează o&nbsp;curbă în&nbsp;S neliniară dependentă de&nbsp;profilul de&nbsp;bază.
  *Cu&nbsp;ce&nbsp;să&nbsp;înlocuiești:* adu la&nbsp;0&nbsp;și&nbsp;construiește contrastul în&nbsp;**Curve** (*RGB* sau *Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— în&nbsp;Capture&nbsp;One acționează local ținând cont de&nbsp;pixelii vecini. În&nbsp;LUT se&nbsp;transformă într-o curbă bruscă și&nbsp;aplatizează imaginea.
  *Cu&nbsp;ce&nbsp;să&nbsp;înlocuiești:* adu toate cele 4&nbsp;glisoare la&nbsp;zero și&nbsp;curbează ușor extremitățile în&nbsp;**Curve** sau **Levels**.
* **Base Characteristics (Caracteristici de&nbsp;bază: ICC Profile și&nbsp;Curve)**&nbsp;— pe&nbsp;un cadru RAW, curba *Film Standard* adaugă deja un&nbsp;contrast de&nbsp;bază vizibil, în&nbsp;timp ce&nbsp;pe&nbsp;tabela PNG este utilizat un&nbsp;profil sRGB liniar. Dacă stilul tău a&nbsp;fost creat pentru&nbsp;*Film Standard*, după aplicarea stilului pe&nbsp;Hald CLUT adaugă o&nbsp;ușoară curbă în&nbsp;S în&nbsp;**Curve**.

## 3. Nu&nbsp;se&nbsp;transferă sau strică LUT-ul (dezactivează obligatoriu)

Filtrele spațiale și&nbsp;efectele de&nbsp;textură generează artefacte de&nbsp;culoare și&nbsp;zgomot la&nbsp;aplicarea pe&nbsp;tabela Hald CLUT:
* **Clarity și&nbsp;Structure (Claritate și&nbsp;Structură)**&nbsp;— la&nbsp;orice metodă (*Natural*, *Punch*, *Neutral*, *Classic*) dezactivează la&nbsp;**0**.
* **Dehaze (Eliminare ceață)**&nbsp;— dezactivează la&nbsp;**0**.
* **Sharpening și&nbsp;Noise Reduction (Claritate și&nbsp;Reducere zgomot)**&nbsp;— în&nbsp;instrumentul *Details* setează la&nbsp;**0**.
* **Film Grain (Granulație film)**&nbsp;— dezactivează (*Impact* la&nbsp;**0**).
* **Vignetting și&nbsp;Lens Correction (Vignetare și&nbsp;Corecție obiectiv)**&nbsp;— dezactivează vignetarea, distorsiunea și&nbsp;aberațiile cromatice.
* **Layers (Straturi cu&nbsp;măști)**&nbsp;— elimină toate straturile de&nbsp;ajustare cu&nbsp;măști, gradienți și&nbsp;măști de&nbsp;luminanță.
* **Măști de&nbsp;selecție în&nbsp;Color Editor**&nbsp;— înainte de&nbsp;export asigură-te că&nbsp;este debifată opțiunea **View Selected Color Range** (în caz contrar, tabela va&nbsp;fi&nbsp;exportată alb-negru cu&nbsp;culoarea evidențiată!).

## Algoritm pas cu&nbsp;pas de&nbsp;export Hald din Capture One

1. Generează în&nbsp;**Aura LUT Converter** o&nbsp;miră de&nbsp;referință (**Identity Hald CLUT**&nbsp;— optim **Level&nbsp;8&nbsp;— 512×512&nbsp;px** sau **OBS CLUT**, dacă creezi un&nbsp;LUT pentru&nbsp;transmisiuni).
2. Importă fișierul într-un catalog sau o&nbsp;sesiune **Capture&nbsp;One** și&nbsp;activează previzualizarea profilului sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Aplică stilul sau ajustările dorite, apoi adu la&nbsp;zero instrumentele interzise: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** și&nbsp;elimină toate straturile cu&nbsp;măști.
4. Pentru&nbsp;ajustarea fină a&nbsp;culorii și&nbsp;contrastului folosește exclusiv **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** și&nbsp;**Color Balance**.
5. Configurează o&nbsp;rețetă de&nbsp;export (**Export / Process Recipe**) cu&nbsp;parametri stricți:
   * **Format:** **PNG** sau **TIFF** (necomprimat sau **ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;biți** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%** (dimensiunea fișierului de&nbsp;ieșire trebuie să&nbsp;rămână exact 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (claritatea la&nbsp;export complet dezactivată).
6. Încarcă fișierul exportat în&nbsp;modulul **Convertor** din **Aura LUT Converter** și&nbsp;convertește-l în&nbsp;**.CUBE** (se&nbsp;recomandă grila **33×33×33**) sau în&nbsp;alt format dorit.

> [!TIP]
> **Ajustare comodă a&nbsp;stilului înainte de&nbsp;export:** la&nbsp;fel ca&nbsp;în&nbsp;Lightroom, ajustarea unui stil pe&nbsp;pătrățelele colorate ale mirei Hald CLUT este incomodă. Importă în&nbsp;Capture&nbsp;One o&nbsp;fotografie de&nbsp;control în&nbsp;**PNG sau TIFF pe&nbsp;16&nbsp;biți în&nbsp;sRGB**, activează modul de&nbsp;comparație (**Before / After**, tasta <kbd>Y</kbd>), potrivește pe&nbsp;acel cadru curbele și&nbsp;*Color Editor* până la&nbsp;corespondența cu&nbsp;stilul RAW original, apoi transferă ajustările pe&nbsp;mira de&nbsp;referință Hald CLUT prin **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) și&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
