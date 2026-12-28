# Często zadawane pytania (FAQ)

<details>
<summary>Czy moje zdjęcia i&nbsp;tablice LUT są przesyłane na&nbsp;jakiś serwer?</summary>

Nie. Całe przetwarzanie, generowanie tablic, działanie monitora wizualnego oraz tworzenie archiwów ZIP odbywają się wyłącznie w pamięci operacyjnej Twojej przeglądarki. Twoje pliki i autorskie presety nigdy nie opuszczają Twojego komputera.
</details>

<details>
<summary>Jaki poziom Hald CLUT i&nbsp;rozmiar wyjściowego LUT-a wybrać?</summary>

Do&nbsp;zdecydowanej większości zadań związanych z&nbsp;obróbką zdjęć i&nbsp;wideo optymalne jest wygenerowanie wzorca **Level&nbsp;8 (512×512&nbsp;px)** i&nbsp;wybranie siatki **33×33×33** podczas konwersji. Jeśli pracujesz z&nbsp;łagodnymi przejściami nieba lub&nbsp;materiałem logarytmicznym (Log) w&nbsp;projektach kinowych, użyj **Level&nbsp;12** lub&nbsp;**Level&nbsp;16** oraz siatki wyjściowej **65×65×65**.
</details>

<details>
<summary>Dlaczego do&nbsp;Hald CLUT należy używać 16-bitowego PNG zamiast zwykłego 8-bitowego PNG lub&nbsp;JPEG?</summary>

Obraz 8-bitowy przechowuje tylko 256&nbsp;poziomów jasności na&nbsp;kanał&nbsp;— przy tworzeniu gęstego LUT-a (**Level&nbsp;8** i&nbsp;wyżej) to za&nbsp;mało, przez co na&nbsp;łagodnych przejściach nieba i&nbsp;skóry pojawiają się widoczne schodki (banding). Bezwzględnie nie wolno też zapisywać Hald CLUT w&nbsp;formacie **JPEG**, ponieważ kompresja stratna zniekształca dokładne wartości pikseli i&nbsp;niszczy sześcian barw. Używaj wyłącznie **bezstratnego 16-bitowego formatu PNG lub&nbsp;TIFF**.
</details>

<details>
<summary>Dlaczego po&nbsp;wczytaniu Hald CLUT pojawiło się ostrzeżenie o&nbsp;winietowaniu, szumie lub&nbsp;wyostrzaniu?</summary>

Tablica 3D&nbsp;LUT przechowuje wyłącznie globalną transformację barw («jaki kolor wchodzi&nbsp;→ jaki kolor wychodzi») i&nbsp;fizycznie nie potrafi odwzorować efektów lokalnych&nbsp;— winietowania, ziarna filmowego, wyostrzania, Texture, Clarity czy Dehaze. Jeśli suwaki te nie zostały wyłączone w&nbsp;Lightroomie, Camera Raw lub&nbsp;Capture One przed eksportem planszy Hald, zamienią się w&nbsp;przypadkowe plamy barwne i&nbsp;artefakty. Konwerter ostrzega o&nbsp;tym jeszcze przed rozpoczęciem pracy.
</details>

<details>
<summary>Dlaczego kontrola wad czasem się myli?</summary>

Podczas ponownego zapisywania gotowych plików **.CUBE** lub&nbsp;**.3DL** z&nbsp;dużą zmianą gęstości siatki (np.&nbsp;z&nbsp;**17³** na&nbsp;**65³**) albo przy ekstremalnie kontrastowych krzywych artystycznych interpolacja matematyczna może przypominać algorytmowi mikrokontrast lub&nbsp;ziarno. Mimo to w&nbsp;zdecydowanej większości przypadków działa ona bardzo skutecznie i&nbsp;jest stale udoskonalana.
</details>

<details>
<summary>Dlaczego mój plik .VLT otrzymał krótką 8-znakową nazwę i&nbsp;siatkę 17³?</summary>

Kompaktowy rozmiar sześcianu **17³** oraz krótkie nazwy w&nbsp;standardzie **8.3** (do 8&nbsp;znaków łacińskich bez spacji) to wymagania techniczne starszych kamer z&nbsp;serii **Panasonic VariCam i&nbsp;Lumix**, które wciąż są szeroko wykorzystywane na&nbsp;planach zdjęciowych. Aby oprogramowanie kamer bezproblemowo rozpoznawało plik z&nbsp;karty pamięci, konwerter automatycznie dopasowuje nazwę i&nbsp;gęstość siatki do&nbsp;tego standardu.
</details>

