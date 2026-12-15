# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;<b>Polski</b></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** to&nbsp;wyspecjalizowane narzędzie do&nbsp;pracy z&nbsp;tablicami Look-Up Table (LUT) wykorzystywanymi w&nbsp;korekcji barwnej fotografii, wideo oraz&nbsp;materiałów filmowych. Powstało z&nbsp;myślą o&nbsp;fotografach, filmowcach, retuszerach, montażystach, kolorystach, streamerach i&nbsp;twórcach treści.

Ta samodzielna aplikacja webowa generuje bezstratne tablice wzorcowe (identity) **Hald&nbsp;CLUT** do&nbsp;tworzenia własnych LUT-ów oraz&nbsp;wykonuje wsadową konwersję między formatami LUT z&nbsp;chirurgiczną precyzją dzięki tetraedrycznej interpolacji 3D. Wbudowany interaktywny podgląd Przed&nbsp;/ Po ułatwia ocenę i&nbsp;wybór odpowiedniego LUT-a do&nbsp;każdego ujęcia.

**Aura LUT Converter** działa całkowicie lokalnie w&nbsp;przeglądarce&nbsp;— żadne pliki nie są nigdy wysyłane na&nbsp;serwer i&nbsp;nie są używane żadne zewnętrzne biblioteki.

## Możliwości

* **Presety z&nbsp;Lightrooma i&nbsp;Photoshopa&nbsp;— gotowe do&nbsp;każdego programu montażowego.** Zamień ulubione presety kolorystyczne w&nbsp;uniwersalne tablice 3D&nbsp;LUT dla&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio oraz&nbsp;monitorów podglądowych.
* **Pełna prywatność i&nbsp;natychmiastowa szybkość.** Wszystko jest przetwarzane lokalnie bezpośrednio w&nbsp;przeglądarce. Twoje zdjęcia źródłowe, komercyjne presety i&nbsp;klatki testowe nigdy nie opuszczają komputera.
* **Podgląd Przed&nbsp;/ Po w&nbsp;czasie rzeczywistym na&nbsp;Twoich zdjęciach i&nbsp;tablicach testowych.** Porównuj gradację na&nbsp;żywo za&nbsp;pomocą interaktywnej kurtyny: oceniaj odcienie skóry, płynność przejść tonalnych oraz&nbsp;obcinanie świateł i&nbsp;cieni na&nbsp;tablicach wzorcowych lub&nbsp;własnych fotografiach.
* **Inteligentna ochrona przed&nbsp;uszkodzonymi LUT-ami.** Konwerter automatycznie ostrzeże, jeśli w&nbsp;LUT przypadkowo zapisała się winieta, ziarno filmowe, wyostrzanie lub&nbsp;gdy tablica okaże się pusta (identity).
* **Konwersja wsadowa.** Przeciągnij dziesiątki plików naraz, przekonwertuj je&nbsp;jednocześnie do&nbsp;wielu formatów i&nbsp;pobierz uporządkowane archiwum ZIP.
* **Szybka obsługa z&nbsp;klawiatury.** Przełączaj LUT-y w&nbsp;kolejce, zmieniaj tablice testowe i&nbsp;zdjęcia, włączaj/wyłączaj podgląd oraz&nbsp;usuwaj pliki z&nbsp;listy bezpośrednio z&nbsp;klawiatury.

## Pełna lista funkcji

* **Generowanie wzorców (Identity):**
  * Bezstratne 16-bitowe szablony PNG **Hald CLUT** dla&nbsp;poziomów **Level&nbsp;4–16**.
  * Bezstratny 16-bitowy szablon **OBS CLUT** (układ kafelkowy 8×8) dla&nbsp;OBS Studio i&nbsp;XSplit.
* **Import i&nbsp;dekodowanie formatów:**
  * Rastrowe obrazy **Hald CLUT** i&nbsp;**OBS CLUT**: **PNG** (8/16-bit, RGB/RGBA) oraz&nbsp;**TIFF** (8/16-bit, RGB/RGBA, bez&nbsp;kompresji oraz&nbsp;z&nbsp;kompresją **LZW** i&nbsp;**ZIP/Deflate** w&nbsp;kolejności bajtów IBM i&nbsp;Macintosh).
  * Tekstowe 3D&nbsp;LUT: **.CUBE** (dowolny sześcienny rozmiar siatki i&nbsp;niestandardowy zakres sygnału wejściowego), **.3DL** (automatyczne wykrywanie głębi 8/10/12/16-bit i&nbsp;obsługa tablicy shaper) oraz&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Tekstowe 1D&nbsp;LUT: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** i&nbsp;**.LUT** z&nbsp;automatycznym rozwinięciem krzywych do&nbsp;sześcianu 3D&nbsp;65³.
* **Kontrola jakości i&nbsp;diagnostyka:**
  * Walidacja nagłówków, głębi bitowej, modelu barw (odrzucanie CMYK i&nbsp;skali szarości), kwadratowych proporcji oraz&nbsp;obsługiwanych rozdzielczości obrazu.
  * Automatyczna diagnostyka sześcianu 3D&nbsp;pod&nbsp;kątem pustych tablic (identity), szumu i&nbsp;ziarna, aureoli wyostrzania&nbsp;/ mikrokontrastu oraz&nbsp;nierównomierności przestrzennej (winietowanie, gradienty, maski).
