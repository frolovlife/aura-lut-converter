# Setările programului

Ghid detaliat pentru toate secțiunile meniului **Setări**, regulile de alegere a spațiului de culoare pentru vizualizare (**sRGB** / **Display P3**) și parametrii avansați de prelucrare a intervalului tonal la conversia LUT.

## 1. Salvarea parametrilor

Această secțiune controlează ce setări și date de lucru memorează **Aura LUT Converter** în stocarea locală a browserului dvs. între sesiuni:

* **Dimensiunea grilei (în generator)** — memorează nivelul **Hald CLUT** selectat (Level 4–16 sau OBS CLUT) în generatorul de referințe.
* **Format LUT de ieșire** — salvează formatele de export bifate (**.CUBE**, **.3DL**, **.XMP** etc.).
* **Dimensiunea grilei de ieșire** — memorează densitatea aleasă pentru cubul final (17³–65³ sau «1:1»).
* **Starea vizualizării** — memorează dacă monitorul vizual este pornit sau oprit, precum și modul de afișare ales («Vizualizare divizată», «Doar LUT» sau «Original»).
* **Fotografii încărcate** — salvează în baza de date a browserului fotografiile proprii adăugate (până la 15 cadre), pentru a nu le încărca din nou la fiecare deschidere a programului.
* **Grile și fotografii active** — salvează starea tuturor comutatoarelor individuale și generale din galeria grilelor de calibrare și a fotografiilor personale.
* **Grila sau fotografia de test curentă** — memorează grila sau fotografia exactă care era deschisă în monitorul vizual la închiderea filei.

> [!NOTE]
> Toate setările și fotografiile salvate sunt stocate exclusiv local în browserul dvs. și nu sunt trimise niciodată în rețea. În modul incognito (fereastră privată), browserul șterge aceste date imediat după închiderea ferestrei.

## 2. Opțiuni

Setări generale pentru afișarea interfeței, redarea culorilor pe monitorul vizual și salvarea capturilor comparative:

