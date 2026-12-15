# Konwersja wsadowa gotowych LUT-ów

**Aura LUT Converter** pozwala w&nbsp;jednym przebiegu przekonwertować dziesiątki, a&nbsp;nawet setki tablic kolorów z&nbsp;jednego formatu na&nbsp;inny oraz precyzyjnie zmienić gęstość ich siatki.

## Obsługiwane pliki wejściowe

* **Plansze rastrowe:** **Hald CLUT** (Level&nbsp;4–16) oraz **OBS CLUT** w&nbsp;formatach **PNG** i&nbsp;**TIFF** (8- lub&nbsp;16-bitowe).
* **Tekstowe 3D&nbsp;LUT:** **.CUBE**, **.3DL** oraz **.VLT** (Panasonic VariCam&nbsp;/ Lumix) o&nbsp;dowolnym sześciennym rozmiarze siatki.
* **Tekstowe 1D&nbsp;LUT:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (automatycznie rozwijane do&nbsp;pełnego sześcianu 3D&nbsp;65³).

## Jak wykonać konwersję wsadową

1. **Dodaj pliki do&nbsp;kolejki.**
   Przeciągnij wybrane pliki (lub&nbsp;całą zawartość folderu) w&nbsp;obszar listy **Konwertera wsadowego** albo kliknij **«Dodaj pliki»**. Duplikaty są odfiltrowywane automatycznie.
2. **Opcjonalnie przefiltruj wejściowe obrazy Hald.**
   Jeśli wczytano folder z&nbsp;różnymi plikami i&nbsp;chcesz przekonwertować tylko plansze określonego poziomu (np.&nbsp;wyłącznie **Level&nbsp;8**), wybierz odpowiedni rozmiar w&nbsp;polu **«Filtr wejściowy Hald»**. Filtr ten nie wpływa na&nbsp;gotowe pliki **.CUBE**, **.3DL** i&nbsp;**.VLT**.
3. **Wybierz jeden lub&nbsp;kilka formatów wyjściowych.**
   W&nbsp;menu **«Wyjściowy format LUT»** zaznacz potrzebne formaty:
   * **.CUBE**&nbsp;— uniwersalny standard do&nbsp;montażu i&nbsp;korekcji barwnej.
   * **.3DL**&nbsp;— dla&nbsp;klasycznych systemów color gradingu oraz niektórych LUT-boksów.
   * **.VLT**&nbsp;— dla&nbsp;kamer Panasonic VariCam i&nbsp;Lumix (stała siatka 17³ oraz nazwy plików do&nbsp;8&nbsp;znaków).
   * **OBS CLUT**&nbsp;— gotowy plik `*_OBS.png` dla&nbsp;filtru «Zastosuj LUT» w&nbsp;OBS Studio.
4. **Określ rozmiar siatki wyjściowej.**
   Dla&nbsp;zdecydowanej większości zastosowań wybierz **33×33×33**. Jeśli oryginalna gęstość sześcianu ma pozostać bez zmian, wybierz **Jak źródło (1:1)**.
5. **Uruchom konwersję.**
   Kliknij **«Konwertuj i&nbsp;zapisz»** (lub&nbsp;naciśnij <kbd>Enter</kbd>). Jeśli konwertowany jest jeden plik do&nbsp;jednego formatu, zostanie on pobrany bezpośrednio; przy wielu plikach lub&nbsp;formatach program utworzy uporządkowane **archiwum ZIP** (z&nbsp;podziałem na&nbsp;podfoldery przy wyborze kilku formatów wyjściowych).

> [!NOTE]
> **Kontrola jakości i&nbsp;pomijanie zbędnych operacji:** podczas wczytywania każdy LUT jest automatycznie sprawdzany pod kątem wad (pusta tablica, szum, wyostrzanie, winietowanie)&nbsp;— w&nbsp;razie wykrycia problemu na&nbsp;liście pojawi się ostrzeżenie. Ponadto program automatycznie pomija zbędne konwersje, jeśli plik źródłowy ma już wybrany format oraz rozmiar siatki.
