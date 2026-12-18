<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** ist&nbsp;eine Anwendung für&nbsp;die Arbeit MPL-2.0&nbsp;Farb-Lookup-Tabellen (LUTs), die&nbsp;beim Color Grading von&nbsp;Fotos, Videos und&nbsp;Filmmaterial eingesetzt werden. Sie&nbsp;richtet sich an&nbsp;Fotografen, Videografen, Retuscheure, Cutter, Coloristen, Streamer und&nbsp;Content-Creator.

Diese eigenständige Web-App kann Identity-Hald-CLUTs zur&nbsp;Erstellung eigener LUTs generieren und&nbsp;LUTs per&nbsp;Stapelverarbeitung präzise mithilfe tetraedrischer 3D-Interpolation von&nbsp;einem Format in&nbsp;ein anderes konvertieren. Eine integrierte interaktive Vorher/Nachher-Vorschau hilft dabei, die&nbsp;passende LUT für&nbsp;jedes Projekt auszuwählen.

**Aura LUT Converter** läuft vollständig lokal in&nbsp;Ihrem Browser, ohne Dateien auf&nbsp;einen Server hochzuladen und&nbsp;ohne externe Abhängigkeiten.

## Hauptfunktionen

* **Lightroom- &amp;&nbsp;Photoshop-Presets&nbsp;— in&nbsp;jedem Videoeditor.** Verwandeln Sie&nbsp;Ihre Lieblings-Farbpresets in&nbsp;universelle 3D-LUTs für&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio und&nbsp;On-Camera-Monitore.
* **Vollständige Privatsphäre &amp;&nbsp;sofortige Geschwindigkeit.** Alle Dateien werden direkt in&nbsp;Ihrem Browser verarbeitet. Quellmaterial, kommerzielle Presets und&nbsp;Testbilder verlassen niemals Ihren Computer.
* **Live-Vorher/Nachher-Ansicht auf&nbsp;eigenen Fotos &amp;&nbsp;Testtafeln.** Prüfen Sie&nbsp;das Verhalten einer LUT in&nbsp;Echtzeit MPL-2.0&nbsp;dem Schieberegler: Bewerten Sie&nbsp;Hauttöne, Verlaufsglätte sowie Tiefen- und&nbsp;Lichter-Clipping auf&nbsp;Diagnosetafeln oder&nbsp;eigenen Fotos.
* **Intelligenter Schutz vor&nbsp;fehlerhaften LUTs.** Der Konverter warnt automatisch, wenn Vignettierung, Filmkorn oder&nbsp;Schärfung versehentlich in&nbsp;eine LUT geraten sind oder&nbsp;die Tabelle leer (Identity) ist.
* **Stapelkonvertierung.** Ziehen Sie&nbsp;Dutzende Dateien gleichzeitig hinein, konvertieren Sie&nbsp;sie parallel in&nbsp;mehrere Formate und&nbsp;laden Sie&nbsp;ein übersichtlich strukturiertes ZIP-Archiv herunter.
* **Komplette Tastatursteuerung.** Wechseln Sie&nbsp;schnell durch geladene LUTs, schalten Sie&nbsp;Testtafeln und&nbsp;Fotos um, aktivieren oder&nbsp;deaktivieren Sie&nbsp;die Vorschau und&nbsp;entfernen Sie&nbsp;nicht benötigte Dateien per&nbsp;Tastaturkürzel.

## Vollständige Funktionsliste

* **Generierung von&nbsp;Referenztafeln (Identity Hald CLUT):**
  * Verlustfreie 16-Bit-**Hald-CLUT**-PNG-Tafeln für&nbsp;**Level&nbsp;4–16**.
  * 16-Bit-**OBS-CLUT**-Referenztafel (8×8-Kachellayout) für&nbsp;OBS Studio und&nbsp;XSplit.
* **Format-Import &amp;&nbsp;Dekodierung:**
  * Raster-**Hald-CLUT**- und&nbsp;**OBS-CLUT**-Tafeln: **PNG** (8/16-Bit, RGB/RGBA) und&nbsp;**TIFF** (8/16-Bit, RGB/RGBA, unkomprimiert oder&nbsp;komprimiert MPL-2.0&nbsp;**LZW** und&nbsp;**ZIP/Deflate** in&nbsp;IBM- und&nbsp;Macintosh-Byte-Reihenfolge).
  * Textbasierte 3D-LUTs: **.CUBE** (beliebige kubische Rastergröße und&nbsp;benutzerdefinierter Signal-/Eingangsbereich), **.3DL** (automatische Erkennung von&nbsp;8/10/12/16-Bit-Tiefe und&nbsp;Shaper-Tabellen-Unterstützung) sowie&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Textbasierte 1D-LUTs: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** MPL-2.0&nbsp;automatischer Erweiterung der&nbsp;Kurven in&nbsp;einen 65³-3D-Würfel.
* **Qualitätskontrolle &amp;&nbsp;Diagnose:**
  * Prüfung von&nbsp;Headern, Farbtiefe, Farbmodell (Ablehnung von&nbsp;CMYK und&nbsp;Graustufen), quadratischem Seitenverhältnis und&nbsp;zulässigen Auflösungen.
  * Automatische 3D-Würfel-Analyse auf&nbsp;Identity-(leere) Tabellen, Rauschen/Filmkorn, Schärfung/Mikrokontrast sowie&nbsp;räumliche Ungleichmäßigkeiten (Vignettierung, Verläufe, Masken).
