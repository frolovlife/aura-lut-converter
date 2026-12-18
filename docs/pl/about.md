<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** to&nbsp;aplikacja do&nbsp;pracy z&nbsp;tablicami wyszukiwania kolorów (LUT), używanymi podczas korekcji barwnej (color gradingu) zdjęć, wideo i&nbsp;materiałów filmowych. Została stworzona dla&nbsp;fotografów, filmowców, retuszerów, montażystów, kolorystów, streamerów i&nbsp;twórców treści.

Ta samodzielna aplikacja internetowa potrafi generować wzorce Identity Hald CLUT do&nbsp;tworzenia własnych LUT-ów oraz wsadowo i&nbsp;precyzyjnie konwertować pliki LUT z&nbsp;jednego formatu na&nbsp;inny z&nbsp;wykorzystaniem tetraedrycznej interpolacji 3D. Wbudowany interaktywny podgląd Przed / Po ułatwia wybór odpowiedniego LUT-a do&nbsp;każdego projektu.

**Aura LUT Converter** działa całkowicie lokalnie w&nbsp;przeglądarce, bez przesyłania plików na&nbsp;żaden serwer i&nbsp;bez zewnętrznych zależności.

## Główne funkcje

* **Presety z&nbsp;Lightrooma i&nbsp;Photoshopa&nbsp;— w&nbsp;dowolnym edytorze wideo.** Zamień ulubione presety kolorystyczne w&nbsp;uniwersalne tablice 3D&nbsp;LUT dla&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio oraz monitorów nakamerowych.
* **Pełna prywatność i&nbsp;natychmiastowa szybkość.** Wszystkie pliki są przetwarzane bezpośrednio w&nbsp;przeglądarce. Materiały źródłowe, komercyjne presety i&nbsp;kadry testowe nigdy nie opuszczają Twojego komputera.
* **Podgląd Przed / Po na&nbsp;żywo na&nbsp;własnych zdjęciach i&nbsp;planszach testowych.** Oceniaj działanie LUT-a w&nbsp;czasie rzeczywistym za&nbsp;pomocą suwaka: sprawdzaj odcienie skóry, płynność przejść tonalnych oraz przycinanie cieni i&nbsp;świateł na&nbsp;planszach diagnostycznych lub&nbsp;własnych fotografiach.
* **Inteligentna ochrona przed wadliwymi LUT-ami.** Konwerter automatycznie ostrzega, jeśli do&nbsp;LUT-a przypadkowo trafiły winietowanie, ziarno filmowe lub&nbsp;wyostrzanie, albo gdy tablica jest pusta (identycznościowa).
* **Konwersja wsadowa.** Przeciągnij dziesiątki plików naraz, przekonwertuj je&nbsp;jednocześnie do&nbsp;kilku formatów i&nbsp;pobierz uporządkowane archiwum ZIP.
* **Pełna obsługa z&nbsp;klawiatury.** Szybko przełączaj załadowane LUT-y, zmieniaj plansze testowe i&nbsp;zdjęcia, włączaj lub&nbsp;wyłączaj podgląd i&nbsp;usuwaj zbędne pliki z&nbsp;kolejki skrótami klawiszowymi.

## Pełna lista funkcji

* **Generowanie wzorców odniesienia (Identity Hald CLUT):**
  * Bezstratne 16-bitowe plansze PNG **Hald CLUT** dla&nbsp;**Level&nbsp;4–16**.
  * 16-bitowy wzorzec **OBS CLUT** (układ kafelkowy 8×8) dla&nbsp;OBS Studio i&nbsp;XSplit.
* **Import i&nbsp;dekodowanie formatów:**
  * Rastrowe plansze **Hald CLUT** i&nbsp;**OBS CLUT**: **PNG** (8/16-bit, RGB/RGBA) oraz **TIFF** (8/16-bit, RGB/RGBA, bez kompresji lub&nbsp;skompresowany za&nbsp;pomocą **LZW** i&nbsp;**ZIP/Deflate** w&nbsp;kolejności bajtów IBM i&nbsp;Macintosh).
  * Tekstowe 3D&nbsp;LUT: **.CUBE** (dowolny sześcienny rozmiar siatki oraz własny zakres sygnału/wejścia), **.3DL** (automatyczne wykrywanie głębi 8/10/12/16-bitowej i&nbsp;obsługa tablicy shaper) oraz **.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Tekstowe 1D&nbsp;LUT: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** z&nbsp;automatycznym rozwinięciem krzywych do&nbsp;pełnego sześcianu 3D&nbsp;65³.
