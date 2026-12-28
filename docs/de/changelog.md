# Versionsverlauf

## v2.1

### Neu
* **Speichersparende Streaming-Pipeline.** 1D-LUTs werden beim Import nicht mehr in große 3D-Arrays expandiert: Im Speicher verbleibt nur die ursprüngliche 1D-Kurve, die direkt auf der GPU im Monitor gerendert und erst beim Export dateiweise in ein 3D-Gitter umgerechnet wird. Schwere 3D-Tabellen (über 65³, einschließlich Hald CLUT Level 12/16 und .CUBE 256³) geben den Arbeitsspeicher direkt nach der Importprüfung frei und werden bei Bedarf geladen (mit 2-Element-Cache und Mikro-Verzögerung beim schnellen Blättern per Tastatur). Der Streaming-Modus verlangsamt die Konvertierung und das Öffnen großer Dateien im Monitor leicht, spart aber enorm viel RAM – so lassen sich Hunderte großer Tabellen in der Warteschlange halten, ohne DaVinci Resolve, Photoshop oder andere speicherintensive Programme zu beeinträchtigen.
* **Ladeanzeige für schwere LUTs im Monitor.** Beim Öffnen großer Tabellen wird die Vorschau (samt Trennlinie und Griff) sanft abgedunkelt und zeigt mittig ein Wartesymbol, während Schaltfläche und Tastenkürzel für Screenshots bis zur Fertigstellung gesperrt bleiben.

* **Warnung beim Import großer ZIP-Archive.** Beim Versuch, ein Archiv größer als 200&nbsp;MB zu laden, warnt das Programm vorab vor einem möglichen Speichermangel im Browser beim Entpacken und fragt vor dem Öffnen nach einer Bestätigung.
### Änderungen
* **Vollständige GPU-Darstellung im Monitor.** Neben der Haupt-Vorschau-Engine läuft nun auch der gesamte prozedurale Testtafel-Generator hardwarebeschleunigt über WebGL2.
* **Adaptive Unterstützung für 4K-Bilder und HiDPI-Displays.** Das Auflösungslimit für eigene Fotos im Monitor wurde auf 3840 px (4K) erhöht, und die Auflösung der Testtafeln passt sich automatisch an die Pixeldichte des Bildschirms an.

### Behoben
* **.CMS-Import (FilmLight Nucoda).** Ein Fehler bei der Header-Erkennung wurde behoben, durch den gültige .cms-Dateien als nicht unterstützt abgewiesen wurden.
* **Fehlwarnungen bei 1D-LUTs.** Die Sprung-Erkennung wurde für logarithmische und filmische 1D-Kurven mit steilem Anstieg kalibriert.
* **Oberflächen-Feinschliff.** Dateizeilen in der Warteschlange erstrecken sich ohne Bildlaufleiste nun symmetrisch bis zum Rand und rücken bei eingeblendeter Bildlaufleiste sauber ein.

## v2.0

Umfassende Architektur-Überarbeitung: **Aura LUT Converter** wurde von einem einfachen Hilfsprogramm zu einem vollwertigen Studio-Werkzeug für Farbkorrektur, Tabellenanalyse und visuelle Kontrolle weiterentwickelt.

