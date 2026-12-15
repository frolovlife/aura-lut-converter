# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;<b>Italiano</b></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** è uno&nbsp;strumento dedicato alla&nbsp;gestione delle&nbsp;Look-Up Table (LUT) utilizzate nel&nbsp;color grading fotografico, video e&nbsp;cinematografico. È&nbsp;pensato per&nbsp;fotografi, videomaker, ritoccatori, montatori video, colorist, streamer e&nbsp;content creator.

Questa applicazione web autonoma genera carte **Hald&nbsp;CLUT** neutre (identity) senza&nbsp;perdita per&nbsp;creare le&nbsp;proprie LUT ed&nbsp;esegue conversioni batch tra&nbsp;formati LUT con&nbsp;precisione chirurgica tramite interpolazione 3D&nbsp;tetraedrica. Un&nbsp;visualizzatore interattivo Prima&nbsp;/ Dopo integrato aiuta a&nbsp;valutare e&nbsp;scegliere la&nbsp;LUT giusta per&nbsp;ogni ripresa.

**Aura LUT Converter** funziona interamente in&nbsp;locale nel&nbsp;browser: nessun file viene mai caricato su&nbsp;un&nbsp;server e&nbsp;non&nbsp;viene utilizzata alcuna libreria esterna.

## Funzionalità

* **Preset di&nbsp;Lightroom e&nbsp;Photoshop&nbsp;— pronti per&nbsp;qualsiasi NLE.** Trasforma i&nbsp;tuoi preset colore preferiti in&nbsp;LUT 3D&nbsp;universali per&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e&nbsp;monitor on-camera.
* **Privacy totale e&nbsp;velocità istantanea.** Tutto viene elaborato localmente direttamente nel&nbsp;browser. Le&nbsp;tue immagini originali, i&nbsp;preset commerciali e&nbsp;i&nbsp;fotogrammi di&nbsp;test non&nbsp;lasciano mai il&nbsp;tuo computer.
* **Ispezione Prima&nbsp;/ Dopo in&nbsp;tempo reale su&nbsp;foto e&nbsp;carte di&nbsp;test.** Confronta i&nbsp;look dal&nbsp;vivo con&nbsp;la&nbsp;tendina divisoria interattiva: controlla incarnati, uniformità dei&nbsp;gradienti e&nbsp;clipping di&nbsp;ombre e&nbsp;alte luci su&nbsp;carte di&nbsp;riferimento o&nbsp;sulle tue foto.
* **Protezione intelligente contro LUT difettose.** Il&nbsp;convertitore ti&nbsp;avvisa automaticamente se&nbsp;una&nbsp;LUT include accidentalmente vignettatura, grana pellicola, nitidezza oppure risulta essere una&nbsp;tabella neutra vuota.
* **Conversione batch.** Trascina decine di&nbsp;file contemporaneamente, convertili in&nbsp;più formati nello stesso momento e&nbsp;scarica un&nbsp;archivio ZIP ordinato.
* **Flusso di&nbsp;lavoro rapido da&nbsp;tastiera.** Scorri le&nbsp;LUT in&nbsp;coda, cambia carte di&nbsp;test e&nbsp;foto, attiva/disattiva l'anteprima e&nbsp;rimuovi file dall'elenco direttamente dalla tastiera.

## Elenco completo delle&nbsp;funzionalità

* **Generazione di&nbsp;riferimenti neutri (Identity):**
  * Modelli PNG **Hald CLUT** a&nbsp;16&nbsp;bit senza&nbsp;perdita per&nbsp;i&nbsp;livelli **Level&nbsp;4–16**.
  * Modello **OBS CLUT** a&nbsp;16&nbsp;bit senza&nbsp;perdita (layout a&nbsp;tasselli 8×8) per&nbsp;OBS Studio e&nbsp;XSplit.
* **Importazione e&nbsp;decodifica dei&nbsp;formati:**
  * Immagini raster **Hald CLUT** e&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;bit, RGB/RGBA) e&nbsp;**TIFF** (8/16&nbsp;bit, RGB/RGBA, non&nbsp;compresso nonché compresso con&nbsp;**LZW** e&nbsp;**ZIP/Deflate** in&nbsp;ordine di&nbsp;byte IBM e&nbsp;Macintosh).
  * LUT 3D&nbsp;testuali: **.CUBE** (qualsiasi dimensione cubica della&nbsp;griglia e&nbsp;intervallo di&nbsp;segnale in&nbsp;ingresso personalizzato), **.3DL** (rilevamento automatico della&nbsp;profondità a&nbsp;8/10/12/16&nbsp;bit e&nbsp;supporto tabella shaper) e&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * LUT 1D&nbsp;testuali: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** e&nbsp;**.LUT** con&nbsp;espansione automatica delle&nbsp;curve in&nbsp;un&nbsp;cubo 3D&nbsp;65³.
* **Controllo qualità e&nbsp;diagnostica:**
  * Convalida di&nbsp;intestazioni, profondità di&nbsp;bit, modello colore (rifiuto di&nbsp;CMYK e&nbsp;scala di&nbsp;grigi), proporzioni quadrate e&nbsp;risoluzioni immagine supportate.
  * Diagnostica automatica del&nbsp;cubo 3D&nbsp;per&nbsp;rilevare tabelle vuote (identity), rumore e&nbsp;grana, aloni di&nbsp;nitidezza&nbsp;/ micro-contrasto e&nbsp;disomogeneità spaziali (vignettatura, gradienti, maschere).
