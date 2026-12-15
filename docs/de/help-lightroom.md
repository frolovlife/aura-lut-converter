# LUT aus Lightroom-Classic- &amp;&nbsp;Camera-Raw-Presets erstellen

Vollständiger Leitfaden zu&nbsp;den Werkzeugen in&nbsp;Lightroom Classic beim Konvertieren eines Presets in&nbsp;eine 3D-LUT über Hald CLUT. Alle Einstellungen sind in&nbsp;drei Gruppen unterteilt&nbsp;— je&nbsp;nachdem, wie genau die Mathematik von&nbsp;LUT-Tabellen sie&nbsp;abbilden kann.

> [!IMPORTANT]
> **RAW gegenüber PNG/TIFF:** Lightroom Classic und&nbsp;Adobe Camera Raw verwenden für&nbsp;**RAW-Dateien** und&nbsp;Rasterbilder (**JPEG, PNG, TIFF**) unterschiedliche Farb-Engines. Beim Importieren der&nbsp;Referenztafel Hald CLUT (PNG) stehen keine Kameraprofile (wie *Adobe Color*, *Camera Vivid* oder&nbsp;DCP-Profile von&nbsp;Drittanbietern) zur&nbsp;Verfügung, und&nbsp;der Weißabgleich wird von&nbsp;Kelvin auf&nbsp;eine relative Skala von&nbsp;`-100…+100` umgerechnet. Aufgrund dieser technischen Eigenschaften von&nbsp;Lightroom lassen sich viele RAW-Presets nicht automatisch zu&nbsp;100&nbsp;% exakt in&nbsp;eine LUT übertragen und&nbsp;erfordern vor&nbsp;dem Export eine kleine manuelle Feinabstimmung.

## 1. Werden perfekt übertragen (bedenkenlos verwenden)

