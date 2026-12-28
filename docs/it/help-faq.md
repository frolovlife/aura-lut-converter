# Domande frequenti (FAQ)

<details>
<summary>Le&nbsp;mie foto e&nbsp;le&nbsp;mie LUT vengono caricate su&nbsp;qualche server?</summary>

No. Tutta l’elaborazione, la generazione delle tabelle, il rendering del monitor visivo e la creazione degli archivi ZIP avvengono esclusivamente nella memoria RAM del tuo browser. I tuoi file e i preset personali non lasciano mai il tuo computer.
</details>

<details>
<summary>Quale livello Hald CLUT e&nbsp;quale dimensione della LUT di&nbsp;uscita devo scegliere?</summary>

Per&nbsp;la&nbsp;stragrande maggioranza dei lavori foto e&nbsp;video è&nbsp;ottimale generare un&nbsp;riferimento **Level&nbsp;8 (512×512&nbsp;px)** e&nbsp;scegliere una griglia **33×33×33** durante la&nbsp;conversione. Se&nbsp;lavori con&nbsp;sfumature morbide del&nbsp;cielo o&nbsp;materiale logaritmico (Log) in&nbsp;progetti cinematografici, utilizza **Level&nbsp;12** o&nbsp;**Level&nbsp;16** e&nbsp;una griglia di&nbsp;uscita **65×65×65**.
</details>

<details>
<summary>Perché usare un&nbsp;PNG a&nbsp;16&nbsp;bit invece di&nbsp;un&nbsp;normale PNG a&nbsp;8&nbsp;bit o&nbsp;JPEG per&nbsp;Hald CLUT?</summary>

Un’immagine a&nbsp;8&nbsp;bit memorizza solo 256&nbsp;livelli di&nbsp;luminosità per&nbsp;canale: quando si&nbsp;crea una LUT densa (**Level&nbsp;8** e&nbsp;superiori) ciò non basta, provocando gradini visibili (banding) sulle sfumature morbide del&nbsp;cielo e&nbsp;della pelle. È&nbsp;inoltre tassativamente vietato salvare una Hald CLUT in&nbsp;formato **JPEG**, poiché la&nbsp;compressione con&nbsp;perdita altera i&nbsp;valori esatti dei pixel e&nbsp;distrugge il&nbsp;cubo colore. Usa esclusivamente **PNG o&nbsp;TIFF a&nbsp;16&nbsp;bit senza perdita**.
</details>

<details>
<summary>Perché caricando un&nbsp;Hald CLUT è&nbsp;comparso un&nbsp;avviso di&nbsp;vignettatura, rumore o&nbsp;nitidezza?</summary>

Una 3D&nbsp;LUT memorizza solo una trasformazione globale del&nbsp;colore («colore in&nbsp;ingresso&nbsp;→ colore in&nbsp;uscita») e&nbsp;non può fisicamente riprodurre effetti locali come vignettatura, grana della pellicola, nitidezza, Texture, Clarity o&nbsp;Dehaze. Se&nbsp;questi cursori non sono stati disattivati in&nbsp;Lightroom, Camera Raw o&nbsp;Capture One prima di&nbsp;esportare la&nbsp;carta Hald, si&nbsp;trasformeranno in&nbsp;macchie cromatiche casuali e&nbsp;artefatti. Il&nbsp;convertitore ti&nbsp;avvisa prima di&nbsp;iniziare.
</details>

<details>
<summary>Perché il&nbsp;controllo dei difetti a&nbsp;volte sbaglia?</summary>

Quando si&nbsp;risalvano file **.CUBE** o&nbsp;**.3DL** già esistenti con&nbsp;un&nbsp;forte cambio di&nbsp;densità della griglia (ad&nbsp;esempio da&nbsp;**17³** a&nbsp;**65³**) o&nbsp;con curve artistiche estremamente contrastate, l’interpolazione matematica può assomigliare a&nbsp;microcontrasto o&nbsp;grana per&nbsp;l’algoritmo. Ciononostante, nella stragrande maggioranza dei casi funziona in&nbsp;modo eccellente e&nbsp;l’algoritmo viene costantemente perfezionato.
</details>

<details>
<summary>Perché il&nbsp;mio file .VLT è&nbsp;stato rinominato con&nbsp;un&nbsp;nome corto di&nbsp;8&nbsp;caratteri e&nbsp;griglia 17³?</summary>

