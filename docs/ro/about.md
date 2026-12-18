<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** este o&nbsp;aplicație dedicată tabelelor de&nbsp;căutare a&nbsp;culorilor (LUT) utilizate în&nbsp;gradarea culorilor (color grading) pentru&nbsp;fotografii, videoclipuri și&nbsp;materiale cinematografice. Este concepută pentru&nbsp;fotografi, videografi, retușori, editori video, coloriști, streameri și&nbsp;creatori de&nbsp;conținut.

Această aplicație web autonomă poate genera mire Identity Hald CLUT pentru&nbsp;crearea propriilor LUT-uri și&nbsp;poate converti în&nbsp;lot fișiere LUT dintr-un format în&nbsp;altul cu&nbsp;precizie ridicată prin interpolare 3D&nbsp;tetraedrică. Un&nbsp;vizualizator interactiv Înainte / După încorporat te&nbsp;ajută să&nbsp;alegi LUT-ul potrivit pentru&nbsp;fiecare proiect.

**Aura LUT Converter** rulează complet local în&nbsp;browserul tău, fără a&nbsp;încărca fișiere pe&nbsp;vreun server și&nbsp;fără dependențe externe.

## Funcții principale

* **Preseturi din Lightroom și&nbsp;Photoshop&nbsp;— în&nbsp;orice editor video.** Transformă preseturile tale de&nbsp;culoare preferate în&nbsp;3D&nbsp;LUT-uri universale pentru&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio și&nbsp;monitoare de&nbsp;cameră.
* **Confidențialitate totală și&nbsp;viteză instantanee.** Toate fișierele sunt procesate direct în&nbsp;browser. Materialele sursă, preseturile comerciale și&nbsp;cadrele de&nbsp;test nu&nbsp;părăsesc niciodată computerul tău.
* **Inspecție Înainte / După în&nbsp;timp real pe&nbsp;fotografiile tale și&nbsp;mire de&nbsp;test.** Evaluează comportamentul unui LUT în&nbsp;timp real cu&nbsp;glisorul de&nbsp;comparație: verifică tonurile pielii, finețea tranzițiilor și&nbsp;tăierea umbrelor și&nbsp;a&nbsp;zonelor luminoase pe&nbsp;mire de&nbsp;diagnosticare sau pe&nbsp;propriile fotografii.
* **Protecție inteligentă împotriva LUT-urilor defecte.** Convertorul te&nbsp;avertizează automat dacă într-un LUT s-au strecurat vignetare, granulație de&nbsp;film sau accentuare a&nbsp;clarității, ori dacă tabelul este gol (identitate).
* **Conversie în&nbsp;lot.** Trage zeci de&nbsp;fișiere simultan, convertește-le în&nbsp;mai multe formate în&nbsp;același timp și&nbsp;descarcă o&nbsp;arhivă ZIP ordonată și&nbsp;structurată.
* **Flux de&nbsp;lucru complet de&nbsp;la&nbsp;tastatură.** Parcurge rapid LUT-urile încărcate, comută între mirele de&nbsp;test și&nbsp;fotografii, activează sau dezactivează previzualizarea și&nbsp;elimină fișierele inutile din coadă prin comenzi rapide de&nbsp;la&nbsp;tastatură.

## Lista completă a&nbsp;funcțiilor

* **Generarea mirelor de&nbsp;referință (Identity Hald CLUT):**
  * Mire PNG **Hald CLUT** pe&nbsp;16&nbsp;biți fără pierderi pentru&nbsp;**Level&nbsp;4–16**.
  * Miră de&nbsp;referință **OBS CLUT** pe&nbsp;16&nbsp;biți (aranjament tip mozaic 8×8) pentru&nbsp;OBS Studio și&nbsp;XSplit.
* **Importul și&nbsp;decodarea formatelor:**
  * Mire raster **Hald CLUT** și&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;biți, RGB/RGBA) și&nbsp;**TIFF** (8/16&nbsp;biți, RGB/RGBA, necomprimat sau comprimat cu&nbsp;**LZW** și&nbsp;**ZIP/Deflate** în&nbsp;ordinea octeților IBM și&nbsp;Macintosh).
  * 3D&nbsp;LUT text: **.CUBE** (orice dimensiune cubică a&nbsp;grilei și&nbsp;interval personalizat de&nbsp;semnal/intrare), **.3DL** (detectare automată a&nbsp;adâncimii de&nbsp;8/10/12/16&nbsp;biți și&nbsp;suport pentru&nbsp;tabel shaper) și&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * 1D&nbsp;LUT text: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** cu&nbsp;extinderea automată a&nbsp;curbelor într-un cub 3D&nbsp;complet de&nbsp;65³.
* **Controlul calității și&nbsp;diagnosticare:**
  * Validarea anteturilor, adâncimii de&nbsp;biți, modelului de&nbsp;culoare (respingerea CMYK și&nbsp;a&nbsp;tonurilor de&nbsp;gri), proporțiilor pătrate și&nbsp;a&nbsp;rezoluțiilor acceptate.
  * Analiză automată a&nbsp;cubului 3D&nbsp;pentru&nbsp;detectarea tabelelor goale (identitate), zgomotului/granulației, clarității/microcontrastului și&nbsp;a&nbsp;neuniformităților spațiale (vignetare, gradienți, măști).
