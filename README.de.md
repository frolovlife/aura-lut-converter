# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> <b>Deutsch</b> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Stapelkonverter für 3D/1D-LUTs, visueller LUT-Viewer und Generator für Hald-CLUT-Referenzbilder (Identity).**

Eine kostenlose, eigenständige Webanwendung für Fotografen, Videografen, Retuscheure, Coloristen und Streamer. Läuft vollständig im Browser — ohne Datei-Uploads auf einen Server, ohne Registrierung und ohne externe Abhängigkeiten.

## Funktionen

* **Stapelkonvertierung & Referenzgenerierung.** Konvertieren Sie Dutzende LUTs zwischen `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (Profil), `.ICC`, `.COSTYLEPACK` und `OBS CLUT` mit tetraedrischer 3D-Interpolation und verpacken Sie die Ergebnisse in ein strukturiertes ZIP-Archiv. Erstellen Sie verlustfreie 16-Bit-Vorlagen für **Hald CLUT** (Levels 4–16) und **OBS CLUT**, um eigene LUTs von Grund auf zu entwickeln.
* **Presets & Stile aus Fotoeditoren — bereit für jedes Schnittprogramm.** Wandeln Sie Farbkorrekturen aus Lightroom, Camera Raw, Capture One, Photoshop oder Affinity Photo in universelle 3D-LUTs für DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio und Kamera-Monitore um — oder erstellen Sie umgekehrt `.XMP`-Farbprofile und `.COSTYLEPACK`-Stile aus vorhandenen LUTs.
* **Vollwertiger Viewer für LUT-Sammlungen.** Laden Sie einen ganzen Ordner oder ein Archiv mit Dutzenden Tabellen in die Warteschlange und blättern Sie mit den Pfeiltasten auf dem großen visuellen Monitor durch. Vergleichen Sie Vorher / Nachher, prüfen Sie Farben auf 9 Kalibrierungstafeln oder eigenen Fotos, passen Sie die LUT-Intensität (`0–100%`) an und speichern Sie Vergleichs-Schnappschüsse.
* **Intelligenter Schutz vor fehlerhaften LUTs.** Der Konverter prüft jede Datei automatisch auf leere (Identity-)Tabellen, Rauschen und Filmkorn, Schärfungsartefakte, Kurvenbrüche sowie räumliche Effekte wie Vignettierung.
* **Volle Privatsphäre & sofortige Geschwindigkeit.** Alle Dateien werden lokal im Arbeitsspeicher Ihres Browsers dekodiert und verarbeitet. Ihre Quelldateien, kommerziellen Presets und Testfotos verlassen niemals Ihren Computer.
* **Flexible Einstellungen & 20 Oberflächensprachen.** Unterstützung der Farbräume **sRGB** und **Display P3**, optionales Speichern von Einstellungen und hochgeladenen Fotos im Browser sowie integrierte Hilfe mit Schritt-für-Schritt-Anleitungen.

## Formatunterstützung

* **Alle offenen, aktuellen 3D-LUT- und 1D-LUT-Formate.** Der Konverter liest und konvertiert gängige textbasierte und binäre 3D- und 1D-Tabellenformate (einschließlich `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` und verschiedener 1D-Formate).
* **`.XMP`-Dateien.** Unterstützt den Import und Export kreativer Farbprofile für Adobe Lightroom und Camera Raw mit eingebetteter 3D-Tabelle. Standard-Entwicklungspresets mit Regler-Einstellungen (Belichtung, Gradationskurven, Farbregler) werden **nicht direkt unterstützt**. Um ein solches Preset in eine LUT umzuwandeln, wenden Sie es auf eine **Hald CLUT**-Referenzdatei an und laden Sie das resultierende Bild in den Konverter (eine ausführliche Anleitung finden Sie direkt in der Anwendung).

## Anwendung starten

Es wird dringend empfohlen, die Anwendung online über **GitHub Pages** unter **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** zu starten (setzen Sie ein Lesezeichen im Browser), damit Sie stets die neueste Version mit allen Updates und Funktionen nutzen.

Für den lokalen Start (Update-Prüfungen funktionieren dabei nicht) sind weder ein Build-Schritt noch Paketinstallationen erforderlich — starten Sie einfach einen beliebigen statischen HTTP-Server im Stammverzeichnis der Anwendung:

#### Option 1: Python 3
Im Terminal aus dem Stammverzeichnis der Anwendung:

```bash
python -m http.server 8080
```

#### Option 2: Node.js
Im Terminal aus dem Stammverzeichnis der Anwendung (keine Installation nötig — `npx` startet automatisch einen lokalen Server):

```bash
npx serve -l 8080 .
```

Öffnen Sie anschließend `http://localhost:8080` in einem modernen Browser (`Chrome`, `Edge`, `Firefox`, `Safari`). Für Ordner-Drag-and-Drop und maximale Canvas-Leistung werden Chromium-basierte Browser empfohlen.

