# Programmeinstellungen

Ausführliche Anleitung zu allen Bereichen des Menüs **Einstellungen**, zur Wahl des Vorschau-Farbraums (**sRGB** / **Display P3**) sowie zu erweiterten Optionen für den Dynamik- und Signalbereich bei der LUT-Konvertierung.

## 1. Parameter speichern

Dieser Bereich steuert, welche Einstellungen und Arbeitsdaten **Aura LUT Converter** im lokalen Speicher Ihres Browsers zwischen den Sitzungen merkt:

* **Gittergröße (im Generator)** — merkt sich das gewählte **Hald CLUT**-Level (Level 4–16 oder OBS CLUT) im Referenzgenerator.
* **Ausgabe-LUT-Format** — speichert die ausgewählten Exportformate (**.CUBE**, **.3DL**, **.XMP** usw.).
* **Ausgabe-Gittergröße** — merkt sich die gewählte Dichte des Zielwürfels (17³–65³ oder „1:1“).
* **Ansichtsstatus** — merkt sich, ob der visuelle Monitor ein- oder ausgeschaltet ist, sowie den gewählten Darstellungsmodus („Geteilte Ansicht“, „Nur LUT“ oder „Original“).
* **Hochgeladene Fotos** — speichert Ihre hinzugefügten eigenen Fotos (bis zu 15 Aufnahmen) in der Browser-Datenbank, damit Sie sie nicht bei jedem Programmstart erneut laden müssen.
* **Aktive Tafeln & Fotos** — speichert den Zustand aller Einzel- und Hauptschalter in der Galerie für Kalibrierungstafeln und eigene Fotos.
* **Aktuelle Testtafel oder Foto** — merkt sich die konkrete Tafel oder Aufnahme, die beim Schließen des Tabs im visuellen Monitor geöffnet war.

> [!NOTE]
> Alle gespeicherten Einstellungen und Fotos verbleiben ausschließlich lokal in Ihrem Browser und werden niemals ins Internet übertragen. Im Inkognito-Modus (privates Fenster) löscht der Browser diese Daten sofort nach dem Schließen des Fensters.

## 2. Optionen

Allgemeine Einstellungen für die Darstellung der Oberfläche, die Farbwiedergabe des visuellen Monitors und das Speichern von Vergleichs-Schnappschüssen:

