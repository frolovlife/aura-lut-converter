# Szybki start i przegląd interfejsu

## Szybki start

Jeśli chcesz po prostu przekonwertować jedną lub kilka tablic LUT bez dodatkowych ustawień:

1. **Dodaj pliki** — przeciągnij wybrane tablice LUT (lub cały folder / archiwum ZIP) bezpośrednio do obszaru importu w lewym panelu albo kliknij go, aby wybrać pliki ręcznie.
2. **Wybierz format wyjściowy** — zaznacz na liście docelowy format (na przykład **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** lub **OBS CLUT**).
3. **Kliknij „Konwertuj”** — program sprawdzi tablice LUT pod kątem błędów, przeliczy je dla wybranej siatki i zaproponuje zapisanie gotowego pliku lub uporządkowanego archiwum ZIP.

Jeśli natomiast chcesz stworzyć własny LUT od zera, precyzyjnie dostosować parametry konwersji lub wizualnie wybrać najlepsze tablice LUT na tablicach kalibracyjnych i własnych zdjęciach, poniżej znajdziesz krótki przegląd wszystkich modułów programu.

---

## Przegląd modułów programu

Okno **Aura LUT Converter** jest podzielone na górny pasek z menu głównym oraz trzy panele z czterema modułami roboczymi, które obejmują pełny cykl pracy z kolorem.

### 1. Menu główne

* **Skróty klawiszowe** — pełna ściągawka ze skrótami klawiszowymi dla Twojego systemu operacyjnego.
* **Ustawienia** — wybór przestrzeni barwnej podglądu (**sRGB** / **Display P3**), widoczność modułów, zachowanie kolejki i powiadomień, format i jakość zrzutów ekranu, zapisywanie ustawień oraz wczytanych zdjęć między sesjami, a także parametry diagnostyki LUT.
* **Pomoc** — przewodniki krok po kroku, ściągawki do edytorów zdjęć, specyfikacja techniczna oraz pytania i odpowiedzi.
* **O programie** — krótki opis możliwości, historia wersji i informacje o autorze.
* **Język** — natychmiastowa zmiana języka interfejsu i dokumentacji (20 języków).

### 2. Generator Identity Hald CLUT

Moduł w górnej części lewego panelu (można go wyłączyć w [ustawieniach](help-settings.md)) tworzy wzorcową neutralną tablicę bez korekcji barwnej (bezstratny 16-bitowy **PNG**) do przechwytywania obróbki koloru z dowolnego edytora:

* **Level 4–16** — generuje kwadratowy **Hald CLUT** będący odpowiednikiem siatki 3D od **16³** do **256³**.
* **OBS CLUT (64³)** — tworzy **Hald CLUT** o strukturze kafelkowej (8×8 kafelków, 512×512 px) dla programów OBS Studio i XSplit.

### 3. Konwerter

Główny moduł roboczy w lewym panelu do dekodowania, sprawdzania i przeliczania plików za pomocą tetraedrycznej interpolacji 3D:

* **Obszar importu i kolejka plików** — przyjmuje pojedyncze pliki, całe foldery i archiwa ZIP metodą przeciągnij i upuść lub przez eksplorator, automatycznie odrzucając duplikaty. Zawiera narzędzia masowego zaznaczania, odwracania, sortowania i czyszczenia, sprawdza każdy LUT oraz ostrzega przed pustymi (identity) plikami, szumem, wyostrzaniem, nieciągłością krzywych lub winietowaniem.
* **Wyjściowy format LUT** — format eksportu. Możesz wybrać kilka formatów jednocześnie — program uporządkuje wtedy wyniki w podfolderach wewnątrz jednego archiwum ZIP.
* **Rozmiar siatki wyjściowej** — określa gęstość docelowego sześcianu 3D („1:1” zachowuje pierwotną gęstość, dla **.VLT** jest na stałe **17³**, a dla **OBS CLUT** — **64³**).

### 4. Monitor wizualny

Interaktywny moduł w środkowym panelu do natychmiastowej wizualnej oceny tablicy LUT wybranej w kolejce:

* **Okno podglądu** — domyślnie podgląd jest wyłączony; po włączeniu działa w trzech trybach: **„Kurtyna”** (widok podzielony z kurtyną), **„LUT”** oraz **„Oryginał”**.
* **Sterowanie widokiem** — włączanie i wyłączanie podglądu oraz przełącznik trybów wyświetlania.
* **Intensywność LUT (0–100%)** — płynnie reguluje siłę działania tablicy LUT. Dwukrotne kliknięcie etykiety lub wartości procentowej resetuje suwak do 100%.
* **Nawigacja po galerii i zrzut** — przyciski „Wstecz” i „Dalej” do przełączania tablic kalibracyjnych oraz zdjęć z galerii, a także przycisk szybkiego zapisu zrzutu porównawczego.

### 5. Galeria tablic kalibracyjnych i zdjęć

Moduł w prawym panelu do wyboru obrazu, na którym sprawdzane jest działanie tablicy LUT:

* **Tablice kalibracyjne** — 9 wbudowanych tablic testowych do oceny odcieni skóry, płynności gradientów oraz przycięcia w światłach i cieniach wraz ze szczegółowymi wskazówkami dla każdej tablicy.
* **Własne zdjęcia** — możliwość wczytania do 15 własnych fotografii do testowania LUT na rzeczywistych kadrach i opcjonalnego zachowania ich między sesjami.

Każda miniatura w galerii ma własny przełącznik decydujący o jej udziale w sekwencyjnym przeglądaniu. Gdy przełącznik jest włączony, tablica lub zdjęcie bierze udział w przełączaniu strzałkami <kbd>←</kbd> / <kbd>→</kbd> na klawiaturze oraz przyciskami „Wstecz” / „Dalej” pod oknem podglądu.

Wyłączenie zbędnych miniatur nie usuwa ich z galerii, lecz pomija podczas przełączania — pozwala to stworzyć krótki zestaw roboczy z dwóch lub trzech odpowiednich kadrów albo tablic i szybko przełączać się wyłącznie między nimi.

Ponadto w nagłówkach podsekcji „Tablice” i „Moje zdjęcia” znajdują się przełączniki główne, które jednym kliknięciem pozwalają wyłączyć wszystkie tablice lub wszystkie wczytane zdjęcia (pod warunkiem że w sąsiedniej podsekcji pozostaje co najmniej jeden aktywny element) oraz ponownie włączyć wszystkie tablice lub zdjęcia, które były aktywne przed zbiorczym wyłączeniem.
<br>

> [!NOTE]
> Najedź kursorem na ikony <span data-icon="tipInfo"></span> i <span data-icon="tipHelp"></span> obok elementów interfejsu, aby zobaczyć szczegółowe podpowiedzi dotyczące ich działania.
