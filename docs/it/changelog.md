# Cronologia delle versioni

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
