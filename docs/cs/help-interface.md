# Přehled rozhraní a modulů programu

Okno **Aura LUT Converter** je rozděleno na horní lištu s hlavní nabídkou a tři pracovní moduly, které pokrývají celý postup: od vytvoření šablony Hald CLUT až po dávkový převod a vizuální kontrolu.

## 1. Hlavní nabídka

* **Barevný gamut (`sRGB` / `Display P3`)** — přepínač barevného profilu oblasti náhledu.
* **Klávesové zkratky** — tahák klávesových zkratek.
* **Nápověda** — podrobné návody, taháky pro fotoeditory, přehled formátů a časté dotazy.
* **O programu** — možnosti programu, úplný seznam funkcí a informace o verzi.
* **Jazyk** — přepínač jazyka rozhraní a dokumentace.

## 2. Generátor Identity Hald CLUT

Modul v levé horní části obrazovky vytváří neutrální referenční tabulku bez barevných úprav (bezztrátový 16bitový PNG) pro zachycení úprav z libovolného editoru:

* **Level 4–16** — generuje čtvercovou Hald CLUT odpovídající 3D mřížce od **16³** do **256³**.
* **OBS CLUT (64³)** — vytvoří Hald CLUT s dlaždicovou strukturou pro OBS Studio a XSplit.

## 3. Dávkový převodník LUT

Hlavní pracovní modul v levém sloupci pro dekódování, kontrolu a přepočet souborů pomocí tetraedrální interpolace:

* **Filtr vstupních Hald** — před převodem odfiltruje rastrové Hald CLUT s nežádoucími rozměry (`Auto` umožňuje převádět všechny podporované velikosti).
* **Výstupní formát LUT** — formát LUT při exportu. Lze vybrat více možností najednou.
* **Velikost výstupní mřížky** — určuje hustotu cílové 3D krychle (`Auto` zachová původní rozměr, pro `.VLT` je pevně nastaveno **17³**, pro `OBS CLUT` **64³**).
* **Fronta importovaných souborů** — podporuje přetažení myší, hromadný výběr a odstraňování souborů z fronty. Zvýrazňuje vyřazené soubory a upozorňuje na možné potíže.

## 4. Náhled LUT

Interaktivní modul v pravém sloupci pro okamžitou kontrolu vybrané LUT z fronty:

* **Okno náhledu** — má tři režimy: s clonou (výchozí), s LUT a bez LUT.
* **Intenzita LUT (0%–100%)** — plynule upravuje sílu použité LUT. Dvojklik na popisek nebo procenta vrátí posuvník na 100 %.
* **Ovládání zobrazení** — tlačítko pro zapnutí a vypnutí náhledu a přepínač režimů.
* **Testovací tabulky a fotografie** — vestavěné kalibrační tabulky a vámi nahrané fotografie.

<br>

> [!NOTE]
> Najeďte kurzorem na ikony <span data-icon="info"></span> a <span data-icon="help"></span> vedle ovládacích prvků rozhraní a zobrazí se podrobné tipy k jejich funkci.
