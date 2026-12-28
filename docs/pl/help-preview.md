# Wizualna kontrola i wybór tablic LUT

Wbudowany moduł **Monitor wizualny** pozwala ocenić działanie każdej dodanej tablicy LUT w czasie rzeczywistym jeszcze przed konwersją — zarówno na profesjonalnych tablicach kalibracyjnych, jak i na własnych zdjęciach.

## Tablice kalibracyjne i własne zdjęcia

* **9 wbudowanych tablic kalibracyjnych.** Wybieraj w galerii prawego panelu wyspecjalizowane tablice do szybkiej diagnostyki ekspozycji, kontrastu, balansu bieli, odcieni skóry, płynności gradientów oraz przestrzeni barwnych. Najedź kursorem na ikonę <span data-icon="tipInfo"></span> obok miniatury, aby zobaczyć podpowiedź, na co dokładnie zwrócić uwagę.
* **Dodawanie własnych zdjęć.** Kliknij przycisk **„+ Zdjęcie”** w podsekcji **„Moje zdjęcia”** prawego panelu lub przeciągnij do **15 obrazów** bezpośrednio do galerii. Twoje zdjęcia nie są wysyłane do internetu i są przetwarzane na **GPU (WebGL2)** w czasie rzeczywistym. W razie potrzeby możesz zapisać je między sesjami w [ustawieniach](help-settings.md). Zdjęcia o rozdzielczości powyżej **4K (3840 px)** są podczas wczytywania skalowane w dół do tego limitu.
* **Wybór przestrzeni barwnej podglądu.** W ustawieniach możesz przełączać się między **sRGB** a **Display P3** (jeśli monitor i przeglądarka obsługują szeroki gamut). Więcej o pracy z obiema przestrzeniami barwnymi przeczytasz na stronie [ustawień programu](help-settings.md).

## Tryby porównania

* **Włączanie podglądu i wybór trybu.** Domyślnie monitor wizualny jest wyłączony — włącz go przełącznikiem w lewym dolnym rogu obszaru podglądu i wybierz jeden z trzech trybów: **„Kurtyna”** (widok podzielony z przesuwaną kurtyną), **„LUT”** (LUT na całym obszarze podglądu) lub **„Oryginał”** (obraz źródłowy na całym obszarze podglądu).
* **Intensywność LUT (0–100%).** Suwak pod oknem podglądu płynnie reguluje siłę oddziaływania tablicy LUT. Dwukrotne kliknięcie etykiety lub wartości procentowej resetuje siłę do 100%.
* **Szybki zrzut porównawczy.** Kliknij przycisk **„Zapisz zrzut”** pod oknem podglądu, aby zapisać bieżący kadr porównawczy w formacie **JPG** lub **PNG**.
* **Skróty klawiszowe.** Do szybkiego przeglądania tablic LUT, przełączania tablic i zdjęć, zmiany trybów podglądu oraz zapisywania zrzutów przewidziano skróty klawiszowe. Pełną ściągawkę znajdziesz w pozycji **Skróty klawiszowe** menu głównego.

> [!TIP]
> **Oszczędzanie zasobów na słabszych komputerach:** jeśli pracujesz na wolniejszym komputerze lub po prostu przeglądasz i sortujesz dużą kolejkę plików bez potrzeby oglądania każdego z nich, wyłącz podgląd i włączaj go tylko wtedy, gdy chcesz sprawdzić działanie konkretnej tablicy LUT na liście. Eliminuje to obciążenie wynikające z częstego przerysowywania zdjęć 4K oraz wczytywania z dysku ciężkich tabel (**Hald CLUT Level 12/16**, **.CUBE 256³**), których otwarcie przyciemnia podgląd na 1–2 sekundy ze wskaźnikiem oczekiwania na środku.