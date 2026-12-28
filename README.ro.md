# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> <b>Română</b> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Convertor în lot pentru LUT-uri 3D/1D, vizualizator vizual de LUT-uri și generator de referințe (identity) Hald CLUT.**

O aplicație web gratuită și independentă pentru fotografi, videografi, retușori, coloriști și streameri. Rulează complet în browser — fără încărcarea fișierelor pe un server, fără înregistrare și fără dependențe externe.

## Funcționalități

* **Conversie în lot și generare de referințe.** Convertiți zeci de LUT-uri între formatele `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profil), `.ICC`, `.COSTYLEPACK` și `OBS CLUT` folosind interpolarea 3D tetraedrică și împachetați rezultatele într-o arhivă ZIP structurată. Generați șabloane **Hald CLUT** (Levels 4–16) și **OBS CLUT** pe 16 biți fără pierderi pentru a crea propriile tabele de la zero.
* **Preseturi și stiluri din editoare foto — gata pentru orice editor video.** Transformați gradarea de culoare din Lightroom, Camera Raw, Capture One, Photoshop sau Affinity Photo în LUT-uri 3D universale pentru DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio și monitoare de cameră — sau invers, creați profiluri de culoare `.XMP` și stiluri `.COSTYLEPACK` din LUT-uri existente.
* **Vizualizator complet de colecții LUT.** Încărcați în coadă un întreg dosar sau o arhivă cu zeci de tabele și parcurgeți-le cu tastele săgeți pe monitorul vizual mare. Comparați înainte / după, evaluați culorile pe 9 grile de calibrare sau pe propriile fotografii, reglați intensitatea LUT (`0–100%`) și salvați capturi comparative.
* **Protecție inteligentă împotriva LUT-urilor defecte.** Convertorul verifică automat fiecare fișier pentru tabele goale (identity), zgomot și granulație, artefacte de claritate, discontinuități ale curbelor și efecte spațiale precum vignetarea.
* **Confidențialitate totală și viteză instantanee.** Toate fișierele sunt decodificate și procesate local în memoria browserului dvs. Fișierele sursă, preseturile comerciale și fotografiile de test nu părăsesc niciodată computerul.
* **Setări flexibile și 20 de limbi de interfață.** Suport pentru spațiile de culoare **sRGB** și **Display P3**, salvarea opțională a setărilor și a fotografiilor încărcate în browser, precum și documentație integrată cu ghiduri pas cu pas.

## Suport pentru formate

* **Toate formatele deschise și actuale 3D LUT și 1D LUT.** Convertorul citește și convertește formatele text și binare uzuale de tabele 3D și 1D (inclusiv `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` și diverse formate 1D).
* **Fișiere `.XMP`.** Suportă importul și exportul profilurilor creative pentru Adobe Lightroom și Camera Raw care conțin un tabel 3D încorporat. Preseturile standard de developare cu reglaje prin cursoare (expunere, curbe de ton, cursoare de culoare) **nu sunt suportate** direct. Pentru a converti un astfel de preset într-un LUT, aplicați-l pe o imagine de referință **Hald CLUT** și încărcați rezultatul în convertor (instrucțiuni detaliate sunt disponibile în aplicație).

## Rularea aplicației

Se recomandă insistent rularea aplicației online prin **GitHub Pages** la **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (adăugați-o la favoritele browserului) pentru a utiliza întotdeauna cea mai recentă versiune cu toate actualizările și funcțiile noi.

Pentru rularea locală (verificarea actualizărilor nu va funcționa) nu este necesară compilarea sau instalarea de dependențe — porniți pur și simplu orice server HTTP static din folderul rădăcină al aplicației:

#### Opțiunea 1: Python 3
În terminal, din folderul rădăcină al aplicației:

```bash
python -m http.server 8080
```

#### Opțiunea 2: Node.js
În terminal, din folderul rădăcină al aplicației (nu necesită instalare — `npx` va porni automat un server local):

```bash
npx serve -l 8080 .
```

După pornire, deschideți `http://localhost:8080` într-un browser modern (`Chrome`, `Edge`, `Firefox`, `Safari`). Browserele bazate pe Chromium sunt recomandate pentru tragerea folderelor și performanță maximă Canvas.

> [!WARNING]
> Deschiderea directă a fișierului `index.html` de pe disc (`file:///`) nu va funcționa din cauza restricțiilor de securitate ale browserelor pentru modulele ES (`type="module"`).

## Scurtături de tastatură

Treceți cursorul peste **«Scurtături de tastatură»** în antetul aplicației pentru a vedea lista completă pentru sistemul dvs. de operare (Windows/Linux sau macOS). Taste esențiale:

| Tastă | Acțiune |
| :--- | :--- |
| `↑` / `↓` | LUT-ul anterior / următor din coadă |
| `Delete` / `Backspace` | Elimină fișierele selectate din coadă |
| `Ctrl/Cmd + A` | Selectează toate fișierele din coadă |
| `Ctrl/Cmd + Enter` | Pornește conversia |
| `←` / `→` | Grila de test sau fotografia anterioară / următoare |
| `1` / `2` / `3` | Moduri monitor: Vizualizare divizată / Doar LUT / Original |
| `0` | Activează / dezactivează monitorul vizual |
| `Ctrl/Cmd + S` | Salvează captura |
| `Ctrl/Cmd + Shift + S` | Salvează captura în alt format |
| `H` sau `?` | Deschide ajutorul integrat |
| `Esc` | Închide fereastra sau meniul deschis |

## Structura proiectului

```text
┌── index.html                  # Structura interfeței
├── assets/                     # Stiluri, sigle și fonturi locale
├── js/
│   ├── app.js                  # Inițializare și coordonarea modulelor
│   ├── core/                   # Componente de bază
│   ├── codecs/                 # Analizoare și generatoare de formate
│   └── ui/                     # Componente UI și ferestre modale
├── locales/                    # Dicționare de traducere (20 de limbi)
└── docs/                       # Ajutor integrat și istoricul versiunilor
```

---

> [!NOTE]
> Interfața și documentația originale au fost scrise în limba rusă. Traducerile în alte limbi au fost realizate cu ajutorul AI. Dacă observați o inexactitate sau doriți să raportați o eroare, deschideți un **Issue** sau un **Pull Request** pe GitHub în engleză sau rusă.

Dacă acest proiect vă este util, acordarea unei stele pe GitHub îi ajută și pe alții să îl descopere ⭐

Distribuit sub licența liberă **Mozilla Public License 2.0 (MPL-2.0)**. Consultați fișierul [LICENSE](LICENSE) pentru detalii.

---

<p align="center">
  Dă culoare vieții tale!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Deschide Aura LUT Converter →</a></strong>
</p>

---

*Acest proiect nu este afiliat, asociat, autorizat, aprobat sau în vreun fel conectat oficial cu Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio etc. Toate numele de produse, companii și siglele sunt mărci comerciale™ sau mărci înregistrate® ale proprietarilor respectivi.*
