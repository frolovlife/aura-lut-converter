# Specyfikacja techniczna i przegląd formatów

Szczegółowy opis możliwości programu **Aura LUT Converter**, obsługiwanych formatów plików oraz zaleceń dotyczących wyboru gęstości siatki 3D.

## Specyfikacja techniczna

* **Generowanie wzorców (Identity CLUT):**
  * Bezstratne 16-bitowe tablice rastrowe **Hald CLUT** (**PNG**) dla poziomów **Level 4–16** (siatki od 16³ do 256³).
  * 16-bitowy wzorzec **OBS CLUT** (512×512 px, siatka 64³ w układzie kafelków 8×8) dla programów OBS Studio i XSplit.
* **Import i dekodowanie formatów:**
  * **Tablice rastrowe Hald CLUT i OBS CLUT:** **PNG** (8/16 bitów, RGB/RGBA) oraz **TIFF** (8/16 bitów, RGB/RGBA, bez kompresji lub z kompresją **LZW** i **ZIP/Deflate** w kolejności bajtów IBM i Macintosh).
  * **Tekstowe i XML 3D LUT:** **.CUBE** (dowolny rozmiar sześcienny oraz zakres DOMAIN_MIN / DOMAIN_MAX, w tym rozszerzony), **.3DL** (automatyczne wykrywanie głębi 8/10/12/16 bitów, obsługa wejściowej tablicy shaper), **.CSP** (CineSpace z obsługą krzywych 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML z tablicą 3D) oraz **.XMP** (wyłącznie wbudowane tablice 3D LUT z profili Adobe Lightroom i Camera Raw).
  * **Profile kolorów i pakiety stylów:** **.ICC** / **.ICM** (profile kolorów urządzeń ze znacznikami A2B0/B2A0 / mft1/mft2/mAB/mBA) oraz **.COSTYLEPACK** (pakiety stylów Capture One z wbudowanymi plikami **.ICC** i **.COSTYLE**) wraz z automatycznym rozpakowaniem wszystkich tablic z archiwum pakietu.
  * **Tekstowe 1D LUT:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** z bezpośrednim rozwinięciem krzywych 1D do docelowej siatki 3D podczas eksportu (lub do **65³** w trybie **„Jak w źródle (1:1)”**).
  * **Archiwa i foldery:** automatyczne rekurencyjne odczytywanie folderów po przeciągnięciu oraz rozpakowywanie archiwów **ZIP** z odfiltrowywaniem duplikatów.
  * **Potok strumieniowy o minimalnym zużyciu pamięci:** tabele 1D są przechowywane w kolejce jako źródłowe krzywe i rozwijane do siatki 3D plik po pliku przy eksporcie, natomiast ciężkie tabele 3D (powyżej 65³) zwalniają pamięć RAM natychmiast po sprawdzeniu przy imporcie i są wczytywane na żądanie.
* **Kontrola jakości i diagnostyka:**
  * Sprawdzanie nagłówków, głębi kolorów, trybu barw (odrzucanie CMYK i skali szarości), kwadratowych proporcji oraz dopuszczalnych rozdzielczości tablic rastrowych.
  * Automatyczna analiza sześcianu 3D pod kątem pustych tablic (identity), szumu i ziarna, wyostrzania (mikrokontrastu), nieciągłości krzywych oraz nierównomierności przestrzennej (winietowania, gradientów, masek).
* **Konwersja wsadowa i pakowanie:**
  * Jednoczesne wczytywanie wielu plików metodą przeciągnij i upuść lub przez okno wyboru z elastycznym zarządzaniem kolejką (zaznaczanie, odwracanie, sortowanie, usuwanie) i automatycznym pomijaniem pustych operacji (konwersji pliku do dokładnie tego samego formatu i rozmiaru).
  * Tetraedryczna interpolacja 3D punktów węzłowych (gdy siatki wejściowa i wyjściowa różnią się) dla najwyższej precyzji konwersji.
  * Pakowanie utworzonych plików do jednego archiwum **ZIP** z automatycznym podziałem na podfoldery przy wyborze kilku formatów wyjściowych.
