# LUT-Konvertierung

Mit **Aura LUT Converter** können Sie Dutzende oder sogar Hunderte von Farbtabellen in einem einzigen Durchgang von einem Format in ein anderes konvertieren und ihre Gitterdichte mit hoher Präzision ändern.

## Unterstützte Dateien

* **Rastertabellen:** **Hald CLUT** (Level 4–16) und **OBS CLUT** in den Formaten **PNG** und **TIFF** (8 oder 16 Bit).
* **Text- und XML-3D-LUTs:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** sowie eingebettete 3D-LUTs aus **.XMP**-Profilen (Adobe Lightroom / Camera Raw).
* **Farbprofile & Stilpakete:** **.ICC** / **.ICM** und Capture One-Stilpakete **.COSTYLEPACK**.
* **Textbasierte 1D-LUTs:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (werden beim Export direkt in die gewählte Ausgabe-3D-Rastergröße bzw. im Modus **„Wie Quelle (1:1)“** in **65³** entfaltet).
* **Ordner & Archive:** ganze Ordner per Drag & Drop sowie **ZIP**-Archive mit automatischem Entpacken aller unterstützten Tabellen.

## So führen Sie die Konvertierung durch

1. **Dateien zur Warteschlange hinzufügen.**
   Ziehen Sie die gewünschten Dateien, einen ganzen Ordner oder ein **ZIP**-Archiv in den Importbereich des Moduls **Konverter** oder klicken Sie darauf, um Dateien manuell auszuwählen. Doppelte Dateien werden automatisch aussortiert.
2. **Ein oder mehrere Ausgabeformate auswählen.**
   Markieren Sie im Menü **Ausgabe-LUT-Format** die gewünschten Formate:
   * **.CUBE** — universeller Standard für Schnitt und Farbkorrektur.
   * **.3DL** — für klassische Grading-Systeme und professionelle LUT-Boxen.
   * **.CSP** — CineSpace-Format mit 32-Bit-Gleitkommagenauigkeit.
   * **.VLT** — für Panasonic VariCam- und Lumix-Kameras (festes 17³-Gitter und Dateinamen bis 8 Zeichen).
   * **.XMP** — Kreativprofil für Adobe Lightroom und Camera Raw.
   * **.ICC** — Gerätefarbprofil.
   * **.COSTYLEPACK** — fertiges Stilpaket für Capture One.
   * **OBS CLUT** — fertige Datei *_OBS.png für den Filter „LUT anwenden“ in OBS Studio.
3. **Ausgabe-Gittergröße festlegen.**
   Wählen Sie für die allermeisten Aufgaben **33×33×33**. Wenn Sie die ursprüngliche Würfeldichte unverändert beibehalten möchten, wählen Sie **Wie Quelle (1:1)**.
4. **Konvertierung starten.**
   Klicken Sie auf **„Konvertieren“** (oder drücken Sie <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Wird eine einzelne Datei in ein einzelnes Format konvertiert, bietet das Programm das direkte Speichern an; bei mehreren Dateien oder Formaten erstellt es ein strukturiertes **ZIP-Archiv** (mit Unterordnern bei Auswahl mehrerer Ausgabeformate).

> [!NOTE]
> **Qualitätsprüfung & Überspringen unnötiger Vorgänge:** Beim Laden wird jede LUT automatisch auf Fehler geprüft (leere Tabelle, Rauschen, Schärfung, Kurvenbrüche, Vignettierung) — bei Problemen erscheint eine Warnung in der Liste. Außerdem überspringt das Programm automatisch „leere“ Konvertierungen, wenn die Quelldatei bereits das gewählte Format und die gewählte Gittergröße besitzt.