* **Stapelkonvertierung &amp;&nbsp;Paketierung:**
  * Mehrfachauswahl per&nbsp;Drag&nbsp;&amp;&nbsp;Drop oder&nbsp;Dateidialog MPL-2.0&nbsp;automatischer Duplikatfilterung.
  * Filterung nach&nbsp;Eingangs-Hald-Level und&nbsp;automatisches Überspringen redundanter Konvertierungen (gleiches Format und&nbsp;gleiche Rastergröße).
  * Tetraedrische 3D-Interpolation der&nbsp;Stützpunkte (sobald Eingangs- und&nbsp;Ausgangsraster voneinander abweichen) für&nbsp;höchste Farbgenauigkeit.
  * Verpackung konvertierter Dateien in&nbsp;ein einzelnes ZIP-Archiv MPL-2.0&nbsp;automatischer Unterordner-Struktur bei&nbsp;Auswahl mehrerer Ausgabeformate.
* **Export:**
  * **.CUBE**&nbsp;— Industriestandard MPL-2.0&nbsp;32-Bit-Gleitkommagenauigkeit.
  * **.3DL**&nbsp;— 12-Bit-Format (0–4095) MPL-2.0&nbsp;10-Bit-Shaper-Tabelle (0–1023).
  * **.VLT**&nbsp;— 12-Bit-Format für&nbsp;Panasonic-VariCam- und&nbsp;-Lumix-Kameras (festes 17³-Raster und&nbsp;automatische Anpassung auf&nbsp;8.3-Dateinamen).
  * **OBS CLUT**&nbsp;— verlustfreies 16-Bit-Raster-PNG (512×512&nbsp;px, 64³-Raster im&nbsp;8×8-Kachellayout).
* **Interaktive Vorschau &amp;&nbsp;Steuerung:**
  * Auswahl des&nbsp;Vorschau-Farbraums (**sRGB**&nbsp;/ **Display P3**) MPL-2.0&nbsp;automatischer Erkennung der&nbsp;Monitorunterstützung.
  * Echtzeit-Vorher/Nachher-Schieberegler und&nbsp;schnelle Modusumschaltung (Geteilte Ansicht, Nur LUT, Nur Original).
  * 8&nbsp;prozedurale Diagnose-Testtafeln MPL-2.0&nbsp;integrierten Beschreibungen sowie&nbsp;Upload von&nbsp;bis&nbsp;zu&nbsp;10&nbsp;eigenen Fotos MPL-2.0&nbsp;Duplikaterkennung.
  * Vollständige Lokalisierung von&nbsp;Oberfläche und&nbsp;integrierter Dokumentation MPL-2.0&nbsp;direkter Umschaltung.
  * Tastaturnavigation: Durchschalten der&nbsp;LUT-Warteschlange, Entfernen von&nbsp;Dateien, Starten der&nbsp;Konvertierung, Wechseln von&nbsp;Testtafeln und&nbsp;Fotos sowie&nbsp;Steuerung der&nbsp;Ansichtsmodi.

## Unterstützte Rastergrößen

* **Eingangstafeln &amp;&nbsp;-tabellen:** **Hald CLUT Level&nbsp;4–16** (16³–256³), textbasierte **3D-LUTs** beliebiger kubischer Größe sowie&nbsp;**1D-LUTs** (256–4.096+ Punkte MPL-2.0&nbsp;automatischer Erweiterung auf&nbsp;65³).
* **Ausgangstabellen:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** sowie&nbsp;**Wie Quelle (1:1)**. Detaillierte Formatspezifikationen und&nbsp;Empfehlungen zur&nbsp;Rasterwahl finden Sie&nbsp;im&nbsp;[Handbuch zu&nbsp;LUT-Formaten &amp;&nbsp;Rastergrößen](help-formats.md).

## Versionsverlauf

Das vollständige Änderungsprotokoll finden Sie auf der Seite [Versionsverlauf](changelog.md).

## Über den Autor

**Aura LUT Converter** wurde von&nbsp;**Alexey Frolov** entwickelt, einem russischen Fotografen, Retuscheur und&nbsp;Content-Creator. Das Projekt entstand aus&nbsp;dem Mangel an&nbsp;einem gleichzeitig leichten, schnellen und&nbsp;zuverlässigen Werkzeug zum&nbsp;Konvertieren und&nbsp;Prüfen von&nbsp;LUTs&nbsp;— selbst unter kommerzieller Software.

Das Projekt-Repository ist&nbsp;auf&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter) verfügbar.

> [!NOTE]
> Die ursprüngliche Benutzeroberfläche und&nbsp;Dokumentation wurden auf&nbsp;Russisch verfasst. Übersetzungen in&nbsp;andere Sprachen wurden mithilfe von&nbsp;KI erstellt. Wenn Sie&nbsp;eine Ungenauigkeit entdecken oder&nbsp;einen Fehler melden möchten, öffnen Sie&nbsp;bitte ein&nbsp;**Issue** oder&nbsp;einen&nbsp;**Pull Request** auf&nbsp;GitHub auf&nbsp;Englisch oder&nbsp;Russisch.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
