# Specifiche tecniche e riferimento formati

Descrizione dettagliata delle funzionalità di **Aura LUT Converter**, dei formati di file supportati e dei consigli per scegliere la densità della griglia 3D.

## Specifiche tecniche

* **Generazione di riferimenti (Identity CLUT):**
  * Tabelle raster **Hald CLUT** a 16 bit senza perdita (**PNG**) per i livelli **Level 4–16** (griglie da 16³ a 256³).
  * Riferimento **OBS CLUT** a 16 bit (512×512 px, griglia 64³ in layout a tasselli 8×8) per OBS Studio e XSplit.
* **Importazione e decodifica dei formati:**
  * **Tabelle raster Hald CLUT e OBS CLUT:** **PNG** (8/16 bit, RGB/RGBA) e **TIFF** (8/16 bit, RGB/RGBA, non compresso o con compressione **LZW** e **ZIP/Deflate** nell’ordine di byte IBM e Macintosh).
  * **LUT 3D testuali e XML:** **.CUBE** (qualsiasi dimensione cubica e intervallo DOMAIN_MIN / DOMAIN_MAX, incluso intervallo esteso), **.3DL** (rilevamento automatico della profondità 8/10/12/16 bit, supporto per tabella shaper di ingresso), **.CSP** (CineSpace con supporto per curve 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML con tabella 3D) e **.XMP** (solo LUT 3D incorporate nei profili Adobe Lightroom e Camera Raw).
  * **Profili colore e pacchetti di stili:** **.ICC** / **.ICM** (profili colore dispositivo con tag A2B0/B2A0 / mft1/mft2/mAB/mBA) e **.COSTYLEPACK** (pacchetti di stili Capture One con file **.ICC** e **.COSTYLE** incorporati) con estrazione automatica di tutte le tabelle dall’archivio del pacchetto.
  * **LUT 1D testuali:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** con espansione diretta delle curve 1D nella griglia 3D di destinazione durante l’esportazione (o in **65³** in modalità **«Come l’originale (1:1)»**).
  * **Archivi e cartelle:** lettura ricorsiva automatica delle cartelle tramite trascinamento ed estrazione degli archivi **ZIP** con filtraggio dei duplicati.
  * **Pipeline in streaming a minimo consumo di memoria:** le tabelle 1D vengono mantenute in coda come curve originali ed espanse nella griglia 3D un file alla volta in fase di esportazione, mentre le tabelle 3D pesanti (oltre 65³) liberano la RAM subito dopo il controllo d’importazione e vengono ricaricate su richiesta.
* **Controllo qualità e diagnostica:**
  * Verifica di intestazioni, profondità di colore, modello colore (esclusione di CMYK e scala di grigi), proporzioni quadrate e risoluzioni valide delle tabelle raster.
  * Analisi automatica del cubo 3D per rilevare tabelle vuote (identity), rumore e grana, artefatti di nitidezza (microcontrasto), discontinuità delle curve e disomogeneità spaziali (vignettatura, sfumature, maschere).
* **Conversione batch e impacchettamento:**
  * Caricamento simultaneo di più file tramite trascinamento o finestra di selezione con gestione flessibile della coda (selezione, inversione, ordinamento, rimozione) e salto automatico delle operazioni nulle (conversione nello stesso identico formato e dimensione).
  * Interpolazione 3D tetraedrica dei punti di controllo (quando le griglie di ingresso e uscita differiscono) per la massima precisione di conversione.
  * Impacchettamento dei file generati in un unico archivio **ZIP** con organizzazione automatica in sottocartelle quando vengono selezionati più formati di uscita.
* **Esportazione:**
  * **.CUBE** — standard industriale con precisione a virgola mobile a 32 bit (32-bit float).
  * **.3DL** — formato intero a 12 bit (0–4095) con tabella shaper a 10 bit (0–1023).
  * **.CSP** — formato CineSpace con precisione a virgola mobile a 32 bit (tutte le curve vengono integrate direttamente nel cubo 3D).
  * **.VLT** — formato a 12 bit per fotocamere Panasonic VariCam e Lumix (griglia fissa 17³ e adattamento automatico dei nomi file allo standard 8.3).
  * **.XMP** — profilo creativo Adobe Lightroom e Camera Raw con tabella 3D incorporata.
  * **.ICC** — profilo colore dispositivo con tabella di conversione A2B0 (mft2).
  * **.COSTYLEPACK** — pacchetto di stile pronto per Capture One con file **.ICC** e **.COSTYLE**.
  * **OBS CLUT** — immagine raster **PNG** a 16 bit senza perdita (512×512 px, griglia 64³ in layout 8×8 tasselli).
