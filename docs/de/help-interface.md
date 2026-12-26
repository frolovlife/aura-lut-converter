# Schnellstart & Oberflächenübersicht

## Schnellstart

Wenn Sie einfach nur eine oder mehrere LUTs ohne zusätzliche Einstellungen konvertieren möchten:

1. **Dateien hinzufügen** — ziehen Sie die gewünschten LUTs (oder einen ganzen Ordner / ein ZIP-Archiv) direkt in den Importbereich im linken Bereich oder klicken Sie darauf, um Dateien manuell auszuwählen.
2. **Ausgabeformat wählen** — markieren Sie das gewünschte Format in der Liste (zum Beispiel **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** oder **OBS CLUT**).
3. **Klicken Sie auf „Konvertieren“** — das Programm prüft die LUTs auf Fehler, berechnet sie für die gewählte Gittergröße neu und bietet das Speichern der fertigen Datei oder eines strukturierten ZIP-Archivs an.

Wenn Sie eine eigene LUT von Grund auf erstellen, Konvertierungsparameter feinjustieren oder die besten LUTs visuell auf Kalibrierungstafeln und Ihren eigenen Fotos auswählen möchten, finden Sie unten eine Übersicht aller Programmmodule.

---

## Übersicht der Programmmodule

Das Fenster von **Aura LUT Converter** ist in eine obere Leiste mit dem Hauptmenü und drei Bereiche mit vier Arbeitsmodulen unterteilt, die den gesamten Farb-Workflow abdecken.

### 1. Hauptmenü

* **Tastenkombinationen** — vollständige Übersicht aller Tastenkürzel für Ihr Betriebssystem.
* **Einstellungen** — Auswahl des Vorschau-Farbraums (**sRGB** / **Display P3**), Sichtbarkeit der Module, Verhalten von Warteschlange und Benachrichtigungen, Format und Qualität von Bildschirmfotos, Speichern von Einstellungen und hochgeladenen Fotos zwischen Sitzungen sowie Optionen zur LUT-Diagnose.
* **Hilfe** — Schritt-für-Schritt-Anleitungen, Spickzettel für Fotoeditoren, technische Daten sowie Fragen und Antworten.
* **Über das Programm** — kurze Funktionsübersicht, Versionsverlauf und Informationen zum Autor.
* **Sprache** — sofortiges Umschalten der Oberflächen- und Dokumentationssprache (20 Sprachen).

### 2. Identity Hald CLUT-Generator

Das Modul im oberen Teil des linken Bereichs (kann in den [Einstellungen](help-settings.md) ausgeblendet werden) erstellt eine neutrale Referenztabelle ohne Farbkorrektur (verlustfreies 16-Bit-**PNG**) zum Erfassen von Farbanpassungen aus jedem Editor:

* **Level 4–16** — erzeugt ein quadratisches **Hald CLUT** mit dem Äquivalent eines 3D-Gitters von **16³** bis **256³**.
* **OBS CLUT (64³)** — erstellt ein gekacheltes **Hald CLUT** (8×8 Kacheln, 512×512 px) für OBS Studio und XSplit.

### 3. Konverter

Das Hauptarbeitsmodul im linken Bereich zum Dekodieren, Prüfen und Neuberechnen von Dateien mittels tetraedrischer 3D-Interpolation:

* **Importbereich & Datei-Warteschlange** — nimmt einzelne Dateien, ganze Ordner und ZIP-Archive per Drag & Drop oder über den Dateidialog entgegen und filtert Duplikate automatisch heraus. Enthält Werkzeuge zur Mehrfachauswahl, Invertierung, Sortierung und Bereinigung, prüft jede LUT und warnt vor leeren (Identity-)Dateien, Rauschen, Schärfung, Kurvenbrüchen oder Vignettierung.
* **Ausgabe-LUT-Format** — Exportformat. Sie können mehrere Formate gleichzeitig auswählen — das Programm sortiert die Ergebnisse dann automatisch in Unterordner innerhalb eines einzigen ZIP-Archivs.
* **Ausgabe-Gittergröße** — legt die Dichte des endgültigen 3D-Würfels fest („1:1“ behält die Ausgangsdichte bei, für **.VLT** ist **17³** festgelegt, für **OBS CLUT** — **64³**).

### 4. Visueller Monitor

Ein interaktives Modul im mittleren Bereich zur sofortigen visuellen Prüfung der in der Warteschlange ausgewählten LUT:

* **Ansichtsfenster** — standardmäßig ausgeschaltet; nach dem Einschalten arbeitet es in drei Modi: **„Vorhang“** (geteilte Ansicht mit Vorhang), **„LUT“** und **„Original“**.
* **Ansichtssteuerung** — schaltet die Ansicht ein und aus und wechselt zwischen den Darstellungsmodi.
* **LUT-Intensität (0–100%)** — regelt stufenlos die Stärke der angewendeten LUT. Ein Doppelklick auf die Beschriftung oder den Prozentwert setzt den Regler auf 100% zurück.
* **Galerie-Navigation & Schnappschuss** — Schaltflächen „Zurück“ und „Weiter“ zum Durchblättern der Kalibrierungstafeln und Fotos in der Galerie sowie eine Schaltfläche zum schnellen Speichern eines Vergleichs-Schnappschusses.

### 5. Galerie für Kalibrierungstafeln & Fotos

Ein Modul im rechten Bereich zur Auswahl des Bildes, auf dem die Wirkung der LUT geprüft wird:

* **Kalibrierungstafeln** — 9 integrierte Testtafeln zur Beurteilung von Hauttönen, Verlaufsgleichmäßigkeit sowie Lichter- und Tiefenbeschnitt mit ausführlichen Erläuterungen zu jeder Tafel.
* **Eigene Fotos** — Möglichkeit, bis zu 15 eigene Aufnahmen hochzuladen, um LUTs an echten Motiven zu testen und bei Bedarf zwischen Sitzungen zu speichern.

Jede Miniaturansicht in der Galerie verfügt über einen eigenen Schalter, der festlegt, ob sie beim sequenziellen Durchblättern berücksichtigt wird. Wenn der Schalter aktiviert ist, wird die Tafel oder das Foto beim Blättern mit den Pfeiltasten <kbd>←</kbd> / <kbd>→</kbd> auf der Tastatur sowie den Schaltflächen „Zurück“ / „Weiter“ unter dem Ansichtsfenster einbezogen.

Das Deaktivieren nicht benötigter Miniaturansichten löscht diese nicht aus der Galerie, überspringt sie jedoch beim Durchblättern — so können Sie ein kompaktes Arbeitsset aus zwei oder drei passenden Aufnahmen oder Tafeln zusammenstellen und schnell nur zwischen diesen wechseln.

Darüber hinaus befinden sich in den Überschriften der Unterbereiche „Tafeln“ und „Meine Fotos“ Hauptschalter, mit denen Sie alle Tafeln oder alle hochgeladenen Fotos mit einem Klick deaktivieren (sofern im benachbarten Unterbereich mindestens ein aktives Element verbleibt) und alle zuvor aktivierten Tafeln oder Fotos wieder gemeinsam einschalten können.
<br>

> [!NOTE]
> Bewegen Sie den Mauszeiger über die Symbole <span data-icon="tipInfo"></span> und <span data-icon="tipHelp"></span> neben den Oberflächenelementen, um detaillierte Hinweise zu deren Funktionsweise anzuzeigen.