* **Afișează generatorul Hald CLUT** — afișează sau ascunde modulul generatorului de referințe din panoul stâng. Este util să îl dezactivați dacă lucrați doar cu LUT-uri gata făcute și doriți să eliberați mai mult spațiu pentru coada de fișiere.
* **Display P3 în loc de sRGB** — comută gama de culoare a monitorului vizual de la **sRGB** standard la **Display P3** extins (opțiunea este activă doar dacă ecranul și browserul dvs. acceptă gama largă P3).
* **Captură în PNG în loc de JPG** — stabilește formatul principal de salvare a capturii (pentru butonul de sub monitorul vizual și tastele <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Implicit, capturile sunt salvate în format ușor **JPG**. Când opțiunea este activată, formatul principal devine **PNG** fără pierderi, iar combinația <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> salvează întotdeauna în formatul alternativ.
* **Calitate JPG** — gradul de compresie la salvarea capturilor comparative în format **JPG** (implicit: 92 — echilibrul optim între calitate și dimensiunea fișierului).

### sRGB sau Display P3: de ce nu merită să activați Display P3 fără necesitate

La prima vedere pare că modul **Display P3** este întotdeauna mai bun, odată ce monitorul îl acceptă. În practică nu este așa — în majoritatea scenariilor de lucru este mai corect să păstrați standardul **sRGB**:

1. **Marea majoritate a LUT-urilor este creată pentru Rec.709 / sRGB.** LUT-urile creative clasice pentru video, streaming, rețele sociale și publicare web sunt concepute pentru gama de culoare **sRGB** (și **Rec.709**, foarte apropiată). Dacă le întindeți forțat coordonatele în triunghiul mai larg **Display P3**, nuanțele saturate de roșu, verde și portocaliu vor deveni artificial suprasaturate și stridente — spectatorii pe ecrane obișnuite vor vedea o imagine complet diferită de a dvs.
2. **Grilele de calibrare integrate și majoritatea fotografiilor au profil sRGB.** Dacă vizualizați o imagine sRGB obișnuită în modul **Display P3**, culorile pe ecran se vor «umfla» vizual ca saturație și nu veți vedea efectul real al LUT-ului analizat.
3. **Când este cu adevărat necesar Display P3:** activați acest mod doar atunci când verificați intenționat LUT-uri pentru un flux cu gamă largă (de exemplu, montaj în **Display P3** / **DCI-P3** pentru dispozitive Apple sau proiecție cinematografică) și folosiți imagini de test cu gamă largă corespunzătoare.

## 3. Setări avansate

Parametrii din acest bloc sunt destinați utilizatorilor experimentați care lucrează cu tabele logaritmice (Log), HDR sau neobișnuite. Implicit, toate cele trei comutatoare sunt oprite — acesta este modul optim și cel mai previzibil pentru majoritatea sarcinilor.

### Păstrează intervalul extins

Majoritatea LUT-urilor 3D standard funcționează în intervalul normalizat al semnalului de la 0.0 (negru absolut) la 1.0 (alb de vârf). Totuși, unele tabele în formatele **.CUBE** și **.CSP** folosesc un interval extins de intrare și ieșire (DOMAIN_MIN / DOMAIN_MAX), depășind limitele 0.0–1.0 (de exemplu, de la -0.1 la 1.5 pentru rezervă în umbre și zone luminoase la material Log sau HDR).

* **Când este oprit (implicit):** LUT-ul de ieșire este adus la intervalul standard 0.0–1.0, ceea ce garantează compatibilitate deplină cu toate editoarele video, camerele, monitoarele de cameră și formatele care nu acceptă limite neobișnuite ale semnalului (precum **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** și **OBS CLUT**).
* **Când este pornit:** la exportul în formate cu virgulă mobilă (**.CUBE** și **.CSP**), convertorul păstrează limitele extinse inițiale DOMAIN_MIN / DOMAIN_MAX și valorile din afara 0.0–1.0, fără a tăia rezerva din zonele luminoase și umbre.

> [!WARNING]
> Activați păstrarea intervalului extins doar dacă știți sigur că programul dvs. de montaj sau fluxul de lucru citește corect DOMAIN_MIN / DOMAIN_MAX și valorile negative / supra-luminoase. Unele programe și playere ignoră antetul de domeniu neobișnuit sau produc deplasări de contrast și culoare.

### Genunchi moale la limitele intervalului

Dacă LUT-ul sursă conține valori care depășesc intervalul standard 0.0–1.0, dar îl convertiți în intervalul standard (când opțiunea **Păstrează intervalul extins** este oprită sau formatul țintă acceptă doar 0.0–1.0), ce se întâmplă cu vârfurile care nu încap în 0.0–1.0?

* **Când este oprit (tăiere dură / Hard Clip, implicit):** toate valorile sub 0.0 și peste 1.0 sunt tăiate strict la limitele intervalului. În interiorul intervalului de lucru 0.0–1.0, matematica curbei rămâne 100% neatinsă.
* **Când este pornit (genunchi moale / Soft Knee):** în apropierea limitelor inferioară și superioară se aplică o rotunjire lină de compresie (roll-off), care așază delicat vârfurile excedentare în 0.0–1.0 fără tăiere bruscă și trepte dure în umbrele adânci și zonele luminoase.

> [!TIP]
> Dacă convertiți un LUT artistic Log-to-Rec.709 cu reflexii foarte luminoase într-un **.CUBE** sau **.VLT** obișnuit pentru cameră și observați o «treaptă» bruscă de tăiere în zonele luminoase, încercați să activați **Genunchi moale la limitele intervalului**. Pentru LUT-urile tehnice și de măsurare păstrați acest comutator oprit, pentru a nu afecta liniaritatea la marginile intervalului.

### Exclude 1D Pre-LUT din .CSP

Formatul CineSpace (**.CSP**) permite stocarea într-un singur fișier nu doar a cubului 3D propriu-zis, ci și a curbelor unidimensionale preliminare (1D Pre-LUT), aplicate semnalului *înainte* de a ajunge în tabelul 3D (folosite adesea pentru conversia din Log în liniar sau gamma).

* **Când este oprit (implicit):** la importul **.CSP**, convertorul ține cont de curbele 1D preliminare și le integrează atent împreună cu cubul 3D principal, astfel încât LUT-ul final să ofere exact aceeași imagine ca în CineSpace.
* **Când este pornit:** curbele 1D preliminare sunt ignorate la importul **.CSP**, iar din fișier se extrage doar cubul 3D pur. Acest lucru este util atunci când 1D Pre-LUT de intrare din **.CSP** realizează o conversie de spațiu de culoare (de exemplu, Log-to-Lin) pe care o faceți deja printr-un nod separat sau prin setarea Color Management din editorul dvs.

## 4. Depanare

Secțiune de serviciu în coloana din dreapta a meniului Setări pentru diagnosticarea parserelor și a asamblării fișierelor:

* **Jurnalizarea parserelor de import** — înregistrează într-un jurnal intern informații tehnice detaliate despre recunoașterea anteturilor, grilei, adâncimii de biți și verificarea calității fișierelor încărcate.
* **Jurnalizarea exportului și asamblării** — consemnează etapele de interpolare, transformare a intervalului, împachetare a fișierelor și generare a arhivei finale.
* **Salvează jurnalul (.log)** — descarcă pe disc jurnalul text de depanare acumulat. Este util la căutarea cauzei comportamentului neobișnuit al unui fișier rar sau la raportarea unei erori (Issue) a programului pe GitHub.