* **Monitor visivo e controllo:**
  * Selezione dello spazio colore di anteprima (**sRGB** / **Display P3**) con rilevamento automatico del supporto del monitor.
  * Confronto prima / dopo in tempo reale con tendina scorrevole, cambio rapido delle modalità («Tendina», «LUT», «Originale») e regolazione dell’intensità LUT (0–100%).
  * 9 tabelle di calibrazione procedurali con descrizioni integrate e caricamento fino a 15 foto personali con salvataggio opzionale tra le sessioni.
  * Salvataggio rapido delle istantanee di confronto in **JPG** o **PNG** (con qualità e formato predefinito configurabili nelle Impostazioni e salvataggio diretto in entrambi i formati tramite <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> e <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Localizzazione completa dell’interfaccia e della documentazione integrata in 20 lingue con cambio istantaneo e scorciatoie da tastiera.

## Riferimento formati file

| Formato | Tipo | Dove viene utilizzato | Caratteristiche |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Testuale (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, ecc. | Standard industriale universale a virgola mobile. Supporta qualsiasi dimensione della griglia. |
| **.3DL** | Testuale (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, LUT box professionali | Utilizza valori interi (solitamente a 10 o 12 bit) con tabella shaper. |
| **.CSP** | Testuale (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Formato a virgola mobile con supporto per curve 1D preliminari (pre-LUT). |
| **.VLT** | Testuale (1D / 3D) | Fotocamere Panasonic VariCam e serie Lumix (S1H, S5, S5II, GH5, GH6, ecc.) | Griglia fissa **17×17×17** e nomi file fino a **8 caratteri** (adattati automaticamente dal convertitore). |
| **.XMP** | XML / Profilo (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Profilo creativo con LUT 3D incorporata. I preset con cursori di sviluppo non sono supportati direttamente. |
| **.ICC / .ICM** | Profilo binario (3D) | Gestione colore di sistema, Photoshop, Capture One, Affinity Photo | Profilo colore dispositivo con tabella di conversione multidimensionale (A2B0 / B2A0). |
| **.COSTYLEPACK** | Pacchetto stile (3D) | Capture One | Pacchetto di stili Capture One con file **.ICC** e **.COSTYLE** incorporati. All’importazione vengono estratte tutte le tabelle dal pacchetto. |
| **Hald CLUT** | Raster (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, trasferimento di preset dagli editor fotografici | Cubo colore sviluppato in un’immagine quadrata (**Level 4–16**). |
| **OBS CLUT** | Raster (**PNG**) | OBS Studio, XSplit Broadcaster | Tabella a tasselli **64³** da **512×512 px** (8×8 tasselli). Si carica istantaneamente nella memoria video. |

## Come scegliere la&nbsp;dimensione della griglia di&nbsp;uscita (densità del&nbsp;cubo)

La&nbsp;dimensione della griglia determina quanti punti di&nbsp;controllo vengono memorizzati lungo ciascuno dei tre assi (Red, Green, Blue). Più punti ci&nbsp;sono, più precise e&nbsp;fluide saranno le&nbsp;sfumature, a&nbsp;fronte però di&nbsp;file più pesanti e&nbsp;di&nbsp;un&nbsp;maggiore carico durante l’elaborazione.

| Griglia | Punti di&nbsp;controllo | Utilizzo e&nbsp;compatibilità |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Opzione leggera e&nbsp;veloce per&nbsp;fotocamere e&nbsp;monitor on-camera (unico formato ammesso per&nbsp;**.VLT**). Il&nbsp;numero ridotto di&nbsp;punti comporta una minore precisione cromatica. |
| **25×25×25** | 15&nbsp;625 | Compromesso compatto tra velocità di&nbsp;elaborazione e&nbsp;fluidità tonale quando la&nbsp;massima precisione non è&nbsp;critica. |
| **32×32×32** | 32&nbsp;768 | Dimensione nativa a&nbsp;griglia pari per&nbsp;i&nbsp;programmi Adobe (che comunque supportano senza problemi anche altre dimensioni). Calcolo hardware molto rapido. |
| **33×33×33** | 35&nbsp;937 | **Standard industriale** per&nbsp;DaVinci Resolve, Final Cut Pro, fotocamere moderne e&nbsp;monitor. Offre precisione sufficiente a&nbsp;evitare errori visibili con&nbsp;elaborazione rapida sia software sia hardware. |
| **64×64×64** | 262&nbsp;144 | Alta precisione con&nbsp;griglia pari per&nbsp;elaborazione hardware in&nbsp;tempo reale (tipica di&nbsp;**Hald CLUT Level&nbsp;8** e&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Precisione massima per&nbsp;produzioni cinematografiche (DaVinci Resolve, Autodesk Flame, Baselight) e&nbsp;archiviazione di&nbsp;master LUT. Poco adatta al&nbsp;tempo reale poiché l’alta risoluzione e&nbsp;i&nbsp;lati dispari richiedono più tempo di&nbsp;calcolo. |
| **Come l’origine (1:1)** | Come nel&nbsp;file sorgente | Mantiene la&nbsp;densità originale del&nbsp;cubo senza ricalcolare la&nbsp;griglia (comoda nelle conversioni tra **.CUBE** e&nbsp;**.3DL**). |

> [!NOTE]
> **Griglia pari o&nbsp;dispari?** Nei programmi e&nbsp;dispositivi hardware, le&nbsp;3D&nbsp;LUT con&nbsp;lati pari (**32³**, **64³**) vengono elaborate leggermente più velocemente poiché la&nbsp;dimensione è&nbsp;una potenza di&nbsp;due. Tuttavia, le&nbsp;tabelle con&nbsp;lati dispari (**17³**, **33³**, **65³**) convertono i&nbsp;colori con&nbsp;maggiore precisione poiché dispongono di&nbsp;un&nbsp;punto di&nbsp;riferimento esatto per&nbsp;il&nbsp;grigio neutro (50&nbsp;%).
>
> Di&nbsp;conseguenza, per&nbsp;fotografia, video e&nbsp;cinema sono preferibili le&nbsp;tabelle dispari, mentre per&nbsp;lo&nbsp;streaming dal&nbsp;vivo risultano più indicate quelle pari.

---

> [!TIP]
> **Quale livello Hald CLUT scegliere per&nbsp;l’esportazione dall’editor?** Per&nbsp;una griglia di&nbsp;uscita **33³** è&nbsp;più che sufficiente **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)**. Se&nbsp;prepari una master LUT da&nbsp;**65³**, utilizza **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** o&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
