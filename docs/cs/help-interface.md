# Rychlý start a přehled rozhraní

## Rychlý start

Pokud potřebujete jen převést jeden nebo více LUT bez složitého nastavování:

1. **Přidejte soubory** — přetáhněte požadované LUT (nebo celou složku / ZIP archiv) přímo do oblasti importu v levém panelu nebo na ni klikněte a vyberte soubory ručně.
2. **Vyberte výstupní formát** — v seznamu zaškrtněte požadovaný formát (například **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** nebo **OBS CLUT**).
3. **Klikněte na „Převést“** — program zkontroluje LUT na chyby, provede přepočet pro zvolenou velikost mřížky a nabídne uložení hotového souboru nebo strukturovaného ZIP archivu.

Pokud si chcete vytvořit vlastní LUT od nuly, jemně doladit parametry převodu nebo vizuálně vybrat nejlepší LUT na kalibračních tabulkách a vlastních fotografiích, níže najdete stručný přehled všech modulů programu.

---

## Přehled modulů programu

Okno **Aura LUT Converter** je rozděleno na horní lištu s hlavní nabídkou a tři panely se čtyřmi pracovními moduly, které pokrývají celý cyklus práce s barvami.

### 1. Hlavní nabídka

* **Klávesové zkratky** — kompletní tahák klávesových kombinací pro váš operační systém.
* **Nastavení** — volba barevného gamutu zobrazení (**sRGB** / **Display P3**), viditelnost modulů, chování fronty a oznámení, formát a kvalita snímků obrazovky, ukládání nastavení a nahraných fotografií mezi relacemi a parametry diagnostiky LUT.
* **Nápověda** — podrobné návody, taháky pro fotoeditory, technické specifikace a otázky s odpověďmi.
* **O programu** — stručný popis možností, historie verzí a informace o autorovi.
* **Jazyk** — okamžité přepnutí jazyka rozhraní a dokumentace (20 jazyků).

### 2. Generátor Identity Hald CLUT

Modul v horní části levého panelu (lze jej vypnout v [nastavení](help-settings.md)) vytváří referenční neutrální tabulku bez barevných úprav (bezztrátový 16bitový **PNG**) pro sejmutí barevné úpravy z libovolného editoru:

* **Level 4–16** — generuje čtvercový **Hald CLUT** odpovídající 3D mřížce od **16³** do **256³**.
* **OBS CLUT (64³)** — vytváří **Hald CLUT** s dlaždicovou strukturou (8×8 dlaždic, 512×512 px) pro OBS Studio a XSplit.

### 3. Převodník

Hlavní pracovní modul v levém panelu pro dekódování, kontrolu a přepočet souborů pomocí tetraedrické 3D interpolace:

* **Oblast importu a fronta souborů** — přijímá jednotlivé soubory, celé složky a ZIP archivy přetažením (Drag & Drop) nebo přes průzkumník a automaticky odstraňuje duplicity. Obsahuje nástroje pro hromadný výběr, inverzi, řazení a vyčištění, kontroluje každý LUT a upozorňuje na prázdné (identity) soubory, šum, doostření, přerušení křivek nebo vinětaci.
* **Výstupní formát LUT** — formát exportu. Můžete vybrat více formátů najednou — program pak výsledky roztřídí do podsložek uvnitř jednoho ZIP archivu.
* **Velikost výstupní mřížky** — určuje hustotu výsledné 3D krychle („1:1“ zachová původní hustotu, pro **.VLT** je pevně nastaveno **17³** a pro **OBS CLUT** — **64³**).

### 4. Vizuální monitor

Interaktivní modul v prostředním panelu pro okamžitou vizuální kontrolu LUT vybraného ve frontě:

* **Okno zobrazení** — ve výchozím nastavení je zobrazení vypnuté; po zapnutí funguje ve třech režimech: **„Clona“** (rozdělené zobrazení s posuvnou clonou), **„LUT“** a **„Originál“**.
* **Ovládání zobrazení** — zapnutí a vypnutí zobrazení a přepínač režimů.
* **Intenzita LUT (0–100%)** — plynule reguluje sílu aplikace LUT. Dvojitým kliknutím na popisek nebo procentuální hodnotu se posuvník vrátí na 100%.
* **Navigace v galerii a snímek** — tlačítka „Zpět“ a „Vpřed“ pro listování kalibračními tabulkami a fotografiemi z galerie a tlačítko pro rychlé uložení srovnávacího snímku.

### 5. Galerie kalibračních tabulek a fotografií

Modul v pravém panelu pro výběr snímku, na kterém se kontroluje účinek LUT:

* **Kalibrační tabulky** — 9 vestavěných testovacích tabulek pro hodnocení pleťových tónů, plynulosti přechodů a ořezu ve světlech a stínech s podrobnými nápovědami ke každé tabulce.
* **Vlastní fotografie** — možnost nahrát až 15 vlastních snímků pro ověření LUT na reálných záběrech a v případě potřeby je uložit mezi relacemi.

Každá miniatura v galerii má vlastní přepínač, který řídí její účast při postupném prohlížení. Když je přepínač zapnutý, tabulka nebo fotografie se účastní listování šipkami <kbd>←</kbd> / <kbd>→</kbd> na klávesnici i tlačítky „Zpět“ / „Vpřed“ pod oknem zobrazení.

Vypnutím nepotřebných miniatur je z galerie nesmažete, ale při listování se přeskočí — můžete si tak sestavit krátkou pracovní sadu ze dvou nebo tří vhodných snímků či tabulek a rychle přepínat jen mezi nimi.

Kromě toho jsou v záhlaví podsekcí „Tabulky“ a „Moje fotky“ společné přepínače, které umožňují jedním kliknutím vypnout všechny tabulky nebo všechny nahrané fotografie (za předpokladu, že v sousední podsekci zůstane alespoň jedna aktivní položka) a znovu najednou zapnout všechny tabulky nebo fotky, které byly zapnuté před hromadným vypnutím.
<br>

> [!NOTE]
> Najeďte kurzorem na ikony <span data-icon="tipInfo"></span> a <span data-icon="tipHelp"></span> vedle prvků rozhraní, zobrazí se podrobné nápovědy o jejich fungování.
