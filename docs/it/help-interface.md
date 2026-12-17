# Panoramica dell’interfaccia e dei moduli

La finestra di **Aura LUT Converter** è suddivisa in una barra superiore con il menu principale e tre moduli operativi che coprono l’intero flusso: dalla generazione del modello Identity Hald CLUT alla conversione in batch e al controllo visivo.

## 1. Menu principale

* **Gamut colore (`sRGB` / `Display P3`)** — cambia il profilo colore dell’area di anteprima (`Display P3` è attivo su monitor e browser che supportano l’ampio gamut).
* **Scorciatoie** — apre un promemoria con scorciatoie da tastiera e azioni del mouse per coda, anteprima e documentazione.
* **Guida** — guide passo-passo, schede per editor fotografici, riferimento dei formati e FAQ.
* **Informazioni** — capacità del programma, elenco completo delle funzionalità e informazioni sulla versione.
* **Lingua** — cambio istantaneo dell’interfaccia e dell’intera documentazione tra 20 lingue.

## 2. Generatore Identity Hald CLUT

Il modulo in alto a sinistra crea una tabella neutra di riferimento senza correzione colore (PNG a 16 bit senza perdita) per catturare il grading da qualsiasi editor:

* **Level 4–16** — genera una Hald CLUT quadrata equivalente a una griglia 3D da **16³** a **256³** (il miglior compromesso tra velocità e precisione è **Level 8**, **64³**).
* **OBS CLUT (64³)** — crea una tabella quadrata **512×512 px** con struttura a tasselli pronta per il filtro **Applica LUT** in OBS Studio.

## 3. Convertitore LUT in batch

Il modulo principale nella colonna di sinistra per decodificare, verificare e convertire file tramite interpolazione tetraedrica:

* **Filtro dimensione in ingresso** — esclude le Hald CLUT raster di dimensioni indesiderate prima della conversione (`Auto` consente di convertire tutte le dimensioni supportate).
* **Formati di uscita** — selezione multipla di `.CUBE`, `.3DL`, `.VLT` e `OBS CLUT`. Se vengono scelti più formati contemporaneamente, l’archivio ZIP li organizza in cartelle separate.
* **Dimensione griglia di uscita** — imposta la densità del cubo 3D finale (`Auto` mantiene la dimensione originale; `.VLT` è fissato a **17³**, `OBS CLUT` a **64³**).
* **Coda file** — supporta Drag & Drop, selezione multipla e rimozione dei file (tutte le scorciatoie da tastiera e mouse sono nel promemoria del menu principale).
* **Diagnostica e pulizia** — evidenzia automaticamente i file non validi e segnala eventuali problemi (LUT vuota senza modifiche, clipping della gamma, bruschi salti di colore). Il pulsante **Rimuovi non validi** rimuove i file con errori in un clic.

## 4. Anteprima LUT

Modulo interattivo nella colonna di destra per verificare istantaneamente la LUT selezionata nella coda:

* **Finestra di confronto** — trascinando la tendina si confrontano l’immagine originale (a sinistra) e il risultato con LUT (a destra).
* **Intensità LUT (0%–100%)** — regola in modo fluido l’intensità della LUT applicata. Un doppio clic sull’etichetta o sulla percentuale riporta il cursore al **100%**.
* **Tabelle di test e foto personali** — 8 tabelle di calibrazione integrate (mix cinema, incarnati, tabella 24 patch, sfumature, clipping, sistema zonale, vettorscopio e gamut colore) più il caricamento di immagini proprie.
* **Controlli di visualizzazione** — il pulsante occhio attiva e disattiva l’anteprima, mentre il selettore accanto all’elenco passa rapidamente tra **Divisa**, **Con LUT** e **Senza LUT**.
