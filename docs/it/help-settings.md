# Impostazioni del programma

Guida dettagliata a tutte le sezioni del menu **Impostazioni**, alla scelta dello spazio colore di visualizzazione (**sRGB** / **Display P3**) e ai parametri avanzati di gestione della gamma tonale durante la conversione dei LUT.

## 1. Salvataggio dei parametri

Questa sezione gestisce quali impostazioni e dati di lavoro **Aura LUT Converter** memorizza nell’archivio locale del browser tra una sessione e l’altra:

* **Dimensione griglia (nel generatore)** — memorizza il livello **Hald CLUT** selezionato (Level 4–16 o OBS CLUT) nel generatore di riferimenti.
* **Formato LUT di uscita** — salva i formati di esportazione selezionati (**.CUBE**, **.3DL**, **.XMP**, ecc.).
* **Dimensione griglia di uscita** — memorizza la densità scelta per il cubo finale (17³–65³ o «1:1»).
* **Stato visualizzazione** — memorizza se il monitor visivo è attivo o disattivato, oltre alla modalità di visualizzazione scelta («Vista divisa», «Solo LUT» o «Originale»).
* **Foto caricate** — salva nel database del browser le foto personalizzate aggiunte (fino a 15 scatti), evitando di doverle ricaricare ogni volta che apri il programma.
* **Tabelle e foto attive** — salva lo stato di tutti gli interruttori singoli e generali nella galleria delle tabelle di calibrazione e delle foto personalizzate.
* **Tabella o foto di test corrente** — memorizza la specifica tabella o fotografia aperta nel monitor visivo alla chiusura della scheda.

> [!NOTE]
> Tutte le impostazioni e le foto salvate vengono conservate esclusivamente in locale nel tuo browser e non vengono mai inviate in rete. In modalità incognito (finestra privata), il browser cancella questi dati non appena la finestra viene chiusa.

## 2. Opzioni

Impostazioni generali di visualizzazione dell’interfaccia, resa cromatica del monitor visivo e salvataggio delle istantanee di confronto:

