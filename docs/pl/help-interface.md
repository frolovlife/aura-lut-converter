# Przegląd interfejsu i modułów programu

Okno **Aura LUT Converter** jest podzielone na górny pasek z menu głównym oraz trzy moduły robocze obejmujące cały cykl pracy: od wygenerowania szablonu Hald CLUT po konwersję wsadową i kontrolę wizualną.

## 1. Menu główne

* **Przestrzeń barw (`sRGB` / `Display P3`)** — przełącznik profilu kolorów obszaru podglądu.
* **Skróty** — ściągawka ze skrótami klawiszowymi.
* **Pomoc** — poradniki krok po kroku, ściągawki do edytorów zdjęć, opis formatów oraz FAQ.
* **O programie** — możliwości programu, pełna lista funkcji oraz informacje o wersji.
* **Język** — przełącznik języka interfejsu i dokumentacji.

## 2. Generator Identity Hald CLUT

Moduł w lewej górnej części ekranu tworzy neutralną tablicę wzorcową bez korekcji barwnej (bezstratny 16-bitowy PNG) do zapisania ustawień kolorów z dowolnego edytora:

* **Level 4–16** — generuje kwadratową tablicę Hald CLUT odpowiadającą siatce 3D od **16³** do **256³**.
* **OBS CLUT (64³)** — tworzy tablicę Hald CLUT o strukturze kafelkowej dla OBS Studio oraz XSplit.

## 3. Wsadowy konwerter LUT

Główny moduł roboczy w lewej kolumnie służący do dekodowania, sprawdzania i przeliczania plików za pomocą interpolacji tetraedrycznej:

* **Filtr wejściowych Hald** — odfiltrowuje rastrowe tablice Hald CLUT o niepożądanych wymiarach przed konwersją (`Auto` pozwala konwertować wszystkie obsługiwane rozmiary).
* **Wyjściowy format LUT** — format LUT przy eksporcie. Można wybrać kilka opcji naraz.
* **Rozmiar siatki wyjściowej** — określa gęstość docelowej kostki 3D (`Auto` zachowuje wymiar źródłowy, dla `.VLT` ustawione jest na stałe **17³**, a dla `OBS CLUT` — **64³**).
* **Kolejka zaimportowanych plików** — obsługuje przeciąganie i upuszczanie, wielokrotny wybór oraz usuwanie plików z kolejki. Wyróżnia odrzucone pliki i ostrzega o potencjalnych problemach.

## 4. Podgląd LUT

Interaktywny moduł w prawej kolumnie do natychmiastowego sprawdzenia wybranej z kolejki tablicy LUT:

* **Okno podglądu** — ma trzy tryby: z kurtyną (domyślnie), z LUT oraz bez LUT.
* **Intensywność LUT (0%–100%)** — płynnie reguluje siłę działania LUT. Dwukrotne kliknięcie etykiety lub wartości procentowej resetuje suwak do 100%.
* **Sterowanie widokiem** — przycisk włączania i wyłączania podglądu oraz przełącznik trybów.
* **Tablice testowe i zdjęcia** — wbudowane tablice kalibracyjne oraz wczytane przez Ciebie zdjęcia.

<br>

> [!NOTE]
> Najedź kursorem na ikony <span data-icon="info"></span> oraz <span data-icon="help"></span> obok elementów interfejsu, aby zobaczyć szczegółowe wskazówki dotyczące ich działania.
