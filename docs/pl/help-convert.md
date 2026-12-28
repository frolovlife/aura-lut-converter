# Konwersja LUT

**Aura LUT Converter** pozwala w jednym przebiegu konwertować dziesiątki, a nawet setki tablic barwnych z jednego formatu na inny oraz zmieniać gęstość ich siatki z wysoką precyzją.

## Obsługiwane pliki

* **Tablice rastrowe:** **Hald CLUT** (Level 4–16) oraz **OBS CLUT** w formatach **PNG** i **TIFF** (8 lub 16 bitów).
* **Tekstowe i XML 3D LUT:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** oraz wbudowane tablice 3D LUT profili **.XMP** (Adobe Lightroom / Camera Raw).
* **Profile kolorów i pakiety stylów:** **.ICC** / **.ICM** oraz pakiety stylów Capture One **.COSTYLEPACK**.
* **Tekstowe 1D LUT:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (podczas eksportu rozwijane bezpośrednio do wybranego rozmiaru wyjściowej siatki 3D lub do **65³** w trybie **„Jak w źródle (1:1)”**).
* **Foldery i archiwa:** całe foldery po przeciągnięciu oraz archiwa **ZIP** z automatycznym rozpakowaniem wszystkich obsługiwanych tablic.

## Jak wykonać konwersję

1. **Dodaj pliki do kolejki.**
   Przeciągnij wybrane pliki, cały folder lub archiwum **ZIP** do obszaru importu modułu **Konwerter** albo kliknij go, aby wybrać pliki ręcznie. Powtarzające się pliki są odfiltrowywane automatycznie.
2. **Wybierz jeden lub kilka formatów wyjściowych.**
   W menu **Wyjściowy format LUT** zaznacz potrzebne formaty:
   * **.CUBE** — uniwersalny standard do montażu i korekcji barwnej.
   * **.3DL** — dla klasycznych systemów gradingu i profesjonalnych LUT-boksów.
   * **.CSP** — format CineSpace z 32-bitową precyzją zmiennoprzecinkową.
   * **.VLT** — dla kamer Panasonic VariCam i Lumix (stała siatka 17³ oraz nazwy do 8 znaków).
   * **.XMP** — profil kreatywny dla Adobe Lightroom i Camera Raw.
   * **.ICC** — profil kolorów urządzenia.
   * **.COSTYLEPACK** — gotowy pakiet stylu dla Capture One.
   * **OBS CLUT** — gotowy plik *_OBS.png dla filtru „Zastosuj LUT” w OBS Studio.
3. **Określ rozmiar siatki wyjściowej.**
   Do zdecydowanej większości zadań wybieraj **33×33×33**. Jeśli chcesz zachować pierwotną gęstość sześcianu bez zmian, wybierz **Jak w źródle (1:1)**.
4. **Uruchom konwersję.**
   Kliknij **„Konwertuj”** (lub naciśnij <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Jeśli konwertowany jest jeden plik do jednego formatu, program zaproponuje jego bezpośredni zapis; w przypadku wielu plików lub formatów utworzy uporządkowane **archiwum ZIP** (z podziałem na podfoldery przy wyborze kilku formatów wyjściowych).

> [!NOTE]
> **Kontrola jakości i pomijanie zbędnych operacji:** podczas wczytywania każdy LUT jest automatycznie sprawdzany pod kątem defektów (pustej tablicy, szumu, wyostrzania, nieciągłości krzywych, winiety) — w razie wykrycia problemów na liście pojawi się ostrzeżenie. Ponadto program automatycznie pomija „puste” konwersje, jeśli plik źródłowy ma już wybrany format i rozmiar siatki.
