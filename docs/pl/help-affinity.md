# Tworzenie LUT-a z&nbsp;warstw dopasowania Affinity Photo

W&nbsp;**Affinity Photo** dostępny jest wygodny zestaw warstw dopasowania (*Adjustment Layers*), lecz brakuje wbudowanego eksportu stosu korekcji do&nbsp;**.CUBE** lub&nbsp;**.3DL** (funkcja *Infer LUT* służy jedynie do&nbsp;szacowania koloru na&nbsp;podstawie dwóch zdjęć i&nbsp;nie daje kontroli nad siatką). Za&nbsp;pomocą **Hald CLUT** możesz zapisać dowolną korekcję barwną z&nbsp;Affinity Photo w&nbsp;pełnowartościowym pliku 3D&nbsp;LUT bez utraty jakości.

## 1. Co przenosi się idealnie (używaj bez obaw)

Wszelkie warstwy dopasowania (**Adjustment Layers**) oraz warstwy wypełnienia zmieniające kolor i&nbsp;jasność piksel po&nbsp;pikselu zapisują się w&nbsp;Hald CLUT bez zniekształceń:
* **Curves (Krzywe) i&nbsp;Levels (Poziomy)**&nbsp;— ogólna krzywa jasności (*Master*) oraz korekty dla&nbsp;poszczególnych kanałów (*Red*, *Green*, *Blue*).
* **Selective Color (Kolor selektywny)**&nbsp;— precyzyjne dostrajanie wybranych zakresów barw oraz tonów neutralnych.
* **Color Balance (Balans kolorów)**&nbsp;— oddzielny balans cieni, półtonów i&nbsp;świateł.
* **HSL (Barwa&nbsp;/ Nasycenie&nbsp;/ Jasność) i&nbsp;Vibrance (Jaskrawość)**&nbsp;— globalna oraz selektywna korekta nasycenia.
* **Channel Mixer (Mieszanie kanałów) i&nbsp;Black&nbsp;&amp;&nbsp;White (Czarno-biały)**&nbsp;— krzyżowa praca kanałów i&nbsp;monochrom.
* **Gradient Map (Mapa gradientu), Photo Filter (Filtr fotograficzny), Recolour oraz LUT**&nbsp;— w&nbsp;tym łączenie kilku gotowych LUT-ów w&nbsp;jeden.
* **Fill Layer (Warstwy wypełnienia) i&nbsp;tryby mieszania**&nbsp;— warstwy tonujące w&nbsp;trybach *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* z&nbsp;dowolnym kryciem (*Opacity*).

## 2. Co należy wyłączyć przed eksportem

Podobnie jak w&nbsp;innych edytorach, efekty przestrzenne i&nbsp;maski zależne od&nbsp;współrzędnych pikseli wywołują artefakty na&nbsp;planszy:
* **Maski warstw (Masks)**&nbsp;— maski wbudowane w&nbsp;warstwy dopasowania oraz oddzielne warstwy maskujące (usuń je&nbsp;lub&nbsp;odznacz widoczność w&nbsp;panelu *Layers*).
* **Filtry na&nbsp;żywo (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (całkowicie wyłącz lub&nbsp;usuń).
* **Efekty warstwy (Layer Effects / FX)**&nbsp;— poświaty, nałożenia gradientu (*Gradient Overlay*) i&nbsp;obrysy.

## Algorytm krok po&nbsp;kroku tworzenia LUT-a przez Hald CLUT

1. Wygeneruj w&nbsp;**Aura LUT Converter** planszę wzorcową (**Identity Hald CLUT**&nbsp;— optymalnie **Level&nbsp;8&nbsp;— 512×512&nbsp;px** lub&nbsp;**OBS CLUT**).
2. Otwórz pobrany plik PNG w&nbsp;**Affinity Photo** i&nbsp;sprawdź głębię barw oraz profil dokumentu przez **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bitów na&nbsp;kanał).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Skopiuj grupę warstw dopasowania z&nbsp;dokumentu roboczego nad warstwę z&nbsp;Hald CLUT (lub&nbsp;wprowadź korekty w&nbsp;module **Develop Persona**, wyłączając wcześniej *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* oraz *Post-Crop Vignette*).
4. Upewnij się, że&nbsp;wszystkie maski i&nbsp;filtry na&nbsp;żywo są wyłączone, a&nbsp;rozmiar obszaru roboczego pozostał niezmieniony (512×512&nbsp;px).
5. Otwórz okno eksportu (**File&nbsp;→ Export**) i&nbsp;ustaw parametry:
   * **Format:** **PNG** lub&nbsp;**TIFF**.
   * **Pixel Format:** **Use document format** lub&nbsp;jawnie **RGB 16-bit** (16&nbsp;bitów).
   * **Size:** zachowaj oryginalny rozmiar (512×512&nbsp;px) bez skalowania.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Wczytaj zapisany plik do&nbsp;modułu **«Konwerter wsadowy»** w&nbsp;**Aura LUT Converter** i&nbsp;przekonwertuj go&nbsp;do&nbsp;**.CUBE** (zalecana siatka **33×33×33**) lub&nbsp;potrzebnego formatu.

> [!TIP]
> Jeśli tworzysz korekcję barwną w&nbsp;**Affinity Photo** od&nbsp;podstaw specjalnie pod przyszły LUT, bardzo wygodnie jest umieścić w&nbsp;dokumencie dwie dolne warstwy: zdjęcie testowe i&nbsp;tablicę **Hald CLUT**, a&nbsp;nad nimi dodać wspólną grupę warstw dopasowania. Dopasuj kolor patrząc na&nbsp;zdjęcie, a&nbsp;przed eksportem po&nbsp;prostu ukryj warstwę zdjęcia, aby pozostała wyłącznie przetworzona plansza **Hald CLUT**.
