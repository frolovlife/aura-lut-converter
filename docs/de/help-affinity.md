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
* **Ebenenmasken (Masks)**&nbsp;— integrierte Masken auf Einstellungsebenen sowie separate Maskenebenen (entfernen oder im Panel *Layers* ausblenden).
* **Live-Filter (Live Filter Layers)** — *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (vollständig deaktivieren oder löschen).
* **Ebeneneffekte (Layer Effects / FX)** — Schein nach innen/außen, Verlaufsüberlagerung (*Gradient Overlay*) und Konturen.

## Schritt-für-Schritt-Anleitung für Hald CLUT

1. Generieren Sie in **Aura LUT Converter** eine Referenztafel (**Identity Hald CLUT** — optimal **Level 8 — 512×512 px** oder **OBS CLUT**).
2. Öffnen Sie das heruntergeladene PNG in **Affinity Photo** und prüfen Sie Farbtiefe und Profil über **Document → Convert Format / ICC Profile**:
   * **Color Format:** **RGB/16** (16 Bit pro Kanal).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Kopieren Sie Ihre Gruppe aus Einstellungsebenen aus dem Arbeitsdokument über die Ebene mit der Hald CLUT (oder wenden Sie Anpassungen in der **Develop Persona** an, nachdem Sie *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* und *Post-Crop Vignette* deaktiviert haben).
4. Stellen Sie sicher, dass alle Masken und Live-Filter deaktiviert sind und die Leinwandgröße unverändert bei 512×512 px liegt.
5. Öffnen Sie das Exportfenster (**File → Export**) und stellen Sie folgende Parameter ein:
   * **Format:** **PNG** oder **TIFF**.
   * **Pixel Format:** **Use document format** oder explizit **RGB 16-bit** (16 Bit).
   * **Size:** Originalgröße (512×512 px) ohne Skalierung beibehalten.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Laden Sie die gespeicherte Datei in den **Stapelkonverter** von **Aura LUT Converter** und konvertieren Sie sie in **.CUBE** (empfohlen wird **33×33×33**) oder Ihr gewünschtes Format.

> [!TIP]
> Wenn Sie eine Farbkorrektur in **Affinity Photo** von Grund auf speziell für eine zukünftige LUT erstellen, legen Sie am besten zwei Ebenen nach unten: ein Testfoto und darüber die **Hald-CLUT**-Tafel, und darüber Ihre Gruppe aus Einstellungsebenen. Stimmen Sie den Look anhand des Fotos ab und blenden Sie das Foto vor dem Export einfach aus, sodass nur noch die gefärbte **Hald CLUT** sichtbar ist.
