# LUT aus Capture-One-Stilen &amp;&nbsp;Farbanpassungen erstellen

**Capture&nbsp;One** ist&nbsp;für&nbsp;seine präzise Farb-Engine und&nbsp;den flexiblen *Color Editor* bekannt, bietet aber keinen integrierten Export nach&nbsp;**.CUBE**. Mit&nbsp;**Hald CLUT** können Sie&nbsp;Ihre Stile und&nbsp;Farbkorrekturen aus&nbsp;Capture&nbsp;One in&nbsp;eine vollwertige 3D-LUT übertragen.

> [!NOTE]
> **Aura LUT Converter** unterstützt den direkten Import von **.COSTYLEPACK**-Stilpaketen sowie **.ICC**- / **.ICM**-Farbprofilen. Wenn Sie bereits eine fertige Stil- oder Profildatei besitzen, ziehen Sie diese einfach in den Konverter. Die folgende Anleitung ist nützlich, wenn Sie eine manuelle Farbkorrektur oder eine Kombination von Anpassungen direkt aus einem laufenden Capture One-Projekt in eine LUT umwandeln möchten.

> [!IMPORTANT]
> **Besonderheiten der&nbsp;Capture-One-Farb-Engine:** Wie in&nbsp;Lightroom verwenden RAW-Dateien in&nbsp;Capture&nbsp;One ein Kamera-**ICC-Profil** sowie eine Basis-Tonwertkurve (*Film Standard*, *Film Extra Shadow* usw.), während ein importiertes PNG mit&nbsp;einer Hald-CLUT-Tafel als fertiges sRGB-Bild verarbeitet wird. Zudem berechnet Capture&nbsp;One die Vorschau auf&nbsp;Basis des&nbsp;aktiven Verarbeitungsrezepts (**Proof Profile**)&nbsp;— aktivieren Sie&nbsp;daher vor&nbsp;Arbeitsbeginn unbedingt die Vorschau für&nbsp;**sRGB**.

## 1. Werden perfekt übertragen (bedenkenlos verwenden)

Diese Werkzeuge arbeiten strikt pixelweise ohne Analyse benachbarter Bereiche und&nbsp;werden äußerst exakt in&nbsp;die Hald CLUT geschrieben:
* **White Balance (Weißabgleich)**&nbsp;— Regler *Kelvin* und&nbsp;*Tint* (arbeiten auf&nbsp;PNG-Dateien als lineare Verschiebung der&nbsp;Farbbalance).
* **Exposure, Brightness, Saturation (Belichtung, Helligkeit, Sättigung)**&nbsp;— globale Anpassung von&nbsp;Helligkeit und&nbsp;Sättigung.
* **Levels (Tonwertkorrektur)**&nbsp;— sowohl der Gesamtkanal *RGB* als auch die einzelnen Farbkanäle (*Red*, *Green*, *Blue*).
* **Curve (Gradationskurven: RGB und&nbsp;Luma)**&nbsp;— übertragen werden sowohl die klassische *RGB-Kurve* (die gleichzeitig die Sättigung erhöht) als auch die spezielle **Luma-Kurve** (ändert nur die Helligkeit ohne Farbtonverschiebung).
* **Color Editor (Farbeditor: Basic, Advanced, Skin Tone)**&nbsp;— das Herzstück von&nbsp;Capture&nbsp;One: Verschiebungen von&nbsp;*Hue*, *Saturation*, *Lightness* sowie die Hautton-Vereinheitlichung (*Uniformity*) werden nahezu verlustfrei in&nbsp;die LUT übertragen.
* **Color Balance (Farbbalance)**&nbsp;— Farbräder und&nbsp;Helligkeitsregler für&nbsp;*Shadow*, *Midtone*, *Highlight* sowie *Master*.
* **Black&nbsp;&amp;&nbsp;White (Schwarzweiß)**&nbsp;— Monochrom-Konvertierung und&nbsp;Kanalmixer.

## 2. Werden mit&nbsp;Abweichungen übertragen (besser ersetzen und&nbsp;nullen)

Diese Werkzeuge nutzen adaptive Algorithmen und&nbsp;hängen vom Eingangsprofil ab:
* **Contrast (Kontrast)**&nbsp;— verwendet eine nichtlineare S-Kurve, die&nbsp;vom Basisprofil abhängt.
  *Ersatz:* Auf&nbsp;0&nbsp;setzen und&nbsp;den Kontrast in&nbsp;**Curve** (*RGB* oder&nbsp;*Luma*) aufbauen.
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— arbeitet in&nbsp;Capture&nbsp;One lokal unter Berücksichtigung benachbarter Pixel. In&nbsp;einer LUT wird daraus eine grobe Kurve, die&nbsp;das Bild flach macht.
  *Ersatz:* Alle 4&nbsp;Regler nullen und&nbsp;die Enden der&nbsp;Kurve behutsam in&nbsp;**Curve** oder&nbsp;**Levels** formen.
