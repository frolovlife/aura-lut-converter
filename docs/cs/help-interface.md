# Přehled rozhraní a modulů programu

Okno **Aura LUT Converter** je rozděleno na horní lištu s hlavní nabídkou a tři pracovní moduly, které pokrývají celý postup: od vytvoření šablony Identity Hald CLUT až po dávkový převod a vizuální kontrolu.

## 1. Hlavní nabídka

* **Barevný gamut (`sRGB` / `Display P3`)** — přepíná barevný profil oblasti náhledu (`Display P3` je aktivní na monitorech a v prohlížečích s podporou širokého gamutu).
* **Klávesové zkratky** — otevře tahák klávesových zkratek a akcí myši pro frontu, náhled a okno dokumentace.
* **Nápověda** — podrobné návody, taháky pro fotoeditory, přehled formátů a časté dotazy.
* **O programu** — možnosti programu, úplný seznam funkcí a informace o verzi.
* **Jazyk** — okamžité přepnutí rozhraní a celé dokumentace mezi 20 jazyky.

## 2. Generátor Identity Hald CLUT

Modul v levé horní části obrazovky vytváří neutrální referenční tabulku bez barevných úprav (bezztrátový 16bitový PNG) pro zachycení úprav z libovolného editoru:

* **Level 4–16** — generuje čtvercovou Hald CLUT odpovídající 3D mřížce od **16³** do **256³** (optimální rovnováha rychlosti a přesnosti je **Level 8**, **64³**).
* **OBS CLUT (64³)** — vytvoří čtvercovou tabulku **512×512 px** s dlaždicovou strukturou připravenou pro filtr **Použít LUT** v OBS Studio.

## 3. Dávkový převodník LUT

Hlavní pracovní modul v levém sloupci pro dekódování, kontrolu a přepočet souborů pomocí tetraedrální interpolace:

* **Filtr vstupní velikosti** — před převodem odfiltruje rastrové Hald CLUT s nežádoucími rozměry (`Auto` umožňuje převádět všechny podporované velikosti).
* **Výstupní formáty** — vícenásobný výběr `.CUBE`, `.3DL`, `.VLT` a `OBS CLUT`. Při výběru více formátů najednou je výsledný ZIP archiv roztřídí do samostatných složek.
* **Velikost výstupní mřížky** — určuje hustotu cílové 3D krychle (`Auto` zachová původní rozměr; pro `.VLT` je pevně nastaveno **17³**, pro `OBS CLUT` **64³**).
* **Fronta souborů** — podporuje přetažení myší, hromadný výběr a odstraňování souborů (všechny zkratky klávesnice a myši najdete v taháku v hlavní nabídce).
* **Diagnostika a čištění** — automaticky zvýrazní neplatné soubory a upozorní na možné potíže (prázdná LUT beze změn, ořez rozsahu, prudké barevné skoky). Tlačítko **Odebrat neplatné** jedním kliknutím vyčistí soubory s chybami.

## 4. Náhled LUT

Interaktivní modul v pravém sloupci pro okamžitou kontrolu vybrané LUT z fronty:

* **Porovnávací okno** — tažením clony porovnáte původní snímek (vlevo) a výsledek s LUT (vpravo).
* **Intenzita LUT (0%–100%)** — plynule upravuje sílu použité LUT. Dvojklik na popisek nebo procenta vrátí posuvník na **100%**.
* **Testovací tabulky a vlastní fotografie** — 8 vestavěných kalibračních tabulek (filmový mix, pleťové tóny, 24políčková tabulka, přechody, ořez, zónový systém, vektoroskop a barevný gamut) plus načítání vlastních obrázků.
* **Ovládání zobrazení** — tlačítko oka zapíná a vypíná náhled a přepínač režimů vedle seznamu rychle přepne zobrazení na **Clonu**, **S LUT** nebo **Bez LUT**.
