# Come applicare le&nbsp;LUT nei diversi programmi

Di&nbsp;seguito sono raccolte brevi istruzioni per&nbsp;caricare le&nbsp;LUT pronte all’uso nei più diffusi editor video, editor fotografici, software di&nbsp;streaming e&nbsp;app mobili.

<details>
<summary>Adobe Premiere Pro</summary>

1. Apri l’area di&nbsp;lavoro **Color** (Colore) o&nbsp;il&nbsp;pannello **Lumetri Color** (Colore Lumetri).
2. Per&nbsp;una correzione tecnica di&nbsp;base (ad&nbsp;esempio conversione da&nbsp;Log a&nbsp;Rec.709), apri la&nbsp;scheda **Basic Correction (Correzione di&nbsp;base)&nbsp;→ Input LUT (LUT di&nbsp;input)&nbsp;→ Browse... (Sfoglia...)** e&nbsp;seleziona il&nbsp;file **.CUBE**.
3. Per&nbsp;un&nbsp;look creativo, apri la&nbsp;scheda **Creative (Creativo)&nbsp;→ Look&nbsp;→ Browse... (Sfoglia...)**, scegli il&nbsp;file **.CUBE** e&nbsp;regola l’intensità tramite il&nbsp;cursore **Intensity (Intensità)**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Apri le&nbsp;impostazioni del&nbsp;progetto (**File&nbsp;→ Project Settings** oppure l’icona dell’ingranaggio in&nbsp;basso a&nbsp;destra) e&nbsp;vai alla sezione **Color Management** (Gestione colore).
2. Nel&nbsp;riquadro **Lookup Tables** (Tabelle LUT), fai clic su&nbsp;**Open LUT Folder** (Apri cartella LUT), copia i&nbsp;tuoi file **.CUBE** o&nbsp;**.3DL** nella cartella aperta, fai clic su&nbsp;**Update Lists** (Aggiorna elenchi) e&nbsp;poi su&nbsp;**Save** (Salva).
3. Passa alla scheda **Color**, fai clic con&nbsp;il&nbsp;tasto destro sul nodo desiderato, scegli **LUT** e&nbsp;indica il&nbsp;file aggiunto (oppure trascina la&nbsp;LUT direttamente dal pannello **LUTs** in&nbsp;alto a&nbsp;sinistra sul nodo).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Apri il&nbsp;pannello **Adjustments** (Regolazioni) e&nbsp;crea un&nbsp;livello di&nbsp;regolazione **Color Lookup** (Consultazione colore).
2. Nel&nbsp;pannello **Properties** (Proprietà), fai clic sull’elenco a&nbsp;discesa **3DLUT File (File 3DLUT)&nbsp;→ Load 3D&nbsp;LUT... (Carica 3D&nbsp;LUT...)**.
3. Seleziona il&nbsp;file **.CUBE** o&nbsp;**.3DL**. L’intensità dell’effetto può essere regolata gradualmente tramite l’opacità del&nbsp;livello (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. Nella parte inferiore del&nbsp;pannello **Layers** (Livelli), fai clic sull’icona dei livelli di&nbsp;regolazione (**Adjustments**) e&nbsp;scegli **LUT**.
2. Nella finestra che si&nbsp;apre, fai clic su&nbsp;**Load LUT...** (Carica LUT...) e&nbsp;seleziona il&nbsp;file **.CUBE** o&nbsp;**.3DL**.
3. Se&nbsp;necessario, regola l’opacità del&nbsp;livello (*Opacity*) o&nbsp;il&nbsp;metodo di&nbsp;fusione.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Apri il&nbsp;browser degli effetti (**Effects**, scorciatoia <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) e&nbsp;cerca l’effetto **Custom LUT** (LUT personalizzata) nella categoria **Color**.
2. Trascina **Custom LUT** sulla clip desiderata o&nbsp;su&nbsp;un&nbsp;livello di&nbsp;regolazione nella timeline.
3. Nell’inspector a&nbsp;destra, apri l’elenco **LUT&nbsp;→ Choose Custom LUT... (Scegli LUT personalizzata...)**, seleziona il&nbsp;file **.CUBE** e&nbsp;regola l’intensità con&nbsp;il&nbsp;cursore **Mix**.
</details>

<details>
<summary>OBS Studio</summary>

1. Nel&nbsp;riquadro **Sources** (Fonti), fai clic con&nbsp;il&nbsp;tasto destro sulla fotocamera, cattura gioco o&nbsp;scena e&nbsp;seleziona **Filters** (Filtri).
2. Nella sezione **Effect Filters** (Filtri effetto), fai clic su&nbsp;**+** e&nbsp;aggiungi il&nbsp;filtro **Apply LUT** (Applica LUT).
3. Fai clic su&nbsp;**Browse** (Sfoglia) e&nbsp;seleziona un&nbsp;file **.CUBE** o&nbsp;**OBS CLUT** (`*_OBS.png`), quindi regola l’intensità con&nbsp;il&nbsp;cursore **Amount** (Quantità).
</details>

<details>
<summary>Concat</summary>

L’interfaccia di&nbsp;**Concat** è&nbsp;identica su&nbsp;tutte le&nbsp;piattaforme (Windows, macOS, Linux, Android, iOS):
1. Apri il&nbsp;progetto, seleziona la&nbsp;clip video desiderata nella timeline e&nbsp;apri il&nbsp;pannello **Adjust** (Regola) o&nbsp;**Filters** (Filtri).
2. Vai alla categoria **LUT**, premi il&nbsp;pulsante di&nbsp;importazione (**+&nbsp;/ Import**) e&nbsp;scegli il&nbsp;file **.CUBE**.
3. Regola l’intensità di&nbsp;applicazione della LUT con&nbsp;il&nbsp;cursore.

*Nota:* in&nbsp;alcune build mobili recenti di&nbsp;Concat gli sviluppatori hanno temporaneamente nascosto il&nbsp;pulsante di&nbsp;importazione delle LUT personalizzate durante l’aggiornamento del&nbsp;motore&nbsp;— non appena la&nbsp;funzione tornerà, l’importazione funzionerà esattamente allo stesso modo.
</details>

<details>
<summary>Movavi</summary>

1. Vai alla scheda **Filtri** (icona della bacchetta magica nel&nbsp;pannello a&nbsp;sinistra) e&nbsp;apri la&nbsp;categoria **LUT**.
2. Fai clic su&nbsp;**Aggiungi LUT** (oppure sull’icona **+**) e&nbsp;seleziona il&nbsp;file **.CUBE** o&nbsp;**.3DL** sul computer.
3. Trascina la&nbsp;LUT aggiunta sul frammento video desiderato nella timeline e&nbsp;regola l’intensità facendo clic sull’icona a&nbsp;stella sulla clip.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Apri la&nbsp;scheda **Adjustment** (Regolazione) nel&nbsp;menu in&nbsp;alto a&nbsp;sinistra e&nbsp;vai alla sezione **LUT**.
2. Fai clic su&nbsp;**Import** (Importa) e&nbsp;carica il&nbsp;file **.CUBE** o&nbsp;**.3DL**.
3. Trascina la&nbsp;LUT caricata su&nbsp;una traccia sopra il&nbsp;video e&nbsp;regolane l’intensità con&nbsp;il&nbsp;cursore **Strength** (Intensità).
</details>

<details>
<summary>VN Video Editor</summary>

1. Seleziona il&nbsp;video nella timeline, premi **Filter** (Filtro) nel&nbsp;menu in&nbsp;basso e&nbsp;poi il&nbsp;pulsante **+** (Aggiungi) a&nbsp;sinistra dell’elenco dei filtri.
2. Premi **Import from File App** (Importa dall’app File) oppure invia il&nbsp;file **.CUBE** a&nbsp;VN tramite il&nbsp;menu di&nbsp;sistema «Condividi».
3. Crea o&nbsp;seleziona una cartella per&nbsp;i&nbsp;preset, applica la&nbsp;LUT importata alla clip e&nbsp;regolane l’intensità.
</details>
