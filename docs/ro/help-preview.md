# Verificarea vizuală și selecția LUT

Modulul integrat **Monitor vizual** vă permite să evaluați efectul oricărui LUT adăugat în timp real chiar înainte de conversie — atât pe grile de calibrare profesionale, cât și pe propriile fotografii.

## Grile de calibrare și fotografii proprii

* **9 grile de calibrare integrate.** Alegeți din galeria panoului drept tabele specializate pentru diagnosticarea rapidă a expunerii, contrastului, balansului de alb, tonurilor pielii, uniformității gradienților și spațiilor de culoare. Treceți cursorul peste pictograma <span data-icon="tipInfo"></span> de lângă miniatură pentru a vedea exact ce trebuie urmărit.
* **Adăugarea propriilor fotografii.** Faceți clic pe butonul **«+ Foto»** din subsecțiunea **«Fotografiile mele»** a panoului drept sau trageți până la **15 imagini** direct în galerie. Fotografiile dvs. nu sunt trimise pe internet și sunt procesate pe **GPU (WebGL2)** în timp real. Opțional, le puteți salva între sesiuni în [setări](help-settings.md). Imaginile cu rezoluție peste **4K (3840 px)** sunt redimensionate la această limită la încărcare.
* **Alegerea gamei de culori pentru previzualizare.** În setări puteți comuta între **sRGB** și **Display P3** (dacă monitorul și browserul dvs. acceptă gamă extinsă de culori). Mai multe detalii despre lucrul cu ambele game găsiți pe pagina [setărilor programului](help-settings.md).

## Moduri de comparație

* **Activarea vizualizării și alegerea modului.** Implicit, monitorul vizual este oprit — porniți-l din comutatorul aflat în stânga jos a zonei de vizualizare și alegeți unul dintre cele trei moduri: **«Cortină»** (vizualizare divizată cu cortină glisantă), **«LUT»** (LUT pe întreaga zonă de vizualizare) sau **«Original»** (imaginea inițială pe întreaga zonă de vizualizare).
* **Intensitatea LUT (0–100%).** Glisorul de sub fereastra de vizualizare reglează fin puterea de acțiune a LUT-ului. Un dublu clic pe etichetă sau pe valoarea procentuală readuce intensitatea la 100%.
* **Captură comparativă rapidă.** Faceți clic pe butonul **«Salvează captura»** de sub fereastra de vizualizare pentru a salva cadrul comparativ curent în **JPG** sau **PNG**.
* **Scurtături de tastatură.** Pentru parcurgerea rapidă a LUT-urilor, comutarea grilelor și fotografiilor, schimbarea modurilor de vizualizare și salvarea capturilor sunt prevăzute combinații de taste. Puteți consulta ghidul complet la punctul **Scurtături de tastatură** din meniul principal.

> [!TIP]
> **Economisirea resurselor pe PC-uri mai slabe:** dacă lucrați pe un computer mai lent sau pur și simplu parcurgeți și sortați o coadă mare de fișiere fără a avea nevoie să îl priviți pe fiecare, opriți vizualizarea și porniți-o doar atunci când doriți să vedeți efectul unui anumit LUT din listă. Aceasta elimină solicitarea cauzată de redesenarea frecventă a fotografiilor 4K și de încărcarea de pe disc a tabelelor voluminoase (**Hald CLUT Level 12/16**, **.CUBE 256³**), a căror deschidere estompează previzualizarea timp de 1–2 secunde cu un indicator central de așteptare.