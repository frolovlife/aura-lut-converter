# Domande frequenti (FAQ)

<details>
<summary>Le&nbsp;mie foto e&nbsp;le&nbsp;mie LUT vengono caricate su&nbsp;qualche server?</summary>

No. Tutta l’elaborazione, la&nbsp;generazione delle tabelle, il&nbsp;rendering dell’anteprima e&nbsp;la&nbsp;creazione degli archivi ZIP avvengono esclusivamente nella memoria operativa del&nbsp;tuo browser. I&nbsp;tuoi file e&nbsp;i&nbsp;preset personali non lasciano mai il&nbsp;tuo computer.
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
<summary>Perché alcuni file vengono saltati con&nbsp;lo&nbsp;stato «Già .CUBE 33³»?</summary>

Se&nbsp;il&nbsp;file in&nbsp;ingresso ha&nbsp;già esattamente lo&nbsp;stesso formato e&nbsp;la&nbsp;stessa dimensione di&nbsp;griglia selezionati in&nbsp;uscita (ad&nbsp;esempio convertendo **.CUBE 33³** in&nbsp;**.CUBE 33³**), il&nbsp;convertitore lo&nbsp;salta per&nbsp;evitare di&nbsp;riscrivere inutilmente un&nbsp;file identico. Se&nbsp;devi salvare la&nbsp;tabella in&nbsp;un&nbsp;altro formato o&nbsp;cambiare la&nbsp;densità del&nbsp;cubo, seleziona il&nbsp;formato o&nbsp;la&nbsp;dimensione di&nbsp;griglia corrispondente.
</details>

<details>
<summary>Perché i&nbsp;colori nell’anteprima possono differire leggermente dal mio editor video o&nbsp;lettore?</summary>

La&nbsp;visualizzazione dipende dalla gamma cromatica del&nbsp;tuo monitor (**sRGB** o&nbsp;**Display P3**, selezionabile nell’intestazione del&nbsp;convertitore) e&nbsp;dallo spazio colore del&nbsp;filmato originale (**Rec.709** rispetto a&nbsp;**Log / HLG / PQ**). Il&nbsp;convertitore applica la&nbsp;LUT direttamente nello spazio della gamma scelta, senza spostamenti gamma nascosti del&nbsp;sistema o&nbsp;regolazioni colore aggiuntive dell’editor.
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
<summary>Perché le&nbsp;mie 1D&nbsp;LUT vengono convertite in&nbsp;un&nbsp;cubo 3D&nbsp;65³?</summary>

I&nbsp;formati **.3DL**, **.VLT**, **Hald CLUT** e&nbsp;**OBS CLUT** sono per&nbsp;loro natura tridimensionali (3D). Affinché tu&nbsp;possa utilizzare le&nbsp;tue curve 1D&nbsp;in qualsiasi programma, fotocamera o&nbsp;lettore streaming senza la&nbsp;minima perdita di&nbsp;fluidità tonale, il&nbsp;convertitore espande automaticamente la&nbsp;tabella 1D&nbsp;in un&nbsp;cubo 3D&nbsp;ad&nbsp;alta densità di&nbsp;**65×65×65**.
</details>

<details>
<summary>Perché alcune delle mie 1D&nbsp;LUT non vengono riconosciute correttamente?</summary>

Programmi e&nbsp;calibratori diversi possono usare la&nbsp;stessa estensione file (ad&nbsp;esempio **.lut**, **.1dl** o&nbsp;**.1dlut**) per&nbsp;formati strutturalmente differenti&nbsp;— dalle tabelle testuali Iridas ai file binari proprietari, fino a&nbsp;curve con&nbsp;intestazioni non standard o&nbsp;tabelle con&nbsp;shaper integrato. In&nbsp;assenza di&nbsp;uno standard unico per&nbsp;tali estensioni, un&nbsp;parser universale non può sempre riconoscere in&nbsp;modo univoco un&nbsp;dialetto raro. In&nbsp;questi casi si&nbsp;consiglia di&nbsp;esportare preventivamente la&nbsp;tabella dal programma originale nel&nbsp;formato standard **.CUBE**.
</details>
