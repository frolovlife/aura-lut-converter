# LUT aus Einstellungsebenen in&nbsp;Adobe Photoshop erstellen

Viele Spezialisten stellen ihre Farbkorrektur zur&nbsp;Beschleunigung von&nbsp;Foto- und&nbsp;Videoprojekten in&nbsp;Adobe Photoshop zusammen und&nbsp;exportieren das Ergebnis über die integrierte Funktion (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**) als **.CUBE**. Doch kurioserweise verträgt sich Photoshop schlecht mit&nbsp;seinen eigenen Werkzeugen: Der integrierte Export ignoriert häufig komplexe Mischmodi, verschachtelte Gruppen oder&nbsp;Ebenenduplikate, wodurch die LUT fehlerhaft oder&nbsp;komplett leer gespeichert wird.

> [!TIP]
> **Warum der Weg über Hald CLUT zuverlässiger ist als der integrierte Photoshop-Export:** Der integrierte Export versucht, nur einfache Einstellungsebenen über einer *Background*-Ebene mathematisch neu zu&nbsp;berechnen. Die Methode über **Hald CLUT** arbeitet anders: Photoshop rendert den gesamten Ebenenstapel inklusive aller Mischmodi und&nbsp;Deckkräfte in&nbsp;16-Bit-Farbtiefe direkt in&nbsp;die Pixel der&nbsp;Tafel, sodass die resultierende LUT den Farblook 1:1 abbildet.

## 1. Werden perfekt übertragen (bedenkenlos verwenden)

Alle Einstellungsebenen und&nbsp;Füllebenen, die&nbsp;Farbe und&nbsp;Helligkeit pixelweise ändern, werden verlustfrei in&nbsp;die Hald CLUT geschrieben:
* **Curves (Gradationskurven) und&nbsp;Levels (Tonwertkorrektur)**&nbsp;— Gesamtkurve sowie einzelne Farbkanäle (Red, Green, Blue).
* **Selective Color (Selektive Farbkorrektur)**&nbsp;— präzise Feinabstimmung einzelner Farbbereiche und&nbsp;neutraler Töne.
* **Color Balance (Farbbalance)**&nbsp;— getrennte Balance für&nbsp;Tiefen, Mitteltöne und&nbsp;Lichter.
* **Hue/Saturation (Farbton/Sättigung) und&nbsp;Vibrance (Dynamik)**&nbsp;— anders als in&nbsp;Lightroom wird *Vibrance* hier direkt in&nbsp;die Pixel gerendert und&nbsp;ohne Überraschungen übertragen.
* **Channel Mixer (Kanalmixer) und&nbsp;Black&nbsp;&amp;&nbsp;White (Schwarzweiß)**&nbsp;— Kanalmischung und&nbsp;Monochrom-Konvertierung.
* **Gradient Map (Verlaufsumsetzung), Photo Filter (Fotofilter), Color Lookup**&nbsp;— einschließlich der&nbsp;Kombination mehrerer fertiger LUTs zu&nbsp;einer neuen.
* **Solid Color (Farbfläche) und&nbsp;Ebenen mit&nbsp;Mischmodi**&nbsp;— Füll- und&nbsp;Tonungsebenen in&nbsp;Modi wie *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* mit&nbsp;beliebiger Deckkraft (*Opacity* und&nbsp;*Fill*).

## 2. Vor dem Export unbedingt deaktivieren

Wie in&nbsp;jeder 3D-LUT führen räumliche Effekte, die&nbsp;von&nbsp;Pixelkoordinaten oder&nbsp;Nachbarpixeln abhängen, auf&nbsp;der Tafel zu&nbsp;Artefakten:
* **Ebenenmasken (Layer Masks)**&nbsp;— Verlaufs-, Radial- oder&nbsp;Pinselmasken auf&nbsp;Einstellungsebenen (entfernen oder&nbsp;vorübergehend per&nbsp;<kbd>Shift</kbd>&nbsp;+ Klick auf&nbsp;die Maskenminiatur deaktivieren).
* **Smartfilter, Weichzeichner, Schärfe und&nbsp;Rauschen**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* mit&nbsp;Struktur, Körnung oder&nbsp;Vignettierung.
* **Vignettierung und&nbsp;Lichtreflexe**&nbsp;— radiale Verläufe an&nbsp;den Bildrändern sowie Lichtüberstrahlungen.

## Schritt-für-Schritt-Anleitung für&nbsp;Hald CLUT

1. Generieren Sie&nbsp;in&nbsp;**Aura LUT Converter** eine Referenztafel (**Identity Hald CLUT**&nbsp;— für&nbsp;die meisten Aufgaben ist&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px** optimal).
2. Öffnen Sie&nbsp;das generierte PNG in&nbsp;**Adobe Photoshop** und&nbsp;stellen Sie&nbsp;sicher, dass das Dokument im&nbsp;**16-Bit**-Modus und&nbsp;im&nbsp;Profil sRGB arbeitet:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (Häkchen bei&nbsp;**16&nbsp;Bits/Channel** muss gesetzt sein).
   * Farbprofil des&nbsp;Dokuments&nbsp;— **sRGB IEC61966-2.1**.
3. Ziehen Sie&nbsp;Ihren Ordner oder&nbsp;Ihre Gruppe mit&nbsp;Einstellungsebenen aus&nbsp;dem Arbeitsprojekt über die Ebene mit&nbsp;der Hald CLUT (oder wenden Sie&nbsp;**Camera Raw Filter** auf&nbsp;eine Kopie der&nbsp;Hald-Ebene an, nachdem Sie&nbsp;*Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* und&nbsp;*Grain* deaktiviert haben).
4. Vergewissern Sie&nbsp;sich, dass keine Masken oder&nbsp;räumlichen Effekte aktiv sind und&nbsp;das Bild weder beschnitten noch skaliert wurde (Leinwandgröße bleibt exakt 512×512&nbsp;px).
5. Speichern Sie&nbsp;das Ergebnis verlustfrei über **File&nbsp;→ Save a&nbsp;Copy** (oder **File&nbsp;→ Export&nbsp;→ Export As**):
   * Format: **PNG (16&nbsp;Bit)** oder&nbsp;**TIFF (16&nbsp;Bit, unkomprimiert oder&nbsp;LZW&nbsp;/ ZIP)**.
   * Bei&nbsp;*Export As*: Entfernen Sie&nbsp;das Häkchen bei&nbsp;**Convert to&nbsp;sRGB**, falls das Profil bereits sRGB ist, und&nbsp;belassen Sie&nbsp;die Skalierung strikt bei&nbsp;**100&nbsp;%**.
6. Laden Sie&nbsp;die gespeicherte Datei in&nbsp;**Aura LUT Converter** und&nbsp;konvertieren Sie&nbsp;sie in&nbsp;**.CUBE** (empfohlen wird **33×33×33**) oder&nbsp;ein anderes gewünschtes Format.

> [!WARNING]
> **Verwenden Sie&nbsp;nicht Save for Web (Legacy):** Der veraltete Export *Save for Web* reduziert die Farbtiefe zwangsweise auf&nbsp;**8&nbsp;Bit**, wodurch in&nbsp;der fertigen LUT sichtbare Stufen auf&nbsp;sanften Verläufen entstehen können. Speichern Sie&nbsp;Hald CLUT immer über **File&nbsp;→ Save a&nbsp;Copy** als **16-Bit**-PNG oder&nbsp;-TIFF.