> [!WARNING]
> Das direkte Öffnen der `index.html` von der Festplatte (`file:///`) funktioniert aufgrund von Browser-Sicherheitsbeschränkungen für ES-Module (`type="module"`) nicht.

## Tastenkombinationen

Bewegen Sie den Mauszeiger über **„Tastenkombinationen“** in der Kopfzeile der Anwendung, um die vollständige Übersicht für Ihr Betriebssystem (Windows/Linux oder macOS) anzuzeigen. Wichtigste Tasten:

| Taste | Aktion |
| :--- | :--- |
| `↑` / `↓` | Vorherige / nächste LUT in der Warteschlange |
| `Delete` / `Backspace` | Ausgewählte Dateien aus der Warteschlange entfernen |
| `Ctrl/Cmd + A` | Alle Dateien in der Warteschlange auswählen |
| `Ctrl/Cmd + Enter` | Konvertierung starten |
| `←` / `→` | Vorherige / nächste Testtafel oder Foto |
| `1` / `2` / `3` | Monitormodi: Geteilte Ansicht / Nur LUT / Original |
| `0` | Visuellen Monitor ein- / ausschalten |
| `Ctrl/Cmd + S` | Schnappschuss speichern |
| `Ctrl/Cmd + Shift + S` | Schnappschuss in anderem Format speichern |
| `H` oder `?` | Integrierte Hilfe öffnen |
| `Esc` | Geöffnetes Fenster oder Menü schließen |

## Projektstruktur

```text
┌── index.html                  # Interface-Layout
├── assets/                     # Stile, Logos und lokale Schriftarten
├── js/
│   ├── app.js                  # Initialisierung und Modulkoordination
│   ├── core/                   # Kernkomponenten
│   ├── codecs/                 # Format-Parser und -Generatoren
│   └── ui/                     # UI-Komponenten und modale Fenster
├── locales/                    # Übersetzungswörterbücher (20 Sprachen)
└── docs/                       # Integrierte Hilfe und Versionsverlauf
```

---

> [!NOTE]
> Die ursprüngliche Benutzeroberfläche und Dokumentation wurden auf Russisch verfasst. Übersetzungen in andere Sprachen wurden mit Hilfe von KI erstellt. Wenn Sie eine Ungenauigkeit bemerken oder einen Fehler melden möchten, öffnen Sie bitte ein **Issue** oder einen **Pull Request** auf GitHub auf Englisch oder Russisch.

Wenn Ihnen dieses Projekt hilfreich ist, hilft ein Stern auf GitHub anderen, es zu finden ⭐

Veröffentlicht unter der freien Lizenz **Mozilla Public License 2.0 (MPL-2.0)**. Weitere Informationen finden Sie in der Datei [LICENSE](LICENSE).

---

<p align="center">
  Verleihe deinem Leben Farbe!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Aura LUT Converter öffnen →</a></strong>
</p>

---

*Dieses Projekt ist nicht mit Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio usw. verbunden, assoziiert, autorisiert, unterstützt oder in irgendeiner Weise offiziell verknüpft. Alle Produkt-, Firmennamen und Logos sind Marken™ oder eingetragene® Marken ihrer jeweiligen Eigentümer.*
