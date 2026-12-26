# Tworzenie LUT-a ze stylów i&nbsp;korekcji Capture One

**Capture&nbsp;One** słynie ze swojego silnika barwnego oraz elastycznego edytora kolorów (*Color Editor*), lecz nie oferuje wbudowanego eksportu do&nbsp;**.CUBE**. Za&nbsp;pomocą **Hald CLUT** możesz przenieść swoje style i&nbsp;korekcję barwną z&nbsp;Capture&nbsp;One do&nbsp;pełnowartościowego pliku 3D&nbsp;LUT.

> [!NOTE]
> **Aura LUT Converter** obsługuje bezpośredni import pakietów stylów **.COSTYLEPACK** oraz profili kolorów **.ICC** / **.ICM**. Jeśli masz już gotowy plik stylu lub profilu, wystarczy przeciągnąć go do konwertera. Poniższa instrukcja przyda się wtedy, gdy chcesz zamienić na LUT ręczną korekcję barwną lub kombinację ustawień bezpośrednio z roboczego projektu Capture One.

> [!IMPORTANT]
> **Specyfika silnika barwnego Capture&nbsp;One:** podobnie jak w&nbsp;Lightroomie, pliki RAW w&nbsp;Capture&nbsp;One korzystają z&nbsp;**wejściowego profilu ICC aparatu** oraz bazowej krzywej tonalnej (*Film Standard*, *Film Extra Shadow* itd.), podczas gdy zaimportowany plik PNG z&nbsp;planszą Hald CLUT jest przetwarzany jako gotowy obraz sRGB. Ponadto Capture&nbsp;One buduje podgląd na&nbsp;podstawie aktywnej receptury przetwarzania (**Proof Profile**)&nbsp;— dlatego przed rozpoczęciem pracy bezwzględnie włącz podgląd profilu **sRGB**.

## 1. Przenoszą się idealnie (używaj bez obaw)

Narzędzia te działają ściśle piksel po&nbsp;pikselu bez analizy sąsiednich obszarów i&nbsp;zapisują się w&nbsp;Hald CLUT z&nbsp;maksymalną precyzją:
* **White Balance (Balans bieli)**&nbsp;— suwaki *Kelvin* oraz *Tint* (na&nbsp;pliku PNG działają jako liniowe przesunięcie balansu kolorów).
* **Exposure, Brightness, Saturation (Ekspozycja, Jasność, Nasycenie)**&nbsp;— ogólna zmiana jasności i&nbsp;nasycenia.
* **Levels (Poziomy)**&nbsp;— zarówno ogólny kanał *RGB*, jak i&nbsp;poziomy dla&nbsp;poszczególnych kanałów (*Red*, *Green*, *Blue*).
* **Curve (Krzywe: RGB oraz Luma)**&nbsp;— przenosi się zarówno klasyczna *krzywa RGB* (która jednocześnie podbija nasycenie), jak i&nbsp;unikalna **krzywa Luma** (zmienia wyłącznie jasność bez przekłamań odcieni).
* **Color Editor (Edytor kolorów: Basic, Advanced, Skin Tone)**&nbsp;— główne narzędzie Capture&nbsp;One: przesunięcia *Hue*, *Saturation*, *Lightness* oraz ujednolicanie odcieni skóry (*Uniformity*) przenoszą się do&nbsp;LUT-a niemal bezstratnie.
* **Color Balance (Balans kolorów)**&nbsp;— koła barw oraz suwaki jasności dla&nbsp;*Shadow*, *Midtone*, *Highlight*, a&nbsp;także ogólny *Master*.
* **Black&nbsp;&amp;&nbsp;White (Czarno-biały)**&nbsp;— konwersja do&nbsp;monochromu i&nbsp;mieszalnik kanałów barwnych.

## 2. Przenoszą się ze&nbsp;zniekształceniami (lepiej zastąpić i&nbsp;wyzerować)

