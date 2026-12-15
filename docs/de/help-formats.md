# Handbuch zu&nbsp;LUT-Formaten &amp;&nbsp;Rastergrößen

Verschiedene Programme, Kameras und&nbsp;Streaming-Engines verwenden unterschiedliche Formate für&nbsp;Farbtabellen und&nbsp;unterschiedliche Rasterdichten. Nachfolgend finden Sie&nbsp;eine kompakte Übersicht, welches Format und&nbsp;welche Größe für&nbsp;Ihre Aufgabe am&nbsp;besten geeignet sind.

## Dateiformate

| Format | Typ | Einsatzbereich | Besonderheiten |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Textbasiert (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi und&nbsp;viele weitere. | Universeller Gleitkomma-Industriestandard. Unterstützt beliebige Rastergrößen. |
| **.3DL** | Textbasiert (3D) | Ältere Versionen von&nbsp;Autodesk Flame / Lustre, Nuke und&nbsp;Photoshop, professionelle LUT-Boxen | Verwendet ganzzahlige Werte (üblicherweise 10- oder&nbsp;12-Bit). |
| **.VLT** | Textbasiert (1D&nbsp;/&nbsp;3D) | Panasonic-VariCam-Kameras und&nbsp;Lumix-Serie (S1H, S5, S5II, GH5, GH6 u.&nbsp;a.) | Festes Raster **17×17×17** und&nbsp;Dateinamen bis&nbsp;**8&nbsp;Zeichen** (Konverter passt Namen automatisch an). |
| **Hald CLUT** | Rasterbasiert (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, Preset-Übertragung aus&nbsp;Fotoeditoren | Farbwürfel, abgerollt in&nbsp;ein quadratisches Bild (Level&nbsp;4–16). |
| **OBS CLUT** | Rasterbasiert (PNG) | OBS Studio, XSplit Broadcaster | Gekachelte **64³**-Tabelle mit&nbsp;**512×512&nbsp;px** (8×8&nbsp;Kacheln). Wird verzögerungsfrei in&nbsp;den Grafikspeicher geladen. |

## Wahl der&nbsp;Ausgabe-Rastergröße (Würfeldichte)

Die Rastergröße bestimmt, wie viele Stützpunkte entlang jeder der&nbsp;drei Achsen (Red, Green, Blue) gespeichert werden. Je&nbsp;mehr Punkte, desto präziser und&nbsp;weicher die Übergänge&nbsp;— allerdings steigen auch Dateigröße und&nbsp;Rechenlast.

| Raster | Stützpunkte | Verwendungszweck &amp;&nbsp;Kompatibilität |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Leichte und&nbsp;schnelle Variante für&nbsp;Kameras und&nbsp;On-Camera-Monitore (einzige Größe für&nbsp;**.VLT**). Aufgrund der&nbsp;geringen Punktzahl geringere Farbpräzision. |
| **25×25×25** | 15&nbsp;625 | Kompakter Kompromiss zwischen Verarbeitungsgeschwindigkeit und&nbsp;sanften Tonwertübergängen, wenn höchste Farbpräzision nicht kritisch ist. |
| **32×32×32** | 32&nbsp;768 | Native gerade Rastergröße für&nbsp;Adobe-Programme (wobei diese auch andere Größen problemlos unterstützen). Lässt sich hardwareseitig sehr schnell berechnen. |
| **33×33×33** | 35&nbsp;937 | **Industriestandard** für&nbsp;DaVinci Resolve, Final Cut Pro, moderne Kameras und&nbsp;Monitore. Bietet hohe Farbgenauigkeit ohne sichtbare Abweichungen bei&nbsp;gleichzeitig schneller Software- und&nbsp;Hardwareverarbeitung. |
| **64×64×64** | 262&nbsp;144 | Hohe Präzision mit&nbsp;geradem Raster für&nbsp;Echtzeit-Hardwareverarbeitung (typisch für&nbsp;**Hald CLUT Level&nbsp;8** und&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Maximale Präzision für&nbsp;Kinoproduktionen (DaVinci Resolve, Autodesk Flame, Baselight) und&nbsp;Master-Archive. Weniger geeignet für&nbsp;Echtzeitverarbeitung, da&nbsp;hohe Auflösung und&nbsp;ungerade Kantenlänge mehr Rechenzeit erfordern. |
| **Wie Quelle (1:1)** | Wie Quelldatei | Behält die ursprüngliche Würfeldichte ohne Neuberechnung bei&nbsp;(praktisch beim Konvertieren zwischen **.CUBE** und&nbsp;**.3DL**). |

> [!NOTE]
> **Gerades oder&nbsp;ungerades Raster?** In&nbsp;Programmen und&nbsp;Hardwaregeräten werden 3D-LUTs mit&nbsp;geraden Kantenlängen (**32³**, **64³**) auf&nbsp;Hardwareebene etwas schneller verarbeitet, da&nbsp;die Größe einer Zweierpotenz entspricht. Tabellen mit&nbsp;ungeraden Kantenlängen (**17³**, **33³**, **65³**) arbeiten jedoch farbgenauer, da&nbsp;sie einen exakten Stützpunkt für&nbsp;Neutralgrau (50&nbsp;%) besitzen.
>
> Daher eignen sich ungerade Raster besser für&nbsp;Foto-, Video- und&nbsp;Kinoprojekte, während gerade Raster ideal für&nbsp;Livestreaming sind.

---

> [!TIP]
> **Welches Hald-CLUT-Level für&nbsp;den Export aus&nbsp;dem Editor wählen?** Für&nbsp;ein Ausgangsraster von&nbsp;**33³** reicht **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** völlig aus. Wenn Sie&nbsp;eine Master-LUT mit&nbsp;**65³** erstellen, verwenden Sie&nbsp;**Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** oder&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
