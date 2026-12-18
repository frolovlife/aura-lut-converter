# Istoricul versiunilor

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