<details>
<summary>Dlaczego niektóre pliki są pomijane ze statusem „Duplikat”?</summary>

Jeśli plik wejściowy ma już dokładnie taki sam format i rozmiar siatki, jakie wybrano na wyjściu (na przykład konwertujesz **.CUBE 33³** do **.CUBE 33³**), konwerter pomija go ze statusem **„Duplikat”**, aby nie nadpisywać identycznego pliku na darmo. Jeśli chcesz zapisać tablicę ponownie w innym formacie lub zmienić gęstość sześcianu, wybierz odpowiedni format lub rozmiar siatki.
</details>

<details>
<summary>Dlaczego kolory w monitorze wizualnym mogą nieznacznie różnić się od mojego edytora wideo lub odtwarzacza?</summary>

Na wyświetlanie wpływają przestrzeń barwna Twojego monitora (**sRGB** lub **Display P3** — przełączana w [ustawieniach](help-settings.md)) oraz przestrzeń barwna materiału źródłowego (**Rec.709** kontra **Log / HLG / PQ**). Monitor wizualny stosuje tablicę LUT bezpośrednio w przestrzeni wybranego gamutu bez ukrytych systemowych przesunięć gamma ani dodatkowych ustawień koloru edytora.
</details>

<details>
<summary>Po&nbsp;co OBS Studio potrzebuje formatu OBS CLUT, skoro obsługuje .CUBE?</summary>

Format **OBS CLUT** to natywna tekstura dla&nbsp;OBS Studio o&nbsp;wymiarach **512×512&nbsp;px** (siatka 64³), ładowana bezpośrednio do&nbsp;pamięci karty graficznej bez parsowania współrzędnych tekstowych i&nbsp;przeliczania siatki. W&nbsp;praktyce daje to trzy korzyści:
1. **Natychmiastowe uruchamianie i&nbsp;przełączanie scen** bez mikroprzycięć, nawet gdy na&nbsp;źródłach aktywnych jest kilka rozbudowanych LUT-ów.
2. **Większa gęstość tablicy (64³)** w&nbsp;porównaniu ze&nbsp;standardowymi plikami **.CUBE** (33³), co eliminuje schodki na&nbsp;łagodnych gradientach tła lub&nbsp;oświetlenia streamera.
3. **Mniejsze obciążenie GPU w&nbsp;czasie rzeczywistym:** natywna tekstura 2D&nbsp;w&nbsp;formacie PNG/RGBA jest odczytywana przez shader OBS bezpośrednio ze&nbsp;sprzętowym filtrowaniem dwuliniowym, co jest szczególnie odczuwalne na&nbsp;słabszych komputerach i&nbsp;laptopach ze&nbsp;zintegrowaną grafiką.
</details>

<details>
<summary>Czy można przenieść preset z&nbsp;Lightrooma lub&nbsp;Photoshopa do&nbsp;formatu OBS Studio?</summary>

Tak, i&nbsp;to bez podwójnej konwersji: w&nbsp;generatorze wybierz od&nbsp;razu wzorzec **OBS CLUT (512×512&nbsp;px)**, nałóż na&nbsp;niego swój preset w&nbsp;Lightroomie lub&nbsp;Photoshopie i&nbsp;wyeksportuj jako 16-bitowy PNG&nbsp;— otrzymany plik jest gotowy do&nbsp;użycia w&nbsp;filtrze «Zastosuj LUT» w&nbsp;OBS Studio. Więcej o&nbsp;prawidłowym przenoszeniu presetów przeczytasz w&nbsp;artykułach o&nbsp;[Lightroomie](help-lightroom.md) i&nbsp;[Photoshopie](help-photoshop.md).
</details>

<details>
<summary>Dlaczego moje 1D&nbsp;LUT-y są konwertowane na&nbsp;sześcian 3D?</summary>

Abyś mógł korzystać ze swoich krzywych 1D w dowolnych programach, kamerach i odtwarzaczach streamingowych bez najmniejszej utraty płynności przejść tonalnych, konwerter automatycznie rozwija tablicę 1D w pełnoprawny sześcian 3D. Po wybraniu konkretnego rozmiaru wyjściowej siatki krzywa 1D jest rozwijana bezpośrednio do niego, a w trybie **„Jak w źródle (1:1)”** używana jest siatka o wysokiej gęstości **65³**.
</details>