* **Kontrola jakości i&nbsp;diagnostyka:**
  * Walidacja nagłówków, głębi bitowej, modelu barw (odrzucanie CMYK i&nbsp;skali szarości), kwadratowych proporcji oraz obsługiwanych rozdzielczości.
  * Automatyczna analiza sześcianu 3D&nbsp;pod kątem pustych tablic (identycznościowych), szumu/ziarna, wyostrzania/mikrokontrastu oraz nierównomierności przestrzennych (winietowania, gradientów, masek).
* **Konwersja wsadowa i&nbsp;pakowanie:**
  * Wielokrotne wczytywanie metodą przeciągnij i&nbsp;upuść lub&nbsp;przez okno wyboru plików z&nbsp;automatycznym filtrowaniem duplikatów.
  * Filtrowanie według wejściowego poziomu Hald oraz automatyczne pomijanie zbędnych konwersji (konwersja pliku do&nbsp;dokładnie tego samego formatu i&nbsp;rozmiaru siatki).
  * Tetraedryczna interpolacja 3D&nbsp;węzłów (gdy rozmiary siatki wejściowej i&nbsp;wyjściowej różnią się) dla&nbsp;maksymalnej wierności kolorów.
  * Pakowanie przekonwertowanych plików do&nbsp;jednego archiwum ZIP z&nbsp;automatycznym podziałem na&nbsp;podfoldery przy wyborze wielu formatów wyjściowych.
* **Eksport:**
  * **.CUBE**&nbsp;— standard branżowy z&nbsp;32-bitową precyzją zmiennoprzecinkową.
  * **.3DL**&nbsp;— 12-bitowy format (0–4095) z&nbsp;10-bitową tablicą shaper (0–1023).
  * **.VLT**&nbsp;— 12-bitowy format dla&nbsp;kamer Panasonic VariCam i&nbsp;Lumix (stała siatka 17³ oraz automatyczne dopasowanie nazw plików do&nbsp;standardu 8.3).
  * **OBS CLUT**&nbsp;— bezstratny 16-bitowy rastrowy PNG (512×512&nbsp;px, siatka 64³ w&nbsp;układzie kafelkowym 8×8).
* **Interaktywny podgląd i&nbsp;sterowanie:**
  * Wybór przestrzeni barwnej podglądu (**sRGB**&nbsp;/ **Display P3**) z&nbsp;automatycznym wykrywaniem możliwości monitora.
  * Suwak porównania Przed / Po w&nbsp;czasie rzeczywistym oraz błyskawiczne przełączanie trybów (Widok podzielony, Tylko LUT, Tylko oryginał).
  * 8&nbsp;proceduralnych plansz diagnostycznych z&nbsp;wbudowanymi opisami oraz obsługa do&nbsp;10&nbsp;własnych zdjęć z&nbsp;wykrywaniem duplikatów.
  * Pełna lokalizacja interfejsu i&nbsp;wbudowanej dokumentacji z&nbsp;natychmiastowym przełączaniem.
  * Nawigacja klawiaturą: przełączanie LUT-ów w&nbsp;kolejce, usuwanie elementów, uruchamianie konwersji, zmiana plansz testowych i&nbsp;zdjęć oraz sterowanie trybami podglądu.

## Obsługiwane rozmiary siatek

* **Plansze i&nbsp;tablice wejściowe:** **Hald CLUT Level&nbsp;4–16** (16³–256³), tekstowe **3D&nbsp;LUT** o&nbsp;dowolnym sześciennym rozmiarze oraz **1D&nbsp;LUT** (256–4&nbsp;096+ punktów automatycznie rozwijanych do&nbsp;65³).
* **Tablice wyjściowe:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** oraz **Jak źródło (1:1)**. Szczegółowe specyfikacje i&nbsp;wskazówki dotyczące wyboru siatki znajdziesz w&nbsp;[Przewodniku po formatach i&nbsp;rozmiarach siatek LUT](help-formats.md).

## Historia wersji

Pełną listę zmian można przeczytać na stronie [Historia wersji](changelog.md).

## O autorze

**Aura LUT Converter** stworzył **Alexey Frolov**, rosyjski fotograf, retuszer i&nbsp;twórca treści. Projekt powstał z&nbsp;braku narzędzia, które byłoby jednocześnie lekkie, szybkie i&nbsp;niezawodne w&nbsp;konwersji oraz kontroli tablic LUT&nbsp;— nawet wśród oprogramowania komercyjnego.

Repozytorium projektu jest dostępne na&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Oryginalny interfejs i&nbsp;dokumentacja zostały napisane po rosyjsku. Tłumaczenia na&nbsp;inne języki powstały przy pomocy AI. Jeśli zauważysz nieścisłość lub&nbsp;chcesz zgłosić błąd, utwórz **Issue** lub&nbsp;**Pull Request** na&nbsp;GitHubie po angielsku lub&nbsp;po rosyjsku.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