* **Hald CLUT-Generator anzeigen** — blendet das Modul des Referenzgenerators im linken Bereich ein oder aus. Praktisch zum Deaktivieren, wenn Sie nur mit fertigen LUTs arbeiten und mehr Platz für die Datei-Warteschlange wünschen.
* **Display P3 statt sRGB** — schaltet den Farbraum des visuellen Monitors vom Standard-**sRGB** auf den erweiterten **Display P3** um (nur aktiv, wenn Ihr Bildschirm und Browser den großen Farbraum P3 unterstützen).
* **Schnappschuss als PNG statt JPG** — legt das Standardformat für Schnappschüsse fest (für die Schaltfläche unter dem visuellen Monitor und <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Standardmäßig werden Schnappschüsse als kompakte **JPG**-Dateien gespeichert. Ist die Option aktiv, wird verlustfreies **PNG** zum Hauptformat, während <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> immer im jeweils anderen Format speichert.
* **JPG-Qualität** — Komprimierungsstufe beim Speichern von Vergleichs-Schnappschüssen im **JPG**-Format (Standard: 92 — optimaler Kompromiss zwischen Bildqualität und Dateigröße).

### sRGB oder Display P3: Warum Display P3 nicht unnötig aktiviert werden sollte

Auf den ersten Blick wirkt **Display P3** immer besser, sofern der Monitor es unterstützt. In der Praxis trifft das jedoch nicht zu — für die meisten Arbeitsabläufe ist Standard-**sRGB** die richtige Wahl:

1. **Die überwiegende Mehrheit der LUTs ist für Rec.709 / sRGB erstellt.** Klassische kreative LUTs für Video, Streaming, soziale Netzwerke und Web-Veröffentlichungen sind auf den Farbraum **sRGB** (und das eng verwandte **Rec.709**) ausgelegt. Werden ihre Koordinaten zwangsweise in das größere **Display P3**-Dreieck gestreckt, wirken gesättigte Rot-, Grün- und Orangetöne künstlich überzeichnet und neonartig — Zuschauer auf normalen Bildschirmen sehen ein völlig anderes Bild als Sie.
2. **Integrierte Kalibrierungstafeln und die meisten Fotos besitzen ein sRGB-Profil.** Wird ein gewöhnliches sRGB-Bild im Modus **Display P3** angezeigt, bläht sich die Farbsättigung auf dem Bildschirm optisch auf, sodass Sie die tatsächliche Wirkung der geprüften LUT nicht zuverlässig beurteilen können.
3. **Wann Display P3 tatsächlich sinnvoll ist:** Aktivieren Sie diesen Modus nur dann, wenn Sie gezielt LUTs für einen Wide-Gamut-Workflow prüfen (z. B. Grading in **Display P3** / **DCI-P3** für Apple-Geräte oder Kinoprojektion) und entsprechende Wide-Gamut-Testbilder verwenden.

## 3. Erweiterte Einstellungen

Die Parameter in diesem Block richten sich an erfahrene Anwender, die mit komplexen logarithmischen (Log-), HDR- oder nicht standardisierten Transformationstabellen arbeiten. Standardmäßig sind alle drei Schalter deaktiviert — dies ist für die meisten Aufgaben der optimale und vorhersehbarste Modus.

### Erweiterten Bereich beibehalten

Die meisten Standard-3D-LUTs arbeiten im normierten Signalbereich von 0.0 (reines Schwarz) bis 1.0 (Spitzenweiß). Einige Tabellen in den Formaten **.CUBE** und **.CSP** nutzen jedoch einen erweiterten Eingangs- und Ausgangsbereich (DOMAIN_MIN / DOMAIN_MAX), der über 0.0–1.0 hinausgeht (z. B. von -0.1 bis 1.5 für Reserven in Tiefen und Lichtern bei Log- oder HDR-Material).

* **Wenn deaktiviert (Standard):** Die Ausgabe-LUT wird auf den Standardbereich 0.0–1.0 gebracht, was volle Kompatibilität mit allen Video-Editoren, Kameras, Kamera-Monitoren und Formaten gewährleistet, die keine abweichenden Signalgrenzen unterstützen (wie **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** und **OBS CLUT**).
* **Wenn aktiviert:** Beim Export in Gleitkommaformate (**.CUBE** und **.CSP**) behält der Konverter die ursprünglichen erweiterten Grenzen DOMAIN_MIN / DOMAIN_MAX sowie Werte außerhalb von 0.0–1.0 bei, ohne Reserven in Lichtern und Tiefen abzuschneiden.

> [!WARNING]
> Aktivieren Sie das Beibehalten des erweiterten Bereichs nur, wenn Sie sicher sind, dass Ihr Schnittprogramm oder Ihre Pipeline DOMAIN_MIN / DOMAIN_MAX sowie negative und superweiße Werte korrekt auswertet. Manche Programme und Player ignorieren abweichende Domain-Header oder erzeugen Kontrast- und Farbverschiebungen.

### Weiches Knie an den Bereichsgrenzen

Wenn eine Quell-LUT Werte außerhalb des Standardbereichs 0.0–1.0 enthält, Sie sie aber in den Standardbereich konvertieren (weil **Erweiterten Bereich beibehalten** deaktiviert ist oder das Zielformat nur 0.0–1.0 unterstützt), stellt sich die Frage, wie Spitzenwerte außerhalb von 0.0–1.0 behandelt werden sollen:

* **Wenn deaktiviert (Harter Beschnitt / Hard Clip, Standard):** Alle Werte unter 0.0 und über 1.0 werden strikt an den Bereichsgrenzen abgeschnitten. Innerhalb des eigentlichen Arbeitsbereichs 0.0–1.0 bleibt die Kurvenmathematik zu 100% unverändert.
* **Wenn aktiviert (Weiches Knie / Soft Knee):** Nahe der unteren und oberen Bereichsgrenze wird eine sanfte Kompressionsabrundung (Roll-off) angewendet, die überschreitende Spitzen weich in 0.0–1.0 einfügt — ohne harte Abrisse oder Stufen in tiefen Schatten und hellen Lichtern.

> [!TIP]
> Wenn Sie eine kreative Log-to-Rec.709-LUT mit sehr hellen Spitzlichtern in eine gewöhnliche **.CUBE** oder **.VLT** für die Kamera konvertieren und eine harte Abrisskante in den Lichtern bemerken, aktivieren Sie **Weiches Knie an den Bereichsgrenzen**. Für technische und Mess-LUTs sollten Sie diesen Schalter deaktiviert lassen, damit die Linearität an den Bereichsrändern unangetastet bleibt.

### 1D Pre-LUT aus .CSP ausschließen

Das CineSpace-Format (**.CSP**) kann innerhalb einer Datei nicht nur den eigentlichen 3D-Würfel speichern, sondern auch vorgeschaltete eindimensionale Kurven (1D Pre-LUT), die *vor* dem Eintritt in die 3D-Tabelle auf das Signal angewendet werden (oft genutzt für Log-zu-Linear- oder Gamma-Umwandlungen).

* **Wenn deaktiviert (Standard):** Beim Import von **.CSP** berücksichtigt der Konverter die vorgeschalteten 1D-Kurven und backt sie sauber zusammen mit dem 3D-Hauptwürfel ein, sodass die resultierende LUT exakt dasselbe Bild wie in CineSpace liefert.
* **Wenn aktiviert:** Vorgeschaltete 1D-Kurven werden beim Import von **.CSP** ignoriert und es wird nur der reine 3D-Würfel extrahiert. Das ist hilfreich, wenn die Eingangs-1D-Pre-LUT in **.CSP** eine Farbraumtransformation (z. B. Log-to-Lin) ausführt, die Sie bereits über einen eigenen Node oder das Color Management in Ihrem Editor erledigen.

## 4. Debugging

Servicebereich in der rechten Spalte des Einstellungsmenüs zur Diagnose von Import-Parsern und Dateierstellung:

* **Import-Parser protokollieren** — zeichnet detaillierte technische Informationen zur Erkennung von Headern, Gittergröße, Bittiefe und Qualitätsprüfung geladener Dateien in einem internen Protokoll auf.
* **Export & Erstellung protokollieren** — erfasst Interpolationsschritte, Bereichstransformationen, Dateipaketierung und die Erstellung des Zielarchivs.
* **Protokoll speichern (.log)** — lädt das gesammelte Debug-Textprotokoll auf Ihren Datenträger herunter. Nützlich bei der Fehlersuche mit ungewöhnlichen Dateien oder beim Erstellen eines Fehlerberichts (Issue) auf GitHub.
