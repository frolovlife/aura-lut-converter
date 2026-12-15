# Conversione in&nbsp;batch di&nbsp;LUT pronte all’uso

**Aura LUT Converter** consente di&nbsp;convertire in&nbsp;un&nbsp;unico passaggio decine o&nbsp;persino centinaia di&nbsp;tabelle colore da&nbsp;un&nbsp;formato all’altro e&nbsp;di&nbsp;modificarne la&nbsp;densità di&nbsp;griglia con&nbsp;elevata precisione.

## File supportati in&nbsp;ingresso

* **Carte raster:** **Hald CLUT** (Level&nbsp;4–16) e&nbsp;**OBS CLUT** nei formati **PNG** e&nbsp;**TIFF** (8&nbsp;o&nbsp;16&nbsp;bit).
* **3D&nbsp;LUT testuali:** **.CUBE**, **.3DL** e&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) di&nbsp;qualsiasi dimensione cubica.
* **1D&nbsp;LUT testuali:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (espanse automaticamente in&nbsp;un&nbsp;cubo 3D&nbsp;65³ completo).

## Come eseguire una conversione in&nbsp;batch

1. **Aggiungi i&nbsp;file alla coda.**
   Trascina i&nbsp;file desiderati (o&nbsp;l’intero contenuto di&nbsp;una cartella) nell’area dell’elenco del&nbsp;**Convertitore batch** oppure fai clic su&nbsp;**«Aggiungi file»**. I&nbsp;file duplicati vengono filtrati automaticamente.
2. **Filtra facoltativamente le&nbsp;immagini Hald in&nbsp;ingresso.**
   Se&nbsp;hai caricato una cartella con&nbsp;file misti e&nbsp;vuoi convertire solo le&nbsp;carte di&nbsp;un&nbsp;determinato livello (ad&nbsp;esempio solo **Level&nbsp;8**), seleziona la&nbsp;dimensione desiderata in&nbsp;**«Filtro Hald in&nbsp;ingresso»**. Questo filtro non influisce sui file **.CUBE**, **.3DL** e&nbsp;**.VLT**.
3. **Scegli uno o&nbsp;più formati di&nbsp;uscita.**
   Nel&nbsp;menu **«Formato LUT di&nbsp;uscita»**, seleziona i&nbsp;formati desiderati:
   * **.CUBE**&nbsp;— standard universale per&nbsp;montaggio e&nbsp;color grading.
   * **.3DL**&nbsp;— per&nbsp;sistemi classici di&nbsp;grading e&nbsp;alcuni LUT box.
   * **.VLT**&nbsp;— per&nbsp;fotocamere Panasonic VariCam e&nbsp;Lumix (griglia fissa 17³ e&nbsp;nomi fino a&nbsp;8&nbsp;caratteri).
   * **OBS CLUT**&nbsp;— file pronto `*_OBS.png` per&nbsp;il&nbsp;filtro «Applica LUT» in&nbsp;OBS Studio.
4. **Imposta la&nbsp;dimensione della griglia di&nbsp;uscita.**
   Per&nbsp;la&nbsp;stragrande maggioranza dei lavori scegli **33×33×33**. Se&nbsp;devi mantenere invariata la&nbsp;densità originale del&nbsp;cubo, scegli **Come l’origine (1:1)**.
5. **Avvia la&nbsp;conversione.**
   Fai clic su&nbsp;**«Converti e&nbsp;salva»** (oppure premi <kbd>Invio</kbd>). Se&nbsp;converti un&nbsp;solo file in&nbsp;un&nbsp;unico formato, verrà scaricato direttamente; se&nbsp;ci&nbsp;sono più file o&nbsp;formati, il&nbsp;programma creerà un&nbsp;**archivio ZIP** ordinato (suddiviso in&nbsp;sottocartelle se&nbsp;scegli più formati di&nbsp;uscita).

> [!NOTE]
> **Controllo qualità ed&nbsp;esclusione delle operazioni superflue:** al&nbsp;caricamento ogni LUT viene verificata automaticamente per&nbsp;individuare eventuali difetti (tabella vuota, rumore, nitidezza, vignettatura)&nbsp;— in&nbsp;caso di&nbsp;problemi apparirà un&nbsp;avviso nell’elenco. Inoltre il&nbsp;programma salta automaticamente le&nbsp;conversioni inutili se&nbsp;il&nbsp;file di&nbsp;origine ha&nbsp;già il&nbsp;formato e&nbsp;la&nbsp;dimensione di&nbsp;griglia selezionati.
