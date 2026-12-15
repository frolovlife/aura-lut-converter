# Jak stosować LUT-y w&nbsp;różnych programach

Poniżej zebrano krótkie instrukcje ładowania gotowych tablic LUT w&nbsp;najpopularniejszych edytorach wideo, edytorach zdjęć, programach do&nbsp;streamingu i&nbsp;aplikacjach mobilnych.

<details>
<summary>Adobe Premiere Pro</summary>

1. Otwórz obszar roboczy **Color** (Kolor) lub&nbsp;panel **Lumetri Color** (Kolor Lumetri).
2. Aby wykonać podstawową korekcję techniczną (np.&nbsp;konwersję z&nbsp;Log do&nbsp;Rec.709), otwórz kartę **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** i&nbsp;wybierz plik **.CUBE**.
3. Aby uzyskać efekt kreatywny, otwórz kartę **Creative&nbsp;→ Look&nbsp;→ Browse...**, wskaż plik **.CUBE** i&nbsp;w&nbsp;razie potrzeby dostosuj siłę działania suwakiem **Intensity**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Otwórz ustawienia projektu (**File&nbsp;→ Project Settings** lub&nbsp;ikona koła zębatego w&nbsp;prawym dolnym rogu) i&nbsp;przejdź do&nbsp;sekcji **Color Management**.
2. W&nbsp;bloku **Lookup Tables** kliknij **Open LUT Folder**, skopiuj swoje pliki **.CUBE** lub&nbsp;**.3DL** do&nbsp;otwartego folderu, kliknij **Update Lists**, a&nbsp;następnie **Save**.
3. Przejdź na&nbsp;stronę **Color**, kliknij prawym przyciskiem myszy wybrany węzeł (node), wybierz **LUT** i&nbsp;wskaż dodany plik (lub&nbsp;przeciągnij LUT bezpośrednio z&nbsp;panelu **LUTs** w&nbsp;lewym górnym rogu na&nbsp;węzeł).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Otwórz panel **Adjustments** (Dopasowania) i&nbsp;utwórz warstwę dopasowania **Color Lookup** (Wyszukiwanie kolorów).
2. W&nbsp;panelu **Properties** (Właściwości) kliknij rozwijaną listę **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...**.
3. Wybierz plik **.CUBE** lub&nbsp;**.3DL**. Intensywność efektu można płynnie regulować kryciem warstwy (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. U&nbsp;dołu panelu **Layers** (Warstwy) kliknij ikonę warstw dopasowania (**Adjustments**) i&nbsp;wybierz **LUT**.
2. W&nbsp;otwartym oknie kliknij **Load LUT...** i&nbsp;wskaż plik **.CUBE** lub&nbsp;**.3DL**.
3. W&nbsp;razie potrzeby dostosuj krycie warstwy (*Opacity*) lub&nbsp;tryb mieszania.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Otwórz przeglądarkę efektów (**Effects**, skrót <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) i&nbsp;znajdź efekt **Custom LUT** w&nbsp;sekcji **Color**.
2. Przeciągnij **Custom LUT** na&nbsp;wybrany klip lub&nbsp;warstwę dopasowania na&nbsp;osi czasu.
3. W&nbsp;inspektorze po&nbsp;prawej stronie otwórz listę **LUT&nbsp;→ Choose Custom LUT...**, wybierz plik **.CUBE** i&nbsp;ustaw intensywność suwakiem **Mix**.
</details>

<details>
<summary>OBS Studio</summary>

1. W&nbsp;bloku **Sources** (Źródła) kliknij prawym przyciskiem myszy kamerę, przechwytywanie gry lub&nbsp;scenę i&nbsp;wybierz **Filters** (Filtry).
2. W&nbsp;sekcji **Effect Filters** (Filtry efektów) kliknij **+** i&nbsp;dodaj filtr **Apply LUT** (Zastosuj LUT).
3. Kliknij **Browse** (Przeglądaj) i&nbsp;wskaż plik **.CUBE** lub&nbsp;**OBS CLUT** (`*_OBS.png`), a&nbsp;następnie wyreguluj siłę działania suwakiem **Amount** (Ilość).
</details>

<details>
<summary>Concat</summary>

Interfejs **Concat** działa tak samo na&nbsp;wszystkich platformach (Windows, macOS, Linux, Android, iOS):
1. Otwórz projekt, zaznacz wybrany klip wideo na&nbsp;osi czasu i&nbsp;otwórz panel **Adjust** (Dopasuj) lub&nbsp;**Filters** (Filtry).
2. Przejdź do&nbsp;kategorii **LUT**, dotknij przycisku importu (**+&nbsp;/ Import**) i&nbsp;wybierz plik **.CUBE**.
3. Wyreguluj intensywność działania LUT-a za&nbsp;pomocą suwaka.

*Uwaga:* w&nbsp;niektórych najnowszych mobilnych kompilacjach Concat twórcy tymczasowo ukryli przycisk importu własnych LUT-ów podczas aktualizacji silnika&nbsp;— gdy funkcja powróci, import będzie działał według tego samego schematu.
</details>

<details>
<summary>Movavi</summary>

1. Przejdź do&nbsp;karty **Filtry** (ikona różdżki w&nbsp;lewym panelu) i&nbsp;otwórz kategorię **LUT**.
2. Kliknij **Dodaj LUT** (lub&nbsp;ikonę **+**) i&nbsp;wybierz plik **.CUBE** lub&nbsp;**.3DL** na&nbsp;komputerze.
3. Przeciągnij dodany LUT na&nbsp;wybrany fragment wideo na&nbsp;osi czasu i&nbsp;dostosuj siłę działania, klikając ikonę gwiazdki na&nbsp;klipie.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Otwórz kartę **Adjustment** (Dopasowanie) w&nbsp;lewym górnym menu i&nbsp;przejdź do&nbsp;sekcji **LUT**.
2. Kliknij **Import** (Importuj) i&nbsp;wczytaj plik **.CUBE** lub&nbsp;**.3DL**.
3. Przeciągnij wczytany LUT na&nbsp;ścieżkę nad materiałem wideo i&nbsp;wyreguluj jego siłę suwakiem **Strength**.
</details>

<details>
<summary>VN Video Editor</summary>

1. Zaznacz wideo na&nbsp;osi czasu, dotknij **Filter** (Filtr) w&nbsp;dolnym menu, a&nbsp;następnie przycisku **+** (Dodaj) po&nbsp;lewej stronie listy filtrów.
2. Dotknij **Import from File App** (Importuj z&nbsp;aplikacji Pliki) lub&nbsp;wyślij plik **.CUBE** do&nbsp;VN przez systemowe menu «Udostępnij».
3. Utwórz lub&nbsp;wybierz folder presetów, zastosuj zaimportowany LUT do&nbsp;klipu i&nbsp;dostosuj jego intensywność.
</details>
