# Häufig gestellte Fragen (FAQ)

<details>
<summary>Werden meine Fotos und&nbsp;LUTs auf&nbsp;irgendeinen Server hochgeladen?</summary>

Nein. Die gesamte Verarbeitung, Tabellenerstellung, Vorschau-Darstellung und&nbsp;ZIP-Packung erfolgt ausschließlich im&nbsp;Arbeitsspeicher Ihres Browsers. Ihre Dateien und&nbsp;eigenen Presets verlassen niemals Ihren Computer.
</details>

<details>
<summary>Welches Hald-CLUT-Level und&nbsp;welche Ausgabe-LUT-Größe soll ich wählen?</summary>

Für&nbsp;die allermeisten Foto- und&nbsp;Videoaufgaben ist&nbsp;es optimal, die Referenztafel **Level&nbsp;8 (512×512&nbsp;px)** zu&nbsp;generieren und&nbsp;bei&nbsp;der Konvertierung das Raster **33×33×33** zu&nbsp;wählen. Wenn Sie&nbsp;mit&nbsp;feinen Himmelsverläufen oder&nbsp;Log-Material in&nbsp;Kinoprojekten arbeiten, verwenden Sie&nbsp;**Level&nbsp;12** oder&nbsp;**Level&nbsp;16** und&nbsp;ein Ausgaberaster von&nbsp;**65×65×65**.
</details>

<details>
<summary>Warum sollte ich für&nbsp;Hald CLUT ein 16-Bit-PNG statt eines normalen 8-Bit-PNG oder&nbsp;JPEG verwenden?</summary>

Ein 8-Bit-Bild speichert nur 256&nbsp;Helligkeitsstufen pro Kanal&nbsp;— beim Erstellen einer dichten LUT (**Level&nbsp;8** und&nbsp;höher) reicht das nicht aus, wodurch auf&nbsp;sanften Himmels- und&nbsp;Hautverläufen sichtbare Stufen (Banding) entstehen. Außerdem darf eine Hald CLUT keinesfalls als **JPEG** gespeichert werden, da&nbsp;die verlustbehaftete Komprimierung genaue Pixelwerte verfälscht und&nbsp;den Farbwürfel zerstört. Verwenden Sie&nbsp;ausschließlich **verlustfreies 16-Bit-PNG oder&nbsp;TIFF**.
</details>

<details>
<summary>Warum erschien beim Laden einer Hald CLUT eine Warnung vor&nbsp;Vignettierung, Rauschen oder&nbsp;Schärfung?</summary>

Eine 3D-LUT speichert nur globale Farbtransformationen («Eingangsfarbe&nbsp;→ Ausgangsfarbe») und&nbsp;kann lokale Effekte wie Vignettierung, Filmkorn, Schärfung, Texture, Clarity oder&nbsp;Dehaze physikalisch nicht abbilden. Wenn diese Regler in&nbsp;Lightroom, Camera Raw oder&nbsp;Capture One vor&nbsp;dem Export der&nbsp;Hald-Tafel nicht deaktiviert wurden, verwandeln sie&nbsp;sich in&nbsp;zufällige Farbflecken und&nbsp;Artefakte. Der Konverter warnt Sie&nbsp;vorab davor.
</details>

<details>
<summary>Warum irrt sich die Defektprüfung manchmal?</summary>

Beim erneuten Speichern fertiger **.CUBE**- oder&nbsp;**.3DL**-Dateien mit&nbsp;starker Änderung der&nbsp;Rasterdichte (z.&nbsp;B. von&nbsp;**17³** auf&nbsp;**65³**) oder&nbsp;bei&nbsp;extrem kontrastreichen kreativen Kurven kann die mathematische Interpolation für&nbsp;den Erkennungsalgorithmus wie Mikrokontrast oder&nbsp;Filmkorn wirken. Dennoch arbeitet er in&nbsp;den weitaus meisten Fällen sehr zuverlässig und&nbsp;wird laufend weiter verbessert.
</details>

<details>
<summary>Warum wurde meine .VLT-Datei in&nbsp;einen kurzen Namen mit&nbsp;8&nbsp;Zeichen umbenannt und&nbsp;erhielt ein 17³-Raster?</summary>

Die kompakte Würfelgröße **17³** und&nbsp;kurze Dateinamen im&nbsp;**8.3**-Format (bis&nbsp;zu&nbsp;8&nbsp;ASCII-Zeichen ohne Leerzeichen) sind technische Vorgaben älterer Kameras der&nbsp;Serien **Panasonic VariCam und&nbsp;Lumix**, die&nbsp;nach wie vor häufig im&nbsp;Einsatz sind. Damit die Firmware solcher Kameras die Datei zuverlässig von&nbsp;der Speicherkarte erkennt, passt der Konverter Dateiname und&nbsp;Rasterdichte automatisch an&nbsp;diesen Standard an.
</details>

