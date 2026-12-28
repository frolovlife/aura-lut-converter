# Conversione LUT

**Aura LUT Converter** consente di convertire in un solo passaggio decine o persino centinaia di tabelle colore da un formato all’altro e di modificarne la densità della griglia con elevata precisione.

## File supportati

* **Tabelle raster:** **Hald CLUT** (Level 4–16) e **OBS CLUT** nei formati **PNG** e **TIFF** (8 o 16 bit).
* **LUT 3D testuali e XML:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** e LUT 3D incorporate nei profili **.XMP** (Adobe Lightroom / Camera Raw).
* **Profili colore e pacchetti di stili:** **.ICC** / **.ICM** e pacchetti di stili Capture One **.COSTYLEPACK**.
* **LUT 1D testuali:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (espanse direttamente nella dimensione di griglia 3D di uscita selezionata durante l’esportazione, oppure in **65³** in modalità **«Come l’originale (1:1)»**).
* **Cartelle e archivi:** intere cartelle tramite trascinamento e archivi **ZIP** con estrazione automatica di tutte le tabelle supportate.

## Come eseguire la conversione

1. **Aggiungi i file alla coda.**
   Trascina i file desiderati, un’intera cartella o un archivio **ZIP** nell’area di importazione del modulo **Convertitore** oppure fai clic su di essa per selezionarli manualmente. I file duplicati vengono scartati automaticamente.
2. **Scegli uno o più formati di uscita.**
   Nel menu **Formato LUT di uscita**, seleziona i formati desiderati:
   * **.CUBE** — standard universale per montaggio e color grading.
   * **.3DL** — per sistemi classici di grading e LUT box professionali.
   * **.CSP** — formato CineSpace con precisione a virgola mobile a 32 bit.
   * **.VLT** — per fotocamere Panasonic VariCam e Lumix (griglia fissa 17³ e nomi fino a 8 caratteri).
   * **.XMP** — profilo creativo per Adobe Lightroom e Camera Raw.
   * **.ICC** — profilo colore dispositivo.
   * **.COSTYLEPACK** — pacchetto di stile pronto per Capture One.
   * **OBS CLUT** — file *_OBS.png pronto per il filtro «Applica LUT» in OBS Studio.
3. **Imposta la dimensione della griglia di uscita.**
   Per la stragrande maggioranza delle attività scegli **33×33×33**. Se desideri mantenere invariata la densità originale del cubo, seleziona **Come la sorgente (1:1)**.
4. **Avvia la conversione.**
   Fai clic su **«Converti»** (oppure premi <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Se viene convertito un singolo file in un solo formato, il programma proporrà di salvarlo direttamente; se i file o i formati sono più di uno, creerà un **archivio ZIP** strutturato (suddiviso in sottocartelle quando si scelgono più formati di uscita).

> [!NOTE]
> **Controllo qualità e salto delle operazioni superflue:** al caricamento, ogni LUT viene analizzato automaticamente per rilevare eventuali difetti (tabella vuota, rumore, nitidezza, discontinuità delle curve, vignettatura) — in caso di problemi compare un avviso nell’elenco. Inoltre, il programma salta automaticamente le conversioni inutili se il file sorgente ha già il formato e la dimensione griglia selezionati.
