# Istoricul versiunilor

## v2.1

### Noutăți
* **Flux de procesare în streaming cu consum minim de memorie.** Tabelele 1D LUT nu mai sunt extinse în matrice 3D voluminoase la import: în memorie este păstrată doar curba 1D sursă, randată direct pe GPU în monitor și convertită în grilă 3D fișier cu fișier la export. Tabelele 3D mari (peste 65³, inclusiv Hald CLUT Level 12/16 și .CUBE 256³) eliberează memoria RAM imediat după verificarea la import și se încarcă la cerere (cu cache pentru ultimele 2 fișiere și micro-întârziere la derularea rapidă din tastatură). Modul streaming încetinește ușor conversia și deschiderea cadrelor mari în monitor, dar economisește masiv RAM, permițând păstrarea a sute de tabele voluminoase în coadă fără a afecta DaVinci Resolve, Photoshop sau alte aplicații solicitante.
* **Indicator de încărcare pentru LUT-uri mari în monitor.** La deschiderea tabelelor voluminoase, zona de previzualizare (inclusiv linia de separare și mânerul) se estompează ușor cu un indicator central de așteptare, iar butonul și scurtăturile pentru captură de ecran sunt blocate temporar până când cadrul este gata.

* **Avertisment la importul arhivelor ZIP mari.** La încercarea de a încărca o arhivă mai mare de 200&nbsp;MB, programul avertizează din timp asupra riscului de epuizare a memoriei alocate browserului la dezarhivare și cere confirmare înainte de deschidere.
### Modificări
* **Randare completă pe GPU în monitor.** Accelerarea hardware WebGL2 acoperă acum nu doar motorul principal de previzualizare, ci și întregul generator procedural de mire de calibrare.
* **Suport adaptiv pentru imagini 4K și ecrane HiDPI.** Limita de rezoluție a fotografiilor utilizatorului în monitor a fost crescută la 3840 px (4K), iar rezoluția mirelor de test se adaptează automat la densitatea de pixeli a ecranului.

### Remedieri
* **Import .CMS (FilmLight Nucoda).** A fost corectată o eroare de recunoaștere a antetului din cauza căreia fișierele .cms valide erau respinse ca neacceptate.
* **Avertismente false pentru 1D LUT.** A fost calibrat detectorul de discontinuități pentru curbele 1D logaritmice și de film cu pantă inițială abruptă.
* **Finisaje ale interfeței.** Rândurile fișierelor din coadă se întind acum simetric atunci când bara de derulare lipsește și se ajustează îngrijit la apariția acesteia.

## v2.0

Actualizare arhitecturală majoră: **Aura LUT Converter** a evoluat dintr-un simplu utilitar într-un instrument complet de studio pentru lucrul cu culoarea, analiza tabelelor și controlul vizual.

* **Interfață de studio cu trei panouri.** Spațiul de lucru este reorganizat după logica sistemelor de colorizare: generatorul de tabele de referință și convertorul în stânga, un monitor vizual mare în centru și galeria de grile de test și fotografii în dreapta.
* **Formate noi, profiluri de culoare și arhive.** S-au adăugat importul și exportul în **.CSP** (cu suport pentru curbele de intrare 1D Pre-LUT), **profiluri XMP** pentru Adobe Lightroom și Camera Raw, profiluri de culoare **.ICC** / **.ICM** și pachete de stiluri **.COSTYLEPACK** pentru Capture One, precum și extragerea automată a **arhivelor ZIP** la import.
* **Suport extins pentru 1D LUT.** A fost implementat importul tabelelor 1D profesionale de studio: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planar și întrețesut), **Truelight Cube**, **Digital Vision Nucoda**, precum și **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** și **.TXT**.
* **Control flexibil al gamei dinamice.** S-au adăugat păstrarea gamei HDR extinse fără tăiere (pentru **.CUBE** și **.CSP**), compresia lină la limitele gamei (*Soft Knee*) și opțiunea de a exclude curbele 1D de intrare la importul **.CSP**.
* **Motor GPU hardware pentru monitorul vizual.** Randarea previzualizării este realizată integral pe **WebGL2** cu texturi 3D hardware și calcule în virgulă mobilă, accelerând semnificativ lucrul la rezoluții mari și grile dense.
* **Funcții noi de previzualizare.** S-au adăugat o grilă de test pentru culori neon și saturație ridicată, precum și salvarea configurabilă a capturilor în **JPG / PNG** cu reglarea calității.
* **Precizie sporită a diagnosticării.** Algoritmii de analiză LUT au fost perfecționați pentru o detectare mai exactă a defectelor și anomaliilor.
* **Meniu unificat de setări.** Toți parametrii de lucru, spațiul de culoare, capturile, procesarea matematică și jurnalele de depanare sunt reuniți într-un singur loc în meniul principal, cu salvarea flexibilă a opțiunilor.
* **Coadă de fișiere mai funcțională.** S-au adăugat reordonarea prin glisare și plasare, selecția multiplă flexibilă și telemetria actualizată a stării sarcinilor.
* **Control avansat de la tastatură.** Scurtături extinse pentru navigarea în coadă și galerie, schimbarea modurilor monitorului, salvarea capturilor și derularea documentației.
* **Documentație refăcută.** Ajutorul integrat a fost profund revizuit, extins și aliniat complet la noua arhitectură în toate cele 20 de limbi.
* **Identitate vizuală și siglă actualizate.** Sigla a fost regândită pe principiile minimalismului și funcționalismului pur, unde forma urmează strict conținutul: un cub sobru cu săgeți direcționale redă fidel esența conversiei LUT și a transformării culorii.

## v1.2

