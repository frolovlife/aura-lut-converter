# Pornire rapidă și prezentare generală a interfeței

## Pornire rapidă

Dacă aveți nevoie doar să convertiți unul sau mai multe LUT-uri fără setări suplimentare:

1. **Adăugați fișiere** — trageți LUT-urile dorite (sau un dosar întreg / o arhivă ZIP) direct în zona de import din panoul stâng sau faceți clic pe aceasta pentru a selecta fișierele manual.
2. **Alegeți formatul de ieșire** — bifați în listă formatul dorit (de exemplu, **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** sau **OBS CLUT**).
3. **Faceți clic pe «Convertește»** — programul va verifica LUT-urile pentru erori, va efectua calculul pentru grila aleasă și vă va propune salvarea fișierului final sau a unei arhive ZIP structurate.

Dacă doriți să creați propriul LUT de la zero, să reglați fin parametrii de conversie sau să selectați vizual cele mai bune LUT-uri pe grile de calibrare și pe propriile fotografii, mai jos găsiți o prezentare pe scurt a tuturor modulelor programului.

---

## Prezentarea modulelor programului

Fereastra **Aura LUT Converter** este împărțită într-o bară superioară cu meniul principal și trei panouri cu patru module de lucru care acoperă întregul flux de lucru cu culoarea.

### 1. Meniul principal

* **Scurtături de tastatură** — ghid complet cu combinațiile de taste pentru sistemul dvs. de operare.
* **Setări** — alegerea spațiului de culoare pentru vizualizare (**sRGB** / **Display P3**), gestionarea afișării modulelor, comportamentul cozii și al notificărilor, formatul și calitatea capturilor de ecran, salvarea setărilor și a fotografiilor încărcate între sesiuni, precum și parametrii de diagnosticare a LUT-urilor.
* **Ajutor** — ghiduri pas cu pas, fișe rapide pentru editoare foto, specificații tehnice și întrebări frecvente cu răspunsuri.
* **Despre program** — scurtă descriere a funcționalităților, istoricul versiunilor și detalii despre autor.
* **Limbă** — comutare instantanee a limbii interfeței și documentației (20 de limbi).

### 2. Generator Identity Hald CLUT

Modulul din partea superioară a panoului stâng (poate fi dezactivat în [setări](help-settings.md)) creează un tabel neutru de referință fără corecție de culoare (**PNG** pe 16 biți fără pierderi) pentru captarea ajustărilor de culoare din orice editor:

* **Level 4–16** — generează un **Hald CLUT** pătrat echivalent cu o grilă 3D de la **16³** la **256³**.
* **OBS CLUT (64³)** — creează un **Hald CLUT** cu structură în plăci (8×8 plăci, 512×512 px) pentru OBS Studio și XSplit.

### 3. Convertor

Modulul principal din panoul stâng pentru decodificarea, verificarea și recalibrarea fișierelor prin interpolare 3D tetraedrică:

* **Zona de import și coada de fișiere** — acceptă fișiere individuale, dosare întregi și arhive ZIP prin Drag & Drop sau prin explorator, eliminând automat duplicatele. Include instrumente pentru selecție în masă, inversare, sortare și curățare, verifică fiecare LUT și avertizează asupra fișierelor goale (identity), zgomotului, clarității excesive, discontinuităților curbelor sau vignetării.
* **Format LUT de ieșire** — formatul de export. Puteți alege mai multe formate simultan — programul va organiza rezultatele pe subdosare într-o singură arhivă ZIP.
* **Dimensiunea grilei de ieșire** — stabilește densitatea cubului 3D final («1:1» păstrează densitatea inițială, pentru **.VLT** se fixează **17³**, iar pentru **OBS CLUT** — **64³**).

### 4. Monitor vizual

Modul interactiv din panoul central pentru verificarea vizuală instantanee a LUT-ului selectat în coadă:

* **Fereastra de vizualizare** — implicit vizualizarea este oprită; după pornire funcționează în trei moduri: **«Cortină»** (vizualizare divizată cu cortină), **«LUT»** și **«Original»**.
* **Controlul vizualizării** — activarea și dezactivarea vizualizării și comutatorul modurilor de afișare.
* **Intensitatea LUT (0–100%)** — reglează fin puterea de aplicare a LUT-ului. Un dublu clic pe etichetă sau pe valoarea procentuală readuce glisorul la 100%.
* **Navigare în galerie și captură** — butoanele «Înapoi» și «Înainte» pentru parcurgerea grilelor de calibrare și a fotografiilor din galerie, precum și butonul de salvare rapidă a unei capturi comparative.

### 5. Galeria de grile de calibrare și fotografii

Modulul din panoul drept pentru alegerea imaginii pe care se testează efectul LUT-ului:

* **Grile de calibrare** — 9 grile integrate pentru evaluarea tonurilor pielii, a tranzițiilor uniforme și a decupării în zonele luminoase și umbre, cu explicații detaliate pentru fiecare grilă.
* **Fotografii personalizate** — posibilitatea de a încărca până la 15 fotografii proprii pentru testarea LUT-urilor pe cadre reale și, la nevoie, de a le păstra între sesiuni.

Fiecare miniatură din galerie are propriul comutator care controlează participarea sa la vizualizarea secvențială. Când comutatorul este pornit, grila sau fotografia participă la parcurgerea cu săgețile <kbd>←</kbd> / <kbd>→</kbd> de pe tastatură și cu butoanele «Înapoi» / «Înainte» de sub fereastra de vizualizare.

Dacă dezactivați miniaturile inutile, acestea nu sunt șterse din galerie, ci sunt omise la parcurgere — astfel puteți alcătui un set scurt de lucru din două-trei cadre sau grile potrivite și puteți comuta rapid doar între ele.

În plus, în anteturile subsecțiunilor «Grile» și «Fotografiile mele» există comutatoare generale care permit dezactivarea dintr-un singur clic a tuturor grilelor sau a tuturor fotografiilor încărcate (cu condiția ca în subsecțiunea vecină să rămână cel puțin un element activ) și reactivarea simultană a tuturor grilelor sau fotografiilor care erau pornite înainte de dezactivarea generală.
<br>

> [!NOTE]
> Treceți cursorul peste pictogramele <span data-icon="tipInfo"></span> și <span data-icon="tipHelp"></span> de lângă elementele interfeței pentru a vedea sfaturi detaliate despre funcționarea acestora.