* **Conversione batch e&nbsp;creazione pacchetti:**
  * Caricamento multi-file tramite Drag&nbsp;&amp;&nbsp;Drop o&nbsp;selettore file con&nbsp;filtro automatico dei&nbsp;duplicati.
  * Filtro delle&nbsp;immagini Hald in&nbsp;ingresso per&nbsp;livello e&nbsp;salto automatico delle&nbsp;conversioni superflue (conversione di&nbsp;un&nbsp;file nello stesso identico formato e&nbsp;dimensione di&nbsp;griglia).
  * Interpolazione 3D&nbsp;tetraedrica dei&nbsp;punti di&nbsp;controllo (quando le&nbsp;dimensioni della&nbsp;griglia di&nbsp;ingresso e&nbsp;di&nbsp;uscita differiscono) per&nbsp;la&nbsp;massima fedeltà cromatica.
  * Creazione automatica di&nbsp;un&nbsp;unico archivio ZIP per&nbsp;i&nbsp;file batch, suddiviso in&nbsp;sottocartelle per&nbsp;formato quando si&nbsp;selezionano più formati di&nbsp;uscita.
* **Esportazione:**
  * **.CUBE**&nbsp;— formato standard del&nbsp;settore a&nbsp;32&nbsp;bit in&nbsp;virgola mobile.
  * **.3DL**&nbsp;— formato intero a&nbsp;12&nbsp;bit (0–4095) con&nbsp;tabella shaper a&nbsp;10&nbsp;bit (0–1023).
  * **.VLT**&nbsp;— formato a&nbsp;12&nbsp;bit per&nbsp;videocamere Panasonic VariCam e&nbsp;Lumix (griglia fissa 17³ e&nbsp;formattazione automatica dei&nbsp;nomi file in&nbsp;8.3).
  * **OBS CLUT**&nbsp;— PNG a&nbsp;16&nbsp;bit senza&nbsp;perdita (512×512&nbsp;px, griglia 64³ in&nbsp;layout a&nbsp;tasselli 8×8) per&nbsp;OBS Studio e&nbsp;XSplit.
* **Anteprima interattiva e&nbsp;controlli:**
  * Gamma cromatica di&nbsp;anteprima selezionabile (**sRGB**&nbsp;/ **Display P3**) con&nbsp;rilevamento automatico delle&nbsp;capacità del&nbsp;monitor.
  * Confronto Prima&nbsp;/ Dopo in&nbsp;tempo reale con&nbsp;tendina divisoria trascinabile e&nbsp;modalità di&nbsp;visualizzazione rapida (Vista divisa, Solo LUT, Solo originale).
  * 8&nbsp;carte di&nbsp;test procedurali con&nbsp;descrizioni integrate e&nbsp;supporto fino a&nbsp;10&nbsp;foto utente con&nbsp;rilevamento dei&nbsp;duplicati.
  * Localizzazione completa dell'interfaccia e&nbsp;della&nbsp;documentazione con&nbsp;cambio istantaneo dal&nbsp;vivo.
  * Scorciatoie da&nbsp;tastiera per&nbsp;navigare nella&nbsp;coda LUT, rimuovere elementi, avviare la&nbsp;conversione, cambiare carte di&nbsp;test/foto e&nbsp;modificare le&nbsp;modalità di&nbsp;anteprima.

## Dimensioni griglia supportate

* **Carte e&nbsp;tabelle in&nbsp;ingresso:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **LUT 3D** testuali di&nbsp;qualsiasi dimensione cubica e&nbsp;**LUT 1D** (256–4.096+ punti espansi automaticamente a&nbsp;65³).
* **Tabelle in&nbsp;uscita:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** e&nbsp;**Come sorgente (1:1)**.

## Avvio dell'applicazione

Si&nbsp;consiglia vivamente di&nbsp;avviare l'applicazione online tramite **GitHub Pages** all'indirizzo **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (salvalo nei&nbsp;preferiti del&nbsp;browser) per&nbsp;utilizzare sempre la&nbsp;versione più recente.

Se&nbsp;necessario, puoi scaricare il&nbsp;repository ed&nbsp;eseguire l'applicazione localmente tramite qualsiasi server HTTP (come il&nbsp;server integrato di&nbsp;Python o&nbsp;Node.js):

#### Opzione 1: Python 3
Nel&nbsp;terminale dalla cartella principale del&nbsp;progetto:

```bash
python -m http.server 8080
```

#### Opzione 2: Node.js
Nel&nbsp;terminale dalla cartella principale del&nbsp;progetto (nessuna installazione richiesta&nbsp;— `npx` avvierà automaticamente un&nbsp;server locale):

```bash
npx serve -l 8080 .
```

Una&nbsp;volta avviato, apri `http://localhost:8080` in&nbsp;un&nbsp;browser moderno (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> L'apertura diretta di&nbsp;`index.html` dal&nbsp;disco (`file://`) non&nbsp;funzionerà a&nbsp;causa delle&nbsp;restrizioni di&nbsp;sicurezza dei&nbsp;browser per&nbsp;i&nbsp;moduli ES (`type="module"`).

---

> [!NOTE]
> L'interfaccia e&nbsp;la&nbsp;documentazione originali sono state scritte in&nbsp;russo. Le&nbsp;traduzioni nelle&nbsp;altre lingue sono state realizzate con&nbsp;l'aiuto dell'IA. Se&nbsp;noti un'inesattezza o&nbsp;desideri segnalare un&nbsp;bug, apri una&nbsp;**Issue** o&nbsp;una&nbsp;**Pull Request** su&nbsp;GitHub in&nbsp;inglese o&nbsp;in&nbsp;russo.

---

Distribuito sotto **Mozilla Public License 2.0 (MPL-2.0)**. Consulta [LICENSE](LICENSE) per&nbsp;i&nbsp;dettagli.
