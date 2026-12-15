# Creare LUT dai preset di&nbsp;Lightroom Classic e&nbsp;Camera Raw

Guida completa agli strumenti di&nbsp;Lightroom Classic durante la&nbsp;conversione di&nbsp;un&nbsp;preset in&nbsp;3D&nbsp;LUT tramite Hald CLUT. Tutte le&nbsp;regolazioni sono suddivise in&nbsp;tre gruppi in&nbsp;base alla precisione con&nbsp;cui la&nbsp;matematica delle tabelle LUT riesce a&nbsp;riprodurle.

> [!IMPORTANT]
> **RAW contro PNG/TIFF:** Lightroom Classic e&nbsp;Adobe Camera Raw utilizzano un&nbsp;motore colore diverso per&nbsp;i&nbsp;**file RAW** e&nbsp;le&nbsp;immagini raster (**JPEG, PNG, TIFF**). Importando la&nbsp;carta di&nbsp;riferimento Hald CLUT (PNG), non sono disponibili i&nbsp;profili fotocamera (come *Adobe Color*, *Camera Vivid* o&nbsp;profili DCP di&nbsp;terze parti) e&nbsp;il&nbsp;bilanciamento del&nbsp;bianco viene ricalcolato dai Kelvin a&nbsp;una scala relativa `-100…+100`. A&nbsp;causa di&nbsp;queste caratteristiche tecniche di&nbsp;Lightroom, molti preset RAW non possono essere trasferiti automaticamente al&nbsp;100&nbsp;% in&nbsp;una LUT e&nbsp;richiedono una leggera rifinitura manuale prima dell’esportazione.

## 1. Si trasferiscono perfettamente (usare senza problemi)