* **Dreispaltige Studio-Oberfläche.** Der Arbeitsbereich folgt der Logik professioneller Color-Grading-Systeme: Referenztabellen-Generator und Konverter links, ein großer visueller Monitor in der Mitte sowie eine Galerie mit Testtafeln und Fotos rechts.
* **Neue Formate, Farbprofile und Archive.** Import und Export für **.CSP** (mit 1D-Pre-LUT-Unterstützung), **XMP-Profile** für Adobe Lightroom und Camera Raw, **.ICC**- / **.ICM**-Farbprofile und **.COSTYLEPACK**-Stilpakete für Capture One sowie automatisches Entpacken von **ZIP-Archiven** beim Import.
* **Erweiterte 1D-LUT-Unterstützung.** Import professioneller Studio-1D-Tabellen: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planar und interleaved), **Truelight Cube**, **Digital Vision Nucoda** sowie **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** und **.TXT**.
* **Flexible Dynamikbereichs-Steuerung.** Erhalt des erweiterten HDR-Bereichs ohne Beschneidung (für **.CUBE** und **.CSP**), sanfte Komprimierung an den Bereichsgrenzen (*Soft Knee*) sowie die Option, 1D-Eingangskurven beim Import von **.CSP** auszuschließen.
* **Hardware-GPU-Engine für den visuellen Monitor.** Die Vorschau-Darstellung basiert vollständig auf **WebGL2** mit Hardware-3D-Texturen und Gleitkommaberechnungen, was die Geschwindigkeit bei hohen Auflösungen und dichten Gittern vervielfacht.
* **Neue Vorschaufunktionen.** Neue Testtafel für Neon- und stark gesättigte Farben sowie konfigurierbares Speichern von Vorschau-Schnappschüssen in **JPG / PNG** mit einstellbarer Qualität.
* **Höhere Diagnosegenauigkeit.** Überarbeitete LUT-Analysealgorithmen erkennen Defekte und Anomalien jetzt noch präziser.
* **Einheitliches Einstellungsmenü.** Alle Parameter für Arbeitsweise, Farbraum, Schnappschüsse, mathematische Verarbeitung und Debug-Protokolle sind zentral im Hauptmenü gebündelt und lassen sich flexibel speichern.
* **Leistungsfähigere Dateiwarteschlange.** Neuordnung per Drag-and-Drop, flexible Mehrfachauswahl und aktualisierte Status-Telemetrie für laufende Aufgaben.
* **Erweiterte Tastatursteuerung.** Deutlich ausgebaute Tastenkombinationen für die Navigation in Warteschlange und Galerie, Monitor-Modi, Schnappschüsse und das Scrollen in der Dokumentation.
* **Überarbeitete Dokumentation.** Die integrierte Hilfe wurde grundlegend überarbeitet, erweitert und in allen 20 Sprachen an die neue Architektur angepasst.
* **Neues Erscheinungsbild und Logo.** Das Logo wurde nach den Prinzipien von Minimalismus und Funktionalismus neu gestaltet: Ein klarer Würfel mit gerichteten Pfeilen bringt LUT-Konvertierung und Farbtransformation präzise auf den Punkt.

## v1.2

### Neu
* Ein stufenloser Regler für die LUT-Intensität (0%–100%) wurde im Vorschaubereich hinzugefügt – mit Hardwarebeschleunigung und Zurücksetzen auf 100% per Doppelklick auf die Beschriftung oder Prozentangabe.
* Eine Schaltfläche **Fehlerhafte entfernen** wurde in der Kopfzeile der Warteschlange hinzugefügt, um Dateien mit Fehlern, übersprungene Einträge und Diagnosewarnungen mit einem Klick zu bereinigen.
* Neue Tastenkombinationen für die Auswahl in der Dateiliste wurden hinzugefügt: Alle auswählen, Auswahl aufheben, Auswahl umkehren, aktuelle Zeile umschalten sowie Umschalten mit Schritt nach oben/unten (alle Tastenkombinationen finden Sie in der Kurzübersicht).
* Eine kompakte Anleitung **Überblick über Oberfläche und Programmmodule** wurde in allen 20 Sprachen im Bereich **Hilfe** hinzugefügt.
* Eine automatische Benachrichtigung bei neuen Programmversionen mit direktem Zugriff auf den Versionsverlauf wurde hinzugefügt.

### Geändert
* Die aktuelle Versionsnummer wird jetzt neben dem Programmtitel in der Kopfzeile angezeigt.
* Die zur Erstellung verwendete Versionsnummer wird in den Kopfzeilenkommentaren exportierter .CUBE- und .3DL-Dateien eingebettet. Dies hilft, Konvertierungsfehler schneller zu diagnostizieren, falls welche auftreten.
* Die Kurzübersicht **Tastenkürzel** wurde zweispaltig neu gestaltet – mit Mausaktionssymbolen und macOS-Tastensymbolen.
* Das Ein-/Ausschalten der Vorschau wurde auf <kbd>0</kbd> verlegt und <kbd>\</kbd> als alternative Taste für die geteilte Ansicht hinzugefügt.
* Layout und Hintergrundabdunklung des Bestätigungsdialogs zum Löschen wurden verfeinert.
* Die Verwaltung der Dateiwarteschlange, das Bestätigungsfenster und das Vorschau-Rendering wurden in saubere, eigenständige Module mit sofortiger Auswahlaktualisierung refaktoriert.

