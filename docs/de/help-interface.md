# Überblick über Benutzeroberfläche und Module

Das Fenster von **Aura LUT Converter** ist in eine obere Leiste mit dem Hauptmenü und drei Arbeitsmodule unterteilt, die den gesamten Workflow abdecken: von der Erstellung einer Identity-Hald-CLUT-Vorlage bis zur Stapelkonvertierung und visuellen Prüfung.

## 1. Hauptmenü

* **Farbraum (`sRGB` / `Display P3`)** — wechselt das Farbprofil des Vorschaubereichs (`Display P3` ist auf Monitoren und in Browsern mit großem Farbumfang aktiv).
* **Tastenkürzel** — öffnet einen Spickzettel mit Tastenkombinationen und Mausaktionen für Warteschlange, Vorschau und Dokumentationsfenster.
* **Hilfe** — Schritt-für-Schritt-Anleitungen, Spickzettel für Bildbearbeitungsprogramme, Formatreferenz und FAQ.
* **Über das Programm** — Funktionen des Programms, vollständige Feature-Liste und Versionsinformationen.
* **Sprache** — sofortiges Umschalten der Oberfläche und gesamten Dokumentation zwischen 20 Sprachen.

## 2. Identity Hald CLUT Generator

Das Modul oben links erzeugt eine neutrale Referenztabelle ohne Farbkorrektur (verlustfreies 16-Bit-PNG) zum Erfassen von Farbanpassungen aus beliebigen Editoren:

* **Level 4–16** — generiert eine quadratische Hald CLUT mit einem 3D-Gitteräquivalent von **16³** bis **256³** (optimale Balance aus Geschwindigkeit und Präzision: **Level 8**, **64³**).
* **OBS CLUT (64³)** — erstellt eine quadratische **512×512 px** Tabelle mit Kachelstruktur für den Filter **LUT anwenden** in OBS Studio.

## 3. Stapel-LUT-Konverter

Das Hauptmodul in der linken Spalte zum Dekodieren, Prüfen und Umrechnen von Dateien mittels Tetraeder-Interpolation:

* **Eingabegrößen-Filter** — filtert Raster-Hald-CLUTs unerwünschter Abmessungen vor der Konvertierung heraus (`Auto` ermöglicht die Konvertierung aller unterstützten Größen).
* **Ausgabeformate** — Mehrfachauswahl von `.CUBE`, `.3DL`, `.VLT` und `OBS CLUT`. Bei Auswahl mehrerer Formate werden diese im ZIP-Archiv in separate Ordner sortiert.
* **Ausgabe-Gittergröße** — legt die Dichte des Ziel-3D-Würfels fest (`Auto` behält die Quellgröße bei; `.VLT` ist auf **17³**, `OBS CLUT` auf **64³** festgelegt).
* **Dateiwarteschlange** — unterstützt Drag & Drop, Mehrfachauswahl und Entfernen von Dateien (alle Tastatur- und Mauskürzel stehen im Spickzettel im Hauptmenü).
* **Diagnose und Bereinigung** — hebt ungültige Dateien hervor und warnt vor möglichen Problemen (leere LUT ohne Änderungen, Bereichsbeschneidung, abrupte Farbsprünge). Die Schaltfläche **Ungültige entfernen** bereinigt fehlerhafte Dateien mit einem Klick.

## 4. LUT-Vorschau

Interaktives Modul in der rechten Spalte zur sofortigen Prüfung der ausgewählten LUT:

* **Vergleichsfenster** — durch Ziehen der Trennlinie lassen sich Originalbild (links) und LUT-Ergebnis (rechts) vergleichen.
* **LUT-Intensität (0%–100%)** — regelt stufenlos die Stärke der angewendeten LUT. Ein Doppelklick auf die Beschriftung oder Prozentangabe setzt den Regler auf **100%** zurück.
* **Testtafeln und eigene Fotos** — 8 integrierte Kalibrierungstafeln (Kino-Mix, Hauttöne, 24-Felder-Tafel, Verläufe, Clipping, Zonensystem, Vektorskop und Farbraum) sowie Laden eigener Bilder.
* **Ansichtssteuerung** — die Augenschaltfläche schaltet die Vorschau ein und aus, und der Modusumschalter neben der Liste wechselt schnell zwischen **Geteilt**, **Mit LUT** und **Ohne LUT**.
