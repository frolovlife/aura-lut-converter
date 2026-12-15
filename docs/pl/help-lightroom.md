# Tworzenie LUT-a z&nbsp;presetów Lightroom Classic i&nbsp;Camera Raw

Kompletny przewodnik po narzędziach Lightroom Classic podczas konwersji presetu do&nbsp;3D&nbsp;LUT za&nbsp;pomocą Hald CLUT. Wszystkie ustawienia podzielono na&nbsp;trzy grupy w&nbsp;zależności od&nbsp;tego, jak dokładnie matematyka tablic LUT potrafi je&nbsp;odwzorować.

> [!IMPORTANT]
> **RAW kontra PNG/TIFF:** Lightroom Classic oraz Adobe Camera Raw stosują inną matematykę silnika barwnego dla&nbsp;**plików RAW** oraz obrazów rastrowych (**JPEG, PNG, TIFF**). Po&nbsp;zaimportowaniu planszy wzorcowej Hald CLUT (PNG) niedostępne są profile aparatu (np.&nbsp;*Adobe Color*, *Camera Vivid* czy profile DCP firm trzecich), a&nbsp;balans bieli przeliczany jest z&nbsp;kelwinów na&nbsp;skalę względną `-100…+100`. Z&nbsp;powodu tych właściwości technicznych Lightrooma wielu presetów RAW nie da&nbsp;się automatycznie przenieść do&nbsp;LUT-a ze&nbsp;100% dokładnością&nbsp;— wymagają one niewielkiej ręcznej korekty przed eksportem.

## 1. Przenoszą się idealnie (używaj bez obaw)

