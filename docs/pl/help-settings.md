# Ustawienia programu

Szczegółowy przewodnik po wszystkich sekcjach menu **Ustawienia**, zasadach wyboru przestrzeni barwnej podglądu (**sRGB** / **Display P3**) oraz zaawansowanych parametrach przetwarzania zakresu tonalnego podczas konwersji LUT.

## 1. Zapisywanie parametrów

Ta sekcja określa, jakie ustawienia i dane robocze **Aura LUT Converter** zapamiętuje w pamięci lokalnej przeglądarki między sesjami:

* **Rozmiar siatki (w generatorze)** — zapamiętuje wybrany poziom **Hald CLUT** (Level 4–16 lub OBS CLUT) w generatorze wzorców.
* **Wyjściowy format LUT** — zapisuje zaznaczone formaty eksportu (**.CUBE**, **.3DL**, **.XMP** itp.).
* **Rozmiar siatki wyjściowej** — zapamiętuje wybraną gęstość docelowego sześcianu (17³–65³ lub „1:1”).
* **Stan podglądu** — zapamiętuje, czy monitor wizualny jest włączony czy wyłączony, a także wybrany tryb wyświetlania („Widok podzielony”, „Tylko LUT” lub „Oryginał”).
* **Wczytane zdjęcia** — zapisuje w bazie danych przeglądarki dodane przez Ciebie własne zdjęcia (do 15 ujęć), aby nie trzeba było ich wczytywać ponownie przy każdym uruchomieniu programu.
* **Aktywne tablice i zdjęcia** — zapisuje stan wszystkich indywidualnych oraz zbiorczych przełączników w galerii tablic kalibracyjnych i własnych zdjęć.
* **Bieżąca tablica testowa lub zdjęcie** — zapamiętuje konkretną tablicę lub fotografię otwartą w monitorze wizualnym w chwili zamknięcia karty.

> [!NOTE]
> Wszystkie zapisane ustawienia i zdjęcia są przechowywane wyłącznie lokalnie w Twojej przeglądarce i nigdy nie są wysyłane do sieci. W trybie incognito (oknie prywatnym) przeglądarka usuwa te dane natychmiast po zamknięciu okna.

## 2. Opcje

Ogólne ustawienia wyświetlania interfejsu, odwzorowania barw monitora wizualnego oraz zapisywania zrzutów porównawczych:

