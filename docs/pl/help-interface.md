# Przegląd interfejsu i modułów programu

Okno **Aura LUT Converter** jest podzielone na górny pasek z menu głównym oraz trzy moduły robocze obejmujące cały cykl pracy: od wygenerowania szablonu Identity Hald CLUT po konwersję wsadową i kontrolę wizualną.

## 1. Menu główne

* **Przestrzeń barw (`sRGB` / `Display P3`)** — przełącza profil kolorów obszaru podglądu (`Display P3` jest aktywne na monitorach i w przeglądarkach obsługujących szeroki gamut).
* **Skróty** — otwiera ściągawkę ze skrótami klawiszowymi i akcjami myszy dla kolejki, podglądu i okna dokumentacji.
* **Pomoc** — poradniki krok po kroku, ściągawki do edytorów zdjęć, opis formatów oraz FAQ.
* **O programie** — możliwości programu, pełna lista funkcji oraz informacje o wersji.
* **Język** — natychmiastowe przełączanie interfejsu i całej dokumentacji między 20 językami.

## 2. Generator Identity Hald CLUT

Moduł w lewej górnej części ekranu tworzy neutralną tablicę wzorcową bez korekcji barwnej (bezstratny 16-bitowy PNG) do zapisania ustawień kolorów z dowolnego edytora:

* **Level 4–16** — generuje kwadratową tablicę Hald CLUT odpowiadającą siatce 3D od **16³** do **256³** (optymalny kompromis między szybkością a precyzją to **Level 8**, **64³**).
* **OBS CLUT (64³)** — tworzy kwadratową tablicę **512×512 px** o strukturze kafelkowej, gotową do użycia w filtrze **Zastosuj LUT** w OBS Studio.

## 3. Wsadowy konwerter LUT

Główny moduł roboczy w lewej kolumnie służący do dekodowania, sprawdzania i przeliczania plików za pomocą interpolacji tetraedrycznej:

* **Filtr rozmiaru wejściowego** — odfiltrowuje rastrowe tablice Hald CLUT o niepożądanych wymiarach przed konwersją (`Auto` pozwala konwertować wszystkie obsługiwane rozmiary).
* **Formaty wyjściowe** — wielokrotny wybór `.CUBE`, `.3DL`, `.VLT` oraz `OBS CLUT`. Po wybraniu kilku formatów naraz wynikowe archiwum ZIP porządkuje je w osobnych folderach.
* **Rozmiar siatki wyjściowej** — określa gęstość docelowej kostki 3D (`Auto` zachowuje wymiar źródłowy; dla `.VLT` ustawione jest na stałe **17³**, a dla `OBS CLUT` — **64³**).
* **Kolejka plików** — obsługuje przeciąganie i upuszczanie, wielokrotny wybór oraz usuwanie plików (wszystkie skróty klawiszowe i myszy znajdują się w ściągawce w menu głównym).
* **Diagnostyka i czyszczenie** — automatycznie wyróżnia nieprawidłowe pliki i ostrzega o potencjalnych problemach (pusta LUT bez zmian, obcięcie zakresu, gwałtowne skoki kolorów). Przycisk **Usuń nieprawidłowe** jednym kliknięciem usuwa pliki z błędami.

## 4. Podgląd LUT

Interaktywny moduł w prawej kolumnie do natychmiastowego sprawdzenia wybranej z kolejki tablicy LUT:

* **Okno porównania** — przeciąganie kurtyny pozwala porównać obraz źródłowy (po lewej) z efektem po nałożeniu LUT (po prawej).
* **Intensywność LUT (0%–100%)** — płynnie reguluje siłę działania LUT. Dwukrotne kliknięcie etykiety lub wartości procentowej resetuje suwak do **100%**.
* **Tablice testowe i własne zdjęcia** — 8 wbudowanych tablic kalibracyjnych (miks kinowy, odcienie skóry, tablica 24-polowa, gradienty, przycinanie, system strefowy, wektoroskop i gamut barw) oraz wczytywanie własnych obrazów.
* **Sterowanie widokiem** — przycisk oka włącza i wyłącza podgląd, a przełącznik trybów obok listy szybko przełącza widok między **Kurtyną**, **Z LUT** oraz **Bez LUT**.
