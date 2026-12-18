# Panoramica dell’interfaccia e dei moduli

La finestra di **Aura LUT Converter** è suddivisa in una barra superiore con il menu principale e tre moduli operativi che coprono l’intero flusso: dalla generazione del modello Hald CLUT alla conversione in batch e al controllo visivo.

## 1. Menu principale

* **Gamut colore (`sRGB` / `Display P3`)** — selettore del profilo colore dell’area di anteprima.
* **Scorciatoie** — promemoria delle scorciatoie da tastiera.
* **Guida** — guide passo-passo, schede per editor fotografici, riferimento dei formati e FAQ.
* **Informazioni** — capacità del programma, elenco completo delle funzionalità e informazioni sulla versione.
* **Lingua** — selettore della lingua dell’interfaccia e della documentazione.

## 2. Generatore Identity Hald CLUT

Il modulo in alto a sinistra crea una tabella neutra di riferimento senza correzione colore (PNG a 16 bit senza perdita) per catturare il grading da qualsiasi editor:

* **Level 4–16** — genera una Hald CLUT quadrata equivalente a una griglia 3D da **16³** a **256³**.
* **OBS CLUT (64³)** — crea una Hald CLUT con struttura a tasselli per OBS Studio e XSplit.

## 3. Convertitore LUT in batch

Il modulo principale nella colonna di sinistra per decodificare, verificare e convertire file tramite interpolazione tetraedrica:

* **Filtro Hald in ingresso** — esclude le Hald CLUT raster di dimensioni indesiderate prima della conversione (`Auto` consente di convertire tutte le dimensioni supportate).
* **Formato LUT di uscita** — formato LUT per l’esportazione. È possibile selezionare più opzioni contemporaneamente.
* **Dimensione griglia di uscita** — imposta la densità del cubo 3D finale (`Auto` mantiene la dimensione originale, `.VLT` è fissato a **17³**, `OBS CLUT` a **64³**).
* **Coda dei file importati** — supporta Drag & Drop, selezione multipla e rimozione dei file dalla coda. Evidenzia i file scartati e segnala eventuali problemi.

## 4. Anteprima LUT

Modulo interattivo nella colonna di destra per verificare istantaneamente la LUT selezionata nella coda:

* **Finestra di anteprima** — dispone di tre modalità: con tendina (predefinita), con LUT e senza LUT.
* **Intensità LUT (0%–100%)** — regola in modo fluido l’intensità della LUT applicata. Un doppio clic sull’etichetta o sulla percentuale riporta il cursore al 100%.
* **Controlli di visualizzazione** — pulsante per attivare e disattivare l’anteprima e selettore delle modalità.
* **Tabelle di test e foto** — tabelle di calibrazione integrate e le tue foto caricate.

<br>

> [!NOTE]
> Passa il cursore sulle icone <span data-icon="info"></span> e <span data-icon="help"></span> accanto ai controlli dell’interfaccia per visualizzare suggerimenti dettagliati sul loro funzionamento.
