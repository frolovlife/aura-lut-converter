# Eigene LUT von&nbsp;Grund auf erstellen

Mit&nbsp;**Aura LUT Converter** können Sie&nbsp;die Farbkorrektur aus&nbsp;einem Fotoeditor oder&nbsp;Grafikprogramm in&nbsp;eine universelle 3D-LUT-Datei umwandeln&nbsp;— selbst wenn das Programm selbst keinen LUT-Export beherrscht. Voraussetzung ist&nbsp;lediglich, dass der Editor verlustfreie 16-Bit-Bilder im&nbsp;Farbraum sRGB unterstützt (z.&nbsp;B. Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP usw.).

## So funktioniert es

Das Prinzip von&nbsp;**Hald CLUT** ist&nbsp;einfach: Das Programm erzeugt ein quadratisches Referenzbild, das Millionen von&nbsp;Farbstützpunkten enthält. Sie&nbsp;wenden Ihre Farbkorrektur im&nbsp;Editor darauf an, und&nbsp;**Aura LUT Converter** liest aus, wie sich jede Farbe verändert hat, und&nbsp;speichert diese Transformation als 3D-LUT.

## Schritt-für-Schritt-Anleitung

1. **Referenz-Hald-CLUT generieren.**
   Wählen Sie&nbsp;im&nbsp;Modul **Identity Hald CLUT Generator** die gewünschte Genauigkeitsstufe und&nbsp;klicken Sie&nbsp;auf&nbsp;**«PNG generieren &amp;&nbsp;speichern»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— der optimale Standard für&nbsp;die meisten Foto- und&nbsp;Videoaufgaben.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— erhöhte Präzision für&nbsp;feine Verläufe und&nbsp;Filmmaterial (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— spezielle Kachel-Referenztafel, wenn Sie&nbsp;eine LUT für&nbsp;OBS Studio oder&nbsp;XSplit erstellen.
2. **Farbkorrektur auf&nbsp;die Referenztafel anwenden.**
   Öffnen Sie&nbsp;das heruntergeladene PNG in&nbsp;Ihrem Editor und&nbsp;wenden Sie&nbsp;die gewünschten Farb- und&nbsp;Kontrastanpassungen an.
   * Verwenden Sie&nbsp;nur globale Werkzeuge (Gradationskurven, Farbbalance, HSL, Sättigung, Kalibrierung).
   * Deaktivieren Sie&nbsp;unbedingt Vignettierung, Filmkorn, Schärfung, Rauschreduzierung und&nbsp;lokale Masken.
   * Ausführliche Anleitungen: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) und&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Gefärbte Datei verlustfrei speichern.**
   Exportieren Sie&nbsp;das Bild zwingend als **PNG (16&nbsp;Bit)** oder&nbsp;**TIFF (16&nbsp;Bit, unkomprimiert oder&nbsp;LZW&nbsp;/ ZIP)** im&nbsp;Farbraum **sRGB**, ohne die Bildauflösung zu&nbsp;verändern.
4. **Datei in&nbsp;das gewünschte LUT-Format konvertieren.**
   Ziehen Sie&nbsp;das gespeicherte PNG/TIFF in&nbsp;den **Stapelkonverter**, wählen Sie&nbsp;das Ausgabeformat (z.&nbsp;B. **.CUBE**) und&nbsp;die Rastergröße (**33×33×33** für&nbsp;die meisten Programme und&nbsp;Kameras) und&nbsp;klicken Sie&nbsp;auf&nbsp;**«Konvertieren &amp;&nbsp;speichern»**.

> [!TIP]
> Klicken Sie&nbsp;unmittelbar nach dem Laden der gefärbten Hald CLUT in&nbsp;die Warteschlange auf&nbsp;den Eintrag, um das Ergebnis in&nbsp;der **LUT-Vorschau** auf&nbsp;Testtafeln oder&nbsp;eigenen Fotos vor&nbsp;dem Speichern zu&nbsp;prüfen.
