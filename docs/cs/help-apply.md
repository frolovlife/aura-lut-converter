# Jak používat LUT v&nbsp;různých programech

Níže jsou uvedeny stručné návody pro&nbsp;načtení hotových tabulek LUT v&nbsp;nejrozšířenějších videoeditorech, fotoeditorech, streamovacích programech a&nbsp;mobilních aplikacích.

<details>
<summary>Adobe Premiere Pro</summary>

1. Otevřete pracovní plochu **Color** (Barvy) nebo panel **Lumetri Color** (Barvy Lumetri).
2. Pro&nbsp;základní technickou korekci (např.&nbsp;převod z&nbsp;Log do&nbsp;Rec.709) otevřete kartu **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** a&nbsp;vyberte soubor **.CUBE**.
3. Pro&nbsp;kreativní barevné ladění otevřete kartu **Creative&nbsp;→ Look&nbsp;→ Browse...**, vyberte soubor **.CUBE** a&nbsp;v&nbsp;případě potřeby upravte sílu posuvníkem **Intensity**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Otevřete nastavení projektu (**File&nbsp;→ Project Settings** nebo ikonu ozubeného kola vpravo dole) a&nbsp;přejděte do&nbsp;sekce **Color Management**.
2. V&nbsp;bloku **Lookup Tables** klikněte na&nbsp;**Open LUT Folder**, zkopírujte své soubory **.CUBE** nebo **.3DL** do&nbsp;otevřené složky, klikněte na&nbsp;**Update Lists** a&nbsp;poté na&nbsp;**Save**.
3. Přejděte na&nbsp;stránku **Color**, klikněte pravým tlačítkem myši na&nbsp;požadovaný uzel (node), zvolte **LUT** a&nbsp;vyberte přidaný soubor (nebo přetáhněte LUT přímo z&nbsp;panelu **LUTs** vlevo nahoře na&nbsp;uzel).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Otevřete panel **Adjustments** (Přizpůsobení) a&nbsp;vytvořte vrstvu úprav **Color Lookup** (Vyhledávání barev).
2. V&nbsp;panelu **Properties** (Vlastnosti) klikněte na&nbsp;rozbalovací seznam **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...**.
3. Vyberte soubor **.CUBE** nebo **.3DL**. Intenzitu efektu lze plynule regulovat krytím vrstvy (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. Ve&nbsp;spodní části panelu **Layers** (Vrstvy) klikněte na&nbsp;ikonu vrstev úprav (**Adjustments**) a&nbsp;zvolte **LUT**.
2. V&nbsp;otevřeném okně klikněte na&nbsp;**Load LUT...** a&nbsp;vyberte soubor **.CUBE** nebo **.3DL**.
3. V&nbsp;případě potřeby upravte krytí vrstvy (*Opacity*) nebo režim prolnutí.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Otevřete prohlížeč efektů (**Effects**, zkratka <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) a&nbsp;najděte efekt **Custom LUT** v&nbsp;kategorii **Color**.
2. Přetáhněte **Custom LUT** na&nbsp;požadovaný klip nebo vrstvu úprav na&nbsp;časové ose.
3. V&nbsp;inspektoru vpravo otevřete seznam **LUT&nbsp;→ Choose Custom LUT...**, vyberte soubor **.CUBE** a&nbsp;nastavte intenzitu posuvníkem **Mix**.
</details>

<details>
<summary>OBS Studio</summary>

1. V&nbsp;bloku **Sources** (Zdroje) klikněte pravým tlačítkem myši na&nbsp;kameru, záznam hry nebo scénu a&nbsp;zvolte **Filters** (Filtry).
2. V&nbsp;sekci **Effect Filters** (Efektové filtry) klikněte na&nbsp;**+** a&nbsp;přidejte filtr **Apply LUT** (Použít LUT).
3. Klikněte na&nbsp;**Browse** (Procházet) a&nbsp;vyberte soubor **.CUBE** nebo **OBS CLUT** (`*_OBS.png`), poté upravte sílu posuvníkem **Amount** (Množství).
</details>

<details>
<summary>Concat</summary>

Rozhraní **Concat** je&nbsp;na&nbsp;všech platformách (Windows, macOS, Linux, Android, iOS) uspořádáno stejně:
1. Otevřete projekt, vyberte požadovaný videoklip na&nbsp;časové ose a&nbsp;otevřete panel **Adjust** (Upravit) nebo **Filters** (Filtry).
2. Přejděte do&nbsp;kategorie **LUT**, klepněte na&nbsp;tlačítko importu (**+&nbsp;/ Import**) a&nbsp;zvolte soubor **.CUBE**.
3. Upravte intenzitu působení LUT pomocí posuvníku.

*Poznámka:* v&nbsp;některých nejnovějších mobilních sestaveních Concat vývojáři dočasně skryli tlačítko pro&nbsp;import vlastních LUT během aktualizace enginu&nbsp;— jakmile se&nbsp;funkce vrátí, bude import fungovat stejným postupem.
</details>

<details>
<summary>Movavi</summary>

1. Přejděte na&nbsp;kartu **Filtry** (ikona kouzelné hůlky v&nbsp;levém panelu) a&nbsp;otevřete kategorii **LUT**.
2. Klikněte na&nbsp;**Přidat LUT** (nebo na&nbsp;ikonu **+**) a&nbsp;vyberte soubor **.CUBE** nebo **.3DL** v&nbsp;počítači.
3. Přetáhněte přidaný LUT na&nbsp;požadovaný úsek videa na&nbsp;časové ose a&nbsp;upravte sílu kliknutím na&nbsp;ikonu hvězdičky na&nbsp;klipu.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Otevřete kartu **Adjustment** (Úpravy) v&nbsp;levém horním menu a&nbsp;přejděte do&nbsp;sekce **LUT**.
2. Klikněte na&nbsp;**Import** (Importovat) a&nbsp;načtěte soubor **.CUBE** nebo **.3DL**.
3. Přetáhněte načtený LUT na&nbsp;stopu nad videem a&nbsp;regulujte jeho sílu posuvníkem **Strength**.
</details>

<details>
<summary>VN Video Editor</summary>

1. Vyberte video na&nbsp;časové ose, klepněte na&nbsp;**Filter** (Filtr) ve&nbsp;spodním menu a&nbsp;poté na&nbsp;tlačítko **+** (Přidat) vlevo od&nbsp;seznamu filtrů.
2. Klepněte na&nbsp;**Import from File App** (Importovat z&nbsp;aplikace Soubory) nebo odešlete soubor **.CUBE** do&nbsp;VN přes systémovou nabídku «Sdílet».
3. Vytvořte nebo vyberte složku presetů, aplikujte importovaný LUT na&nbsp;klip a&nbsp;upravte jeho intenzitu.
</details>