### Noutăți
* A fost adăugat un glisor fluid pentru intensitatea LUT (0%–100%) în panoul de previzualizare, cu accelerare hardware și resetare la 100% prin dublu clic pe etichetă sau pe valoarea procentuală.
* A fost adăugat butonul **Elimină defectele** în antetul cozii de așteptare, permițând curățarea dintr-un singur clic a fișierelor cu erori, a elementelor omise și a avertismentelor de diagnosticare.
* Au fost adăugate noi comenzi rapide de la tastatură pentru selecția în lista de fișiere: selectare totală, deselectare totală, inversarea selecției, comutarea selecției rândului curent și comutarea cu deplasare în sus/jos (toate comenzile rapide sunt listate în ghidul rapid).
* A fost adăugat ghidul scurt **Prezentarea interfeței și a modulelor programului** în secțiunea **Ajutor** în toate cele 20 de limbi.
* A fost adăugată o notificare automată la lansarea unei noi versiuni, cu acces rapid la istoricul versiunilor.

### Modificări
* Numărul versiunii curente este afișat acum lângă titlul principal în antetul programului.
* Numărul versiunii utilizate pentru crearea fișierelor este inclus în comentariile din antetul fișierelor .CUBE și .3DL exportate. Acest lucru ajută la diagnosticarea mai rapidă a erorilor de conversie, dacă sunt descoperite.
* Ghidul rapid **Taste rapide** a fost reproiectat într-un aspect modular pe două coloane, cu pictograme pentru acțiunile mouse-ului și simboluri pentru tastele macOS.
* Comutarea previzualizării (pornire/oprire) a fost mutată pe tasta <kbd>0</kbd>, iar tasta <kbd>\</kbd> a fost adăugată ca alternativă pentru modul de vizualizare divizată.
* Au fost îmbunătățite aspectul și fundalul ferestrei de confirmare a eliminării.
* Gestionarea cozii de fișiere, fereastra de confirmare și randarea previzualizării au fost refactorizate în module curate și independente, cu actualizarea instantanee a selecției.

### Remedieri
* Comenzile rapide pentru modurile de previzualizare (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) funcționează acum fiabil pe tastatura principală, indiferent de aranjamentul tastaturii.
* A fost corectată ancorarea punctului de pornire la selectarea unui interval de fișiere cu <kbd>Shift</kbd> + Clic în coada de așteptare.
* Au fost uniformizate dimensiunile pictogramelor de informare și ajutor în interfață și documentație.

## v1.1

### Noutăți
* A fost adăugată posibilitatea de a selecta fișierele nevalide sau neacceptate în coadă (prin clic sau de la tastatură) pentru eliminarea rapidă cu <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* A fost adăugată selecția multiplă a fișierelor în coadă prin <kbd>Ins</kbd>, mouse și taste modificatoare, cu contor de fișiere selectate și dialog de confirmare a eliminării (toate comenzile rapide sunt listate în ghidul rapid).
* A fost adăugată afișarea unei pictograme de eroare în centrul zonei de previzualizare la selectarea unui fișier nevalid.
* Au fost adăugate butoane de comutare rapidă a modurilor de vizualizare (Vizualizare divizată, Cu LUT, Fără LUT) lângă selectorul de tabele de test.

### Modificări
* Fontul MPLUSRounded1c a fost înlocuit cu fontul variabil Noto Sans JP, iar denumirea fonturilor CJK a fost unificată în stilurile documentației.
* Au fost scurtate mesajele de eroare privind validarea fișierelor și formatele în toate cele 20 de limbi.
* Tastele <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> și <kbd>End</kbd> au fost reatribuite navigării în coada de fișiere, iar comutarea modurilor de previzualizare a fost mutată pe <kbd>/</kbd>, <kbd>+</kbd> și <kbd>-</kbd>.
* Au fost redesenate ilustrațiile-mascotă din zona de previzualizare.
* A fost modificată ordinea insignelor din antetul fișierelor README.

### Remedieri
* A fost eliminată împărțirea mesajelor lungi de eroare pe două rânduri și suprapunerea acestora peste pictograme în coada de fișiere.
* Au fost aliniate indentările din stânga pentru listele numerotate, cu marcatori și listele de sarcini din interiorul secțiunilor extensibile din documentație.
* A fost asigurată derularea fluidă a cozii de fișiere fără tăierea chenarului elementului activ în timpul navigării de la tastatură.

## v1.0

Prima lansare publică **Aura LUT Converter** — o aplicație web autonomă, fără dependențe externe, pentru generarea, conversia, diagnosticarea și previzualizarea LUT-urilor 3D și 1D local în browser.

### Caracteristici principale
* **Generator de referințe:** șabloane PNG pe 16 biți fără pierderi Hald CLUT (nivelurile 4–16) și OBS CLUT (aranjament în mozaic 8×8).
* **Import și export multiformat:** suport complet pentru .CUBE, .3DL (cu tabel shaper pe 10 biți), .VLT (Panasonic VariCam / Lumix cu denumiri automate 8.3), LUT 1D (.1DLUT, .1DL, .ILUT, .LUT), precum și imagini PNG / TIFF pe 8/16 biți Hald și OBS CLUT.
* **Interpolare 3D de înaltă precizie:** interpolare tetraedrică pentru dimensiuni personalizate ale grilelor (17³, 25³, 32³, 33³, 64³, 65³ sau 1:1).
* **Diagnosticare inteligentă LUT:** detectarea automată a tabelelor goale (identity), a granulației și zgomotului de film, a halourilor de accentuare a clarității și a neuniformității spațiale (vignetare și gradiente).
* **Previzualizare Înainte / După în timp real:** cortină interactivă, suport pentru spațiile de culoare sRGB și Display P3, 8 tabele de test procedurale și încărcarea fotografiilor proprii.
* **20 de limbi și documentație offline:** localizare completă a interfeței, a documentației integrate și a fișierelor README.
