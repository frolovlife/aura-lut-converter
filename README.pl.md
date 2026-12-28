# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> <b>Polski</b> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Wsadowy konwerter LUT 3D/1D, wizualna przeglądarka LUT oraz generator wzorców (identity) Hald CLUT.**

Darmowa, samodzielna aplikacja internetowa dla fotografów, filmowców, retuszerów, kolorystów i streamerów. Działa całkowicie w przeglądarce — bez wysyłania plików na serwer, bez rejestracji i bez zewnętrznych zależności.

## Funkcje programu

* **Konwersja wsadowa i generowanie wzorców.** Konwertuj dziesiątki tablic LUT między formatami `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profil), `.ICC`, `.COSTYLEPACK` oraz `OBS CLUT` za pomocą tetraedrycznej interpolacji 3D i pakuj wyniki do uporządkowanego archiwum ZIP. Generuj bezstratne 16-bitowe wzorce **Hald CLUT** (Levels 4–16) oraz **OBS CLUT**, aby tworzyć własne tablice od podstaw.
* **Presety i style z edytorów zdjęć — gotowe do każdego programu wideo.** Przekształcaj korekcję barwną z Lightroom, Camera Raw, Capture One, Photoshop lub Affinity Photo w uniwersalne tablice 3D LUT dla DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio oraz monitorów kamerowych — lub odwrotnie, twórz profile kolorów `.XMP` i style `.COSTYLEPACK` z gotowych tablic LUT.
* **Pełnoprawna przeglądarka kolekcji LUT.** Wczytaj do kolejki cały folder lub archiwum z dziesiątkami tablic i przeglądaj je strzałkami klawiatury na dużym monitorze wizualnym. Porównuj przed / po, oceniaj kolory na 9 tablicach kalibracyjnych lub własnych zdjęciach, reguluj intensywność LUT (`0–100%`) i zapisuj zrzuty porównawcze.
* **Inteligentna ochrona przed uszkodzonymi LUT.** Konwerter automatycznie sprawdza każdy plik pod kątem pustych tablic (identity), szumu i ziarna, artefaktów wyostrzania, nieciągłości krzywych oraz efektów przestrzennych, takich jak winietowanie.
* **Pełna prywatność i natychmiastowe działanie.** Wszystkie pliki są dekodowane i przetwarzane lokalnie w pamięci przeglądarki. Twoje materiały źródłowe, komercyjne presety i zdjęcia testowe nigdy nie opuszczają komputera.
* **Elastyczne ustawienia i 20 języków interfejsu.** Obsługa przestrzeni barwnych **sRGB** i **Display P3**, opcjonalne zapisywanie ustawień i wczytanych zdjęć w przeglądarce oraz wbudowana pomoc z przewodnikami krok po kroku.

## Obsługa formatów

* **Wszystkie otwarte, aktualne formaty 3D LUT i 1D LUT.** Konwerter odczytuje i konwertuje popularne tekstowe i binarne formaty tablic 3D oraz 1D (w tym `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` oraz różne formaty 1D).
* **Pliki `.XMP`.** Obsługiwany jest import i eksport profili kreatywnych Adobe Lightroom i Camera Raw zawierających wbudowaną tablicę 3D. Zwykłe presety z parametrami wywoływania (ekspozycja, krzywe tonalne, suwaki kolorów) **nie są obsługiwane** bezpośrednio. Aby przenieść taki preset do LUT, zastosuj go na wzorcowym obrazie **Hald CLUT** i wczytaj wynikowy plik do konwertera (szczegółowa instrukcja znajduje się wewnątrz aplikacji).

## Uruchamianie

Zdecydowanie zaleca się uruchamianie aplikacji online przez **GitHub Pages** pod adresem **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (dodaj ją do zakładek przeglądarki), aby zawsze korzystać z najnowszej wersji ze wszystkimi aktualizacjami i nowościami.

Do uruchomienia lokalnego (sprawdzanie aktualizacji nie będzie działać) nie jest wymagane budowanie ani instalowanie zależności — wystarczy uruchomić dowolny statyczny serwer HTTP z głównego folderu aplikacji:

#### Opcja 1: Python 3
W wierszu poleceń z głównego folderu aplikacji:

```bash
python -m http.server 8080
```

#### Opcja 2: Node.js
W wierszu poleceń z głównego folderu aplikacji (instalacja pakietów nie jest wymagana — `npx` automatycznie uruchomi lokalny serwer):

```bash
npx serve -l 8080 .
```

Po uruchomieniu otwórz `http://localhost:8080` w nowoczesnej przeglądarce (`Chrome`, `Edge`, `Firefox`, `Safari`). Do przeciągania folderów i uzyskania maksymalnej wydajności Canvas najlepiej nadają się przeglądarki oparte na Chromium.

