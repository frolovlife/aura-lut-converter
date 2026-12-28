# LUT aus Einstellungsebenen in&nbsp;Affinity Photo erstellen

In&nbsp;**Affinity Photo** gibt es eine komfortable Auswahl an&nbsp;Einstellungsebenen (*Adjustment Layers*), aber keinen integrierten Export des&nbsp;eigenen Korrekturstapels nach&nbsp;**.CUBE** oder&nbsp;**.3DL** (die Funktion *Infer LUT* schätzt lediglich Farben anhand zweier Fotos ohne Kontrolle über die Rastergröße). Mit&nbsp;**Hald CLUT** können Sie&nbsp;jede Farbkorrektur aus&nbsp;Affinity Photo verlustfrei als vollwertige 3D-LUT speichern.

## 1. Werden perfekt übertragen (bedenkenlos verwenden)

Alle Einstellungsebenen (**Adjustment Layers**) und&nbsp;Füllebenen, die&nbsp;Farbe und&nbsp;Helligkeit pixelweise verändern, werden verzerrungsfrei in&nbsp;die Hald CLUT geschrieben:
* **Curves (Kurven) und&nbsp;Levels (Tonwertkorrektur)**&nbsp;— Gesamtkurve (*Master*) sowie Kanal-Kurven (*Red*, *Green*, *Blue*).
* **Selective Color (Selektive Farbkorrektur)**&nbsp;— gezielte Abstimmung einzelner Farbbereiche und&nbsp;neutraler Töne.
* **Color Balance (Farbbalance)**&nbsp;— getrennte Balance für&nbsp;Tiefen, Mitteltöne und&nbsp;Lichter.
* **HSL (Farbton&nbsp;/ Sättigung&nbsp;/ Luminanz) und&nbsp;Vibrance (Dynamik)**&nbsp;— globale und&nbsp;bereichsweise Sättigungskorrektur.
* **Channel Mixer (Kanalmixer) und&nbsp;Black&nbsp;&amp;&nbsp;White (Schwarzweiß)**&nbsp;— Kanalmischung und&nbsp;Monochrom.
* **Gradient Map (Verlaufsumsetzung), Photo Filter (Fotofilter), Recolour und&nbsp;LUT**&nbsp;— inklusive Kombination mehrerer LUTs zu&nbsp;einer einzigen.
* **Fill Layer (Füllebenen) und&nbsp;Mischmodi**&nbsp;— Tonungsebenen in&nbsp;Modi wie *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* mit&nbsp;beliebiger Deckkraft (*Opacity*).

## 2. Vor dem Export unbedingt deaktivieren

Wie in&nbsp;anderen Editoren verursachen räumliche Effekte und&nbsp;Masken, die&nbsp;von&nbsp;Pixelkoordinaten abhängen, Artefakte auf&nbsp;der Tafel:
* **Ebenenmasken (Masks)**&nbsp;— integrierte Masken auf&nbsp;Einstellungsebenen sowie separate Maskenebenen (entfernen oder&nbsp;im&nbsp;Panel *Layers* ausblenden).
* **Live-Filter (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (vollständig deaktivieren oder&nbsp;löschen).
* **Ebeneneffekte (Layer Effects / FX)**&nbsp;— Schein nach&nbsp;innen/außen, Verlaufsüberlagerung (*Gradient Overlay*) und&nbsp;Konturen.

## Schritt-für-Schritt-Anleitung für&nbsp;Hald CLUT

1. Generieren Sie&nbsp;in&nbsp;**Aura LUT Converter** eine Referenztafel (**Identity Hald CLUT**&nbsp;— optimal **Level&nbsp;8&nbsp;— 512×512&nbsp;px** oder&nbsp;**OBS CLUT**).
2. Öffnen Sie&nbsp;das generierte PNG in&nbsp;**Affinity Photo** und&nbsp;prüfen Sie&nbsp;Farbtiefe und&nbsp;Profil über **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;Bit pro Kanal).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Kopieren Sie&nbsp;Ihre Gruppe aus&nbsp;Einstellungsebenen aus&nbsp;dem Arbeitsdokument über die Ebene mit&nbsp;der Hald CLUT (oder wenden Sie&nbsp;Anpassungen in&nbsp;der **Develop Persona** an, nachdem Sie&nbsp;*Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* und&nbsp;*Post-Crop Vignette* deaktiviert haben).
4. Stellen Sie&nbsp;sicher, dass alle Masken und&nbsp;Live-Filter deaktiviert sind und&nbsp;die Leinwandgröße unverändert bei&nbsp;512×512&nbsp;px liegt.
5. Öffnen Sie&nbsp;das Exportfenster (**File&nbsp;→ Export**) und&nbsp;stellen Sie&nbsp;folgende Parameter ein:
   * **Format:** **PNG** oder&nbsp;**TIFF**.
   * **Pixel Format:** **Use document format** oder&nbsp;explizit **RGB 16-bit** (16&nbsp;Bit).
   * **Size:** Originalgröße (512×512&nbsp;px) ohne Skalierung beibehalten.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Fügen Sie&nbsp;die gespeicherte Datei in&nbsp;den **Konverter** von&nbsp;**Aura LUT Converter** und&nbsp;konvertieren Sie&nbsp;sie in&nbsp;**.CUBE** (empfohlen wird **33×33×33**) oder&nbsp;Ihr gewünschtes Format.

> [!TIP]
> Wenn Sie&nbsp;eine Farbkorrektur in&nbsp;**Affinity Photo** von&nbsp;Grund auf speziell für&nbsp;eine zukünftige LUT erstellen, legen Sie&nbsp;am&nbsp;besten zwei Ebenen nach&nbsp;unten: ein Testfoto und&nbsp;darüber die **Hald-CLUT**-Tafel, und&nbsp;darüber Ihre Gruppe aus&nbsp;Einstellungsebenen. Stimmen Sie&nbsp;den Look anhand des&nbsp;Fotos ab&nbsp;und&nbsp;blenden Sie&nbsp;das Foto vor&nbsp;dem Export einfach aus, sodass nur noch die gefärbte **Hald CLUT** sichtbar ist.
