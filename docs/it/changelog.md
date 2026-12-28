# Cronologia delle versioni

## v2.1

### Novità
* **Pipeline di elaborazione in streaming a basso consumo di memoria.** Le LUT 1D non vengono più espanse in pesanti array 3D durante l’importazione: in memoria resta solo la curva 1D originale, renderizzata direttamente su GPU nel monitor e convertita in griglia 3D un file alla volta durante l’esportazione. Le tabelle 3D pesanti (oltre 65³, inclusi Hald CLUT Level 12/16 e .CUBE 256³) liberano la RAM subito dopo la verifica all’importazione e vengono caricate su richiesta (con cache per gli ultimi 2 file e micro-ritardo durante lo scorrimento rapido da tastiera). La modalità streaming rallenta leggermente la conversione e l’apertura dei file pesanti nel monitor, ma risparmia drasticamente RAM, consentendo di tenere in coda centinaia di tabelle grandi senza penalizzare DaVinci Resolve, Photoshop o altri software impegnativi.
* **Indicatore di caricamento per LUT pesanti nel monitor.** All’apertura di tabelle di grandi dimensioni, l’area di anteprima (inclusi divisore e maniglia) si attenua delicatamente con un indicatore di attesa centrale, mentre il pulsante e le scorciatoie per gli screenshot vengono temporaneamente bloccati fino al completamento del fotogramma.

* **Avviso durante l’importazione di archivi ZIP di grandi dimensioni.** Quando si tenta di caricare un archivio superiore a 200&nbsp;MB, il programma avvisa in anticipo del rischio di esaurire la memoria allocata al browser durante l’estrazione e chiede conferma prima dell’apertura.
### Modifiche
* **Rendering completamente su GPU nel monitor.** L’accelerazione hardware WebGL2 copre ora non solo il motore principale di anteprima, ma anche l’intero generatore procedurale di carte di calibrazione.
* **Supporto adattivo per immagini 4K e display HiDPI.** Il limite di risoluzione delle foto utente nel monitor è stato aumentato a 3840 px (4K) e la risoluzione delle carte di test si adatta automaticamente alla densità di pixel dello schermo.

### Correzioni
* **Importazione .CMS (FilmLight Nucoda).** Risolto un errore nel riconoscimento dell’intestazione che faceva rifiutare file .cms validi come non supportati.
* **Falsi avvisi sulle LUT 1D.** Calibrato il rilevatore di discontinuità per curve 1D logaritmiche e cinematografiche con salita iniziale ripida.
* **Rifinitura dell’interfaccia.** Le righe dei file in coda ora si estendono simmetricamente in assenza della barra di scorrimento e si adattano con precisione quando compare.

## v2.0

Importante aggiornamento architetturale: **Aura LUT Converter** si trasforma da semplice utility a strumento da studio completo per la gestione del colore, l’analisi delle tabelle e il controllo visivo.

* **Interfaccia da studio a tre pannelli.** Lo spazio di lavoro è riorganizzato secondo la logica dei sistemi di color grading: generatore di tabelle di riferimento e convertitore a sinistra, grande monitor visivo al centro, galleria di tabelle di test e foto a destra.
* **Nuovi formati, profili colore e archivi.** Aggiunti importazione ed esportazione in **.CSP** (con supporto delle curve 1D Pre-LUT), **profili XMP** per Adobe Lightroom e Camera Raw, profili colore **.ICC** / **.ICM** e pacchetti **.COSTYLEPACK** per Capture One, oltre all’estrazione automatica degli **archivi ZIP** durante l’importazione.
* **Supporto esteso per LUT 1D.** Implementata l’importazione di tabelle 1D professionali da studio: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planare e interlacciato), **Truelight Cube**, **Digital Vision Nucoda**, oltre a **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** e **.TXT**.
* **Gestione flessibile della gamma dinamica.** Aggiunti mantenimento della gamma HDR estesa senza clipping (per **.CUBE** e **.CSP**), compressione morbida ai limiti della gamma (*Soft Knee*) e possibilità di escludere le curve 1D in ingresso durante l’importazione di **.CSP**.
* **Motore GPU hardware per il monitor visivo.** Il rendering dell’anteprima è interamente basato su **WebGL2** con texture 3D hardware e calcoli in virgola mobile, velocizzando notevolmente il lavoro ad alte risoluzioni e con griglie dense.
* **Nuove funzioni di anteprima.** Aggiunta una tabella di test per colori neon e ad alta saturazione e salvataggio configurabile delle istantanee in **JPG / PNG** con regolazione della qualità.
* **Maggiore precisione diagnostica.** Perfezionati gli algoritmi di analisi delle LUT per individuare difetti e anomalie con maggiore accuratezza.
* **Menu impostazioni unificato.** Tutti i parametri di funzionamento, spazio colore, istantanee, elaborazione matematica e log di debug sono raccolti in un unico punto nel menu principale con salvataggio flessibile delle opzioni.
* **Coda file più funzionale.** Aggiunti riordino tramite trascinamento, selezione multipla flessibile e telemetria di stato rinnovata.
* **Controllo da tastiera potenziato.** Scorciatoie ampiamente arricchite per navigare nella coda e nella galleria, cambiare modalità del monitor, salvare istantanee e scorrere la documentazione.
* **Documentazione rinnovata.** La guida integrata è stata profondamente rivista, ampliata e allineata alla nuova architettura in tutte le 20 lingue.
* **Identità visiva e logo aggiornati.** Il logo è stato ripensato secondo i principi del minimalismo e del funzionalismo puro, in cui la forma segue rigorosamente la funzione: un cubo essenziale con frecce direzionali esprime al meglio la conversione LUT e la trasformazione del colore.