* **Conversie în&nbsp;lot și&nbsp;arhivare:**
  * Încărcare multiplă prin glisare și&nbsp;fixare (Drag&nbsp;&amp;&nbsp;Drop) sau selector de&nbsp;fișiere cu&nbsp;filtrare automată a&nbsp;duplicatelor.
  * Filtrare după nivelul Hald de&nbsp;intrare și&nbsp;omiterea automată a&nbsp;conversiilor redundante (conversia unui fișier exact în&nbsp;același format și&nbsp;aceeași dimensiune de&nbsp;grilă).
  * Interpolare 3D&nbsp;tetraedrică a&nbsp;nodurilor (atunci când dimensiunile grilei de&nbsp;intrare și&nbsp;ieșire diferă) pentru&nbsp;fidelitate maximă a&nbsp;culorilor.
  * Împachetarea fișierelor convertite într-o singură arhivă ZIP organizată automat în&nbsp;subfoldere la&nbsp;selectarea mai multor formate de&nbsp;ieșire.
* **Export:**
  * **.CUBE**&nbsp;— standard industrial cu&nbsp;precizie în&nbsp;virgulă mobilă pe&nbsp;32&nbsp;de&nbsp;biți.
  * **.3DL**&nbsp;— format pe&nbsp;12&nbsp;biți (0–4095) cu&nbsp;tabel shaper pe&nbsp;10&nbsp;biți (0–1023).
  * **.VLT**&nbsp;— format pe&nbsp;12&nbsp;biți pentru&nbsp;camerele Panasonic VariCam și&nbsp;Lumix (grilă fixă de&nbsp;17³ și&nbsp;normalizare automată a&nbsp;numelor de&nbsp;fișiere la&nbsp;standardul 8.3).
  * **OBS CLUT**&nbsp;— PNG raster pe&nbsp;16&nbsp;biți fără pierderi (512×512&nbsp;px, grilă de&nbsp;64³ în&nbsp;mozaic 8×8).
* **Previzualizare interactivă și&nbsp;comenzi:**
  * Selectarea gamei de&nbsp;culori de&nbsp;previzualizare (**sRGB**&nbsp;/ **Display P3**) cu&nbsp;detectarea automată a&nbsp;suportului monitorului.
  * Glisor de&nbsp;comparație Înainte / După în&nbsp;timp real și&nbsp;comutare instantanee a&nbsp;modurilor (Vizualizare divizată, Doar LUT, Doar originalul).
  * 8&nbsp;mire procedurale de&nbsp;diagnosticare cu&nbsp;descrieri încorporate și&nbsp;suport pentru&nbsp;până la&nbsp;10&nbsp;fotografii proprii cu&nbsp;detectarea duplicatelor.
  * Localizare completă a&nbsp;interfeței și&nbsp;a&nbsp;documentației încorporate cu&nbsp;comutare instantanee.
  * Navigare de&nbsp;la&nbsp;tastatură: parcurgerea LUT-urilor din coadă, eliminarea elementelor, pornirea conversiei, schimbarea mirelor de&nbsp;test și&nbsp;a&nbsp;fotografiilor și&nbsp;controlul modurilor de&nbsp;afișare.

## Dimensiuni de&nbsp;grilă acceptate

* **Mire și&nbsp;tabele de&nbsp;intrare:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **3D&nbsp;LUT** text de&nbsp;orice dimensiune cubică și&nbsp;**1D&nbsp;LUT** (256–4.096+ puncte extinse automat la&nbsp;65³).
* **Tabele de&nbsp;ieșire:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** și&nbsp;**Ca sursa (1:1)**. Consultă [Ghidul formatelor și&nbsp;dimensiunilor de&nbsp;grilă LUT](help-formats.md) pentru&nbsp;specificații detaliate și&nbsp;recomandări de&nbsp;alegere.

## Istoricul versiunilor

Puteți citi jurnalul complet al modificărilor pe pagina [Istoricul versiunilor](changelog.md).

## Despre autor

**Aura LUT Converter** a&nbsp;fost creat de&nbsp;**Alexey Frolov**, fotograf, retușor și&nbsp;creator de&nbsp;conținut rus. Proiectul s-a născut din lipsa unui instrument care să&nbsp;fie în&nbsp;același timp ușor, rapid și&nbsp;fiabil pentru&nbsp;conversia și&nbsp;verificarea LUT-urilor&nbsp;— chiar și&nbsp;printre programele comerciale.

Depozitul proiectului este disponibil pe&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Interfața și&nbsp;documentația originale au&nbsp;fost scrise în&nbsp;limba rusă. Traducerile în&nbsp;alte limbi au&nbsp;fost realizate cu&nbsp;ajutorul AI. Dacă observi o&nbsp;inexactitate sau dorești să&nbsp;raportezi o&nbsp;eroare, deschide un&nbsp;**Issue** sau un&nbsp;**Pull Request** pe&nbsp;GitHub în&nbsp;engleză sau în&nbsp;rusă.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