Diese Werkzeuge arbeiten strikt pixelweise&nbsp;— sie&nbsp;ändern Farbe und&nbsp;Helligkeit eines einzelnen Pixels unabhängig von&nbsp;seinen Nachbarn und&nbsp;werden äußerst präzise in&nbsp;die LUT geschrieben:
* **White Balance (Temperatur und&nbsp;Tonung&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— lineare Verschiebung der&nbsp;Farbbalance (unter Beachtung der&nbsp;Kelvin-Umrechnung, siehe unten).
* **Exposure (Belichtung)**&nbsp;— lineare Anpassung der&nbsp;Gesamthelligkeit.
* **Saturation (Sättigung)**&nbsp;— gleichmäßige Änderung der&nbsp;Farbsättigung.
* **Tone Curve (Gradationskurve)**&nbsp;— sowohl die parametrische/punktbasierte Gesamtkurve (RGB) als auch die einzelnen Kanalkurven (Red, Green, Blue). *Das beste Werkzeug als Ersatz für&nbsp;die Regler Tiefen und&nbsp;Lichter.*
* **HSL&nbsp;/ Color Mixer (Farbmischer)**&nbsp;— alle Registerkarten: Hue (Farbton), Saturation (Sättigung), Luminance (Luminanz).
* **Color Grading (Farbabstufung&nbsp;/ Split Toning)**&nbsp;— Farbräder für&nbsp;Shadows, Midtones, Highlights sowie die Regler Blending und&nbsp;Balance.
* **Calibration (Kalibrierung)**&nbsp;— alle Regler ganz unten (Shadows Tint, Red/Green/Blue Primary Hue und&nbsp;Saturation). Werden hervorragend übertragen und&nbsp;sind für&nbsp;die meisten kreativen Presets entscheidend (achten Sie&nbsp;auf&nbsp;die aktuelle **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Schwarzweiß-Mixer)**&nbsp;— Umwandlung in&nbsp;Monochrom und&nbsp;Helligkeitssteuerung einzelner Farben.

## 2. Werden mit&nbsp;Abweichungen übertragen (besser ersetzen und&nbsp;nullen)

Diese Werkzeuge nutzen adaptive oder&nbsp;nichtlineare Algorithmen. Beim Speichern in&nbsp;ein LUT-Raster verlieren sie&nbsp;ihre lokale Anpassungsfähigkeit und&nbsp;verfälschen reale Aufnahmen:
* **Contrast (Kontrast)**&nbsp;— verwendet eine adaptive Kurve, die&nbsp;über den sichtbaren Helligkeitsbereich hinausgreift.
  *Ersatz:* Unteren und&nbsp;oberen Bereich behutsam in&nbsp;der **Tone Curve** formen.
* **Vibrance (Dynamik)**&nbsp;— schützt Hauttöne, doch in&nbsp;einer LUT wird dieser Schutz vereinfacht, wodurch Gesichter zu&nbsp;orange wirken können.
  *Ersatz:* Auf&nbsp;0&nbsp;setzen und&nbsp;die Sättigung einzelner Farben gezielt in&nbsp;**HSL** anheben.
* **Highlights und&nbsp;Shadows (Lichter und&nbsp;Tiefen)**&nbsp;— arbeiten in&nbsp;Lightroom lokal (berücksichtigen Nachbarpixel zur&nbsp;Detailerhaltung). In&nbsp;einer LUT wirken sie&nbsp;wie eine grobe Kurve und&nbsp;machen das Bild flach.
  *Ersatz:* Tiefen und&nbsp;Lichter sanft in&nbsp;der **Tone Curve** modellieren.
* **Whites und&nbsp;Blacks (Weiß und&nbsp;Schwarz)**&nbsp;— arbeiten mit&nbsp;Helligkeits-Clipping, das beim Konvertieren in&nbsp;eine LUT oft den Kontrast an&nbsp;den Rändern überzieht oder&nbsp;abschneidet.
  *Ersatz:* Endpunkte direkt in&nbsp;der **Tone Curve** verschieben.
* **Profile (Kameraprofil ganz oben)**&nbsp;— benutzerdefinierte Profile oder&nbsp;Kameraprofile (*Camera Standard*, *Vivid* usw.) enthalten versteckte LUTs und&nbsp;Kurven, die&nbsp;nicht auf&nbsp;die PNG-Tafel Hald CLUT angewendet werden. Nutzt das Preset ein neutrales Basisprofil (**Adobe Standard**&nbsp;/ **Color**), passt alles; bei&nbsp;Kameraprofilen können sich Kontrast und&nbsp;Farbtöne auf&nbsp;dem PNG ändern.
* **Temp und&nbsp;Tint in&nbsp;Kelvin (RAW-Weißabgleich)**&nbsp;— speichert ein Preset den Weißabgleich in&nbsp;absoluten Kelvin-Werten (z.&nbsp;B. *As&nbsp;Shot* oder&nbsp;5500&nbsp;K), verhält sich der Regler **Temp** auf&nbsp;der `-100…+100`-Skala beim PNG anders als beim RAW. Prüfen Sie&nbsp;daher immer visuell, ob&nbsp;die Farbtemperatur auf&nbsp;der Hald-Tafel mit&nbsp;dem Referenzfoto übereinstimmt.

## 3. Werden nicht übertragen oder&nbsp;zerstören die LUT (unbedingt deaktivieren)

Diese Werkzeuge analysieren Nachbarpixel, Bildgeometrie oder&nbsp;legen Texturen darüber. Auf&nbsp;dem glatten Verlauf einer Hald-Tafel erzeugen sie&nbsp;digitale Artefakte und&nbsp;Fehlfarben:
* **Texture (Struktur)**&nbsp;— lokaler Mikrokontrast (auf&nbsp;**0** setzen).
* **Clarity (Klarheit)**&nbsp;— lokaler Mitteltöne-Kontrast (auf&nbsp;**0** setzen).
* **Dehaze (Dunst entfernen)**&nbsp;— räumliche Tiefen- und&nbsp;Kontrastanalyse (auf&nbsp;**0** setzen).
* **Sharpening (Schärfen) und&nbsp;Noise Reduction (Rauschreduzierung)**&nbsp;— im&nbsp;Bedienfeld Detail alle Regler auf&nbsp;**0** stellen.
* **Vignetting (Vignettierung)**&nbsp;— in&nbsp;Lens Corrections und&nbsp;Effects auf&nbsp;**0** setzen.
* **Grain (Körnung)**&nbsp;— fügt Zufallsrauschen auf&nbsp;der Hald-Tafel hinzu, das in&nbsp;der LUT zu&nbsp;Pixelfehlern wird (auf&nbsp;**0** setzen).
* **Lens Corrections** (Objektivkorrekturen für&nbsp;Verzeichnung und&nbsp;chromatische Aberration)&nbsp;— alle Häkchen entfernen.
* **Masken (Masks)**&nbsp;— Verläufe, Pinsel, Radialfilter und&nbsp;insbesondere **KI-Masken** (Himmel-, Motiv-, Personenauswahl)&nbsp;— vor&nbsp;dem Kopieren der&nbsp;Einstellungen vollständig löschen.

## Schneller Ablauf für&nbsp;den Hald-Export aus&nbsp;Lightroom Classic

1. Importieren Sie&nbsp;die in&nbsp;**Aura LUT Converter** generierte Referenztafel **Hald CLUT** (oder&nbsp;**OBS CLUT**) in&nbsp;**Lightroom Classic**.
2. Stellen Sie&nbsp;im&nbsp;Modul **Develop** unter **Basic&nbsp;→ Profile** sicher, dass das Basisprofil **Adobe Standard** (oder&nbsp;**Color**) gewählt ist.
3. Wenden Sie&nbsp;das gewünschte Preset an&nbsp;und&nbsp;setzen Sie&nbsp;anschließend alle räumlichen und&nbsp;adaptiven Regler auf&nbsp;null: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain** sowie&nbsp;sämtliche lokalen und&nbsp;KI-Masken.
4. Verwenden Sie&nbsp;für&nbsp;die Feinabstimmung von&nbsp;Farbe und&nbsp;Kontrast ausschließlich **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** und&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Öffnen Sie&nbsp;das Exportfenster (**File&nbsp;→ Export**) und&nbsp;prüfen Sie&nbsp;4&nbsp;Pflichteinstellungen:
   * **File Settings&nbsp;→ Image Format:** zwingend **PNG** oder&nbsp;**TIFF** (unkomprimiert oder&nbsp;mit&nbsp;**LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** zwingend **sRGB** und&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **deaktivieren** (Häkchen entfernen, damit die exakte Auflösung der&nbsp;Tafel, z.&nbsp;B. 512×512&nbsp;px, erhalten bleibt).
   * **Output Sharpening&nbsp;→ Sharpen For:** **deaktivieren** (Ausgabeschärfung ausschalten).
6. Konvertieren Sie&nbsp;die exportierte Datei in&nbsp;**Aura LUT Converter** in&nbsp;**.CUBE** (oder&nbsp;ein anderes gewünschtes Format).

> [!TIP]
> **Praktischer Profi-Tipp für&nbsp;exakte Farbabstimmung:** Das menschliche Auge erkennt Farben auf&nbsp;den bunten Quadraten einer Hald CLUT nicht so&nbsp;wie die Mathematik. Passen Sie&nbsp;Ihr Preset daher am&nbsp;besten auf&nbsp;einem gewöhnlichen Referenzfoto an, das als **Rasterbild (16-Bit-PNG oder&nbsp;TIFF in&nbsp;sRGB)** und&nbsp;nicht als RAW in&nbsp;Lightroom importiert wurde. Ein solches Bild durchläuft exakt dieselbe Farb-Engine wie die Hald-CLUT-Tafel: Aktivieren Sie&nbsp;die Referenzansicht (**Reference View**, <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), gleichen Sie&nbsp;Kurven und&nbsp;Farbtöne an&nbsp;das originale RAW-Preset an&nbsp;und&nbsp;kopieren Sie&nbsp;die fertigen Einstellungen (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> unter Windows bzw. <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> unter macOS) auf&nbsp;die Referenz-Hald-CLUT.
