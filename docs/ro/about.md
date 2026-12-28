<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** este un convertor în lot pentru LUT-uri 3D/1D, un vizualizator vizual de colecții LUT și un generator de referințe (identity) Hald CLUT. Programul este creat pentru fotografi, videografi, retușori, editori video, coloriști, streameri și creatori de conținut.

Aplicația rulează complet local în browserul dvs. — fără încărcarea fișierelor pe un server, fără înregistrare și fără biblioteci externe. Toate calculele sunt efectuate direct pe dispozitivul dvs. folosind interpolarea 3D tetraedrică de înaltă precizie.


## Funcționalități

* **Conversie în lot și generare de referințe.** Convertiți zeci de LUT-uri între formatele **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP** (profil), **.ICC**, **.COSTYLEPACK** și **OBS CLUT**, împachetând rezultatele într-o arhivă ZIP structurată. Generați șabloane **Hald CLUT** (Levels 4–16) și **OBS CLUT** pe 16 biți fără pierderi pentru a crea propriile tabele de la zero.
* **Preseturi și stiluri din editoare foto — gata pentru orice editor video.** Transformați gradarea de culoare din Lightroom, Camera Raw, Capture One, Photoshop sau Affinity Photo în LUT-uri 3D universale pentru DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio și monitoare de cameră — sau invers, creați profiluri de culoare **.XMP** și stiluri **.COSTYLEPACK** din LUT-uri existente.
* **Vizualizator vizual complet de LUT-uri.** Încărcați în coadă un întreg dosar sau o arhivă cu zeci de tabele și parcurgeți-le cu tastele săgeți pe monitorul vizual mare. Comparați înainte / după, evaluați culorile pe 9 grile de calibrare sau pe propriile fotografii, reglați intensitatea LUT (0–100%) și salvați capturi comparative.
* **Protecție inteligentă împotriva LUT-urilor defecte.** Convertorul verifică automat fiecare fișier pentru tabele goale (identity), zgomot și granulație, artefacte de claritate, discontinuități ale curbelor și efecte spațiale precum vignetarea.
* **Confidențialitate totală și viteză instantanee.** Fișierele sursă, preseturile comerciale și fotografiile de test nu părăsesc niciodată computerul. Sunt acceptate spațiile de culoare **sRGB** și **Display P3**, precum și salvarea opțională a setărilor și a fotografiilor încărcate în browser.
* **Control comod de la tastatură și 20 de limbi.** Localizare completă a interfeței și documentației cu comutare instantanee, plus scurtături rapide de tastatură pentru un flux de lucru fără clicuri inutile.

Pentru specificații tehnice detaliate, descrierea formatelor și recomandări privind densitatea grilei, consultați [Specificații tehnice și referință formate](help-specs.md).

## Istoricul versiunilor

Puteți citi jurnalul complet al modificărilor pe pagina [Istoricul versiunilor](changelog.md).

## Despre autor

**Aura LUT Converter** a&nbsp;fost creat de&nbsp;**Alexey Frolov**, fotograf, retușor și&nbsp;creator de&nbsp;conținut rus. Proiectul s-a născut din lipsa unui instrument care să&nbsp;fie în&nbsp;același timp ușor, rapid și&nbsp;fiabil pentru&nbsp;conversia și&nbsp;verificarea LUT-urilor&nbsp;— chiar și&nbsp;printre programele comerciale.

Depozitul proiectului este disponibil pe&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Interfața și&nbsp;documentația originale au&nbsp;fost scrise în&nbsp;limba rusă. Traducerile în&nbsp;alte limbi au&nbsp;fost realizate cu&nbsp;ajutorul AI. Dacă observi o&nbsp;inexactitate sau dorești să&nbsp;raportezi o&nbsp;eroare, deschide un&nbsp;**Issue** sau un&nbsp;**Pull Request** pe&nbsp;GitHub în&nbsp;engleză sau în&nbsp;rusă.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*Acest proiect nu este afiliat, asociat, autorizat, aprobat sau în vreun fel conectat oficial cu Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio etc. Toate numele de produse, companii și siglele sunt mărci comerciale™ sau mărci înregistrate® ale proprietarilor respectivi.*