Questi strumenti agiscono rigorosamente pixel per&nbsp;pixel: modificano colore e&nbsp;luminosità di&nbsp;un&nbsp;singolo punto senza tener conto dei pixel adiacenti e&nbsp;vengono registrati nella LUT con&nbsp;la&nbsp;massima precisione:
* **White Balance (Temperatura e&nbsp;Tinta&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— spostamento lineare del&nbsp;bilanciamento colore (tenendo conto della conversione dai Kelvin, vedi sotto).
* **Exposure (Esposizione)**&nbsp;— modifica lineare della luminosità complessiva.
* **Saturation (Saturazione)**&nbsp;— modifica uniforme della saturazione di&nbsp;tutti i&nbsp;colori.
* **Tone Curve (Curva di&nbsp;viraggio)**&nbsp;— sia la&nbsp;curva generale parametrica/a punti (RGB) sia le&nbsp;curve per&nbsp;singolo canale (Red, Green, Blue). *Lo&nbsp;strumento migliore per&nbsp;sostituire i&nbsp;cursori Ombre e&nbsp;Luci.*
* **HSL&nbsp;/ Color Mixer (Miscelatore colori)**&nbsp;— tutte le&nbsp;schede: Hue (Tonalità), Saturation (Saturazione), Luminance (Luminanza).
* **Color Grading (Gradazione colore&nbsp;/ Divisione toni)**&nbsp;— ruote colore per&nbsp;Shadows, Midtones, Highlights e&nbsp;i&nbsp;cursori Blending e&nbsp;Balance.
* **Calibration (Calibrazione)**&nbsp;— tutti i&nbsp;cursori in&nbsp;fondo (Shadows Tint, Red/Green/Blue Primary Hue e&nbsp;Saturation). Si&nbsp;trasferiscono perfettamente e&nbsp;sono fondamentali per&nbsp;la&nbsp;maggior parte dei preset creativi (assicurati che sia selezionata la&nbsp;versione di&nbsp;elaborazione attuale **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Miscelatore B/N)**&nbsp;— conversione in&nbsp;monocromo e&nbsp;regolazione della luminanza dei singoli colori.

## 2. Si trasferiscono con&nbsp;alterazioni (meglio sostituire e&nbsp;azzerare)

Questi strumenti utilizzano algoritmi adattivi o&nbsp;non lineari. Scrivendoli in&nbsp;una griglia LUT perdono flessibilità e&nbsp;alterano gli scatti reali:
* **Contrast (Contrasto)**&nbsp;— usa una curva adattiva che supera l’intervallo tonale visibile.
  *Con cosa sostituirlo:* incurvare delicatamente la&nbsp;parte inferiore e&nbsp;superiore nella **Tone Curve**.
* **Vibrance (Vividezza)**&nbsp;— protegge gli incarnati, ma in&nbsp;una LUT questa protezione viene semplificata, rendendo i&nbsp;volti troppo arancioni.
  *Con cosa sostituirlo:* azzerare e&nbsp;aumentare la&nbsp;saturazione dei singoli colori in&nbsp;**HSL**.
* **Highlights e&nbsp;Shadows (Luci e&nbsp;Ombre)**&nbsp;— in&nbsp;Lightroom lavorano localmente (considerando la&nbsp;luminosità delle aree vicine per&nbsp;preservare i&nbsp;dettagli). In&nbsp;una LUT agiscono come una curva brusca che appiattisce l’immagine.
  *Con cosa sostituirlo:* modellare delicatamente gli estremi nella **Tone Curve**.
* **Whites e&nbsp;Blacks (Bianchi e&nbsp;Neri)**&nbsp;— lavorano con&nbsp;il&nbsp;clipping della luminanza, che nella conversione in&nbsp;LUT spesso esagera o&nbsp;affossa il&nbsp;contrasto ai bordi.
  *Con cosa sostituirlo:* spostare i&nbsp;punti estremi nella **Tone Curve**.
* **Profile (Profilo fotocamera in&nbsp;cima)**&nbsp;— i&nbsp;profili personalizzati o&nbsp;della fotocamera (*Camera Standard*, *Vivid*, ecc.) contengono LUT e&nbsp;curve nascoste che non vengono applicate alla carta PNG Hald CLUT. Se&nbsp;il&nbsp;preset usa un&nbsp;profilo base neutro (**Adobe Standard**&nbsp;/ **Color**) va tutto bene; se&nbsp;usa un&nbsp;profilo fotocamera, contrasto e&nbsp;tonalità sul PNG possono cambiare.
* **Temp e&nbsp;Tint in&nbsp;Kelvin (Bilanciamento del&nbsp;bianco RAW)**&nbsp;— se&nbsp;il&nbsp;preset salvava il&nbsp;bilanciamento del&nbsp;bianco in&nbsp;Kelvin assoluti (ad&nbsp;esempio *As&nbsp;Shot* o&nbsp;5500&nbsp;K), applicandolo al&nbsp;PNG il&nbsp;cursore **Temp** nella scala `-100…+100` può spostarsi diversamente rispetto al RAW. Verifica sempre visivamente che il&nbsp;calore della carta Hald coincida con&nbsp;la&nbsp;foto di&nbsp;riferimento.

## 3. Non si trasferiscono o&nbsp;rovinano la&nbsp;LUT (disattivare obbligatoriamente)

Questi strumenti analizzano i&nbsp;pixel adiacenti, la&nbsp;geometria dell’inquadratura o&nbsp;sovrappongono texture. Sul gradiente uniforme della carta Hald creano artefatti digitali e&nbsp;dominanti parassite:
* **Texture**&nbsp;— microcontrasto locale (impostare a&nbsp;**0**).
* **Clarity (Chiarezza)**&nbsp;— contrasto locale dei mezzitoni (impostare a&nbsp;**0**).
* **Dehaze (Rimozione foschia)**&nbsp;— analisi spaziale di&nbsp;profondità e&nbsp;contrasto (impostare a&nbsp;**0**).
* **Sharpening (Nitidezza) e&nbsp;Noise Reduction (Riduzione disturbo)**&nbsp;— nella scheda Detail (portare tutto a&nbsp;**0**).
* **Vignetting (Vignettatura)**&nbsp;— nelle schede Lens Corrections ed&nbsp;Effects (impostare a&nbsp;**0**).
* **Grain (Granulosità)**&nbsp;— aggiunge rumore casuale sulla carta Hald, che si&nbsp;trasforma in&nbsp;pixel difettosi nella LUT (impostare a&nbsp;**0**).
* **Lens Corrections** (Correzioni lente: distorsione e&nbsp;aberrazioni cromatiche)&nbsp;— deselezionare tutte le&nbsp;caselle.
* **Maschere (Masks)**&nbsp;— sfumature, pennelli, filtri radiali e&nbsp;soprattutto **maschere IA** (selezione cielo, soggetto, persone)&nbsp;— eliminare completamente prima di&nbsp;copiare le&nbsp;regolazioni sull’Hald.

## Procedura rapida di&nbsp;esportazione Hald da&nbsp;Lightroom Classic

1. Importa in&nbsp;**Lightroom Classic** la&nbsp;carta di&nbsp;riferimento **Hald CLUT** (o&nbsp;**OBS CLUT**) delle dimensioni necessarie generata in&nbsp;**Aura LUT Converter**.
2. Nel&nbsp;modulo **Develop**, assicurati che in&nbsp;**Basic&nbsp;→ Profile** sia selezionato il&nbsp;profilo base **Adobe Standard** (o&nbsp;**Color**).
3. Applica il&nbsp;preset desiderato, quindi azzera le&nbsp;correzioni spaziali e&nbsp;adattive: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, ed&nbsp;elimina tutte le&nbsp;maschere locali e&nbsp;IA.
4. Per&nbsp;la&nbsp;rifinitura di&nbsp;colore e&nbsp;contrasto usa esclusivamente **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** e&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Apri la&nbsp;finestra di&nbsp;esportazione (**File&nbsp;→ Export**) e&nbsp;controlla 4&nbsp;parametri obbligatori:
   * **File Settings&nbsp;→ Image Format:** rigorosamente **PNG** o&nbsp;**TIFF** (senza compressione o&nbsp;compresso con **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** rigorosamente **sRGB** e&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **disattivare** (la&nbsp;casella deve essere deselezionata per&nbsp;mantenere la&nbsp;risoluzione esatta della carta, ad&nbsp;esempio 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **disattivare** (casella della nitidezza di&nbsp;uscita deselezionata).
6. Converti il&nbsp;file ottenuto in&nbsp;**.CUBE** (o&nbsp;altro formato desiderato) in&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Trucco pratico per&nbsp;una regolazione cromatica precisa:** l’occhio umano non percepisce il&nbsp;colore sui quadratini colorati di&nbsp;un&nbsp;Hald CLUT come lo&nbsp;legge la&nbsp;matematica. Perciò è&nbsp;molto più comodo rifinire il&nbsp;preset su&nbsp;una foto di&nbsp;controllo importata in&nbsp;Lightroom come **immagine raster (PNG o&nbsp;TIFF a&nbsp;16&nbsp;bit in&nbsp;sRGB)** e&nbsp;non come RAW. Questo scatto viene elaborato esattamente dallo stesso motore colore della carta Hald CLUT: attiva la&nbsp;vista di&nbsp;confronto con&nbsp;il&nbsp;riferimento (**Reference View**, tasto <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), allinea curve e&nbsp;tonalità sul PNG/TIFF di&nbsp;controllo fino a&nbsp;farle coincidere con&nbsp;il&nbsp;preset RAW originale, quindi copia semplicemente le&nbsp;regolazioni pronte (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> su&nbsp;Windows oppure <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> su&nbsp;macOS) sulla carta Hald CLUT di&nbsp;riferimento.
