# Guida ai&nbsp;formati e&nbsp;alle dimensioni delle griglie LUT

Programmi, fotocamere e&nbsp;motori di&nbsp;streaming diversi utilizzano formati differenti per&nbsp;le&nbsp;tabelle colore e&nbsp;diverse densità di&nbsp;griglia. Di&nbsp;seguito trovi un&nbsp;pratico riepilogo per&nbsp;scegliere il&nbsp;formato e&nbsp;la&nbsp;dimensione adatti al&nbsp;tuo flusso di&nbsp;lavoro.

## Formati di&nbsp;file

| Formato | Tipo | Dove si&nbsp;usa | Caratteristiche |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Testuale (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi e&nbsp;molti altri. | Standard industriale universale a&nbsp;virgola mobile. Supporta qualsiasi dimensione di&nbsp;griglia. |
| **.3DL** | Testuale (3D) | Vecchie versioni di&nbsp;Autodesk Flame / Lustre, Nuke e&nbsp;Photoshop, LUT box professionali | Utilizza valori interi (solitamente a&nbsp;10 o&nbsp;12&nbsp;bit). |
| **.VLT** | Testuale (1D&nbsp;/&nbsp;3D) | Fotocamere Panasonic VariCam e&nbsp;serie Lumix (S1H, S5, S5II, GH5, GH6, ecc.) | Griglia fissa **17×17×17** e&nbsp;nomi file fino a&nbsp;**8&nbsp;caratteri** (il&nbsp;convertitore adatta il&nbsp;nome automaticamente). |
| **Hald CLUT** | Raster (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, trasferimento di&nbsp;preset dagli editor fotografici | Cubo colore sviluppato in&nbsp;un’immagine quadrata (Level&nbsp;4–16). |
| **OBS CLUT** | Raster (PNG) | OBS Studio, XSplit Broadcaster | Tabella a&nbsp;mosaico **64³** da&nbsp;**512×512&nbsp;px** (8×8&nbsp;riquadri). Si&nbsp;carica istantaneamente nella memoria video. |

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
