# Creare LUT dagli stili e&nbsp;regolazioni colore di&nbsp;Capture One

**Capture&nbsp;One** è&nbsp;rinomato per&nbsp;il&nbsp;suo motore colore e&nbsp;il&nbsp;flessibile editor colore (*Color Editor*), ma non dispone di&nbsp;esportazione nativa in&nbsp;**.CUBE**. Con&nbsp;**Hald CLUT** puoi trasferire i&nbsp;tuoi stili e&nbsp;le&nbsp;regolazioni da&nbsp;Capture One in&nbsp;una 3D&nbsp;LUT completa.

> [!NOTE]
> **Aura LUT Converter** supporta l’importazione diretta di pacchetti di stili **.COSTYLEPACK** e profili colore **.ICC** / **.ICM**. Se disponi già di un file di stile o profilo pronto, ti basta trascinarlo nel convertitore. La guida seguente è utile quando desideri trasformare in un LUT una correzione colore manuale o una combinazione di regolazioni direttamente da un progetto Capture One in corso.

> [!IMPORTANT]
> **Particolarità del&nbsp;motore colore di&nbsp;Capture One:** come in&nbsp;Lightroom, i&nbsp;file RAW in&nbsp;Capture One utilizzano un&nbsp;**profilo ICC della fotocamera** e&nbsp;una curva tonale di&nbsp;base (*Film Standard*, *Film Extra Shadow*, ecc.), mentre un&nbsp;PNG importato con&nbsp;la&nbsp;carta Hald CLUT viene elaborato come un’immagine sRGB finita. Inoltre, Capture One costruisce l’anteprima in&nbsp;base alla ricetta di&nbsp;elaborazione attiva (**Proof Profile**)&nbsp;— pertanto prima di&nbsp;iniziare attiva obbligatoriamente l’anteprima del&nbsp;profilo **sRGB**.

## 1. Si trasferiscono perfettamente (usare senza problemi)

Questi strumenti operano rigorosamente pixel per&nbsp;pixel senza analizzare le&nbsp;aree vicine e&nbsp;vengono registrati in&nbsp;Hald CLUT con&nbsp;la&nbsp;massima precisione:
* **White Balance (Bilanciamento del&nbsp;bianco)**&nbsp;— cursori *Kelvin* e&nbsp;*Tint* (su&nbsp;file PNG agiscono come spostamento lineare del&nbsp;bilanciamento colore).
* **Exposure, Brightness, Saturation (Esposizione, Luminosità, Saturazione)**&nbsp;— regolazione globale di&nbsp;luminosità e&nbsp;saturazione.
* **Levels (Valori tonali)**&nbsp;— sia il&nbsp;canale complessivo *RGB* sia i&nbsp;livelli per&nbsp;singolo canale (*Red*, *Green*, *Blue*).
* **Curve (Curve: RGB e&nbsp;Luma)**&nbsp;— viene trasferita sia la&nbsp;classica *curva RGB* (che aumenta contemporaneamente la&nbsp;saturazione) sia l’esclusiva **curva Luma** (modifica solo la&nbsp;luminosità senza alterare le&nbsp;tonalità).
* **Color Editor (Editor colore: Basic, Advanced, Skin Tone)**&nbsp;— lo&nbsp;strumento principale di&nbsp;Capture One: gli spostamenti di&nbsp;*Hue*, *Saturation*, *Lightness* e&nbsp;l’uniformità degli incarnati (*Uniformity*) si&nbsp;trasferiscono praticamente senza perdita.
* **Color Balance (Bilanciamento colore)**&nbsp;— ruote colore e&nbsp;cursori di&nbsp;luminosità per&nbsp;*Shadow*, *Midtone*, *Highlight* e&nbsp;*Master*.
* **Black&nbsp;&amp;&nbsp;White (Bianco e&nbsp;nero)**&nbsp;— conversione in&nbsp;monocromo e&nbsp;miscelatore dei canali colore.

## 2. Si trasferiscono con&nbsp;alterazioni (meglio sostituire e&nbsp;azzerare)

