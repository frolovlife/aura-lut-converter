# Avvio rapido e panoramica dell’interfaccia

## Avvio rapido

Se hai semplicemente bisogno di convertire uno o più LUT senza impostazioni aggiuntive:

1. **Aggiungi i file** — trascina i LUT desiderati (o un’intera cartella / archivio ZIP) direttamente nell’area di importazione nel pannello sinistro oppure fai clic su di essa per selezionarli manualmente.
2. **Scegli il formato di uscita** — seleziona nell’elenco il formato desiderato (ad esempio **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** o **OBS CLUT**).
3. **Fai clic su «Converti»** — il programma controllerà i LUT per eventuali errori, eseguirà il calcolo in base alla griglia selezionata e proporrà di salvare il file pronto o un archivio ZIP strutturato.

Se invece desideri creare un tuo LUT da zero, regolare con precisione i parametri di conversione o selezionare visivamente i migliori LUT su tabelle di calibrazione e sulle tue foto, di seguito trovi una panoramica di tutti i moduli del programma.

---

## Panoramica dei moduli del programma

La finestra di **Aura LUT Converter** è suddivisa in una barra superiore con il menu principale e tre pannelli con quattro moduli operativi che coprono l’intero flusso di lavoro sul colore.

### 1. Menu principale

* **Scorciatoie da tastiera** — guida rapida completa alle combinazioni di tasti per il tuo sistema operativo.
* **Impostazioni** — scelta dello spazio colore di visualizzazione (**sRGB** / **Display P3**), gestione della visibilità dei moduli, comportamento di coda e notifiche, formato e qualità degli screenshot, salvataggio delle impostazioni e delle foto caricate tra una sessione e l’altra e opzioni di diagnostica LUT.
* **Guida** — guide passo passo, promemoria per gli editor fotografici, specifiche tecniche e domande frequenti con relative risposte.
* **Informazioni** — breve descrizione delle funzionalità, cronologia delle versioni e informazioni sull’autore.
* **Lingua** — cambio istantaneo della lingua dell’interfaccia e della documentazione (20 lingue).

### 2. Generatore Identity Hald CLUT

Questo modulo nella parte superiore del pannello sinistro (disattivabile nelle [impostazioni](help-settings.md)) crea una tabella neutra di riferimento senza correzione colore (**PNG** a 16 bit senza perdita) per catturare l’elaborazione cromatica da qualsiasi editor:

* **Level 4–16** — genera un **Hald CLUT** quadrato equivalente a una griglia 3D da **16³** a **256³**.
* **OBS CLUT (64³)** — crea un **Hald CLUT** a tasselli (8×8 tasselli, 512×512 px) per OBS Studio e XSplit.

### 3. Convertitore

Il modulo principale nel pannello sinistro per decodificare, verificare e ricampionare i file tramite interpolazione 3D tetraedrica:

* **Area di importazione e coda file** — accetta singoli file, intere cartelle e archivi ZIP tramite drag & drop o tramite esplora file, scartando automaticamente i duplicati. Include strumenti di selezione multipla, inversione, ordinamento e pulizia, controlla ogni LUT e segnala file vuoti (identity), rumore, nitidezza, discontinuità delle curve o vignettatura.
* **Formato LUT di uscita** — formato di esportazione. Puoi selezionare più formati contemporaneamente: il programma organizzerà i risultati in sottocartelle all’interno di un unico archivio ZIP.
* **Dimensione griglia di uscita** — imposta la densità del cubo 3D finale («1:1» mantiene la densità originale, per **.VLT** è fissata a **17³**, per **OBS CLUT** a **64³**).

### 4. Monitor visivo

Modulo interattivo nel pannello centrale per il controllo visivo immediato del LUT selezionato nella coda:

* **Finestra di visualizzazione** — disattivata per impostazione predefinita; una volta attivata, funziona in tre modalità: **«Tendina»** (vista divisa con tendina), **«LUT»** e **«Originale»**.
* **Controlli vista** — attivazione e disattivazione della visualizzazione e selettore delle modalità.
* **Intensità LUT (0–100%)** — regola in modo fluido l’intensità di applicazione del LUT. Un doppio clic sull’etichetta o sul valore percentuale riporta il cursore al 100%.
* **Navigazione galleria e istantanea** — pulsanti «Indietro» e «Avanti» per scorrere le tabelle di calibrazione e le foto della galleria, oltre a un pulsante per salvare rapidamente un’istantanea di confronto.

### 5. Galleria tabelle di calibrazione e foto

Modulo nel pannello destro per scegliere l’immagine su cui verificare il comportamento del LUT:

* **Tabelle di calibrazione** — 9 tabelle integrate per valutare incarnati, uniformità dei gradienti e taglio nelle alte luci e nelle ombre, corredate da dettagliati suggerimenti per ciascuna tabella.
* **Foto personalizzate** — possibilità di caricare fino a 15 scatti personali per testare i LUT su immagini reali e, se necessario, conservarli tra una sessione e l’altra.

Ogni miniatura nella galleria dispone di un proprio interruttore che ne gestisce la partecipazione allo scorrimento sequenziale. Quando l’interruttore è attivo, la tabella o la foto viene inclusa durante lo scorrimento con i tasti freccia <kbd>←</kbd> / <kbd>→</kbd> della tastiera e i pulsanti «Indietro» / «Avanti» sotto la finestra di visualizzazione.

Disattivando le miniature superflue non le si elimina dalla galleria, ma vengono saltate durante lo scorrimento: in questo modo puoi raccogliere un breve set di lavoro composto da due o tre scatti o tabelle adatti e passare rapidamente solo tra quelli.

Inoltre, nelle intestazioni delle sottosezioni «Tabelle» e «Le mie foto» sono presenti interruttori generali che consentono di disattivare con un solo clic tutte le tabelle o tutte le foto caricate (a condizione che nella sottosezione adiacente rimanga almeno un elemento attivo) e di riattivare insieme tutte le tabelle o le foto che erano attive prima dello spegnimento generale.
<br>

> [!NOTE]
> Passa il cursore sulle icone <span data-icon="tipInfo"></span> e <span data-icon="tipHelp"></span> accanto agli elementi dell’interfaccia per visualizzare suggerimenti dettagliati sul loro funzionamento.