Narzędzia te działają ściśle piksel po&nbsp;pikselu&nbsp;— zmieniają kolor i&nbsp;jasność konkretnego punktu niezależnie od&nbsp;sąsiednich pikseli. Zapisują się w&nbsp;LUT-cie z&nbsp;maksymalną precyzją:
* **White Balance (Temperatura i&nbsp;odcień&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— liniowe przesunięcie balansu bieli (z&nbsp;uwzględnieniem przeliczenia kelwinów, patrz niżej).
* **Exposure (Ekspozycja)**&nbsp;— liniowa zmiana ogólnej jasności.
* **Saturation (Nasycenie)**&nbsp;— równomierna zmiana nasycenia wszystkich barw.
* **Tone Curve (Krzywa tonalna)**&nbsp;— zarówno ogólna krzywa parametryczna/punktowa (RGB), jak i&nbsp;krzywe poszczególnych kanałów (Red, Green, Blue). *Najlepsze narzędzie zastępujące suwaki Cienie i&nbsp;Światła.*
* **HSL&nbsp;/ Color Mixer (Mieszalnik kolorów)**&nbsp;— wszystkie zakładki: Hue (Odcień), Saturation (Nasycenie), Luminance (Luminancja).
* **Color Grading (Gradacja kolorów&nbsp;/ Podział tonów)**&nbsp;— koła barw dla&nbsp;Shadows, Midtones, Highlights oraz suwaki Blending i&nbsp;Balance.
* **Calibration (Kalibracja)**&nbsp;— wszystkie suwaki na&nbsp;samym dole (Shadows Tint, Red/Green/Blue Primary Hue i&nbsp;Saturation). Przenoszą się znakomicie i&nbsp;są kluczowe dla&nbsp;większości autorskich presetów (upewnij się, że&nbsp;wybrana jest aktualna wersja procesu **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Mieszalnik czerni i&nbsp;bieli)**&nbsp;— konwersja do&nbsp;monochromu oraz regulacja jasności poszczególnych kolorów w&nbsp;czerni i&nbsp;bieli.

## 2. Przenoszą się ze&nbsp;zniekształceniami (lepiej zastąpić i&nbsp;wyzerować)

Narzędzia te korzystają z&nbsp;algorytmów adaptacyjnych lub&nbsp;nieliniowych. Po&nbsp;zapisaniu w&nbsp;siatce LUT tracą elastyczność i&nbsp;zaczynają przekłamywać prawdziwe zdjęcia:
* **Contrast (Kontrast)**&nbsp;— wykorzystuje krzywą adaptacyjną wykraczającą poza widoczny zakres dynamiczny.
  *Czym zastąpić:* delikatnie wygiąć dół i&nbsp;górę w&nbsp;**Tone Curve**.
* **Vibrance (Jaskrawość)**&nbsp;— chroni odcienie skóry, lecz w&nbsp;LUT-cie ochrona ta jest uproszczona, przez co twarze mogą stać się zbyt pomarańczowe.
  *Czym zastąpić:* wyzerować i&nbsp;zwiększyć nasycenie wybranych kolorów w&nbsp;**HSL**.
* **Highlights i&nbsp;Shadows (Światła i&nbsp;Cienie)**&nbsp;— w&nbsp;Lightroomie działają lokalnie (uwzględniają jasność sąsiednich obszarów, aby zachować detale). W&nbsp;LUT-cie działają jak ostra krzywa i&nbsp;spłaszczają obraz.
  *Czym zastąpić:* łagodnie wymodelować dół i&nbsp;górę w&nbsp;**Tone Curve**.
* **Whites i&nbsp;Blacks (Biele i&nbsp;Czernie)**&nbsp;— operują przycinaniem jasności, które po&nbsp;konwersji do&nbsp;LUT-a często przesadza lub&nbsp;spłaszcza kontrast na&nbsp;krańcach.
  *Czym zastąpić:* przesunąć punkty krańcowe w&nbsp;**Tone Curve**.
* **Profile (Profil aparatu na&nbsp;samej górze)**&nbsp;— profile własne lub&nbsp;profile aparatu (*Camera Standard*, *Vivid* itp.) zawierają ukryte LUT-y i&nbsp;krzywe, które nie są nakładane na&nbsp;planszę PNG Hald CLUT. Jeśli preset korzysta z&nbsp;neutralnego profilu bazowego (**Adobe Standard**&nbsp;/ **Color**)&nbsp;— wszystko jest w&nbsp;porządku; jeśli z&nbsp;profilu aparatu&nbsp;— na&nbsp;PNG mogą zmienić się kontrast i&nbsp;odcienie.
* **Temp i&nbsp;Tint w&nbsp;kelwinach (Balans bieli RAW)**&nbsp;— jeśli preset zapisywał balans bieli w&nbsp;bezwzględnych kelwinach (np.&nbsp;*As&nbsp;Shot* lub&nbsp;5500&nbsp;K), po&nbsp;nałożeniu na&nbsp;PNG suwak **Temp** na&nbsp;skali `-100…+100` może przesunąć się inaczej niż na&nbsp;RAW-ie. Zawsze sprawdzaj wizualnie, czy ciepłota odcienia na&nbsp;planszy Hald zgadza się ze zdjęciem wzorcowym.

## 3. Nie przenoszą się lub&nbsp;psują LUT-a (bezwzględnie wyłączyć)

Narzędzia te analizują sąsiednie piksele, geometrię kadru lub&nbsp;nakładają tekstury. Na&nbsp;gładkim gradiencie tablicy Hald tworzą cyfrowe artefakty i&nbsp;przekłamania barw:
* **Texture (Tekstura)**&nbsp;— lokalny mikrokontrast (wyzerować na&nbsp;**0**).
* **Clarity (Przejrzystość)**&nbsp;— lokalny kontrast półtonów (wyzerować na&nbsp;**0**).
* **Dehaze (Usuwanie zamglenia)**&nbsp;— przestrzenna analiza głębi i&nbsp;kontrastu (wyzerować na&nbsp;**0**).
* **Sharpening (Wyostrzanie) i&nbsp;Noise Reduction (Redukcja szumu)**&nbsp;— w&nbsp;zakładce Detail (wyzerować wszystko na&nbsp;**0**).
* **Vignetting (Winietowanie)**&nbsp;— w&nbsp;zakładkach Lens Corrections oraz Effects (wyzerować na&nbsp;**0**).
* **Grain (Ziarno)**&nbsp;— dodaje losowy szum na&nbsp;planszy Hald, który zamienia się w&nbsp;uszkodzone piksele w&nbsp;LUT-cie (wyzerować na&nbsp;**0**).
* **Lens Corrections** (Korekcja dystorsji i&nbsp;aberracji chromatycznej)&nbsp;— odznaczyć wszystkie pola wyboru.
* **Maski (Masks)**&nbsp;— gradienty, pędzle, filtry radialne, a&nbsp;zwłaszcza **maski AI** (wybór nieba, obiektu, osób)&nbsp;— usunąć całkowicie przed skopiowaniem ustawień na&nbsp;planszę Hald.

## Szybki algorytm eksportu Hald z&nbsp;Lightroom Classic

1. Zaimportuj do&nbsp;**Lightroom Classic** wzorzec **Hald CLUT** (lub&nbsp;**OBS CLUT**) odpowiedniego rozmiaru wygenerowany w&nbsp;**Aura LUT Converter**.
2. W&nbsp;module **Develop** upewnij się, że&nbsp;w&nbsp;sekcji **Basic&nbsp;→ Profile** wybrany jest profil bazowy **Adobe Standard** (lub&nbsp;**Color**).
3. Zastosuj wybrany preset, a&nbsp;następnie wyzeruj korekcje przestrzenne i&nbsp;adaptacyjne: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, a&nbsp;także usuń wszystkie maski lokalne i&nbsp;AI.
4. Do&nbsp;precyzyjnego dostrojenia koloru i&nbsp;kontrastu używaj wyłącznie narzędzi **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** oraz **Black&nbsp;&amp;&nbsp;White**.
5. Otwórz okno eksportu (**File&nbsp;→ Export**) i&nbsp;sprawdź 4&nbsp;obowiązkowe parametry:
   * **File Settings&nbsp;→ Image Format:** bezwzględnie **PNG** lub&nbsp;**TIFF** (bez kompresji lub&nbsp;z&nbsp;kompresją **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** bezwzględnie **sRGB** oraz **16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **wyłączyć** (pole wyboru musi być odznaczone, aby zachować dokładną rozdzielczość planszy, np.&nbsp;512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **wyłączyć** (pole wyostrzania wyjściowego odznaczone).
6. Przekonwertuj uzyskany plik do&nbsp;**.CUBE** (lub&nbsp;innego wybranego formatu) w&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Praktyczna wskazówka do&nbsp;precyzyjnego dostrojenia koloru:** ludzkie oko nie postrzega koloru na&nbsp;kolorowych kwadracikach planszy Hald CLUT tak, jak odczytuje go matematyka. Dlatego znacznie wygodniej jest dopasować i&nbsp;dostroić preset na&nbsp;zwykłym zdjęciu kontrolnym zaimportowanym do&nbsp;Lightrooma jako **obraz rastrowy (16-bitowy PNG lub&nbsp;TIFF w&nbsp;sRGB)**, a&nbsp;nie RAW. Taki obraz przechodzi przez dokładnie ten sam silnik barwny co plansza Hald CLUT: włącz tryb porównania z&nbsp;wzorcem (**Reference View**, klawisz <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), dopasuj krzywe i&nbsp;odcienie na&nbsp;kontrolnym PNG/TIFF do&nbsp;pełnej zgodności z&nbsp;oryginalnym presetem RAW, a&nbsp;następnie po&nbsp;prostu skopiuj gotowe ustawienia (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> w&nbsp;Windows lub&nbsp;<kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> w&nbsp;macOS) na&nbsp;wzorcową planszę Hald CLUT.