<details>
<summary>Warum werden manche Dateien mit&nbsp;dem Status «Bereits .CUBE 33³» übersprungen?</summary>

Wenn eine Eingabedatei bereits exakt dasselbe Format und&nbsp;dieselbe Rastergröße besitzt, die&nbsp;für&nbsp;die Ausgabe gewählt wurden (z.&nbsp;B. Konvertierung von **.CUBE 33³** nach **.CUBE 33³**), überspringt der Konverter sie, um keine identische Kopie unnötig neu zu schreiben. Wählen Sie ein anderes Zielformat oder eine andere Rastergröße, wenn Sie die Tabelle umwandeln möchten.
</details>

<details>
<summary>Warum können Farben in&nbsp;der Vorschau leicht von&nbsp;meinem Videoeditor oder&nbsp;Mediaplayer abweichen?</summary>

Die Darstellung hängt vom Farbraum Ihres Monitors (**sRGB** oder&nbsp;**Display P3**&nbsp;— umschaltbar in&nbsp;der Kopfzeile des&nbsp;Konverters) sowie vom Farbraum Ihres Quellmaterials (**Rec.709** gegenüber **Log / HLG / PQ**) ab. Der Konverter wendet die LUT direkt im gewählten Farbraum an — ohne versteckte System-Gamma-Verschiebungen oder zusätzliche Farbeinstellungen im Editor.
</details>

<details>
<summary>Wozu braucht OBS Studio das Format OBS CLUT, wenn es ohnehin .CUBE unterstützt?</summary>

Das Format **OBS CLUT** ist&nbsp;eine native Textur für&nbsp;OBS Studio mit&nbsp;**512×512 px** (64³-Raster), die&nbsp;ohne Parsen von Textkoordinaten und&nbsp;ohne Rasterneuberechnung direkt in den Grafikspeicher geladen wird. In der Praxis bietet das drei Vorteile:
1. **Verzögerungsfreier Start und Szenenwechsel** ohne Mikroruckler, selbst wenn mehrere aufwendige LUTs auf Quellen aktiv sind.
2. **Höhere Tabellendichte (64³)** im Vergleich zu gewöhnlichen **.CUBE**-Dateien (33³), was Stufenbildung auf sanften Hintergrundverläufen oder Streamer-Beleuchtung verhindert.
3. **Geringere Echtzeit-GPU-Last:** Die native PNG/RGBA-2D-Textur wird vom OBS-Shader direkt mit hardwareseitiger bilinearer Filterung ausgelesen — besonders spürbar auf schwächeren PCs und Laptops mit integrierter Grafik.
</details>

<details>
<summary>Kann ich ein Preset aus&nbsp;Lightroom oder&nbsp;Photoshop in&nbsp;das Format für&nbsp;OBS Studio übertragen?</summary>

Ja, und&nbsp;zwar ohne doppelte Konvertierung: Wählen Sie&nbsp;im&nbsp;Generator direkt die Referenztafel **OBS CLUT (512×512 px)**, wenden Sie&nbsp;Ihr Preset in&nbsp;Lightroom oder&nbsp;Photoshop darauf an und&nbsp;exportieren Sie&nbsp;das Ergebnis als 16-Bit-PNG — die fertige Datei lässt sich sofort im Filter «LUT anwenden» in OBS Studio nutzen. Ausführliche Hinweise zum Übertragen von Presets finden Sie in den Artikeln zu [Lightroom](help-lightroom.md) und [Photoshop](help-photoshop.md).
</details>

<details>
<summary>Warum werden meine 1D-LUTs in&nbsp;einen 65³-3D-Würfel konvertiert?</summary>

Formate wie **.3DL**, **.VLT**, **Hald CLUT** und&nbsp;**OBS CLUT** sind von&nbsp;Natur aus dreidimensional (3D). Damit Sie&nbsp;Ihre 1D-Kurven in&nbsp;beliebigen Programmen, Kameras und&nbsp;Streaming-Tools ohne den geringsten Verlust an&nbsp;Tonwertglätte nutzen können, erweitert der Konverter die 1D-Tabelle automatisch in&nbsp;einen hochdichten **65×65×65**-3D-Würfel.
</details>

<details>
<summary>Warum werden manche meiner 1D-LUTs nicht richtig erkannt?</summary>

Verschiedene Programme und&nbsp;Kalibriergeräte verwenden mitunter dieselbe Dateiendung (etwa **.lut**, **.1dl** oder&nbsp;**.1dlut**) für&nbsp;strukturell unterschiedliche Formate — von Iridas-Texttabellen bis hin zu proprietären Binärdateien, Kurven mit nicht standardisierten Headern oder Tabellen mit eingebettetem Shaper. Da für solche Endungen kein einheitlicher Standard existiert, kann ein universeller Parser seltene Dialekte nicht immer eindeutig erkennen. Exportieren Sie die Tabelle in solchen Fällen vorab aus dem Ursprungsprogramm in&nbsp;das Standardformat **.CUBE**.
</details>
