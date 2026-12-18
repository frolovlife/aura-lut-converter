# Versionsverlauf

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
