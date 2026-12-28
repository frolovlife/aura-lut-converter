# Historia wersji

## v2.1

### Nowości
* **Strumieniowy potok przetwarzania o minimalnym zużyciu pamięci.** Tabele 1D LUT nie są już rozwijane do ciężkich tablic 3D podczas importu: w pamięci przechowywana jest wyłącznie źródłowa krzywa 1D, renderowana bezpośrednio na GPU w monitorze i przeliczana do siatki 3D plik po pliku podczas eksportu. Ciężkie tabele 3D (powyżej 65³, w tym Hald CLUT Level 12/16 oraz .CUBE 256³) zwalniają pamięć RAM natychmiast po weryfikacji przy imporcie i są wczytywane na żądanie (z pamięcią podręczną na 2 ostatnie pliki oraz mikro-opóźnieniem przy szybkim przewijaniu kolejki klawiaturą). Tryb strumieniowy nieznacznie spowalnia konwersję i otwieranie dużych klatek w monitorze, ale radykalnie oszczędza RAM, pozwalając trzymać w kolejce setki ciężkich tabel bez obciążania równolegle uruchomionych programów DaVinci Resolve, Photoshop i innych zasobożernych aplikacji.
* **Wskaźnik wczytywania ciężkich tabel LUT w monitorze.** Podczas otwierania dużych tabel okno podglądu (wraz z linią podziału i uchwytem) delikatnie się przyciemnia ze wskaźnikiem oczekiwania na środku, a przycisk i skróty klawiszowe zrzutu ekranu są tymczasowo blokowane do czasu gotowości klatki.

* **Ostrzeżenie przy imporcie dużych archiwów ZIP.** Przy próbie wczytania archiwum większego niż 200&nbsp;MB program z wyprzedzeniem ostrzega o ryzyku przekroczenia pamięci przydzielonej przeglądarce podczas rozpakowywania i prosi o potwierdzenie przed otwarciem.
### Zmiany
* **Pełne renderowanie na GPU w monitorze.** Sprzętowa akceleracja WebGL2 obejmuje teraz nie tylko główny silnik podglądu, ale także cały proceduralny generator tablic kalibracyjnych.
* **Adaptacyjna obsługa obrazów 4K i ekranów HiDPI.** Limit rozdzielczości zdjęć użytkownika w monitorze zwiększono do 3840 px (4K), a rozdzielczość tablic testowych automatycznie dopasowuje się do gęstości pikseli ekranu.

### Poprawki
* **Import .CMS (FilmLight Nucoda).** Naprawiono błąd rozpoznawania nagłówka, przez który poprawne pliki .cms były odrzucane jako nieobsługiwane.
* **Fałszywe ostrzeżenia dla 1D LUT.** Skalibrowano detektor nieciągłości dla logarytmicznych i filmowych krzywych 1D o stromym początkowym wznoszeniu.
* **Dopracowanie interfejsu.** Wiersze plików w kolejce rozciągają się teraz symetrycznie przy braku paska przewijania i estetycznie zwężają po jego pojawieniu się.

## v2.0

Duża aktualizacja architektoniczna: **Aura LUT Converter** przekształcił się z prostego narzędzia w pełnoprawne środowisko studyjne do pracy z kolorem, analizy tablic i kontroli wizualnej.