* **Konwersja wsadowa i&nbsp;pakowanie:**
  * Wczytywanie wielu plików metodą Drag&nbsp;&amp;&nbsp;Drop lub&nbsp;przez okno wyboru z&nbsp;automatycznym filtrowaniem duplikatów.
  * Filtrowanie wejściowych obrazów Hald według poziomu oraz&nbsp;automatyczne pomijanie zbędnych konwersji (konwersja pliku do&nbsp;dokładnie tego samego formatu i&nbsp;rozmiaru siatki).
  * Tetraedryczna interpolacja 3D&nbsp;punktów kontrolnych (gdy rozmiary siatki wejściowej i&nbsp;wyjściowej różnią się) dla&nbsp;maksymalnej wierności kolorów.
  * Automatyczne pakowanie wyników wsadowych do&nbsp;jednego archiwum ZIP, posortowanego na&nbsp;podfoldery według formatów po&nbsp;wybraniu wielu formatów wyjściowych.
* **Eksport:**
  * **.CUBE**&nbsp;— standard branżowy w&nbsp;32-bitowym formacie zmiennoprzecinkowym.
  * **.3DL**&nbsp;— 12-bitowy format całkowitoliczbowy (0–4095) z&nbsp;10-bitową tablicą shaper (0–1023).
  * **.VLT**&nbsp;— 12-bitowy format dla&nbsp;kamer Panasonic VariCam i&nbsp;Lumix (stała siatka 17³ oraz&nbsp;automatyczne formatowanie nazw plików w&nbsp;standardzie 8.3).
  * **OBS CLUT**&nbsp;— bezstratny 16-bitowy PNG (512×512&nbsp;px, siatka 64³ w&nbsp;układzie kafelkowym 8×8) dla&nbsp;OBS Studio i&nbsp;XSplit.
* **Interaktywny podgląd i&nbsp;sterowanie:**
  * Wybór przestrzeni barw podglądu (**sRGB**&nbsp;/ **Display P3**) z&nbsp;automatycznym wykrywaniem możliwości monitora.
  * Porównanie Przed&nbsp;/ Po w&nbsp;czasie rzeczywistym z&nbsp;przesuwaną kurtyną i&nbsp;trybami szybkiego podglądu (Widok podzielony, Tylko LUT, Tylko oryginał).
  * 8&nbsp;proceduralnych tablic testowych z&nbsp;wbudowanymi opisami oraz&nbsp;obsługa do&nbsp;10&nbsp;własnych zdjęć z&nbsp;wykrywaniem duplikatów.
  * Pełna lokalizacja interfejsu i&nbsp;dokumentacji z&nbsp;natychmiastowym przełączaniem na&nbsp;żywo.
  * Skróty klawiszowe do&nbsp;nawigacji po&nbsp;kolejce LUT, usuwania elementów, uruchamiania konwersji, przełączania tablic testowych/zdjęć oraz&nbsp;zmiany trybów podglądu.

## Obsługiwane rozmiary siatek

* **Tablice wejściowe:** **Hald CLUT Level&nbsp;4–16** (16³–256³), tekstowe **3D&nbsp;LUT** o&nbsp;dowolnym sześciennym rozmiarze siatki oraz&nbsp;**1D&nbsp;LUT** (256–4096+ punktów automatycznie rozwijanych do&nbsp;65³).
* **Tablice wyjściowe:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** oraz&nbsp;**Jak źródło (1:1)**.

## Uruchamianie aplikacji

Zdecydowanie zaleca się uruchamianie aplikacji online przez **GitHub Pages** pod&nbsp;adresem **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (dodaj stronę do&nbsp;zakładek w&nbsp;przeglądarce), aby&nbsp;zawsze korzystać z&nbsp;najnowszej wersji.

W&nbsp;razie potrzeby możesz pobrać repozytorium i&nbsp;uruchomić aplikację lokalnie za&nbsp;pomocą dowolnego serwera HTTP (np.&nbsp;wbudowanego serwera Pythona lub&nbsp;Node.js):

#### Opcja 1: Python 3
W&nbsp;terminalu z&nbsp;głównego katalogu projektu:

```bash
python -m http.server 8080
```

#### Opcja 2: Node.js
W&nbsp;terminalu z&nbsp;głównego katalogu projektu (instalacja nie jest wymagana&nbsp;— `npx` automatycznie uruchomi lokalny serwer):

```bash
npx serve -l 8080 .
```

Po&nbsp;uruchomieniu otwórz `http://localhost:8080` w&nbsp;nowoczesnej przeglądarce (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Bezpośrednie otwarcie pliku `index.html` z&nbsp;dysku (`file://`) nie zadziała ze&nbsp;względu na&nbsp;ograniczenia bezpieczeństwa przeglądarek dotyczące modułów ES (`type="module"`).

---

> [!NOTE]
> Oryginalny interfejs i&nbsp;dokumentacja zostały napisane w&nbsp;języku rosyjskim. Tłumaczenia na&nbsp;pozostałe języki powstały przy&nbsp;pomocy AI. Jeśli zauważysz nieścisłość lub&nbsp;chcesz zgłosić błąd, otwórz **Issue** lub&nbsp;**Pull Request** na&nbsp;GitHubie w&nbsp;języku angielskim lub&nbsp;rosyjskim.

---

Udostępniane na&nbsp;**Mozilla Public License 2.0 (MPL-2.0)**. Szczegóły znajdziesz w&nbsp;pliku [LICENSE](LICENSE).