> [!WARNING]
> Bezpośrednie otwarcie pliku `index.html` z dysku (`file:///`) nie zadziała ze względu na ograniczenia bezpieczeństwa przeglądarek dla modułów ES (`type="module"`).

## Skróty klawiszowe

Najedź kursorem na pozycję **„Skróty klawiszowe”** w nagłówku aplikacji, aby zobaczyć pełną ściągawkę dla swojego systemu (Windows/Linux lub macOS). Podstawowe klawisze:

| Klawisz | Działanie |
| :--- | :--- |
| `↑` / `↓` | Poprzedni / następny LUT w kolejce |
| `Delete` / `Backspace` | Usuń zaznaczone pliki z kolejki |
| `Ctrl/Cmd + A` | Zaznacz wszystkie pliki w kolejce |
| `Ctrl/Cmd + Enter` | Rozpocznij konwersję |
| `←` / `→` | Poprzednia / następna tablica testowa lub zdjęcie |
| `1` / `2` / `3` | Tryby monitora: Widok podzielony / Tylko LUT / Oryginał |
| `0` | Włącz / wyłącz monitor wizualny |
| `Ctrl/Cmd + S` | Zapisz zrzut |
| `Ctrl/Cmd + Shift + S` | Zapisz zrzut w innym formacie |
| `H` lub `?` | Otwórz wbudowaną pomoc |
| `Esc` | Zamknij otwarte okno lub menu |

## Struktura projektu

```text
┌── index.html                  # Szkielet interfejsu
├── assets/                     # Style, logotypy i lokalne czcionki
├── js/
│   ├── app.js                  # Inicjalizacja i koordynacja modułów
│   ├── core/                   # Komponenty rdzenia
│   ├── codecs/                 # Parsery i generatory formatów
│   └── ui/                     # Komponenty interfejsu i okna modalne
├── locales/                    # Słowniki tłumaczeń (20 języków)
└── docs/                       # Wbudowana pomoc i historia wersji
```

---

> [!NOTE]
> Oryginalny interfejs i dokumentacja zostały napisane w języku rosyjskim. Tłumaczenia na pozostałe języki wykonano z pomocą AI. Jeśli zauważysz nieścisłość lub chcesz zgłosić błąd, otwórz **Issue** lub **Pull Request** na GitHubie w języku angielskim lub rosyjskim.

Jeśli projekt okazał się przydatny, gwiazdka na GitHubie pomoże innym go znaleźć ⭐

Projekt jest rozpowszechniany na wolnej licencji **Mozilla Public License 2.0 (MPL-2.0)**. Szczegóły w pliku [LICENSE](LICENSE).

---

<p align="center">
  Pokoloruj swoje życie!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Otwórz Aura LUT Converter →</a></strong>
</p>

---

*Ten projekt nie jest powiązany, stowarzyszony, autoryzowany, wspierany ani w żaden sposób oficjalnie połączony z firmami Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio itp. Wszystkie nazwy produktów, firm i logotypy są znakami towarowymi™ lub zastrzeżonymi® znakami towarowymi ich odpowiednich właścicieli.*
