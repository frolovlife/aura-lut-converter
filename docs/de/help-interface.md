# Überblick über Benutzeroberfläche und Module

Das Fenster von **Aura LUT Converter** ist in eine obere Leiste mit dem Hauptmenü und drei Arbeitsmodule unterteilt, die den gesamten Workflow abdecken: von der Erstellung einer Hald-CLUT-Vorlage bis zur Stapelkonvertierung und visuellen Prüfung.

## 1. Hauptmenü

* **Farbraum (`sRGB` / `Display P3`)** — Umschalter für das Farbprofil des Vorschaubereichs.
* **Tastenkürzel** — Spickzettel für Tastenkombinationen.
* **Hilfe** — Schritt-für-Schritt-Anleitungen, Spickzettel für Bildbearbeitungsprogramme, Formatreferenz und FAQ.
* **Über das Programm** — Funktionen des Programms, vollständige Feature-Liste und Versionsinformationen.
* **Sprache** — Sprachumschalter für Oberfläche und Dokumentation.

## 2. Identity Hald CLUT Generator

Das Modul oben links erzeugt eine neutrale Referenztabelle ohne Farbkorrektur (verlustfreies 16-Bit-PNG) zum Erfassen von Farbanpassungen aus beliebigen Editoren:

* **Level 4–16** — generiert eine quadratische Hald CLUT mit einem 3D-Gitteräquivalent von **16³** bis **256³**.
* **OBS CLUT (64³)** — erstellt eine Hald CLUT mit Kachelstruktur für OBS Studio und XSplit.

## 3. Stapel-LUT-Konverter

Das Hauptmodul in der linken Spalte zum Dekodieren, Prüfen und Umrechnen von Dateien mittels Tetraeder-Interpolation:

* **Eingabe-Hald-Filter** — filtert Raster-Hald-CLUTs unerwünschter Abmessungen vor der Konvertierung heraus (`Auto` ermöglicht die Konvertierung aller unterstützten Größen).
* **Ausgabe-LUT-Format** — LUT-Format für den Export. Mehrere Optionen können gleichzeitig ausgewählt werden.
* **Ausgabe-Gittergröße** — legt die Dichte des Ziel-3D-Würfels fest (`Auto` behält die Quellgröße bei, `.VLT` ist auf **17³**, `OBS CLUT` auf **64³** festgelegt).
* **Warteschlange importierter Dateien** — unterstützt Drag & Drop, Mehrfachauswahl und Entfernen von Dateien aus der Warteschlange. Hebt aussortierte Dateien hervor und warnt vor möglichen Problemen.

## 4. LUT-Vorschau

Interaktives Modul in der rechten Spalte zur sofortigen Prüfung der ausgewählten LUT:

* **Vorschaufenster** — bietet drei Modi: mit Trennlinie (Standard), mit LUT und ohne LUT.
* **LUT-Intensität (0%–100%)** — regelt stufenlos die Stärke der angewendeten LUT. Ein Doppelklick auf die Beschriftung oder Prozentangabe setzt den Regler auf 100% zurück.
* **Ansichtssteuerung** — Schaltfläche zum Ein- und Ausschalten der Vorschau sowie Modusumschalter.
* **Testtafeln und Fotos** — integrierte Kalibrierungstafeln und Ihre hochgeladenen Fotos.

<br>

> [!NOTE]
> Bewegen Sie den Mauszeiger über die Symbole <span data-icon="info"></span> und <span data-icon="help"></span> neben den Bedienelementen, um detaillierte Hinweise zu ihrer Funktion anzuzeigen.
