# Verifica visiva e selezione dei LUT

Il modulo integrato **Monitor visivo** consente di valutare in tempo reale l’effetto di qualsiasi LUT aggiunto prima della conversione, sia su tabelle di calibrazione professionali sia sulle tue fotografie.

## Tabelle di calibrazione e foto personali

* **9 tabelle di calibrazione integrate.** Scegli nella galleria del pannello destro tabelle specializzate per diagnosticare rapidamente esposizione, contrasto, bilanciamento del bianco, incarnati, uniformità dei gradienti e spazi colore. Passa il cursore sull’icona <span data-icon="tipInfo"></span> accanto a una miniatura per vedere su cosa concentrarti.
* **Aggiunta delle tue foto.** Fai clic sul pulsante **«+ Foto»** nella sottosezione **«Le mie foto»** del pannello destro oppure trascina fino a **15 immagini** direttamente nella galleria. Le tue foto non vengono mai caricate online e vengono elaborate sulla **GPU (WebGL2)** in tempo reale. Se lo desideri, puoi salvarle tra una sessione e l’altra nelle [impostazioni](help-settings.md). Le immagini superiori a **4K (3840 px)** vengono ridimensionate automaticamente a questo limite al caricamento.
* **Scelta dello spazio colore di anteprima.** Nelle impostazioni puoi passare tra **sRGB** e **Display P3** (se il monitor e il browser supportano l’ampia gamma cromatica). Per maggiori dettagli sull’uso di entrambi gli spazi colore, consulta la pagina delle [impostazioni del programma](help-settings.md).

## Modalità di confronto

* **Attivazione della vista e scelta della modalità.** Per impostazione predefinita il monitor visivo è disattivato — attivalo con l’interruttore in basso a sinistra nell’area di visualizzazione e scegli una delle tre modalità: **«Tendina»** (vista divisa con tendina scorrevole), **«LUT»** (LUT sull’intera area di visualizzazione) oppure **«Originale»** (immagine originale sull’intera area di visualizzazione).
* **Intensità LUT (0–100%).** Il cursore sotto la finestra di visualizzazione regola in modo fluido l’intensità di applicazione del LUT. Un doppio clic sull’etichetta o sul valore percentuale riporta l’intensità al 100%.
* **Istantanea di confronto rapida.** Fai clic sul pulsante **«Salva istantanea»** sotto la finestra di visualizzazione per salvare il fotogramma di confronto corrente in **JPG** o **PNG**.
* **Scorciatoie da tastiera.** Sono disponibili combinazioni di tasti per scorrere rapidamente i LUT, cambiare tabelle e foto, alternare le modalità di visualizzazione e salvare istantanee. Puoi consultare la guida completa nella voce **Scorciatoie da tastiera** del menu principale.

> [!TIP]
> **Risparmio di risorse su PC poco potenti:** se lavori su un computer lento o stai semplicemente scorrendo e ordinando una lunga coda di file senza doverli visualizzare tutti, disattiva la visualizzazione e riattivala solo quando vuoi verificare l’effetto di un LUT specifico. Ciò elimina il carico dovuto al ridisegno frequente di foto 4K e al caricamento da disco di tabelle pesanti (**Hald CLUT Level 12/16**, **.CUBE 256³**), la cui apertura attenua l’anteprima per 1–2 secondi con un indicatore di attesa al centro.