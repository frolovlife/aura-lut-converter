# Vizuální kontrola a výběr LUT

Vestavěný modul **Vizuální monitor** umožňuje posoudit účinek libovolného přidaného LUT v reálném čase ještě před převodem — jak na profesionálních kalibračních tabulkách, tak na vašich vlastních fotografiích.

## Kalibrační tabulky a vlastní fotografie

* **9 vestavěných kalibračních tabulek.** V galerii pravého panelu vybírejte specializované tabulky pro rychlou diagnostiku expozice, kontrastu, vyvážení bílé, pleťových tónů, plynulosti přechodů a barevných prostorů. Najeďte kurzorem na ikonu <span data-icon="tipInfo"></span> vedle miniatury a zobrazí se tip, na co se přesně zaměřit.
* **Přidání vlastních fotografií.** Klikněte na tlačítko **„+ Foto“** v podsekci **„Moje fotky“** pravého panelu nebo přetáhněte až **15 obrázků** přímo do galerie. Vaše fotografie se neodesílají na internet a zpracovávají se na **GPU (WebGL2)** v reálném čase. V případě potřeby je lze uložit mezi relacemi v [nastavení](help-settings.md). Snímky s rozlišením nad **4K (3840 px)** se při načtení zmenší na tento limit.
* **Volba barevného gamutu náhledu.** V nastavení můžete přepínat mezi **sRGB** a **Display P3** (pokud váš monitor a prohlížeč podporují široký barevný gamut). Podrobnosti o práci s oběma gamuty najdete na stránce [nastavení programu](help-settings.md).

## Režimy srovnání

* **Zapnutí zobrazení a volba režimu.** Ve výchozím nastavení je vizuální monitor vypnutý — zapněte jej přepínačem vlevo dole v oblasti zobrazení a zvolte jeden ze tří režimů: **„Clona“** (rozdělené zobrazení s posuvnou clonou), **„LUT“** (LUT přes celou oblast zobrazení) nebo **„Originál“** (původní snímek přes celou oblast zobrazení).
* **Intenzita LUT (0–100%).** Posuvník pod oknem zobrazení plynule reguluje sílu působení LUT. Dvojitým kliknutím na popisek nebo procentuální hodnotu se síla vrátí na 100%.
* **Rychlý srovnávací snímek.** Klikněte na tlačítko **„Uložit snímek“** pod oknem zobrazení a uložte aktuální srovnávací záběr ve formátu **JPG** nebo **PNG**.
* **Klávesové zkratky.** Pro rychlé procházení LUT, přepínání tabulek a fotografií, změnu režimů zobrazení a ukládání snímků jsou k dispozici klávesové zkratky. Úplný přehled najdete v položce **Klávesové zkratky** v hlavní nabídce.

> [!TIP]
> **Úspora prostředků na slabších PC:** pokud pracujete na pomalejším počítači nebo jen procházíte a třídíte velkou frontu souborů bez nutnosti prohlížet každý z nich, vypněte zobrazení a zapínejte jej jen tehdy, když se chcete podívat na účinek konkrétního LUT v seznamu. Odpadne tak zátěž způsobená častým překreslováním 4K fotografií a načítáním objemných tabulek (**Hald CLUT Level 12/16**, **.CUBE 256³**) z disku, při jejichž otevření se náhled na 1–2 sekundy ztlumí se středovým indikátorem čekání.