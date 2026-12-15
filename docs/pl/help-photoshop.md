# Tworzenie LUT-a z&nbsp;warstw dopasowania Adobe Photoshop

Wielu specjalistów składa korekcję barwną w&nbsp;Adobe Photoshop, aby przyspieszyć pracę przy zdjęciach lub&nbsp;wideo, a&nbsp;następnie eksportuje wynik do&nbsp;**.CUBE** za&nbsp;pomocą wbudowanego narzędzia (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Jednak Photoshop słabo radzi sobie ze swoimi własnymi narzędziami: wbudowany eksport często ignoruje złożone tryby mieszania, zagnieżdżone grupy lub&nbsp;duplikaty warstw, przez co LUT zapisuje się z&nbsp;błędami albo całkowicie pusty.

> [!TIP]
> **Dlaczego metoda przez Hald CLUT jest pewniejsza niż wbudowany eksport Photoshopa:** wbudowany eksport próbuje matematycznie «przeliczyć» wyłącznie proste warstwy dopasowania nad warstwą tła *Background*. Metoda z&nbsp;**Hald CLUT** działa inaczej: Photoshop rzetelnie renderuje cały stos warstw, tryby mieszania i&nbsp;krycia w&nbsp;16-bitowej głębi barw bezpośrednio na&nbsp;pikselach tablicy, dzięki czemu finalny LUT oddaje korekcję obrazu jeden do&nbsp;jednego.

## 1. Co przenosi się idealnie (używaj bez obaw)

Wszelkie warstwy dopasowania oraz warstwy wypełnienia zmieniające kolor i&nbsp;jasność piksel po&nbsp;pikselu zapisują się w&nbsp;Hald CLUT bez strat:
* **Curves (Krzywe) i&nbsp;Levels (Poziomy)**&nbsp;— ogólna krzywa jasności oraz korekty dla&nbsp;poszczególnych kanałów (Red, Green, Blue).
* **Selective Color (Kolor selektywny)**&nbsp;— precyzyjne dostrajanie wybranych zakresów barw oraz tonów neutralnych.
* **Color Balance (Balans kolorów)**&nbsp;— oddzielny balans cieni, półtonów i&nbsp;świateł.
* **Hue/Saturation (Barwa/Nasycenie) i&nbsp;Vibrance (Jaskrawość)**&nbsp;— w&nbsp;przeciwieństwie do&nbsp;Lightrooma tutaj *Vibrance* renderuje się bezpośrednio w&nbsp;pikselach i&nbsp;przenosi bez niespodzianek.
* **Channel Mixer (Mieszanie kanałów) i&nbsp;Black&nbsp;&amp;&nbsp;White (Czarno-biały)**&nbsp;— mieszanie kanałów oraz monochrom.
* **Gradient Map (Mapa gradientu), Photo Filter (Filtr fotograficzny), Color Lookup (Wyszukiwanie kolorów)**&nbsp;— w&nbsp;tym łączenie kilku gotowych LUT-ów w&nbsp;jeden.
* **Solid Color (Kolor kryjący) i&nbsp;warstwy z&nbsp;trybami mieszania**&nbsp;— wypełnienia oraz warstwy tonujące w&nbsp;trybach *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* z&nbsp;dowolnym kryciem (*Opacity* i&nbsp;*Fill*).

## 2. Co należy wyłączyć przed eksportem

Podobnie jak w&nbsp;każdym 3D&nbsp;LUT, efekty przestrzenne zależne od&nbsp;współrzędnych lub&nbsp;sąsiednich pikseli zamieniają się na&nbsp;planszy w&nbsp;artefakty:
* **Maski warstw (Layer Masks)**&nbsp;— maski gradientowe, radialne lub&nbsp;malowane pędzlem na&nbsp;warstwach dopasowania (usuń je&nbsp;lub&nbsp;tymczasowo wyłącz skrótem <kbd>Shift</kbd>&nbsp;+ kliknięcie miniatury maski).
* **Filtry inteligentne, rozmycie, wyostrzanie i&nbsp;szum**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* z&nbsp;teksturą, ziarnem lub&nbsp;winietowaniem.
* **Winietowanie i&nbsp;flary świetlne**&nbsp;— radialne gradienty przy krawędziach kadru oraz poświaty.

## Algorytm krok po&nbsp;kroku tworzenia LUT-a przez Hald CLUT

1. Wygeneruj w&nbsp;**Aura LUT Converter** planszę wzorcową (**Identity Hald CLUT**&nbsp;— do&nbsp;większości zastosowań optymalny jest **Level&nbsp;8&nbsp;— 512×512&nbsp;px**).
2. Otwórz wygenerowany plik PNG w&nbsp;**Adobe Photoshop** i&nbsp;upewnij się, że&nbsp;dokument pracuje w&nbsp;trybie **16-bitowym** oraz profilu sRGB:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (musi być zaznaczona opcja **16&nbsp;Bits/Channel**).
   * Profil barwny dokumentu&nbsp;— **sRGB IEC61966-2.1**.
3. Przeciągnij swój folder lub&nbsp;grupę z&nbsp;warstwami dopasowania z&nbsp;projektu roboczego nad warstwę Hald CLUT (lub&nbsp;zastosuj **Camera Raw Filter** na&nbsp;kopii warstwy Hald, wyłączając wcześniej *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* i&nbsp;*Grain*).
4. Upewnij się, że&nbsp;na&nbsp;warstwach nie ma&nbsp;masek ani efektów przestrzennych, a&nbsp;obraz nie ma&nbsp;ramki ani nie został przeskalowany (rozmiar obszaru roboczego pozostał dokładnie 512×512&nbsp;px).
5. Zapisz wynik bezstratnie przez **File&nbsp;→ Save a&nbsp;Copy** (lub&nbsp;**File&nbsp;→ Export&nbsp;→ Export As**):
   * Format: **PNG (16-bit)** lub&nbsp;**TIFF (16-bit, bez kompresji lub&nbsp;LZW&nbsp;/ ZIP)**.
   * W&nbsp;przypadku *Export As*: odznacz **Convert to&nbsp;sRGB**, jeśli profil to&nbsp;już sRGB, i&nbsp;pozostaw skalę ściśle na&nbsp;poziomie **100%**.
6. Wczytaj zapisany plik do&nbsp;**Aura LUT Converter** i&nbsp;przekonwertuj go&nbsp;do&nbsp;**.CUBE** (zalecana siatka **33×33×33**) lub&nbsp;dowolnego innego wymaganego formatu.

> [!WARNING]
> **Nie używaj Save for Web (Legacy):** przestarzały eksport *Save for Web* wymusza redukcję głębi barw do&nbsp;**8&nbsp;bitów**, co&nbsp;może powodować schodkowanie na&nbsp;łagodnych przejściach finalnego LUT-a. Zawsze zapisuj Hald CLUT przez **File&nbsp;→ Save a&nbsp;Copy** jako 16-bitowy **PNG** lub&nbsp;**TIFF**.
