<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** to wsadowy konwerter tablic 3D/1D LUT, wizualna przeglądarka kolekcji LUT oraz generator wzorców (identity) Hald CLUT. Program powstał z myślą o fotografach, filmowcach, retuszerach, montażystach, kolorystach, streamerach i twórcach treści.

Aplikacja działa całkowicie lokalnie w przeglądarce — bez wysyłania plików na serwer, bez rejestracji i bez zewnętrznych bibliotek. Wszystkie obliczenia wykonywane są bezpośrednio na Twoim urządzeniu z wykorzystaniem precyzyjnej tetraedrycznej interpolacji 3D.


## Funkcje programu

* **Konwersja wsadowa i generowanie wzorców.** Konwertuj dziesiątki tablic LUT między formatami **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP** (profil), **.ICC**, **.COSTYLEPACK** oraz **OBS CLUT** i pakuj wyniki do uporządkowanego archiwum ZIP. Generuj bezstratne 16-bitowe wzorce **Hald CLUT** (Levels 4–16) oraz **OBS CLUT**, aby tworzyć własne tablice od podstaw.
* **Presety i style z edytorów zdjęć — gotowe do każdego programu wideo.** Przekształcaj korekcję barwną z Lightroom, Camera Raw, Capture One, Photoshop lub Affinity Photo w uniwersalne tablice 3D LUT dla DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio oraz monitorów kamerowych — lub odwrotnie, twórz profile kolorów **.XMP** i style **.COSTYLEPACK** z gotowych tablic LUT.
* **Pełnoprawna wizualna przeglądarka LUT.** Wczytaj do kolejki cały folder lub archiwum z dziesiątkami tablic i przeglądaj je strzałkami klawiatury na dużym monitorze wizualnym. Porównuj przed / po, oceniaj kolory na 9 tablicach kalibracyjnych lub własnych zdjęciach, reguluj intensywność LUT (0–100%) i zapisuj zrzuty porównawcze.
* **Inteligentna ochrona przed uszkodzonymi LUT.** Konwerter automatycznie sprawdza każdy plik pod kątem pustych tablic (identity), szumu i ziarna, artefaktów wyostrzania, nieciągłości krzywych oraz efektów przestrzennych, takich jak winietowanie.
* **Pełna prywatność i natychmiastowe działanie.** Twoje materiały źródłowe, komercyjne presety i zdjęcia testowe nigdy nie opuszczają komputera. Obsługiwane są przestrzenie barwne **sRGB** i **Display P3**, a także opcjonalny zapis ustawień i wczytanych zdjęć w przeglądarce.
* **Wygodna obsługa klawiaturą i 20 języków.** Pełna lokalizacja interfejsu i dokumentacji z przełączaniem w locie oraz szybkie skróty klawiszowe do pracy bez zbędnych kliknięć.

Szczegółowe dane techniczne, opis formatów oraz zalecenia dotyczące wyboru gęstości siatki znajdziesz w sekcji [Specyfikacja techniczna i przegląd formatów](help-specs.md).

## Historia wersji

Pełną listę zmian można przeczytać na stronie [Historia wersji](changelog.md).

## O autorze

**Aura LUT Converter** stworzył **Alexey Frolov**, rosyjski fotograf, retuszer i&nbsp;twórca treści. Projekt powstał z&nbsp;braku narzędzia, które byłoby jednocześnie lekkie, szybkie i&nbsp;niezawodne w&nbsp;konwersji oraz kontroli tablic LUT&nbsp;— nawet wśród oprogramowania komercyjnego.

Repozytorium projektu jest dostępne na&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Oryginalny interfejs i&nbsp;dokumentacja zostały napisane po rosyjsku. Tłumaczenia na&nbsp;inne języki powstały przy pomocy AI. Jeśli zauważysz nieścisłość lub&nbsp;chcesz zgłosić błąd, utwórz **Issue** lub&nbsp;**Pull Request** na&nbsp;GitHubie po angielsku lub&nbsp;po rosyjsku.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*Ten projekt nie jest powiązany, stowarzyszony, autoryzowany, wspierany ani w żaden sposób oficjalnie połączony z firmami Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio itp. Wszystkie nazwy produktów, firm i logotypy są znakami towarowymi™ lub zastrzeżonymi® znakami towarowymi ich odpowiednich właścicieli.*
