# Prezentarea interfeței și a modulelor programului

Fereastra **Aura LUT Converter** este împărțită într-o bară superioară cu meniul principal și trei module de lucru care acoperă întregul flux: de la generarea unui șablon Hald CLUT până la conversia în lot și verificarea vizuală.

## 1. Meniul principal

* **Gamă de culori (`sRGB` / `Display P3`)** — comutator pentru profilul de culoare al zonei de previzualizare.
* **Scurtături** — fișă cu scurtături de tastatură.
* **Ajutor** — ghiduri pas cu pas, fișe pentru editoare foto, referință de formate și întrebări frecvente.
* **Despre** — capabilitățile programului, lista completă de funcții și informații despre versiune.
* **Limbă** — comutator de limbă pentru interfață și documentație.

## 2. Generator Identity Hald CLUT

Modulul din partea stângă sus creează o tabelă neutră de referință fără corecții de culoare (PNG pe 16 biți fără pierderi) pentru capturarea ajustărilor din orice editor:

* **Level 4–16** — generează un Hald CLUT pătrat echivalent cu o grilă 3D de la **16³** la **256³**.
* **OBS CLUT (64³)** — creează un Hald CLUT cu structură tip mozaic pentru OBS Studio și XSplit.

## 3. Convertor LUT în lot

Modulul principal din coloana stângă pentru decodarea, verificarea și conversia fișierelor prin interpolare tetraedrică:

* **Filtru Hald de intrare** — elimină fișierele Hald CLUT raster cu dimensiuni nedorite înainte de conversie (`Auto` permite conversia tuturor dimensiunilor acceptate).
* **Format LUT de ieșire** — formatul LUT la export. Se pot selecta mai multe opțiuni simultan.
* **Dimensiune grilă ieșire** — stabilește densitatea cubului 3D final (`Auto` păstrează dimensiunea sursă, `.VLT` este fixat la **17³**, iar `OBS CLUT` la **64³**).
* **Coada fișierelor importate** — acceptă Drag & Drop, selecție multiplă și ștergerea fișierelor din coadă. Evidențiază fișierele respinse și avertizează asupra posibilelor probleme.

## 4. Previzualizare LUT

Modul interactiv din coloana dreaptă pentru verificarea instantanee a fișierului LUT selectat în coadă:

* **Fereastră de previzualizare** — are trei moduri: cu cortină (implicit), cu LUT și fără LUT.
* **Intensitate LUT (0%–100%)** — reglează lin intensitatea LUT-ului aplicat. Dublu-clic pe etichetă sau pe procent readuce glisorul la 100%.
* **Controlul vizualizării** — buton pentru activarea și dezactivarea previzualizării și comutator de moduri.
* **Tabele de test și fotografii** — tabele de calibrare integrate și fotografiile încărcate de dvs.

<br>

> [!NOTE]
> Plasați cursorul peste pictogramele <span data-icon="info"></span> și <span data-icon="help"></span> de lângă elementele interfeței pentru a vedea sfaturi detaliate despre funcționarea acestora.
