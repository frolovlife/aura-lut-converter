# Specificații tehnice și referință formate

Descriere detaliată a capabilităților **Aura LUT Converter**, a formatelor de fișiere acceptate și recomandări privind alegerea densității grilei 3D.

## Specificații tehnice

* **Generarea referințelor (Identity CLUT):**
  * Tabele raster **Hald CLUT** pe 16 biți fără pierderi (**PNG**) pentru nivelurile **Level 4–16** (grile de la 16³ la 256³).
  * Referință **OBS CLUT** pe 16 biți (512×512 px, grilă 64³ în aranjament de 8×8 plăci) pentru OBS Studio și XSplit.
* **Importul și decodificarea formatelor:**
  * **Tabele raster Hald CLUT și OBS CLUT:** **PNG** (8/16 biți, RGB/RGBA) și **TIFF** (8/16 biți, RGB/RGBA, fără compresie sau cu compresie **LZW** și **ZIP/Deflate** în ordinea octeților IBM și Macintosh).
  * **LUT-uri 3D text și XML:** **.CUBE** (orice dimensiune cubică și interval DOMAIN_MIN / DOMAIN_MAX, inclusiv extins), **.3DL** (detectare automată a adâncimii de 8/10/12/16 biți, suport pentru tabel shaper de intrare), **.CSP** (CineSpace cu suport pentru curbe 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML cu tabel 3D) și **.XMP** (doar LUT-urile 3D încorporate din profilurile Adobe Lightroom și Camera Raw).
  * **Profiluri de culoare și pachete de stiluri:** **.ICC** / **.ICM** (profiluri de culoare ale dispozitivului cu etichete A2B0/B2A0 / mft1/mft2/mAB/mBA) și **.COSTYLEPACK** (pachete de stiluri Capture One cu fișiere **.ICC** și **.COSTYLE** încorporate) cu extragerea automată a tuturor tabelelor din arhiva pachetului.
  * **LUT-uri 1D text:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** cu extinderea directă a curbelor 1D în grila 3D țintă la export (sau în **65³** în modul **„Ca la sursă (1:1)”**).
  * **Arhive și dosare:** citire recursivă automată a dosarelor la glisare și fixare și dezarhivarea arhivelor **ZIP** cu filtrarea duplicatelor.
  * **Flux de procesare cu consum minim de memorie:** tabelele 1D sunt păstrate în coadă sub formă de curbe inițiale și sunt extinse în grila 3D câte un fișier pe rând la export, iar tabelele 3D voluminoase (peste 65³) eliberează memoria RAM imediat după verificarea la import și se încarcă la cerere.
* **Controlul calității și diagnosticare:**
  * Verificarea anteturilor, a adâncimii de culoare, a modelului de culoare (eliminarea CMYK și a tonurilor de gri), a formei pătrate și a rezoluției admise pentru tabelele raster.
  * Analiză automată a cubului 3D pentru tabele goale (identity), zgomot și granulație, creșterea clarității (sharpening / microcontrast), întreruperi ale curbelor și neuniformitate spațială (vignetare, gradienți, măști).
* **Conversie în lot și împachetare:**
  * Încărcarea simultană a mai multor fișiere prin glisare și fixare sau prin dialogul de selecție, cu gestionare flexibilă a cozii (selecție, inversare, sortare, eliminare) și omiterea automată a operațiunilor fără efect (conversia unui fișier în același format și dimensiune).
  * Interpolare 3D tetraedrică a punctelor de referință (atunci când grilele de intrare și de ieșire nu coincid) pentru cea mai înaltă precizie a conversiei.
  * Împachetarea fișierelor create într-o singură arhivă **ZIP** cu organizare automată pe subdosare la selectarea mai multor formate de ieșire.
* **Export:**
  * **.CUBE** — standard industrial cu precizie în virgulă mobilă pe 32 de biți (32-bit float).
  * **.3DL** — format întreg pe 12 biți (0–4095) cu tabel shaper pe 10 biți (0–1023).
  * **.CSP** — format CineSpace cu precizie în virgulă mobilă pe 32 de biți (toate curbele sunt integrate direct în cubul 3D).
  * **.VLT** — format pe 12 biți pentru camerele Panasonic VariCam și Lumix (grilă fixă 17³ și adaptarea automată a numelor de fișiere la standardul 8.3).
  * **.XMP** — profil creativ Adobe Lightroom și Camera Raw cu tabel 3D încorporat.
  * **.ICC** — profil de culoare al dispozitivului cu tabel de conversie A2B0 (mft2).
  * **.COSTYLEPACK** — pachet de stil gata de utilizare pentru Capture One cu fișiere **.ICC** și **.COSTYLE**.
  * **OBS CLUT** — imagine raster **PNG** pe 16 biți fără pierderi (512×512 px, grilă 64³ în aranjament de 8×8 plăci).
