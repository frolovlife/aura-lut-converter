# LUTs in&nbsp;verschiedenen Programmen anwenden

Nachfolgend finden Sie&nbsp;Kurzanleitungen zum&nbsp;Einbinden fertiger LUTs in&nbsp;gängige Videoeditoren, Fotoeditoren, Streaming-Software und&nbsp;mobile Apps.

<details>
<summary>Adobe Premiere Pro</summary>

1. Öffnen Sie&nbsp;den Arbeitsbereich **Color** (Farbe) oder&nbsp;das Bedienfeld **Lumetri Color** (Lumetri-Farbe).
2. Für&nbsp;eine grundlegende technische Korrektur (z.&nbsp;B. Umwandlung von&nbsp;Log nach&nbsp;Rec.709) öffnen Sie&nbsp;den Bereich **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** und&nbsp;wählen Sie&nbsp;die Datei **.CUBE**.
3. Für&nbsp;einen kreativen Farblook öffnen Sie&nbsp;**Creative&nbsp;→ Look&nbsp;→ Browse...**, wählen Sie&nbsp;die Datei **.CUBE** und&nbsp;passen Sie&nbsp;bei&nbsp;Bedarf die Stärke über den Regler **Intensity** an.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Öffnen Sie&nbsp;die Projekteinstellungen (**File&nbsp;→ Project Settings** oder&nbsp;das Zahnradsymbol unten rechts) und&nbsp;wechseln Sie&nbsp;zum&nbsp;Bereich **Color Management**.
2. Klicken Sie&nbsp;im&nbsp;Abschnitt **Lookup Tables** auf&nbsp;**Open LUT Folder**, kopieren Sie&nbsp;Ihre Dateien **.CUBE** oder&nbsp;**.3DL** in&nbsp;den geöffneten Ordner, klicken Sie&nbsp;auf&nbsp;**Update Lists** und&nbsp;anschließend auf&nbsp;**Save**.
3. Wechseln Sie&nbsp;zur&nbsp;Seite **Color**, klicken Sie&nbsp;mit&nbsp;der rechten Maustaste auf&nbsp;die gewünschte Node, wählen Sie&nbsp;**LUT** und&nbsp;klicken Sie&nbsp;auf&nbsp;die hinzugefügte Datei (oder&nbsp;ziehen Sie&nbsp;die LUT direkt aus&nbsp;dem Panel **LUTs** oben links auf&nbsp;die Node).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Öffnen Sie&nbsp;das Bedienfeld **Adjustments** (Korrekturen) und&nbsp;erstellen Sie&nbsp;eine Einstellungsebene **Color Lookup**.
2. Klicken Sie&nbsp;im&nbsp;Bedienfeld **Properties** (Eigenschaften) auf&nbsp;das Dropdown-Menü **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...**.
3. Wählen Sie&nbsp;die Datei **.CUBE** oder&nbsp;**.3DL**. Die Stärke des&nbsp;Effekts lässt sich stufenlos über die Deckkraft der&nbsp;Ebene (*Opacity*) regeln.
</details>

<details>
<summary>Affinity Photo</summary>

1. Klicken Sie&nbsp;unten im&nbsp;Panel **Layers** (Ebenen) auf&nbsp;das Symbol **Adjustments** (Anpassungen) und&nbsp;wählen Sie&nbsp;**LUT**.
2. Klicken Sie&nbsp;im&nbsp;geöffneten Dialog auf&nbsp;**Load LUT...** und&nbsp;wählen Sie&nbsp;die Datei **.CUBE** oder&nbsp;**.3DL**.
3. Passen Sie&nbsp;bei&nbsp;Bedarf die Deckkraft (*Opacity*) oder&nbsp;den Mischmodus an.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Öffnen Sie&nbsp;die Effektübersicht (**Effects**, Tastenkürzel <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) und&nbsp;suchen Sie&nbsp;den Effekt **Custom LUT** in&nbsp;der Kategorie **Color**.
2. Ziehen Sie&nbsp;**Custom LUT** auf&nbsp;den gewünschten Clip oder&nbsp;eine Einstellungsebene in&nbsp;der Timeline.
3. Öffnen Sie&nbsp;rechts im&nbsp;Inspektor das Menü **LUT&nbsp;→ Choose Custom LUT...**, wählen Sie&nbsp;die Datei **.CUBE** und&nbsp;stellen Sie&nbsp;die Intensität über den Regler **Mix** ein.
</details>

<details>
<summary>OBS Studio</summary>