* **Trzypanelowy interfejs studyjny.** Przestrzeń robocza została przeprojektowana według logiki systemów korekcji barwnej: generator tablic wzorcowych i konwerter po lewej, duży monitor wizualny pośrodku oraz galeria tablic testowych i zdjęć po prawej stronie.
* **Nowe formaty, profile kolorów i archiwa.** Dodano import i eksport do **.CSP** (z obsługą krzywych wejściowych 1D Pre-LUT), **profili XMP** dla Adobe Lightroom i Camera Raw, profili kolorów **.ICC** / **.ICM** oraz pakietów stylów **.COSTYLEPACK** dla Capture One, a także automatyczne rozpakowywanie **archiwów ZIP** podczas importu.
* **Rozszerzona obsługa 1D LUT.** Wprowadzono import profesjonalnych studyjnych tablic 1D: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planarny i z przeplotem), **Truelight Cube**, **Digital Vision Nucoda**, a także **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** i **.TXT**.
* **Elastyczna kontrola zakresu dynamicznego.** Dodano zachowanie rozszerzonego zakresu HDR bez przycinania (dla **.CUBE** i **.CSP**), miękką kompresję na granicach zakresu (*Soft Knee*) oraz możliwość pomijania wejściowych krzywych 1D przy imporcie **.CSP**.
* **Sprzętowy silnik GPU monitora wizualnego.** Renderowanie podglądu zostało w pełni przeniesione na **WebGL2** ze sprzętowymi teksturami 3D i obliczeniami zmiennoprzecinkowymi, co wielokrotnie przyspieszyło pracę przy wysokich rozdzielczościach i gęstych siatkach.
* **Nowe możliwości podglądu.** Dodano tablicę testową neonów i wysokiego nasycenia oraz konfigurowalny zapis zrzutów w formatach **JPG / PNG** z regulacją jakości.
* **Większa dokładność diagnostyki.** Udoskonalono algorytmy analizy LUT, dzięki czemu wykrywanie wad i anomalii działa precyzyjniej.
* **Zunifikowane menu ustawień.** Wszystkie parametry pracy, przestrzeni barwnej, zrzutów, przetwarzania matematycznego i logów diagnostycznych zebrano w jednym miejscu w menu głównym z elastycznym zapisem opcji.
* **Bardziej funkcjonalna kolejka plików.** Dodano zmianę kolejności metodą przeciągnij i upuść, elastyczne zaznaczanie plików oraz odświeżoną telemetrię statusu zadań.
* **Rozbudowana obsługa klawiaturą.** Znacząco ulepszono skróty klawiszowe do nawigacji po kolejce i galerii, przełączania trybów monitora, zapisywania zrzutów oraz przewijania dokumentacji.
* **Przepracowana dokumentacja.** Wbudowana pomoc została gruntownie rozbudowana i w pełni dostosowana do nowej architektury we wszystkich 20 językach.
* **Odświeżona identyfikacja wizualna i logo.** Logo zostało zaprojektowane na nowo w duchu czystego minimalizmu i funkcjonalizmu, gdzie forma ściśle podąża za treścią: prosty sześcian ze strzałkami kierunkowymi trafnie oddaje istotę konwersji LUT i transformacji kolorów.

## v1.2

### Nowości
* Dodano płynny suwak intensywności LUT (0%–100%) w panelu podglądu z akceleracją sprzętową i resetowaniem do 100% po dwukrotnym kliknięciu etykiety lub wartości procentowej.
* Dodano przycisk **Usuń wadliwe** w nagłówku kolejki, umożliwiający jednym kliknięciem oczyszczenie listy z plików z błędami, pominiętych elementów oraz ostrzeżeń diagnostycznych.
* Dodano nowe skróty klawiaturowe do zaznaczania w kolejce plików: zaznacz wszystko, odznacz wszystko, odwróć zaznaczenie, przełącz zaznaczenie bieżącego wiersza oraz przełączaj zaznaczenie z przesunięciem w górę/w dół (wszystkie skróty znajdują się w ściągawce).
* Dodano zwięzły przewodnik **Przegląd interfejsu i modułów programu** w sekcji **Pomoc** we wszystkich 20 językach.
* Dodano automatyczne powiadomienie o nowej wersji programu z szybkim przejściem do historii wersji.

### Zmiany
* Numer bieżącej wersji jest teraz wyświetlany obok głównego tytułu w nagłówku programu.
* Numer wersji użytej do utworzenia plików jest zapisywany w komentarzach nagłówka eksportowanych plików .CUBE i .3DL. Pomoże to szybciej diagnozować błędy konwersji, jeśli takie zostaną wykryte.
* Przeprojektowano ściągawkę **Skróty** na modułowy układ dwukolumnowy z ikonami akcji myszy oraz symbolami klawiszy macOS.
* Przełączanie podglądu (wł./wył.) przeniesiono na klawisz <kbd>0</kbd>, a klawisz <kbd>\</kbd> dodano jako skrót zastępczy dla trybu widoku podzielonego.
* Ulepszono układ i tło okna dialogowego potwierdzenia usunięcia.
* Przeprowadzono refaktoryzację zarządzania kolejką plików, okna potwierdzenia oraz renderowania podglądu na czyste, niezależne moduły z natychmiastową aktualizacją zaznaczenia.

