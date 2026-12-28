# Conversia LUT

**Aura LUT Converter** permite conversia într-o singură trecere a zeci sau chiar sute de tabele de culoare dintr-un format în altul și modificarea densității grilei acestora cu precizie ridicată.

## Fișiere acceptate

* **Tabele raster:** **Hald CLUT** (Level 4–16) și **OBS CLUT** în formatele **PNG** și **TIFF** (8 sau 16 biți).
* **LUT-uri 3D text și XML:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** și LUT-uri 3D încorporate în profiluri **.XMP** (Adobe Lightroom / Camera Raw).
* **Profiluri de culoare și pachete de stiluri:** **.ICC** / **.ICM** și pachete de stiluri Capture One **.COSTYLEPACK**.
* **LUT 1D text:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (extinse direct la dimensiunea grilei 3D de ieșire selectate la export sau la **65³** în modul **„Ca la sursă (1:1)”**).
* **Dosare și arhive:** dosare întregi la glisare și fixare și arhive **ZIP** cu extragerea automată a tuturor tabelelor acceptate.

## Cum se efectuează conversia

1. **Adăugați fișiere în coadă.**
   Trageți fișierele dorite, un dosar întreg sau o arhivă **ZIP** în zona de import a modulului **Convertor** ori faceți clic pe aceasta pentru a selecta fișierele manual. Fișierele duplicate sunt eliminate automat.
2. **Alegeți unul sau mai multe formate de ieșire.**
   În meniul **Format LUT de ieșire**, bifați formatele dorite:
   * **.CUBE** — standard universal pentru montaj și corecție de culoare.
   * **.3DL** — pentru sisteme clasice de colorizare și LUT-box-uri profesionale.
   * **.CSP** — format CineSpace cu precizie în virgulă mobilă pe 32 de biți.
   * **.VLT** — pentru camerele Panasonic VariCam și Lumix (grilă fixă 17³ și nume de până la 8 caractere).
   * **.XMP** — profil creativ pentru Adobe Lightroom și Camera Raw.
   * **.ICC** — profil de culoare al dispozitivului.
   * **.COSTYLEPACK** — pachet de stil gata de utilizare pentru Capture One.
   * **OBS CLUT** — fișier *_OBS.png pregătit pentru filtrul «Aplică LUT» din OBS Studio.
3. **Stabiliți dimensiunea grilei de ieșire.**
   Pentru marea majoritate a sarcinilor alegeți **33×33×33**. Dacă doriți să păstrați densitatea inițială a cubului fără modificări, selectați **Ca la sursă (1:1)**.
4. **Porniți conversia.**
   Faceți clic pe **«Convertește»** (sau apăsați <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Dacă se convertește un singur fișier într-un singur format, programul va propune salvarea lui directă; dacă sunt mai multe fișiere sau formate, va crea o **arhivă ZIP** structurată (organizată pe subdosare la alegerea mai multor formate de ieșire).

> [!NOTE]
> **Controlul calității și omiterea operațiunilor inutile:** la încărcare, fiecare LUT este verificat automat pentru defecte (tabel gol, zgomot, claritate excesivă, discontinuități ale curbelor, vignetă) — dacă sunt detectate probleme, în listă apare un avertisment. În plus, programul omite automat conversiile «în gol» dacă fișierul sursă are deja formatul și dimensiunea grilei selectate.