* **Monitor vizual și control:**
  * Selectarea spațiului de culoare pentru previzualizare (**sRGB** / **Display P3**) cu detectarea automată a suportului monitorului.
  * Comparație înainte / după în timp real cu cortină glisantă, comutare rapidă a modurilor («Cortină», «LUT», «Original») și reglarea intensității LUT (0–100%).
  * 9 grile de calibrare procedurale cu explicații integrate și încărcarea a până la 15 fotografii proprii cu salvare opțională între sesiuni.
  * Salvare rapidă a capturilor comparative în **JPG** sau **PNG** (cu configurarea calității și a formatului principal în Setări și salvare în ambele formate cu tastele <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> și <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Localizare completă a interfeței și a documentației integrate în 20 de limbi cu comutare instantanee și scurtături de tastatură.

## Referință formate de fișiere

| Format | Tip | Unde se aplică | Particularități |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Text (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN etc. | Standard industrial universal în virgulă mobilă. Acceptă orice dimensiuni de grilă. |
| **.3DL** | Text (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, LUT-box-uri profesionale | Utilizează valori întregi (de obicei pe 10 sau 12 biți) cu tabel shaper. |
| **.CSP** | Text (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Format în virgulă mobilă cu suport pentru curbe 1D preliminare (pre-LUT). |
| **.VLT** | Text (1D / 3D) | Camere Panasonic VariCam și seriile Lumix (S1H, S5, S5II, GH5, GH6 etc.) | Grilă fixă **17×17×17** și nume de fișiere de până la **8 caractere** (convertorul adaptează numele automat). |
| **.XMP** | XML / Profil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Profil creativ cu LUT 3D încorporat. Preseturile cu cursoare de developare nu sunt acceptate direct. |
| **.ICC / .ICM** | Profil binar (3D) | Gestionarea culorilor la nivel de sistem, Photoshop, Capture One, Affinity Photo | Profil de culoare al dispozitivului cu tabel de conversie multidimensional (A2B0 / B2A0). |
| **.COSTYLEPACK** | Pachet de stil (3D) | Capture One | Pachet de stiluri Capture One cu **.ICC** și **.COSTYLE** încorporate. La import sunt extrase toate tabelele din pachet. |
| **Hald CLUT** | Raster (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, transferul preseturilor din editoare foto | Cub de culoare desfășurat într-o imagine pătrată (**Level 4–16**). |
| **OBS CLUT** | Raster (**PNG**) | OBS Studio, XSplit Broadcaster | Tabel în plăci **64³** cu dimensiunea **512×512 px** (8×8 plăci). Se încarcă instantaneu în memoria video. |

## Cum să&nbsp;alegi dimensiunea grilei de&nbsp;ieșire (densitatea cubului)

Dimensiunea grilei determină câte puncte de&nbsp;control de-a lungul fiecăreia dintre cele trei axe (Red, Green, Blue) stochează tabelul 3D&nbsp;LUT. Cu&nbsp;cât sunt mai multe puncte, cu&nbsp;atât tranzițiile sunt mai precise și&nbsp;mai fine&nbsp;— dar cresc dimensiunea fișierului și&nbsp;încărcarea sistemului la&nbsp;recalcularea culorilor.

| Grilă | Puncte de&nbsp;control | Scop și&nbsp;compatibilitate |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Variantă ușoară și&nbsp;rapidă pentru&nbsp;camere și&nbsp;monitoare de&nbsp;cameră (singura dimensiune pentru&nbsp;**.VLT**). Din cauza numărului redus de&nbsp;puncte, are o&nbsp;precizie mai mică a&nbsp;culorilor. |
| **25×25×25** | 15&nbsp;625 | Compromis compact între viteza de&nbsp;procesare și&nbsp;finețea tranzițiilor tonale acolo unde precizia maximă a&nbsp;culorilor nu&nbsp;este critică. |
| **32×32×32** | 32&nbsp;768 | Dimensiune nativă pară a&nbsp;grilei pentru&nbsp;programele Adobe (deși acceptă fără probleme și&nbsp;alte dimensiuni). Calcul hardware foarte rapid. |
| **33×33×33** | 35&nbsp;937 | **Standard industrial** pentru&nbsp;DaVinci Resolve, Final Cut Pro, camere moderne și&nbsp;monitoare. Oferă precizie ridicată fără erori vizibile, la&nbsp;o&nbsp;viteză mare de&nbsp;procesare. |
| **64×64×64** | 262&nbsp;144 | Precizie ridicată cu&nbsp;grilă pară pentru&nbsp;procesare hardware în&nbsp;timp real (tipică pentru&nbsp;**Hald CLUT Level&nbsp;8** și&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Precizie maximă pentru&nbsp;producții cinematografice (DaVinci Resolve, Autodesk Flame, Baselight) și&nbsp;arhivarea master LUT-urilor. Mai puțin potrivită pentru&nbsp;timp real din cauza densității mari și&nbsp;a&nbsp;laturilor impare. |
| **Ca sursa (1:1)** | Ca în&nbsp;fișierul sursă | Păstrează densitatea originală a&nbsp;cubului fără recalcularea grilei (util la&nbsp;conversia reciprocă între **.CUBE** și&nbsp;**.3DL**). |

> [!NOTE]
> **Grilă pară sau impară?** În&nbsp;programe și&nbsp;dispozitive hardware, tabelele 3D&nbsp;LUT cu&nbsp;laturi pare (**32³**, **64³**) sunt procesate hardware puțin mai rapid decât echivalentele lor impare, deoarece dimensiunea este o&nbsp;putere a&nbsp;lui doi. Totuși, tabelele cu&nbsp;laturi impare (**17³**, **33³**, **65³**) convertesc culorile mai exact, deoarece au&nbsp;un punct de&nbsp;control exact pentru&nbsp;griul neutru (50%).
>
> Prin urmare, pentru&nbsp;materiale foto, video și&nbsp;cinematografice sunt mai potrivite tabelele impare, în&nbsp;timp ce&nbsp;pentru&nbsp;transmisiunile în&nbsp;direct sunt ideale tabelele pare.

---

> [!TIP]
> **Ce&nbsp;nivel Hald CLUT să&nbsp;alegi pentru&nbsp;exportul din editor?** Pentru&nbsp;grila de&nbsp;ieșire **33³** este suficient cu&nbsp;rezervă etalonul **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)**. Dacă pregătești un&nbsp;master LUT de&nbsp;**65³**, folosește **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** sau **Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