Narzędzia te korzystają z&nbsp;algorytmów adaptacyjnych i&nbsp;zależności od&nbsp;profilu wejściowego:
* **Contrast (Kontrast)**&nbsp;— wykorzystuje nieliniową krzywą S zależną od&nbsp;profilu bazowego.
  *Czym zastąpić:* wyzerować i&nbsp;zbudować kontrast w&nbsp;**Curve** (*RGB* lub&nbsp;*Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— w&nbsp;Capture&nbsp;One działa lokalnie z&nbsp;uwzględnieniem sąsiednich pikseli. W&nbsp;LUT-cie zamienia się w&nbsp;ostrą krzywą i&nbsp;spłaszcza obraz.
  *Czym zastąpić:* wyzerować wszystkie 4&nbsp;suwaki i&nbsp;łagodnie wygiąć krańce w&nbsp;**Curve** lub&nbsp;**Levels**.
* **Base Characteristics (Charakterystyka bazowa: ICC Profile oraz Curve)**&nbsp;— na&nbsp;zdjęciu RAW krzywa *Film Standard* dodaje już zauważalny kontrast bazowy, podczas gdy na&nbsp;planszy PNG używany jest liniowy profil sRGB. Jeśli Twój styl powstał pod *Film Standard*, po&nbsp;nałożeniu stylu na&nbsp;Hald CLUT dodaj lekką krzywą S w&nbsp;**Curve**.

## 3. Nie przenoszą się lub&nbsp;psują LUT-a (bezwzględnie wyłączyć)

Filtry przestrzenne i&nbsp;efekty tekstury generują przekłamania barw oraz szum po&nbsp;nałożeniu na&nbsp;planszę Hald CLUT:
* **Clarity i&nbsp;Structure (Przejrzystość i&nbsp;Struktura)**&nbsp;— przy dowolnej metodzie (*Natural*, *Punch*, *Neutral*, *Classic*) wyłączyć na&nbsp;**0**.
* **Dehaze (Usuwanie zamglenia)**&nbsp;— wyłączyć na&nbsp;**0**.
* **Sharpening i&nbsp;Noise Reduction (Wyostrzanie i&nbsp;Redukcja szumu)**&nbsp;— w&nbsp;narzędziu *Details* ustawić na&nbsp;**0**.
* **Film Grain (Ziarno filmowe)**&nbsp;— wyłączyć (*Impact* na&nbsp;**0**).
* **Vignetting i&nbsp;Lens Correction (Winietowanie i&nbsp;Korekcja obiektywu)**&nbsp;— wyłączyć winietę, dystorsję oraz aberracje chromatyczne.
* **Layers (Warstwy z&nbsp;maskami)**&nbsp;— usunąć wszystkie warstwy dopasowania z&nbsp;maskami, gradientami oraz maskami luminancji.
* **Maski zaznaczenia w&nbsp;Color Editor**&nbsp;— przed eksportem upewnij się, że&nbsp;odznaczona jest opcja **View Selected Color Range** (w&nbsp;przeciwnym razie plansza zostanie wyeksportowana jako czarno-biała z&nbsp;wyróżnionym kolorem!).

## Algorytm krok po&nbsp;kroku eksportu Hald z&nbsp;Capture One

1. Wygeneruj w&nbsp;**Aura LUT Converter** planszę wzorcową (**Identity Hald CLUT**&nbsp;— optymalnie **Level&nbsp;8&nbsp;— 512×512&nbsp;px** lub&nbsp;**OBS CLUT**, jeśli tworzysz LUT do&nbsp;transmisji).
2. Zaimportuj plik do&nbsp;katalogu lub&nbsp;sesji **Capture&nbsp;One** i&nbsp;włącz podgląd profilu sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Zastosuj wybrany styl lub&nbsp;korekty, a&nbsp;następnie wyzeruj niedozwolone narzędzia: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** oraz usuń wszystkie warstwy z&nbsp;maskami.
4. Do&nbsp;precyzyjnego dostrojenia koloru i&nbsp;kontrastu używaj wyłącznie **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** oraz **Color Balance**.
5. Skonfiguruj recepturę eksportu (**Export / Process Recipe**) ze&nbsp;ścisłymi parametrami:
   * **Format:** **PNG** lub&nbsp;**TIFF** (bez kompresji lub&nbsp;**ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bitów** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%** (rozmiar pliku wyjściowego musi pozostać dokładnie 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (wyostrzanie wyjściowe całkowicie wyłączone).
6. Dodaj wyeksportowany plik do&nbsp;modułu **Konwerter** w&nbsp;**Aura LUT Converter** i&nbsp;przekonwertuj go&nbsp;do&nbsp;**.CUBE** (zalecana siatka **33×33×33**) lub&nbsp;innego wymaganego formatu.

> [!TIP]
> **Wygodne dostrajanie stylu przed eksportem:** podobnie jak w&nbsp;Lightroomie, dopasowanie stylu na&nbsp;kolorowych kwadracikach planszy Hald CLUT jest niewygodne. Zaimportuj do&nbsp;Capture&nbsp;One zdjęcie kontrolne w&nbsp;**16-bitowym PNG lub&nbsp;TIFF w&nbsp;sRGB**, włącz tryb porównania (**Before / After**, klawisz <kbd>Y</kbd>), dopasuj na&nbsp;tym ujęciu krzywe oraz *Color Editor* do&nbsp;zgodności z&nbsp;oryginalnym stylem RAW, a&nbsp;następnie przenieś ustawienia na&nbsp;wzorcową planszę Hald CLUT za&nbsp;pomocą **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) oraz **Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