* **Eksport:**
  * **.CUBE** — standard branżowy z 32-bitową precyzją zmiennoprzecinkową (32-bit float).
  * **.3DL** — 12-bitowy format całkowitoliczbowy (0–4095) z 10-bitową tablicą shaper (0–1023).
  * **.CSP** — format CineSpace z 32-bitową precyzją zmiennoprzecinkową (wszystkie krzywe są wypiekane bezpośrednio w sześcianie 3D).
  * **.VLT** — 12-bitowy format dla kamer Panasonic VariCam i Lumix (stała siatka 17³ oraz automatyczne dostosowanie nazw plików do standardu 8.3).
  * **.XMP** — profil kreatywny Adobe Lightroom i Camera Raw z wbudowaną tablicą 3D.
  * **.ICC** — profil kolorów urządzenia z tablicą konwersji A2B0 (mft2).
  * **.COSTYLEPACK** — gotowy pakiet stylu dla Capture One z plikami **.ICC** i **.COSTYLE**.
  * **OBS CLUT** — bezstratny 16-bitowy plik rastrowy **PNG** (512×512 px, siatka 64³ w układzie 8×8 kafelków).
* **Monitor wizualny i sterowanie:**
  * Wybór przestrzeni barwnej podglądu (**sRGB** / **Display P3**) z automatycznym wykrywaniem obsługi przez monitor.
  * Porównanie przed / po w czasie rzeczywistym z ruchomą kurtyną, szybkim przełączaniem trybów („Kurtyna”, „LUT”, „Oryginał”) oraz regulacją intensywności LUT (0–100%).
  * 9 proceduralnych tablic kalibracyjnych z wbudowanymi opisami oraz wczytywanie do 15 własnych zdjęć z opcjonalnym zapisywaniem między sesjami.
  * Szybkie zapisywanie zrzutów porównawczych w **JPG** lub **PNG** (z konfiguracją jakości i formatu domyślnego w Ustawieniach oraz zapisem w obu formatach skrótami <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> i <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Pełna lokalizacja interfejsu i wbudowanej dokumentacji w 20 językach z przełączaniem w locie i skrótami klawiszowymi.

## Przegląd formatów plików

| Format | Typ | Zastosowanie | Cechy szczególne |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Tekstowy (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN itp. | Uniwersalny standard branżowy zmiennoprzecinkowy. Obsługuje dowolne rozmiary siatki. |
| **.3DL** | Tekstowy (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, profesjonalne LUT-boksy | Wykorzystuje wartości całkowite (zwykle 10- lub 12-bitowe) z tablicą shaper. |
| **.CSP** | Tekstowy (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Format zmiennoprzecinkowy z obsługą wstępnych krzywych 1D (pre-LUT). |
| **.VLT** | Tekstowy (1D / 3D) | Kamery Panasonic VariCam i seria Lumix (S1H, S5, S5II, GH5, GH6 itp.) | Stała siatka **17×17×17** i nazwy plików do **8 znaków** (konwerter dopasowuje nazwę automatycznie). |
| **.XMP** | XML / Profil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Profil kreatywny z wbudowanym 3D LUT. Presety z suwakami wywoływania nie są bezpośrednio obsługiwane. |
| **.ICC / .ICM** | Profil binarny (3D) | Systemowe zarządzanie barwą, Photoshop, Capture One, Affinity Photo | Profil kolorów urządzenia z wielowymiarową tablicą konwersji (A2B0 / B2A0). |
| **.COSTYLEPACK** | Pakiet stylu (3D) | Capture One | Pakiet stylów Capture One z wbudowanymi plikami **.ICC** i **.COSTYLE**. Podczas importu wyodrębniane są wszystkie tablice z pakietu. |
| **Hald CLUT** | Rastrowy (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, przenoszenie presetów z edytorów zdjęć | Sześcian barw rozwinięty w kwadratowy obraz (**Level 4–16**). |
| **OBS CLUT** | Rastrowy (**PNG**) | OBS Studio, XSplit Broadcaster | Tablica kafelkowa **64³** o wymiarach **512×512 px** (8×8 kafelków). Błyskawicznie ładuje się do pamięci wideo. |

## Wybór rozmiaru siatki wyjściowej (gęstości sześcianu)

Rozmiar siatki określa, ile punktów kontrolnych wzdłuż każdej z&nbsp;trzech osi (Red, Green, Blue) przechowuje tablica 3D&nbsp;LUT. Im&nbsp;więcej punktów, tym dokładniejsze i&nbsp;płynniejsze przejścia&nbsp;— rośnie jednak rozmiar pliku oraz obciążenie podczas przeliczania kolorów.

| Siatka | Punkty kontrolne | Przeznaczenie i&nbsp;kompatybilność |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Lekki i&nbsp;szybki wariant dla&nbsp;kamer oraz monitorów podglądowych (jedyny rozmiar dla&nbsp;**.VLT**). Ze&nbsp;względu na&nbsp;niewielką liczbę punktów cechuje się mniejszą precyzją odwzorowania barw. |
| **25×25×25** | 15&nbsp;625 | Kompaktowy kompromis między szybkością przetwarzania a&nbsp;płynnością przejść tonalnych tam, gdzie najwyższa precyzja barw nie jest krytyczna. |
| **32×32×32** | 32&nbsp;768 | Natywny parzysty rozmiar siatki dla&nbsp;programów Adobe (choć obsługują one również inne rozmiary). Bardzo szybkie obliczenia sprzętowe. |
| **33×33×33** | 35&nbsp;937 | **Standard branżowy** dla&nbsp;DaVinci Resolve, Final Cut Pro, nowoczesnych kamer i&nbsp;monitorów. Zapewnia wysoką dokładność bez widocznych przekłamań przy zachowaniu dużej szybkości przetwarzania. |
| **64×64×64** | 262&nbsp;144 | Wysoka precyzja z&nbsp;parzystą siatką do&nbsp;sprzętowego przetwarzania w&nbsp;czasie rzeczywistym (typowe dla&nbsp;**Hald CLUT Level&nbsp;8** i&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Maksymalna dokładność dla&nbsp;produkcji kinowych (DaVinci Resolve, Autodesk Flame, Baselight) i&nbsp;archiwizacji master LUT-ów. Mniej odpowiednia do&nbsp;pracy w&nbsp;czasie rzeczywistym ze&nbsp;względu na&nbsp;dużą gęstość i&nbsp;nieparzyste boki. |
| **Jak źródło (1:1)** | Jak w&nbsp;pliku źródłowym | Zachowuje oryginalną gęstość sześcianu bez przeliczania siatki (wygodne przy wzajemnej konwersji między **.CUBE** a&nbsp;**.3DL**). |

> [!NOTE]
> **Siatka parzysta czy nieparzysta?** W&nbsp;programach i&nbsp;urządzeniach sprzętowych tablice 3D&nbsp;LUT o&nbsp;parzystych bokach (**32³**, **64³**) są przetwarzane sprzętowo nieco szybciej niż ich nieparzyste odpowiedniki, ponieważ rozmiar jest potęgą dwójki. Jednak tablice o&nbsp;nieparzystych bokach (**17³**, **33³**, **65³**) odwzorowują barwy dokładniej, ponieważ posiadają ścisły punkt kontrolny dla&nbsp;neutralnej szarości (50%).
>
> Dlatego do&nbsp;materiałów fotograficznych, wideo i&nbsp;kinowych lepiej sprawdzają się tablice nieparzyste, natomiast do&nbsp;transmisji na&nbsp;żywo idealne są tablice parzyste.

---

> [!TIP]
> **Jaki poziom Hald CLUT wybrać do&nbsp;eksportu z&nbsp;edytora?** Dla&nbsp;siatki wyjściowej **33³** z&nbsp;zapasem wystarczy wzorzec **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)**. Jeśli przygotowujesz master LUT **65³**, użyj **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** lub&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
