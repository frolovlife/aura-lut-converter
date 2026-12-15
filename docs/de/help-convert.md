# Stapelkonvertierung fertiger LUTs

Mit&nbsp;**Aura LUT Converter** lassen sich Dutzende oder&nbsp;sogar Hunderte von&nbsp;Farbtabellen in&nbsp;einem Durchgang von&nbsp;einem Format in&nbsp;ein anderes umwandeln und&nbsp;ihre Rasterdichte hochpräzise anpassen.

## Unterstützte Eingabedateien

* **Rastertabellen:** **Hald CLUT** (Level&nbsp;4–16) und&nbsp;**OBS CLUT** in&nbsp;den Formaten **PNG** und&nbsp;**TIFF** (8&nbsp;oder&nbsp;16&nbsp;Bit).
* **Textbasierte 3D-LUTs:** **.CUBE**, **.3DL** und&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) beliebiger kubischer Größe.
* **Textbasierte 1D-LUTs:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (werden automatisch in&nbsp;einen vollständigen 65³-3D-Würfel erweitert).

## So führen Sie&nbsp;eine Stapelkonvertierung durch

1. **Dateien zur&nbsp;Warteschlange hinzufügen.**
   Ziehen Sie&nbsp;die gewünschten Dateien (oder&nbsp;den gesamten Inhalt eines Ordners) in&nbsp;den Listenbereich des&nbsp;**Stapelkonverters** oder&nbsp;klicken Sie&nbsp;auf&nbsp;**«Dateien hinzufügen»**. Doppelte Dateien werden automatisch herausgefiltert.
2. **Optional: Eingabe-Hald-Bilder filtern.**
   Wenn Sie&nbsp;einen Ordner mit&nbsp;gemischten Dateien geladen haben und&nbsp;nur Tabellen eines bestimmten Levels konvertieren möchten (z.&nbsp;B. nur **Level&nbsp;8**), wählen Sie&nbsp;die gewünschte Größe unter **«Eingabe-Hald-Filter»**. Fertige **.CUBE**-, **.3DL**- und&nbsp;**.VLT**-Dateien bleiben davon unberührt.
3. **Ein oder&nbsp;mehrere Ausgabeformate wählen.**
   Aktivieren Sie&nbsp;im&nbsp;Menü **«Ausgabe-LUT-Format»** die gewünschten Formate:
   * **.CUBE**&nbsp;— universeller Standard für&nbsp;Schnitt und&nbsp;Color Grading.
   * **.3DL**&nbsp;— für&nbsp;klassische Grading-Systeme und&nbsp;bestimmte LUT-Boxen.
   * **.VLT**&nbsp;— für&nbsp;Panasonic-VariCam- und&nbsp;-Lumix-Kameras (festes 17³-Raster und&nbsp;Dateinamen bis&nbsp;8&nbsp;Zeichen).
   * **OBS CLUT**&nbsp;— fertige Datei `*_OBS.png` für&nbsp;den Filter «LUT anwenden» in&nbsp;OBS Studio.
4. **Ausgabe-Rastergröße festlegen.**
   Wählen Sie&nbsp;für&nbsp;die meisten Aufgaben **33×33×33**. Wenn die ursprüngliche Würfeldichte unverändert bleiben soll, wählen Sie&nbsp;**Wie Quelle (1:1)**.
5. **Konvertierung starten.**
   Klicken Sie&nbsp;auf&nbsp;**«Konvertieren &amp;&nbsp;speichern»** (oder drücken Sie&nbsp;<kbd>Enter</kbd>). Wird eine einzelne Datei in&nbsp;ein Format konvertiert, wird sie&nbsp;direkt heruntergeladen; bei&nbsp;mehreren Dateien oder&nbsp;Formaten erstellt das Programm ein übersichtliches **ZIP-Archiv** (mit&nbsp;Unterordnern bei&nbsp;mehreren Ausgabeformaten).

> [!NOTE]
> **Qualitätsprüfung &amp;&nbsp;Überspringen redundanter Vorgänge:** Beim Laden wird jede LUT automatisch auf&nbsp;Defekte geprüft (leere Tabelle, Rauschen, Schärfung, Vignettierung)&nbsp;— bei&nbsp;Problemen erscheint eine Warnung in&nbsp;der Liste. Zudem überspringt das Programm automatisch überflüssige Konvertierungen, wenn die Quelldatei bereits das gewählte Format und&nbsp;die gewählte Rastergröße besitzt.