## v1.2

### Novità
* Aggiunto un cursore fluido per l’intensità LUT (0%–100%) nel pannello di anteprima con accelerazione hardware e ripristino al 100% con doppio clic sull’etichetta o sulla percentuale.
* Aggiunto il pulsante **Rimuovi difettosi** nell’intestazione della coda per rimuovere con un clic i file con errori, gli elementi ignorati e gli avvisi diagnostici.
* Aggiunte nuove scorciatoie da tastiera per la selezione nella coda dei file: seleziona tutto, deseleziona tutto, inverti selezione, attiva/disattiva l’elemento corrente e attiva/disattiva spostandosi su/giù (tutte le scorciatoie sono elencate nella guida rapida).
* Aggiunta la guida breve **Panoramica dell’interfaccia e dei moduli** nella sezione **Guida** in tutte e 20 le lingue.
* Aggiunta una notifica automatica al rilascio di una nuova versione con accesso rapido alla cronologia delle versioni.

### Modifiche
* Il numero di versione corrente viene ora visualizzato accanto al titolo principale nell’intestazione.
* Il numero di versione utilizzato per creare i file viene incorporato nei commenti di intestazione dei file .CUBE e .3DL esportati. Questo aiuta a diagnosticare più rapidamente eventuali problemi di conversione.
* Riprogettata la guida rapida **Scorciatoie** in un layout modulare a due colonne con icone delle azioni del mouse e simboli dei tasti macOS.
* Spostata l’attivazione/disattivazione dell’anteprima su <kbd>0</kbd> e aggiunto <kbd>\</kbd> come scorciatoia alternativa per la modalità vista divisa.
* Migliorati il layout e lo sfondo della finestra di conferma eliminazione.
* Eseguito il refactoring della gestione della coda dei file, della finestra di conferma e del rendering dell’anteprima in moduli puliti e indipendenti con aggiornamento istantaneo della selezione.

### Correzioni
* Le scorciatoie per le modalità di visualizzazione dell’anteprima (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) ora funzionano in modo affidabile sulla tastiera principale con qualsiasi layout.
* Corretto l’ancoraggio della selezione dell’intervallo quando si utilizza <kbd>Shift</kbd> + Clic nella coda dei file.
* Uniformate le dimensioni delle icone di informazione e aiuto nell’interfaccia e nella documentazione.

## v1.1

### Novità
* Consente di selezionare file non validi o non LUT nella coda (tramite clic o navigazione da tastiera) per rimuoverli rapidamente con <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Consente di selezionare più file nella coda tramite <kbd>Ins</kbd>, mouse e tasti modificatori con un contatore della selezione e una finestra di conferma personalizzata (tutte le scorciatoie sono elencate nella guida rapida).
* Mostra un badge di errore centrato sull’area di anteprima quando viene selezionato un file non valido.
* Aggiunti pulsanti di cambio rapido della modalità di visualizzazione (Vista divisa, Con LUT, Senza LUT) accanto al selettore delle tabelle di test.

### Modifiche
* Sostituito MPLUSRounded1c con il font variabile Noto Sans JP e uniformata la denominazione dei font CJK negli stili della documentazione.
* Abbreviati i messaggi di convalida dei file e gli errori di formato in tutte e 20 le lingue.
* Riassegnati <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> ed <kbd>End</kbd> alla navigazione della coda e spostate le modalità di anteprima su <kbd>/</kbd>, <kbd>+</kbd> e <kbd>-</kbd>.
* Ridisegnate le illustrazioni mascotte dell’area di anteprima.
* Riordinati i badge di intestazione nei file README.

### Correzioni
* Evitato che i messaggi di errore lunghi andassero a capo su due righe sovrapponendosi alle icone nella coda dei file.
* Allineato il rientro sinistro di elenchi numerati, puntati ed elenchi attività all’interno dei blocchi espandibili nella documentazione.
* Reso fluido lo scorrimento della coda dei file senza tagliare il bordo dell’elemento attivo durante la navigazione da tastiera.

## v1.0

Prima versione pubblica di **Aura LUT Converter** — un’applicazione web autonoma e senza dipendenze esterne per generare, convertire, ispezionare e visualizzare in anteprima LUT 3D e 1D localmente nel browser.

### Caratteristiche principali
* **Generatore di riferimenti:** modelli PNG a 16 bit senza perdita Hald CLUT (livelli 4–16) e OBS CLUT (layout a tasselli 8×8).
* **Importazione ed esportazione multiformato:** supporto completo per .CUBE, .3DL (con tabella shaper a 10 bit), .VLT (Panasonic VariCam / Lumix con nomi file automatici 8.3), LUT 1D (.1DLUT, .1DL, .ILUT, .LUT) e immagini PNG / TIFF a 8/16 bit Hald e OBS CLUT.
* **Interpolazione 3D ad alta precisione:** interpolazione tetraedrica su dimensioni di griglia personalizzate (17³, 25³, 32³, 33³, 64³, 65³ o 1:1).
* **Diagnostica intelligente delle LUT:** rilevamento automatico di tabelle neutre (identity), grana/rumore, aloni di nitidezza e disomogeneità spaziali (vignettatura/gradienti).
* **Anteprima Prima / Dopo in tempo reale:** tendina interattiva, supporto sRGB / Display P3, 8 tabelle di test procedurali e caricamento di foto personalizzate.
* **20 lingue e documentazione offline:** localizzazione completa dell’interfaccia, della documentazione integrata e dei file README.