* **Pokaż generator Hald CLUT** — włącza lub ukrywa moduł generatora wzorców w lewym panelu. Wygodnie jest go wyłączyć, jeśli pracujesz wyłącznie z gotowymi tablicami LUT i chcesz zwolnić więcej miejsca na kolejkę plików.
* **Display P3 zamiast sRGB** — przełącza przestrzeń barwną monitora wizualnego ze standardowej **sRGB** na rozszerzoną **Display P3** (opcja jest aktywna tylko wtedy, gdy ekran i przeglądarka obsługują szeroki gamut P3).
* **Zrzut w PNG zamiast JPG** — ustawia główny format zapisu zrzutu (dla przycisku pod monitorem wizualnym oraz skrótu <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Domyślnie zrzuty są zapisywane w lekkim formacie **JPG**. Po włączeniu tej opcji bezstratny **PNG** staje się formatem głównym, natomiast kombinacja <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> zawsze zapisuje w formacie alternatywnym.
* **Jakość JPG** — stopień kompresji podczas zapisywania zrzutów porównawczych w formacie **JPG** (domyślnie: 92 — optymalny kompromis między jakością a rozmiarem pliku).

### sRGB czy Display P3: dlaczego nie warto włączać Display P3 bez potrzeby

Na pierwszy rzut oka wydaje się, że tryb **Display P3** jest zawsze lepszy, skoro monitor go obsługuje. W praktyce jest inaczej — w większości scenariuszy roboczych właściwym wyborem jest standardowy **sRGB**:

1. **Zdecydowana większość tablic LUT powstaje dla Rec.709 / sRGB.** Klasyczne kreatywne tablice LUT do wideo, streamingu, mediów społecznościowych i publikacji w sieci są projektowane dla przestrzeni **sRGB** (oraz bliskiej jej **Rec.709**). Siłowe rozciągnięcie ich współrzędnych na szerszy trójkąt **Display P3** sprawia, że nasycone czerwienie, zielenie i pomarańcze stają się sztucznie przesycone i neonowe — odbiorcy na zwykłych ekranach zobaczą zupełnie inny obraz niż Ty.
2. **Wbudowane tablice kalibracyjne i większość zdjęć mają profil sRGB.** Jeśli wyświetlisz zwykły obraz sRGB w trybie **Display P3**, kolory na ekranie ulegną wizualnemu „rozdmuchaniu” pod względem nasycenia i nie zobaczysz rzeczywistego działania sprawdzanej tablicy LUT.
3. **Kiedy Display P3 jest naprawdę potrzebny:** włączaj ten tryb wyłącznie wtedy, gdy celowo weryfikujesz tablice LUT pod kątem szerokogamutowego potoku pracy (na przykład montażu w **Display P3** / **DCI-P3** dla urządzeń Apple lub projekcji kinowej) i korzystasz z odpowiednich szerokogamutowych obrazów testowych.

## 3. Ustawienia zaawansowane

Parametry w tej sekcji są przeznaczone dla zaawansowanych użytkowników pracujących ze złożonymi logarytmicznymi (Log), HDR lub niestandardowymi tablicami konwersji. Domyślnie wszystkie trzy przełączniki są wyłączone — to optymalny i najbardziej przewidywalny tryb do większości zadań.

### Zachowaj rozszerzony zakres

Większość standardowych tablic 3D LUT działa w znormalizowanym zakresie wartości sygnału od 0.0 (absolutna czerń) do 1.0 (szczytowa biel). Jednak niektóre tablice w formatach **.CUBE** i **.CSP** wykorzystują rozszerzony zakres wejściowy i wyjściowy (DOMAIN_MIN / DOMAIN_MAX), wykraczający poza 0.0–1.0 (na przykład od -0.1 do 1.5 dla zapasu w cieniach i światłach przy pracy z materiałem Log lub HDR).

* **Gdy wyłączone (domyślnie):** wyjściowa tablica LUT jest sprowadzana do standardowego zakresu 0.0–1.0, co gwarantuje pełną zgodność ze wszystkimi edytorami wideo, kamerami, monitorami kamerowymi oraz formatami nieobsługującymi niestandardowych granic sygnału (takimi jak **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** i **OBS CLUT**).
* **Gdy włączone:** podczas eksportu do formatów zmiennoprzecinkowych (**.CUBE** i **.CSP**) konwerter zachowuje oryginalne rozszerzone granice DOMAIN_MIN / DOMAIN_MAX oraz wartości spoza 0.0–1.0 bez obcinania zapasu w światłach i cieniach.

> [!WARNING]
> Włączaj zachowywanie rozszerzonego zakresu tylko wtedy, gdy masz pewność, że Twój program montażowy lub potok pracy poprawnie odczytuje DOMAIN_MIN / DOMAIN_MAX oraz wartości ujemne i super-białe. Niektóre programy i odtwarzacze ignorują niestandardowy nagłówek domeny lub powodują przesunięcie kontrastu i koloru.

### Miękkie kolano na granicach zakresu

Jeśli źródłowa tablica LUT zawiera wartości wykraczające poza standardowy zakres 0.0–1.0, ale konwertujesz ją do standardowego zakresu (gdy opcja **Zachowaj rozszerzony zakres** jest wyłączona lub format docelowy obsługuje tylko 0.0–1.0), pojawia się pytanie: co zrobić ze szczytami, które nie mieszczą się w 0.0–1.0?

* **Gdy wyłączone (twarde przycięcie / Hard Clip, domyślnie):** wszystkie wartości poniżej 0.0 i powyżej 1.0 są ściśle odcinane na granicach zakresu. Wewnątrz samego zakresu roboczego 0.0–1.0 matematyka krzywej pozostaje w 100% nienaruszona.
* **Gdy włączone (miękkie kolano / Soft Knee):** w pobliżu dolnej i górnej granicy zakresu stosowane jest płynne zaokrąglenie kompresyjne (roll-off), które łagodnie mieści wykraczające szczyty w 0.0–1.0 bez ostrego odcięcia i twardych schodków w głębokich cieniach oraz jasnych światłach.

> [!TIP]
> Jeśli konwertujesz artystyczną tablicę Log-to-Rec.709 z bardzo jasnymi refleksami do zwykłego **.CUBE** lub **.VLT** dla kamery i zauważasz ostry „schodek” odcięcia w światłach, spróbuj włączyć **Miękkie kolano na granicach zakresu**. W przypadku tablic technicznych i pomiarowych pozostaw ten przełącznik wyłączony, aby nie naruszać liniowości na krańcach zakresu.

### Wyklucz 1D Pre-LUT z .CSP

Format CineSpace (**.CSP**) pozwala przechowywać w jednym pliku nie tylko sam sześcian 3D, lecz także wstępne jednowymiarowe krzywe (1D Pre-LUT), stosowane do sygnału *przed* trafieniem do tablicy 3D (często używane do konwersji z Log do postaci liniowej lub gamma).

* **Gdy wyłączone (domyślnie):** podczas importu **.CSP** konwerter uwzględnia wstępne krzywe 1D i starannie wypieka je razem z głównym sześcianem 3D, aby wynikowa tablica LUT dawała dokładnie taki sam obraz jak w CineSpace.
* **Gdy włączone:** wstępne krzywe 1D są ignorowane podczas importu **.CSP**, a z pliku wyodrębniany jest wyłącznie czysty sześcian 3D. Jest to przydatne wtedy, gdy wejściowa krzywa 1D Pre-LUT w **.CSP** wykonuje konwersję przestrzeni barwnej (na przykład Log-to-Lin), którą realizujesz już osobnym węzłem lub ustawieniem Color Management w swoim edytorze.

## 4. Debugowanie

Sekcja serwisowa w prawej kolumnie menu Ustawienia służąca do diagnostyki działania parserów oraz budowania plików:

* **Logowanie parserów importu** — zapisuje w wewnętrznym dzienniku szczegółowe informacje techniczne o rozpoznawaniu nagłówków, siatki, głębi bitowej i kontroli jakości wczytywanych plików.
* **Logowanie eksportu i budowania** — rejestruje etapy interpolacji, przekształcania zakresu, pakowania plików oraz tworzenia archiwum wynikowego.
* **Zapisz log (.log)** — pobiera zgromadzony tekstowy dziennik debugowania na dysk. Pomocne podczas szukania przyczyny nietypowego zachowania rzadkiego pliku lub zgłaszania błędu (Issue) programu w serwisie GitHub.
