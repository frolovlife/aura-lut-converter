# Przewodnik po formatach i&nbsp;rozmiarach siatek LUT

Różne programy, kamery i&nbsp;silniki streamingowe wykorzystują różne formaty tablic barwnych oraz różne gęstości siatek. Poniżej znajdziesz zwięzłe zestawienie, jaki format i&nbsp;rozmiar wybrać do&nbsp;swojego zadania.

## Formaty plików

| Format | Typ | Zastosowanie | Cechy charakterystyczne |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Tekstowy (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi i&nbsp;wiele innych. | Uniwersalny standard branżowy oparty na&nbsp;liczbach zmiennoprzecinkowych. Obsługuje dowolne rozmiary siatki. |
| **.3DL** | Tekstowy (3D) | Starsze wersje Autodesk Flame / Lustre, Nuke i&nbsp;Photoshop, profesjonalne LUT-boksy | Wykorzystuje wartości całkowite (zazwyczaj 10- lub&nbsp;12-bitowe). |
| **.VLT** | Tekstowy (1D&nbsp;/&nbsp;3D) | Kamery Panasonic VariCam oraz seria Lumix (S1H, S5, S5II, GH5, GH6 itd.) | Stała siatka **17×17×17** oraz nazwy plików do&nbsp;**8&nbsp;znaków** (konwerter dopasowuje nazwę automatycznie). |
| **Hald CLUT** | Rastrowy (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, przenoszenie presetów z&nbsp;edytorów zdjęć | Sześcian barw rozwinięty w&nbsp;kwadratowy obraz (Level&nbsp;4–16). |
| **OBS CLUT** | Rastrowy (PNG) | OBS Studio, XSplit Broadcaster | Kafelkowa tablica **64³** o&nbsp;wymiarach **512×512&nbsp;px** (układ 8×8). Ładowana natychmiast do&nbsp;pamięci karty graficznej. |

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