### Behoben
* Tastenkürzel für die Ansichtsmodi der Vorschau (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) funktionieren nun zuverlässig auf der Haupttastatur unabhängig vom Tastaturlayout.
* Die Verankerung der Bereichsauswahl bei <kbd>Shift</kbd> + Klick in der Dateiliste wurde korrigiert.
* Die Größen der Info- und Hilfesymbole wurden in Oberfläche und Dokumentation vereinheitlicht.

## v1.1

### Neu
* Ungültige bzw. Nicht-LUT-Dateien können nun in der Warteschlange (per Klick oder Tastatur) ausgewählt und schnell mit <kbd>Delete</kbd> / <kbd>Backspace</kbd> entfernt werden.
* Mehrfachauswahl von Dateien in der Warteschlange über <kbd>Ins</kbd>, Maus und Zusatztasten mit Auswahlzähler und benutzerdefiniertem Löschbestätigungsdialog hinzugefügt (alle Tastenkombinationen finden Sie in der Kurzübersicht).
* Bei Auswahl einer ungültigen Datei wird nun mittig über der Vorschaufläche ein Fehlersymbol angezeigt.
* Schnellwahlschaltflächen für die Ansichtsmodi (Geteilte Ansicht, Mit LUT, Ohne LUT) wurden neben der Testtafelauswahl hinzugefügt.

### Geändert
* MPLUSRounded1c wurde durch die variable Schriftart Noto Sans JP ersetzt und die Benennung der CJK-Schriftarten in den Dokumentationsstilen vereinheitlicht.
* Fehlermeldungen zur Dateivalidierung und zu Formaten wurden in allen 20 Sprachen gekürzt.
* <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> und <kbd>End</kbd> wurden der Navigation in der Warteschlange zugewiesen; die Ansichtsmodi wurden auf <kbd>/</kbd>, <kbd>+</kbd> und <kbd>-</kbd> verlegt.
* Die Maskottchen-Illustrationen im Vorschaubereich wurden neu gezeichnet.
* Die Reihenfolge der Badges im Kopfbereich der README-Dateien wurde angepasst.

### Behoben
* Ein zweizeiliges Umbrechen langer Fehlermeldungen und deren Überlappen mit Symbolen in der Dateiliste wurde behoben.
* Die linke Einrückung für nummerierte Listen, Aufzählungen und Aufgabenlisten innerhalb von Spoilern in der Dokumentation wurde angeglichen.
* Flüssiges Scrollen der Dateiliste ohne Abschneiden des Rahmens des aktiven Elements bei der Tastaturnavigation sichergestellt.

## v1.0

Erste öffentliche Version von **Aura LUT Converter** – einer eigenständigen Webanwendung ohne externe Abhängigkeiten zum lokalen Erstellen, Konvertieren, Prüfen und Anzeigen von 3D- und 1D-LUTs direkt im Browser.

### Highlights
* **Referenz-Generator:** Verlustfreie 16-Bit-PNG-Vorlagen für Hald CLUT (Level 4–16) und OBS CLUT (8×8-Kachellayout).
* **Multiformat-Import & -Export:** Volle Unterstützung für .CUBE, .3DL (mit 10-Bit-Shaper-Tabelle), .VLT (Panasonic VariCam / Lumix mit automatischen 8.3-Dateinamen), 1D-LUTs (.1DLUT, .1DL, .ILUT, .LUT) sowie 8/16-Bit-PNG-/TIFF-Hald- und OBS-CLUT-Bilder.
* **Hochpräzise 3D-Interpolation:** Tetraedrische Interpolation über frei wählbare Rastergrößen (17³, 25³, 32³, 33³, 64³, 65³ oder 1:1).
* **Intelligente LUT-Diagnose:** Automatische Erkennung unveränderter Tabellen (Identity), von Filmkorn/Rauschen, Schärfungshalos sowie räumlicher Ungleichmäßigkeit (Vignettierung/Verläufe).
* **Echtzeit-Vorher/Nachher-Vorschau:** Interaktiver Vorhang, Unterstützung für sRGB und Display P3, 8 prozedurale Testtafeln und Laden eigener Fotos.
* **20 Sprachen & Offline-Dokumentation:** Vollständige Lokalisierung der Benutzeroberfläche, der integrierten Dokumentation und der README-Dateien.
