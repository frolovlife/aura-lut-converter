# Technische Daten & Format-Referenz

Ausführliche Beschreibung der Funktionen von **Aura LUT Converter**, unterstützter Dateiformate und Empfehlungen zur Wahl der 3D-Gitterdichte.

## Technische Daten

* **Referenzgenerierung (Identity CLUT):**
  * Verlustfreie 16-Bit-Rastertabellen **Hald CLUT** (**PNG**) für **Level 4–16** (Gitter von 16³ bis 256³).
  * 16-Bit-Referenz **OBS CLUT** (512×512 px, 64³-Gitter im 8×8-Kachellayout) für OBS Studio und XSplit.
* **Import & Format-Dekodierung:**
  * **Rastertabellen Hald CLUT & OBS CLUT:** **PNG** (8/16 Bit, RGB/RGBA) und **TIFF** (8/16 Bit, RGB/RGBA, unkomprimiert oder mit **LZW**- und **ZIP/Deflate**-Komprimierung in IBM- und Macintosh-Byte-Reihenfolge).
  * **Text- und XML-3D-LUTs:** **.CUBE** (beliebige kubische Größe und DOMAIN_MIN / DOMAIN_MAX-Bereich, einschließlich erweitertem Bereich), **.3DL** (automatische Erkennung der Farbtiefe 8/10/12/16 Bit, Unterstützung für Eingangs-Shaper-Tabellen), **.CSP** (CineSpace mit Unterstützung für 1D-pre-LUT-Kurven), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML mit 3D-Tabelle) und **.XMP** (nur eingebettete 3D-LUTs aus Adobe Lightroom- und Camera Raw-Profilen).
  * **Farbprofile & Stilpakete:** **.ICC** / **.ICM** (Gerätefarbprofile mit A2B0/B2A0 / mft1/mft2/mAB/mBA-Tags) und **.COSTYLEPACK** (Capture One-Stilpakete mit eingebetteten **.ICC**- und **.COSTYLE**-Dateien) samt automatischem Entpacken aller Tabellen aus dem Paketarchiv.
  * **Text-1D-LUTs:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** mit direkter Entfaltung der 1D-Kurven in das Ziel-3D-Gitter beim Export (bzw. in **65³** im Modus **„Wie Quelle (1:1)“**).
  * **Archive & Ordner:** automatisches rekursives Einlesen von Ordnern per Drag & Drop und Entpacken von **ZIP**-Archiven mit Duplikatfilterung.
  * **Streaming-Pipeline mit minimalem Speicherverbrauch:** 1D-Tabellen werden in der Warteschlange als ursprüngliche Kurven gespeichert und beim Export dateiweise in das 3D-Gitter entfaltet, während große 3D-Tabellen (über 65³) den Arbeitsspeicher direkt nach der Importprüfung freigeben und bei Bedarf nachgeladen werden.
* **Qualitätskontrolle & Diagnose:**
  * Prüfung von Datei-Headern, Farbtiefe, Farbmodell (Ausschluss von CMYK und Graustufen), Quadratur und zulässiger Auflösung von Rastertabellen.
  * Automatische Analyse des 3D-Würfels auf leere (Identity-)Tabellen, Rauschen und Filmkorn, Schärfungsartefakte (Mikrokontrast), Kurvenbrüche sowie räumliche Ungleichmäßigkeiten (Vignettierung, Verläufe, Masken).
* **Stapelkonvertierung & Verpackung:**
  * Gleichzeitiges Laden mehrerer Dateien per Drag & Drop oder Dateiauswahldialog mit flexibler Warteschlangenverwaltung (Auswahl, Invertierung, Sortierung, Entfernen) und automatischem Überspringen von Leerlaufvorgängen (Konvertierung einer Datei in exakt dasselbe Format und dieselbe Größe).
  * Tetraedrische 3D-Interpolation der Stützpunkte (wenn Eingangs- und Ausgangsgitter voneinander abweichen) für höchste Konvertierungspräzision.
  * Verpacken der erzeugten Dateien in ein einzelnes **ZIP**-Archiv mit automatischer Unterordnerstruktur bei Auswahl mehrerer Ausgabeformate.