* **Base Characteristics (Basismerkmale: ICC Profile und&nbsp;Curve)**&nbsp;— auf&nbsp;einer RAW-Aufnahme fügt die Kurve *Film Standard* bereits spürbaren Grundkontrast hinzu, während auf&nbsp;der PNG-Tafel ein lineares sRGB-Profil aktiv ist. Wenn Ihr Stil für&nbsp;*Film Standard* ausgelegt ist, fügen Sie&nbsp;nach dem Anwenden auf&nbsp;die Hald CLUT eine leichte S-Kurve in&nbsp;**Curve** hinzu.

## 3. Werden nicht übertragen oder&nbsp;zerstören die LUT (unbedingt deaktivieren)

Räumliche Filter und&nbsp;Textureffekte erzeugen auf&nbsp;einer Hald-CLUT-Tafel Farb-Artefakte und&nbsp;Rauschen:
* **Clarity und&nbsp;Structure (Klarheit und&nbsp;Struktur)**&nbsp;— bei&nbsp;jeder Methode (*Natural*, *Punch*, *Neutral*, *Classic*) auf&nbsp;**0** setzen.
* **Dehaze (Dunst entfernen)**&nbsp;— auf&nbsp;**0** setzen.
* **Sharpening und&nbsp;Noise Reduction (Schärfung und&nbsp;Rauschreduzierung)**&nbsp;— im&nbsp;Werkzeug *Details* auf&nbsp;**0** setzen.
* **Film Grain (Filmkorn)**&nbsp;— ausschalten (*Impact* auf&nbsp;**0**).
* **Vignetting und&nbsp;Lens Correction (Vignettierung und&nbsp;Objektivkorrektur)**&nbsp;— Vignette, Verzeichnung und&nbsp;chromatische Aberration deaktivieren.
* **Layers (Ebenen mit&nbsp;Masken)**&nbsp;— alle Einstellungsebenen mit&nbsp;Masken, Verläufen und&nbsp;Luma-Masken entfernen.
* **Auswahlmasken im&nbsp;Color Editor**&nbsp;— stellen Sie&nbsp;vor dem Export sicher, dass **View Selected Color Range** deaktiviert ist (andernfalls wird die Tafel schwarzweiß mit&nbsp;isolierter Farbe exportiert!).

## Schritt-für-Schritt-Anleitung für&nbsp;den Hald-Export aus&nbsp;Capture&nbsp;One

1. Generieren Sie&nbsp;in&nbsp;**Aura LUT Converter** eine Referenztafel (**Identity Hald CLUT**&nbsp;— optimal **Level&nbsp;8&nbsp;— 512×512&nbsp;px** oder&nbsp;**OBS CLUT**, falls Sie&nbsp;eine LUT für&nbsp;Streams erstellen).
2. Importieren Sie&nbsp;die Datei in&nbsp;einen Katalog oder&nbsp;eine Sitzung von&nbsp;**Capture&nbsp;One** und&nbsp;aktivieren Sie&nbsp;die sRGB-Vorschau: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Wenden Sie&nbsp;den gewünschten Stil oder&nbsp;die Anpassungen an&nbsp;und&nbsp;nullen Sie&nbsp;anschließend die unzulässigen Werkzeuge: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** sowie&nbsp;alle Ebenen mit&nbsp;Masken.
4. Verwenden Sie&nbsp;für&nbsp;die Feinabstimmung von&nbsp;Farbe und&nbsp;Kontrast ausschließlich **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** und&nbsp;**Color Balance**.
5. Konfigurieren Sie&nbsp;ein Verarbeitungsrezept (**Export / Process Recipe**) mit&nbsp;folgenden verbindlichen Einstellungen:
   * **Format:** **PNG** oder&nbsp;**TIFF** (unkomprimiert oder&nbsp;**ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;Bit** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100&nbsp;%** (die Ausgabedatei muss exakt 512×512&nbsp;px groß bleiben).
   * **Adjustments / Sharpening:** **No Output Sharpening** (Ausgabeschärfung komplett deaktiviert).
6. Fügen Sie&nbsp;die exportierte Datei in&nbsp;den **Konverter** von&nbsp;**Aura LUT Converter** und&nbsp;konvertieren Sie&nbsp;sie in&nbsp;**.CUBE** (empfohlen wird **33×33×33**) oder&nbsp;ein anderes gewünschtes Format.

> [!TIP]
> **Komfortable Stil-Abstimmung vor&nbsp;dem Export:** Genau wie in&nbsp;Lightroom lässt sich ein Look auf&nbsp;den bunten Quadraten einer Hald CLUT schlecht visuell beurteilen. Importieren Sie&nbsp;ein Referenzfoto als **16-Bit-PNG oder&nbsp;-TIFF in&nbsp;sRGB** in&nbsp;Capture&nbsp;One, aktivieren Sie&nbsp;den Vergleichsmodus (**Before / After**, Taste <kbd>Y</kbd>), gleichen Sie&nbsp;Kurven und&nbsp;*Color Editor* auf&nbsp;diesem Foto an&nbsp;den ursprünglichen RAW-Stil an&nbsp;und&nbsp;übertragen Sie&nbsp;die Einstellungen per&nbsp;**Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) und&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>) auf&nbsp;die Referenz-Hald-CLUT.
