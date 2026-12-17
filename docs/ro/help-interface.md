# Prezentarea interfeței și a modulelor programului

Fereastra **Aura LUT Converter** este împărțită într-o bară superioară cu meniul principal și trei module de lucru care acoperă întregul flux: de la generarea unui șablon Identity Hald CLUT până la conversia în lot și verificarea vizuală.

## 1. Meniul principal

* **Gamă de culori (`sRGB` / `Display P3`)** — comută profilul de culoare al zonei de previzualizare (`Display P3` este activ pe monitoarele și în browserele cu suport pentru gamă largă).
* **Scurtături** — deschide o fișă cu scurtături de tastatură și acțiuni cu mouse-ul pentru coadă, previzualizare și documentație.
* **Ajutor** — ghiduri pas cu pas, fișe pentru editoare foto, referință de formate și întrebări frecvente.
* **Despre** — capabilitățile programului, lista completă de funcții și informații despre versiune.
* **Limbă** — comutare instantanee a interfeței și a întregii documentații între 20 de limbi.

## 2. Generator Identity Hald CLUT

Modulul din partea stângă sus creează o tabelă neutră de referință fără corecții de culoare (PNG pe 16 biți fără pierderi) pentru capturarea ajustărilor din orice editor:

* **Level 4–16** — generează un Hald CLUT pătrat echivalent cu o grilă 3D de la **16³** la **256³** (echilibrul optim între viteză și precizie este **Level 8**, **64³**).
* **OBS CLUT (64³)** — creează o tabelă pătrată de **512×512 px** cu structură tip mozaic, pregătită pentru filtrul **Aplică LUT** din OBS Studio.

## 3. Convertor LUT în lot

Modulul principal din coloana stângă pentru decodarea, verificarea și conversia fișierelor prin interpolare tetraedrică:

* **Filtru dimensiune intrare** — elimină fișierele Hald CLUT raster cu dimensiuni nedorite înainte de conversie (`Auto` permite conversia tuturor dimensiunilor acceptate).
* **Formate de ieșire** — selecție multiplă de `.CUBE`, `.3DL`, `.VLT` și `OBS CLUT`. Dacă sunt selectate mai multe formate simultan, arhiva ZIP rezultată le organizează în foldere separate.
* **Dimensiune grilă ieșire** — stabilește densitatea cubului 3D final (`Auto` păstrează dimensiunea sursă; `.VLT` este fixat la **17³**, iar `OBS CLUT` la **64³**).
* **Coada de fișiere** — acceptă Drag & Drop, selecție multiplă și ștergerea fișierelor (toate scurtăturile de tastatură și mouse se află în fișa din meniul principal).
* **Diagnosticare și curățare** — evidențiază automat fișierele nevalide și avertizează asupra posibilelor probleme (LUT gol fără modificări, tăierea gamei, salturi bruște de culoare). Butonul **Elimină invalide** curăță fișierele cu erori dintr-un singur clic.

## 4. Previzualizare LUT

Modul interactiv din coloana dreaptă pentru verificarea instantanee a fișierului LUT selectat în coadă:

* **Fereastră de comparație** — tragerea cortinei compară imaginea originală (stânga) cu rezultatul cu LUT (dreapta).
* **Intensitate LUT (0%–100%)** — reglează lin intensitatea LUT-ului aplicat. Dublu-clic pe etichetă sau pe procent readuce glisorul la **100%**.
* **Tabele de test și fotografii proprii** — 8 tabele de calibrare integrate (mix cinema, tonuri ale pielii, tabelă cu 24 de câmpuri, gradienți, clipping, sistem zonal, vectorscop și gamă de culori) plus încărcarea propriilor imagini.
* **Controlul vizualizării** — butonul ochi activează și dezactivează previzualizarea, iar comutatorul de mod de lângă listă trece rapid între **Cortină**, **Cu LUT** și **Fără LUT**.
