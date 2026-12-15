# Tworzenie własnego LUT-a od&nbsp;podstaw

Za&nbsp;pomocą **Aura LUT Converter** możesz zamienić korekcję barwną z&nbsp;edytora zdjęć lub&nbsp;programu graficznego w&nbsp;uniwersalny plik 3D&nbsp;LUT&nbsp;— nawet jeśli sam program nie obsługuje eksportu LUT. Wystarczy, że&nbsp;edytor obsługuje bezstratne obrazy 16-bitowe w&nbsp;przestrzeni barw sRGB (np.&nbsp;Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP itp.).

## Jak to&nbsp;działa

Zasada działania **Hald CLUT** jest prosta: program generuje kwadratowy obraz wzorcowy zawierający miliony odcieni barw. Nakładasz na&nbsp;niego swoją korekcję barwną w&nbsp;edytorze, a&nbsp;**Aura LUT Converter** odczytuje, jak zmienił się każdy kolor, i&nbsp;zapisuje tę transformację w&nbsp;pliku 3D&nbsp;LUT.

## Instrukcja krok po&nbsp;kroku

1. **Wygeneruj wzorzec Hald CLUT.**
   W&nbsp;module **Generator Identity Hald CLUT** wybierz odpowiedni poziom dokładności i&nbsp;kliknij **«Generuj i&nbsp;zapisz PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— optymalny standard do&nbsp;większości zadań foto i&nbsp;wideo.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— zwiększona precyzja dla&nbsp;płynnych gradientów i&nbsp;materiałów filmowych (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— specjalny wzorzec kafelkowy, jeśli tworzysz LUT dla&nbsp;OBS Studio lub&nbsp;XSplit.
2. **Zastosuj korekcję barwną na&nbsp;planszy wzorcowej.**
   Otwórz pobrany plik PNG w&nbsp;swoim edytorze i&nbsp;wprowadź wybrane ustawienia koloru oraz kontrastu.
   * Używaj wyłącznie narzędzi globalnych (krzywe, balans bieli i&nbsp;kolorów, HSL, nasycenie, kalibracja).
   * Bezwzględnie wyłącz winietowanie, ziarno filmowe, wyostrzanie, redukcję szumów oraz maski lokalne.
   * Szczegółowe poradniki dla&nbsp;programów: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) oraz [Affinity&nbsp;Photo](help-affinity.md).
3. **Zapisz przetworzony plik bezstratnie.**
   Wyeksportuj obraz wyłącznie jako **PNG (16-bit)** lub&nbsp;**TIFF (16-bit, bez kompresji lub&nbsp;LZW&nbsp;/ ZIP)** w&nbsp;przestrzeni barw **sRGB**, nie zmieniając rozdzielczości.
4. **Przekonwertuj plik do&nbsp;wybranego formatu LUT.**
   Przeciągnij zapisany plik PNG/TIFF do&nbsp;**Konwertera wsadowego**, wybierz format wyjściowy (np.&nbsp;**.CUBE**) oraz rozmiar siatki (**33×33×33** dla&nbsp;większości programów i&nbsp;kamer), a&nbsp;następnie kliknij **«Konwertuj i&nbsp;zapisz»**.

> [!TIP]
> Zaraz po&nbsp;załadowaniu przetworzonej planszy Hald CLUT do&nbsp;kolejki kliknij ją&nbsp;na&nbsp;liście, aby przed zapisem sprawdzić efekt w&nbsp;**Podglądzie LUT** na&nbsp;planszach testowych lub&nbsp;własnych zdjęciach.