1. Klicken Sie&nbsp;im&nbsp;Bereich **Sources** (Quellen) mit&nbsp;der rechten Maustaste auf&nbsp;Ihre Kamera, Spielaufnahme oder&nbsp;Szene und&nbsp;wählen Sie&nbsp;**Filters** (Filter).
2. Klicken Sie&nbsp;unter **Effect Filters** (Effektfilter) auf&nbsp;**+** und&nbsp;fügen Sie&nbsp;den Filter **Apply LUT** (LUT anwenden) hinzu.
3. Klicken Sie&nbsp;auf&nbsp;**Browse** (Durchsuchen) und&nbsp;wählen Sie&nbsp;eine Datei **.CUBE** oder&nbsp;**OBS CLUT** (`*_OBS.png`), dann passen Sie&nbsp;die Stärke über den Regler **Amount** (Stärke) an.
</details>

<details>
<summary>Concat</summary>

Die Oberfläche von&nbsp;**Concat** ist&nbsp;auf&nbsp;allen Plattformen (Windows, macOS, Linux, Android, iOS) identisch aufgebaut:
1. Öffnen Sie&nbsp;Ihr Projekt, wählen Sie&nbsp;den gewünschten Videoclip in&nbsp;der Timeline aus&nbsp;und&nbsp;öffnen Sie&nbsp;das Panel **Adjust** (Anpassen) oder&nbsp;**Filters** (Filter).
2. Wechseln Sie&nbsp;zur&nbsp;Kategorie **LUT**, tippen Sie&nbsp;auf&nbsp;die Import-Schaltfläche (**+&nbsp;/ Import**) und&nbsp;wählen Sie&nbsp;die Datei **.CUBE**.
3. Regeln Sie&nbsp;die Stärke der&nbsp;LUT mit&nbsp;dem Schieberegler.

*Hinweis:* In&nbsp;einigen aktuellen mobilen Builds von&nbsp;Concat haben die&nbsp;Entwickler die&nbsp;Schaltfläche zum&nbsp;Importieren eigener LUTs während einer Engine-Aktualisierung vorübergehend ausgeblendet&nbsp;— sobald die&nbsp;Funktion zurückkehrt, funktioniert der&nbsp;Import auf&nbsp;dieselbe Weise.
</details>

<details>
<summary>Movavi</summary>

1. Wechseln Sie&nbsp;zum&nbsp;Tab **Filter** (Zauberstab-Symbol in&nbsp;der linken Leiste) und&nbsp;öffnen Sie&nbsp;die Kategorie **LUT**.
2. Klicken Sie&nbsp;auf&nbsp;**LUT hinzufügen** (oder auf&nbsp;das Symbol **+**) und&nbsp;wählen Sie&nbsp;die Datei **.CUBE** oder&nbsp;**.3DL** auf&nbsp;Ihrem Computer.
3. Ziehen Sie&nbsp;die hinzugefügte LUT auf&nbsp;den gewünschten Videoclip in&nbsp;der Timeline und&nbsp;passen Sie&nbsp;die Stärke über das Sternsymbol am&nbsp;Clip an.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Öffnen Sie&nbsp;oben links den Tab **Adjustment** (Anpassung) und&nbsp;wechseln Sie&nbsp;zum&nbsp;Bereich **LUT**.
2. Klicken Sie&nbsp;auf&nbsp;**Import** (Importieren) und&nbsp;laden Sie&nbsp;die Datei **.CUBE** oder&nbsp;**.3DL**.
3. Ziehen Sie&nbsp;die geladene LUT auf&nbsp;eine Spur über dem Video und&nbsp;stellen Sie&nbsp;die Stärke mit&nbsp;dem Regler **Strength** ein.
</details>

<details>
<summary>VN Video Editor</summary>

1. Wählen Sie&nbsp;das Video in&nbsp;der Timeline aus, tippen Sie&nbsp;unten auf&nbsp;**Filter** und&nbsp;anschließend links in&nbsp;der Filterliste auf&nbsp;**+** (Hinzufügen).
2. Tippen Sie&nbsp;auf&nbsp;**Import from File App** oder&nbsp;senden Sie&nbsp;die Datei **.CUBE** über das Systemmenü «Teilen» an&nbsp;VN.
3. Erstellen oder&nbsp;wählen Sie&nbsp;einen Preset-Ordner, wenden Sie&nbsp;die importierte LUT auf&nbsp;den Clip an&nbsp;und&nbsp;passen Sie&nbsp;die Intensität an.
</details>