Questi strumenti utilizzano algoritmi adattivi e&nbsp;dipendono dal profilo di&nbsp;ingresso:
* **Contrast (Contrasto)**&nbsp;— usa una curva a&nbsp;S non lineare che dipende dal profilo di&nbsp;base.
  *Con cosa sostituirlo:* azzerare e&nbsp;costruire il&nbsp;contrasto in&nbsp;**Curve** (*RGB* o&nbsp;*Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— in&nbsp;Capture One agisce localmente tenendo conto dei pixel vicini. In&nbsp;una LUT si&nbsp;trasforma in&nbsp;una curva brusca e&nbsp;appiattisce l’immagine.
  *Con cosa sostituirlo:* azzerare tutti e&nbsp;4&nbsp;i&nbsp;cursori e&nbsp;incurvare delicatamente gli estremi in&nbsp;**Curve** o&nbsp;**Levels**.
* **Base Characteristics (Caratteristiche di&nbsp;base: ICC Profile e&nbsp;Curve)**&nbsp;— su&nbsp;uno scatto RAW la&nbsp;curva *Film Standard* aggiunge già un&nbsp;sensibile contrasto di&nbsp;base, mentre sulla carta PNG viene usato un&nbsp;profilo sRGB lineare. Se&nbsp;il&nbsp;tuo stile è&nbsp;pensato per&nbsp;*Film Standard*, dopo averlo applicato a&nbsp;Hald CLUT aggiungi una leggera curva a&nbsp;S in&nbsp;**Curve**.

## 3. Non si trasferiscono o&nbsp;rovinano la&nbsp;LUT (disattivare obbligatoriamente)

I&nbsp;filtri spaziali e&nbsp;gli effetti di&nbsp;texture generano artefatti cromatici e&nbsp;rumore quando vengono applicati sulla carta Hald CLUT:
* **Clarity e&nbsp;Structure (Chiarezza e&nbsp;Struttura)**&nbsp;— impostare a&nbsp;**0** con&nbsp;qualsiasi metodo (*Natural*, *Punch*, *Neutral*, *Classic*).
* **Dehaze (Rimozione foschia)**&nbsp;— impostare a&nbsp;**0**.
* **Sharpening e&nbsp;Noise Reduction (Nitidezza e&nbsp;Riduzione disturbo)**&nbsp;— nella scheda *Details* portare tutto a&nbsp;**0**.
* **Film Grain (Grana pellicola)**&nbsp;— disattivare (*Impact* a&nbsp;**0**).
* **Vignetting e&nbsp;Lens Correction (Vignettatura e&nbsp;Correzione lente)**&nbsp;— disattivare vignettatura, distorsione e&nbsp;aberrazioni cromatiche.
* **Layers (Livelli con&nbsp;maschere)**&nbsp;— eliminare tutti i&nbsp;livelli di&nbsp;regolazione con&nbsp;maschere, sfumature e&nbsp;maschere di&nbsp;luminanza.
* **Maschere di&nbsp;selezione in&nbsp;Color Editor**&nbsp;— prima di&nbsp;esportare assicurati che sia deselezionata l’opzione **View Selected Color Range** (altrimenti la&nbsp;carta verrà esportata in&nbsp;bianco e&nbsp;nero con&nbsp;il&nbsp;solo colore isolato!).

## Procedura passo dopo passo di&nbsp;esportazione Hald da&nbsp;Capture One

1. Genera in&nbsp;**Aura LUT Converter** una carta di&nbsp;riferimento (**Identity Hald CLUT**; l’opzione ottimale è&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px** oppure **OBS CLUT** se&nbsp;stai creando una LUT per&nbsp;lo&nbsp;streaming).
2. Importa il&nbsp;file in&nbsp;un&nbsp;catalogo o&nbsp;una sessione di&nbsp;**Capture&nbsp;One** e&nbsp;attiva l’anteprima del&nbsp;profilo sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Applica lo&nbsp;stile o&nbsp;le&nbsp;regolazioni desiderate, quindi azzera gli strumenti vietati: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** ed&nbsp;elimina tutti i&nbsp;livelli con&nbsp;maschere.
4. Per&nbsp;la&nbsp;rifinitura di&nbsp;colore e&nbsp;contrasto utilizza esclusivamente **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** e&nbsp;**Color Balance**.
5. Configura una ricetta di&nbsp;esportazione (**Export / Process Recipe**) con&nbsp;parametri rigorosi:
   * **Format:** **PNG** o&nbsp;**TIFF** (non compresso o&nbsp;**ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bit** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100&nbsp;%** (la&nbsp;dimensione del&nbsp;file di&nbsp;uscita deve restare esattamente 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (nitidezza di&nbsp;uscita completamente disattivata).
6. Aggiungi il&nbsp;file esportato nel&nbsp;modulo **Convertitore** di&nbsp;**Aura LUT Converter** e&nbsp;convertilo in&nbsp;**.CUBE** (si&nbsp;consiglia griglia **33×33×33**) o&nbsp;in&nbsp;un&nbsp;altro formato desiderato.

> [!TIP]
> **Comoda rifinitura dello stile prima dell’esportazione:** come in&nbsp;Lightroom, regolare uno stile sui quadratini colorati di&nbsp;un&nbsp;Hald CLUT è&nbsp;scomodo. Importa in&nbsp;Capture&nbsp;One una foto di&nbsp;controllo in&nbsp;**PNG o&nbsp;TIFF a&nbsp;16&nbsp;bit in&nbsp;sRGB**, attiva la&nbsp;modalità confronto (**Before / After**, tasto <kbd>Y</kbd>), allinea su&nbsp;quello scatto le&nbsp;curve e&nbsp;il&nbsp;*Color Editor* fino a&nbsp;farli coincidere con&nbsp;lo&nbsp;stile RAW originale, quindi trasferisci le&nbsp;regolazioni sulla carta Hald CLUT di&nbsp;riferimento tramite **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) e&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
