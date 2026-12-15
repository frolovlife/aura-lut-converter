# Dávkový převod hotových LUT

**Aura LUT Converter** umožňuje v&nbsp;jednom kroku převést desítky či stovky barevných tabulek z&nbsp;jednoho formátu do&nbsp;druhého a&nbsp;s&nbsp;vysokou přesností změnit hustotu jejich mřížky.

## Podporované vstupní soubory

* **Rastrové obrazce:** **Hald CLUT** (Level&nbsp;4–16) a&nbsp;**OBS CLUT** ve&nbsp;formátech **PNG** a&nbsp;**TIFF** (8&nbsp;nebo 16&nbsp;bitů).
* **Textové 3D&nbsp;LUT:** **.CUBE**, **.3DL** a&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) libovolné kubické velikosti mřížky.
* **Textové 1D&nbsp;LUT:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (automaticky rozvinuté do&nbsp;plné 3D&nbsp;krychle 65³).

## Jak provést dávkový převod

1. **Přidejte soubory do&nbsp;fronty.**
   Přetáhněte požadované soubory (nebo celý obsah složky) do&nbsp;oblasti seznamu **Dávkového převodníku** nebo klikněte na&nbsp;**«Přidat soubory»**. Duplicitní soubory jsou automaticky odfiltrovány.
2. **Volitelně filtrujte vstupní obrázky Hald.**
   Pokud jste načetli složku se smíšenými soubory a&nbsp;chcete převést pouze obrazce určité úrovně (např.&nbsp;pouze **Level&nbsp;8**), vyberte požadovanou velikost v&nbsp;poli **«Vstupní filtr Hald»**. Tento filtr neovlivňuje hotové soubory **.CUBE**, **.3DL** a&nbsp;**.VLT**.
3. **Zvolte jeden nebo více výstupních formátů.**
   V&nbsp;nabídce **«Výstupní formát LUT»** zaškrtněte požadované formáty:
   * **.CUBE**&nbsp;— univerzální standard pro&nbsp;střih a&nbsp;color grading.
   * **.3DL**&nbsp;— pro&nbsp;klasické gradingové systémy a&nbsp;některé LUT boxy.
   * **.VLT**&nbsp;— pro&nbsp;kamery Panasonic VariCam a&nbsp;Lumix (pevná mřížka 17³ a&nbsp;názvy souborů do&nbsp;8&nbsp;znaků).
   * **OBS CLUT**&nbsp;— hotový soubor `*_OBS.png` pro&nbsp;filtr «Použít LUT» v&nbsp;OBS Studio.
4. **Nastavte velikost výstupní mřížky.**
   Pro&nbsp;naprostou většinu úloh zvolte **33×33×33**. Pokud má původní hustota krychle zůstat beze změny, zvolte **Jako zdroj (1:1)**.
5. **Spusťte převod.**
   Klikněte na&nbsp;**«Převést a&nbsp;uložit»** (nebo stiskněte <kbd>Enter</kbd>). Pokud se&nbsp;převádí jeden soubor do&nbsp;jednoho formátu, stáhne se&nbsp;přímo; u&nbsp;více souborů nebo formátů program vytvoří přehledný **archiv ZIP** (rozdělený do&nbsp;podsložek při výběru více výstupních formátů).

> [!NOTE]
> **Kontrola kvality a&nbsp;přeskakování zbytečných operací:** při načtení je&nbsp;každý LUT automaticky zkontrolován na&nbsp;vady (prázdná tabulka, šum, doostření, vinětace)&nbsp;— při zjištění problémů se&nbsp;v&nbsp;seznamu zobrazí varování. Program navíc automaticky přeskočí zbytečné převody, pokud zdrojový soubor již má zvolený formát a&nbsp;velikost mřížky.