* **Export:**
  * **.CUBE** — Industriestandard mit 32-Bit-Gleitkommagenauigkeit (32-bit float).
  * **.3DL** — 12-Bit-Ganzzahlformat (0–4095) mit 10-Bit-Shaper-Tabelle (0–1023).
  * **.CSP** — CineSpace-Format mit 32-Bit-Gleitkommagenauigkeit (alle Kurven werden direkt in den 3D-Würfel eingebacken).
  * **.VLT** — 12-Bit-Format für Panasonic VariCam- und Lumix-Kameras (festes 17³-Gitter und automatische Anpassung der Dateinamen an den 8.3-Standard).
  * **.XMP** — Kreativprofil für Adobe Lightroom und Camera Raw mit eingebetteter 3D-Tabelle.
  * **.ICC** — Gerätefarbprofil mit A2B0-Transformationstabelle (mft2).
  * **.COSTYLEPACK** — fertiges Stilpaket für Capture One mit **.ICC**- und **.COSTYLE**-Dateien.
  * **OBS CLUT** — verlustfreies 16-Bit-Raster-**PNG** (512×512 px, 64³-Gitter im 8×8-Kachellayout).
* **Visueller Monitor & Steuerung:**
  * Auswahl des Vorschau-Farbraums (**sRGB** / **Display P3**) mit automatischer Erkennung der Monitorunterstützung.
  * Echtzeit-Vorher/Nachher-Vergleich mit verschiebbarem Trennvorhang, schnellem Moduswechsel („Vorhang“, „LUT“, „Original“) und Anpassung der LUT-Intensität (0–100%).
  * 9 prozedurale Kalibrierungstafeln mit integrierten Erläuterungen und Laden von bis zu 15 eigenen Fotos mit optionaler Speicherung zwischen Sitzungen.
  * Schnelles Speichern von Vergleichs-Schnappschüssen als **JPG** oder **PNG** (mit konfigurierbarer Qualität und Standardformat in den Einstellungen sowie direktem Speichern in beide Formate über <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> und <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Vollständige Lokalisierung der Oberfläche und integrierten Dokumentation in 20 Sprachen mit sofortiger Umschaltung und Tastenkombinationen.

## Dateiformat-Referenz

| Format | Typ | Einsatzbereich | Besonderheiten |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Text (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN usw. | Universeller Gleitkomma-Industriestandard. Unterstützt beliebige Gittergrößen. |
| **.3DL** | Text (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, professionelle LUT-Boxen | Verwendet ganzzahlige Werte (meist 10- oder 12-Bit) mit Shaper-Tabelle. |
| **.CSP** | Text (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Gleitkommaformat mit Unterstützung für vorgeschaltete 1D-Kurven (pre-LUT). |
| **.VLT** | Text (1D / 3D) | Panasonic VariCam- und Lumix-Kameras (S1H, S5, S5II, GH5, GH6 usw.) | Festes **17×17×17**-Gitter und Dateinamen bis **8 Zeichen** (wird vom Konverter automatisch angepasst). |
| **.XMP** | XML / Profil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Kreativprofil mit eingebetteter 3D-LUT. Standard-Entwicklungspresets mit Reglern werden nicht direkt unterstützt. |
| **.ICC / .ICM** | Binärprofil (3D) | System-Farbmanagement, Photoshop, Capture One, Affinity Photo | Gerätefarbprofil mit mehrdimensionaler Transformationstabelle (A2B0 / B2A0). |
| **.COSTYLEPACK** | Stilpaket (3D) | Capture One | Capture One-Stilpaket mit eingebetteten **.ICC**- und **.COSTYLE**-Dateien. Beim Import werden alle Tabellen aus dem Paket extrahiert. |
| **Hald CLUT** | Raster (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, Übernahme von Presets aus Fotoeditoren | In ein quadratisches Bild entfalteter Farbwürfel (**Level 4–16**). |
| **OBS CLUT** | Raster (**PNG**) | OBS Studio, XSplit Broadcaster | Gekachelte **64³**-Tabelle mit **512×512 px** (8×8 Kacheln). Wird sofort in den Grafikspeicher geladen. |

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
