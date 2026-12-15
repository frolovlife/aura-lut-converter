# Conversia în&nbsp;lot a&nbsp;LUT-urilor gata pregătite

**Aura LUT Converter** permite convertirea într-o singură trecere a&nbsp;zeci sau chiar sute de&nbsp;tabele de&nbsp;culoare dintr-un format în&nbsp;altul și&nbsp;modificarea densității grilei acestora cu&nbsp;precizie ridicată.

## Ce&nbsp;fișiere pot fi&nbsp;încărcate

* **Mire raster:** **Hald CLUT** (Level&nbsp;4–16) și&nbsp;**OBS CLUT** în&nbsp;formatele **PNG** și&nbsp;**TIFF** (pe 8&nbsp;sau 16&nbsp;biți).
* **3D&nbsp;LUT text:** **.CUBE**, **.3DL** și&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) de&nbsp;orice dimensiune cubică a&nbsp;grilei.
* **1D&nbsp;LUT text:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (se&nbsp;extind automat într-un cub 3D&nbsp;complet de&nbsp;65³).

## Cum se&nbsp;efectuează o&nbsp;conversie în&nbsp;lot

1. **Adaugă fișiere în&nbsp;coadă.**
   Trage fișierele dorite (sau întregul conținut al&nbsp;unui folder) în&nbsp;zona listei din **Convertorul în&nbsp;lot** sau fă&nbsp;clic pe&nbsp;**«Adaugă fișiere»**. Duplicatele sunt filtrate automat.
2. **Filtrează opțional imaginile Hald de&nbsp;intrare.**
   Dacă ai&nbsp;încărcat un&nbsp;folder cu&nbsp;fișiere mixte și&nbsp;dorești să&nbsp;convertești doar mirele de&nbsp;un anumit nivel (de&nbsp;exemplu, doar **Level&nbsp;8**), selectează dimensiunea dorită în&nbsp;câmpul **«Filtru Hald de&nbsp;intrare»**. Acest filtru nu&nbsp;afectează fișierele **.CUBE**, **.3DL** și&nbsp;**.VLT** gata pregătite.
3. **Alege unul sau mai multe formate de&nbsp;ieșire.**
   În&nbsp;meniul **«Format LUT de&nbsp;ieșire»**, bifează formatele dorite:
   * **.CUBE**&nbsp;— standard universal pentru&nbsp;montaj și&nbsp;gradarea culorilor.
   * **.3DL**&nbsp;— pentru&nbsp;sistemele clasice de&nbsp;grading și&nbsp;unele cutii LUT.
   * **.VLT**&nbsp;— pentru&nbsp;camerele Panasonic VariCam și&nbsp;Lumix (grilă fixă de&nbsp;17³ și&nbsp;nume de&nbsp;fișiere de&nbsp;până la&nbsp;8&nbsp;caractere).
   * **OBS CLUT**&nbsp;— fișier pregătit `*_OBS.png` pentru&nbsp;filtrul «Aplică LUT» din OBS Studio.
4. **Setează dimensiunea grilei de&nbsp;ieșire.**
   Pentru&nbsp;marea majoritate a&nbsp;sarcinilor, alege **33×33×33**. Dacă densitatea originală a&nbsp;cubului trebuie păstrată neschimbată, alege **Ca sursa (1:1)**.
5. **Pornește conversia.**
   Fă&nbsp;clic pe&nbsp;**«Convertește și&nbsp;salvează»** (sau apasă <kbd>Enter</kbd>). Dacă se&nbsp;convertește un&nbsp;singur fișier într-un singur format, acesta se&nbsp;va descărca direct; dacă sunt mai multe fișiere sau formate, programul va&nbsp;crea o&nbsp;**arhivă ZIP** ordonată (împărțită în&nbsp;subfoldere la&nbsp;alegerea mai multor formate de&nbsp;ieșire).

> [!NOTE]
> **Controlul calității și&nbsp;omiterea operațiunilor inutile:** la&nbsp;încărcare, fiecare LUT este verificat automat pentru&nbsp;defecte (tabel gol, zgomot, claritate, vignetare)&nbsp;— dacă sunt detectate probleme, în&nbsp;listă va&nbsp;apărea un&nbsp;avertisment. În&nbsp;plus, programul omite automat conversiile redundante dacă fișierul sursă are deja formatul și&nbsp;dimensiunea de&nbsp;grilă selectate.