Le&nbsp;dimensioni compatte del&nbsp;cubo **17³** e&nbsp;i&nbsp;nomi corti nello standard **8.3** (fino a&nbsp;8&nbsp;caratteri ASCII senza spazi) sono requisiti tecnici delle fotocamere più datate delle serie **Panasonic VariCam e&nbsp;Lumix**, tuttora ampiamente utilizzate nelle riprese. Affinché il&nbsp;firmware di&nbsp;tali fotocamere riconosca con&nbsp;certezza il&nbsp;file dalla scheda di&nbsp;memoria, il&nbsp;convertitore adegua automaticamente il&nbsp;nome e&nbsp;la&nbsp;densità della griglia a&nbsp;questo standard.
</details>

<details>
<summary>Perché alcuni file vengono saltati con lo stato «Duplicato»?</summary>

Se un file di ingresso ha già esattamente lo stesso formato e la stessa dimensione di griglia selezionati in uscita (ad esempio convertendo **.CUBE 33³** in **.CUBE 33³**), il convertitore lo salta con lo stato **«Duplicato»** per non sovrascrivere inutilmente un file identico. Se desideri salvare nuovamente la tabella in un altro formato o modificare la densità del cubo, seleziona il formato o la dimensione di griglia appropriati.
</details>

<details>
<summary>Perché i colori nel monitor visivo possono apparire leggermente diversi rispetto al mio editor video o lettore?</summary>

La resa dipende dallo spazio colore del tuo monitor (**sRGB** o **Display P3** — selezionabile nelle [impostazioni](help-settings.md)) e dallo spazio colore del filmato originale (**Rec.709** rispetto a **Log / HLG / PQ**). Il monitor visivo applica il LUT direttamente nello spazio dello spettro scelto, senza variazioni gamma nascoste di sistema né ulteriori regolazioni colore dell’editor.
</details>

<details>
<summary>Perché OBS Studio ha&nbsp;bisogno del&nbsp;formato OBS CLUT se&nbsp;supporta già .CUBE?</summary>

Il&nbsp;formato **OBS CLUT** è&nbsp;una texture nativa per&nbsp;OBS Studio da&nbsp;**512×512&nbsp;px** (griglia 64³) che viene caricata direttamente nella memoria video senza parsing delle coordinate testuali né ricalcolo della griglia. In&nbsp;pratica offre tre vantaggi:
1. **Avvio e&nbsp;cambio scena istantanei** senza micro-scatti, anche quando sulle sorgenti sono attive più LUT pesanti.
2. **Maggiore densità della tabella (64³)** rispetto ai normali **.CUBE** (33³), eliminando gradini sulle sfumature morbide dello sfondo o&nbsp;dell’illuminazione dello streamer.
3. **Minore carico sulla GPU in&nbsp;tempo reale:** la&nbsp;texture 2D&nbsp;nativa in&nbsp;PNG/RGBA viene letta dallo shader di&nbsp;OBS direttamente con&nbsp;filtraggio bilineare hardware, particolarmente apprezzabile su&nbsp;PC poco potenti e&nbsp;portatili con&nbsp;grafica integrata.
</details>

<details>
<summary>È&nbsp;possibile trasferire un&nbsp;preset di&nbsp;Lightroom o&nbsp;Photoshop nel&nbsp;formato per&nbsp;OBS Studio?</summary>

Sì, e&nbsp;senza doppia conversione: nel&nbsp;generatore seleziona direttamente il&nbsp;riferimento **OBS CLUT (512×512&nbsp;px)**, applica ad&nbsp;esso il&nbsp;tuo preset in&nbsp;Lightroom o&nbsp;Photoshop ed&nbsp;esporta in&nbsp;PNG a&nbsp;16&nbsp;bit&nbsp;— il&nbsp;file ottenuto è&nbsp;pronto per&nbsp;essere utilizzato nel&nbsp;filtro «Applica LUT» in&nbsp;OBS Studio. Per&nbsp;maggiori dettagli sul trasferimento corretto dei preset consulta gli articoli su&nbsp;[Lightroom](help-lightroom.md) e&nbsp;[Photoshop](help-photoshop.md).
</details>

<details>
<summary>Perché le&nbsp;mie 1D&nbsp;LUT vengono convertite in&nbsp;un&nbsp;cubo 3D?</summary>

Affinché tu possa utilizzare le tue curve 1D in qualsiasi programma, fotocamera o lettore di streaming senza la minima perdita di fluidità nelle transizioni tonali, il convertitore espande automaticamente una tabella 1D in un cubo 3D completo. Se viene selezionata una dimensione specifica per la griglia di uscita, la curva 1D viene espansa direttamente in essa, mentre in modalità **«Come l’originale (1:1)»** viene utilizzata una griglia ad alta densità da **65³**.
</details>