### Poprawki
* Skróty trybów podglądu (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) działają teraz niezawodnie na głównej klawiaturze niezależnie od układu klawiatury.
* Naprawiono kotwiczenie zaznaczenia zakresu przy użyciu <kbd>Shift</kbd> + Kliknięcie w kolejce plików.
* Ujednolicono rozmiary ikon informacji i pomocy w interfejsie oraz dokumentacji.

## v1.1

### Nowości
* Umożliwiono zaznaczanie nieprawidłowych plików lub plików niebędących LUT w kolejce (kliknięciem lub klawiaturą) w celu szybkiego usunięcia klawiszami <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Dodano wielokrotne zaznaczanie plików w kolejce za pomocą <kbd>Ins</kbd>, myszy i klawiszy modyfikujących z licznikiem zaznaczonych plików oraz oknem potwierdzenia usunięcia (wszystkie skróty znajdują się w ściągawce).
* Dodano wyświetlanie wyśrodkowanej ikony błędu na obszarze podglądu po wybraniu nieprawidłowego pliku.
* Dodano przyciski szybkiej zmiany trybu widoku (Widok podzielony, Z LUT, Bez LUT) obok listy tablic testowych.

### Zmiany
* Zastąpiono czcionkę MPLUSRounded1c zmienną czcionką Noto Sans JP i ujednolicono nazewnictwo czcionek CJK w stylach dokumentacji.
* Skrócono komunikaty o błędach walidacji plików i formatów we wszystkich 20 językach.
* Przypisano klawisze <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> i <kbd>End</kbd> do nawigacji w kolejce plików, a przełączanie trybów podglądu przeniesiono na <kbd>/</kbd>, <kbd>+</kbd> i <kbd>-</kbd>.
* Przerysowano ilustracje maskotek w obszarze podglądu.
* Zmieniono kolejność odznak w nagłówku plików README.

### Poprawki
* Zapobieżono zawijaniu długich komunikatów o błędach na dwie linie i ich nakładaniu się na ikony w kolejce plików.
* Wyrównano lewe wcięcia list numerowanych, punktowanych i list zadań wewnątrz rozwijanych sekcji w dokumentacji.
* Zapewniono płynne przewijanie kolejki plików bez przycinania ramki aktywnego elementu podczas nawigacji klawiaturą.

## v1.0

Pierwsze publiczne wydanie **Aura LUT Converter** — samodzielnej aplikacji webowej bez zewnętrznych zależności do lokalnego generowania, konwertowania, sprawdzania i podglądu tablic LUT 3D i 1D bezpośrednio w przeglądarce.

### Najważniejsze funkcje
* **Generator wzorców:** bezstratne 16-bitowe szablony PNG Hald CLUT (poziomy 4–16) oraz OBS CLUT (układ kafelkowy 8×8).
* **Wieloformatowy import i eksport:** pełna obsługa .CUBE, .3DL (z 10-bitową tablicą shaper), .VLT (Panasonic VariCam / Lumix z automatycznymi nazwami plików 8.3), 1D LUT (.1DLUT, .1DL, .ILUT, .LUT) oraz 8/16-bitowych obrazów PNG / TIFF Hald i OBS CLUT.
* **Precyzyjna interpolacja 3D:** interpolacja tetraedryczna dla dowolnych rozmiarów siatek (17³, 25³, 32³, 33³, 64³, 65³ lub 1:1).
* **Inteligentna diagnostyka LUT:** automatyczne wykrywanie pustych tablic (identity), ziarna/szumu filmowego, obwódek wyostrzania oraz nierównomierności przestrzennej (winietowania i gradientów).
* **Podgląd Przed / Po w czasie rzeczywistym:** interaktywna kurtyna, obsługa przestrzeni barw sRGB i Display P3, 8 proceduralnych tablic testowych oraz wczytywanie własnych zdjęć.
* **20 języków i dokumentacja offline:** pełna lokalizacja interfejsu, wbudowanej dokumentacji oraz plików README.