* **Mostra generatore Hald CLUT** — mostra o nasconde il modulo generatore di riferimenti nel pannello sinistro. Comodo da disattivare se lavori solo con LUT già pronti e desideri liberare più spazio per la coda dei file.
* **Display P3 invece di sRGB** — commuta la gamma cromatica del monitor visivo dallo standard **sRGB** all’esteso **Display P3** (opzione attiva solo se schermo e browser supportano l’ampio gamut P3).
* **Istantanea in PNG invece di JPG** — imposta il formato principale di salvataggio delle istantanee (per il pulsante sotto il monitor visivo e <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Per impostazione predefinita, le istantanee vengono salvate come leggeri **JPG**; attivando l’opzione, il **PNG** senza perdita diventa il formato principale, mentre <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> salva sempre nel formato alternativo.
* **Qualità JPG** — grado di compressione nel salvataggio delle istantanee di confronto in formato **JPG** (predefinito: 92 — equilibrio ottimale tra qualità e dimensione del file).

### sRGB o Display P3: perché non conviene attivare Display P3 senza necessità

A prima vista può sembrare che **Display P3** sia sempre preferibile se il monitor lo supporta. In pratica non è così: nella maggior parte degli scenari operativi è più corretto mantenere lo standard **sRGB**:

1. **La stragrande maggioranza dei LUT è creata per Rec.709 / sRGB.** I classici LUT creativi per video, streaming, social network e web sono progettati per lo spazio colore **sRGB** (e il molto simile **Rec.709**). Estendere forzatamente le loro coordinate nel triangolo più ampio **Display P3** rende i rossi, i verdi e gli arancioni saturi artificialmente eccessivi e fluo: gli spettatori su schermi normali vedranno un’immagine molto diversa dalla tua.
2. **Le tabelle di calibrazione integrate e la maggior parte delle foto hanno profilo sRGB.** Se visualizzi una normale immagine sRGB in modalità **Display P3**, i colori sullo schermo appariranno visivamente «gonfiati» nella saturazione e non vedrai il reale effetto del LUT in esame.
3. **Quando Display P3 serve davvero:** attiva questa modalità solo quando verifichi deliberatamente LUT per una pipeline wide-gamut (ad esempio montaggio in **Display P3** / **DCI-P3** per dispositivi Apple o proiezione cinematografica) utilizzando immagini di test wide-gamut adeguate.

## 3. Impostazioni avanzate

I parametri di questo blocco sono pensati per utenti esperti che lavorano con tabelle logaritmiche (Log), HDR o con intervalli non standard. Per impostazione predefinita tutti e tre gli interruttori sono spenti: è la modalità ottimale e più prevedibile per la maggior parte delle attività.

### Mantieni intervallo esteso

La maggior parte dei LUT 3D standard opera in un intervallo normalizzato del segnale da 0.0 (nero assoluto) a 1.0 (bianco di picco). Tuttavia, alcune tabelle nei formati **.CUBE** e **.CSP** utilizzano un intervallo di ingresso e uscita esteso (DOMAIN_MIN / DOMAIN_MAX) oltre 0.0–1.0 (ad esempio da -0.1 a 1.5 per preservare margine nelle ombre e nelle alte luci su materiale Log o HDR).

* **Quando disattivato (predefinito):** il LUT di uscita viene ricondotto all’intervallo standard 0.0–1.0, garantendo piena compatibilità con tutti gli editor video, fotocamere, monitor on-camera e formati che non supportano limiti di segnale personalizzati (come **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** e **OBS CLUT**).
* **Quando attivato:** durante l’esportazione nei formati a virgola mobile (**.CUBE** e **.CSP**), il convertitore conserva i limiti estesi originali DOMAIN_MIN / DOMAIN_MAX e i valori oltre 0.0–1.0 senza tagliare il margine nelle alte luci e nelle ombre.

> [!WARNING]
> Attiva la conservazione dell’intervallo esteso solo se sei certo che il tuo software di montaggio o la tua pipeline leggano correttamente DOMAIN_MIN / DOMAIN_MAX e i valori negativi o super-bianchi. Alcuni programmi e lettori ignorano l’intestazione di dominio non standard o causano alterazioni di contrasto e colore.

### Ginocchio morbido ai bordi dell’intervallo

Se un LUT sorgente contiene valori che superano l’intervallo standard 0.0–1.0, ma lo stai convertendo nell’intervallo standard (quando **Mantieni intervallo esteso** è disattivato o il formato di destinazione supporta solo 0.0–1.0), come gestire i picchi che escono da 0.0–1.0?

* **Quando disattivato (taglio netto / Hard Clip, predefinito):** tutti i valori inferiori a 0.0 e superiori a 1.0 vengono tagliati rigorosamente ai bordi dell’intervallo. All’interno del normale intervallo operativo 0.0–1.0 la matematica della curva resta intatta al 100%.
* **Quando attivato (ginocchio morbido / Soft Knee):** in prossimità dei limiti inferiore e superiore viene applicato un raccordo graduale di compressione (roll-off) che adagia dolcemente i picchi eccedenti dentro 0.0–1.0 senza tagli bruschi né gradini netti nelle ombre profonde e nelle alte luci.

> [!TIP]
> Se stai convertendo un LUT artistico Log-to-Rec.709 con riflessi molto luminosi in un normale **.CUBE** o **.VLT** per fotocamera e noti un taglio brusco nelle alte luci, prova ad attivare **Ginocchio morbido ai bordi dell’intervallo**. Per LUT tecnici e di misurazione tieni questo interruttore spento per non alterare la linearità vicino ai bordi.

### Escludi 1D Pre-LUT da .CSP

Il formato CineSpace (**.CSP**) consente di archiviare in un unico file non solo il cubo 3D, ma anche curve monodimensionali preliminari (1D Pre-LUT) applicate al segnale *prima* che entri nella tabella 3D (spesso usate per convertire da Log a lineare o gamma).

* **Quando disattivato (predefinito):** all’importazione di **.CSP**, il convertitore tiene conto delle curve 1D preliminari e le integra accuratamente insieme al cubo 3D principale affinché il LUT finale restituisca esattamente la stessa immagine di CineSpace.
* **Quando attivato:** le curve 1D preliminari vengono ignorate all’importazione di **.CSP**, estraendo solo il cubo 3D puro. È utile quando il 1D Pre-LUT in ingresso nel **.CSP** esegue una trasformazione di spazio colore (ad esempio Log-to-Lin) che gestisci già tramite un nodo separato o il Color Management del tuo editor.

## 4. Debug

Sezione di servizio nella colonna destra del menu Impostazioni per diagnosticare il funzionamento dei parser e la creazione dei file:

* **Registra parser di importazione** — annota in un registro interno informazioni tecniche dettagliate sul riconoscimento di intestazioni, griglia, profondità di bit e controllo qualità dei file caricati.
* **Registra esportazione e compilazione** — registra le fasi di interpolazione, trasformazione dell’intervallo, impacchettamento dei file e creazione dell’archivio finale.
* **Salva log (.log)** — scarica su disco il registro testuale di debug accumulato. Utile quando si ricerca la causa di un comportamento anomalo con un file raro o si apre una segnalazione (Issue) su GitHub.
