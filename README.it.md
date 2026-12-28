# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> <b>Italiano</b> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Convertitore batch di LUT 3D/1D, visualizzatore visivo di LUT e generatore di riferimenti (identity) Hald CLUT.**

Un’applicazione web gratuita e autonoma per fotografi, videomaker, fotoritoccatori, colorist e streamer. Funziona interamente nel browser — nessun caricamento di file su server, nessuna registrazione e zero dipendenze esterne.

## Funzionalità

* **Conversione batch e generazione di riferimenti.** Converti decine di LUT tra i formati `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profilo), `.ICC`, `.COSTYLEPACK` e `OBS CLUT` con interpolazione 3D tetraedrica e impacchetta i risultati in un archivio ZIP strutturato. Genera modelli **Hald CLUT** (Levels 4–16) e **OBS CLUT** a 16 bit senza perdita per creare le tue tabelle da zero.
* **Preset e stili degli editor fotografici — pronti per qualsiasi software di montaggio.** Trasforma il color grading di Lightroom, Camera Raw, Capture One, Photoshop o Affinity Photo in LUT 3D universali per DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e monitor on-camera — o viceversa, crea profili colore `.XMP` e stili `.COSTYLEPACK` da LUT esistenti.
* **Visualizzatore completo di raccolte LUT.** Carica un’intera cartella o un archivio con decine di tabelle nella coda e scorrile con i tasti freccia sull’ampio monitor visivo. Confronta prima / dopo, valuta i colori su 9 tabelle di calibrazione o sulle tue foto, regola l’intensità della LUT (`0–100%`) e salva istantanee di confronto.
* **Protezione intelligente contro le LUT difettose.** Il convertitore controlla automaticamente ogni file per rilevare tabelle vuote (identity), rumore e grana, artefatti di nitidezza, discontinuità delle curve ed effetti spaziali come la vignettatura.
* **Privacy totale e velocità istantanea.** Tutti i file vengono decodificati ed elaborati localmente nella memoria del browser. I tuoi file sorgente, preset commerciali e foto di prova non lasciano mai il tuo computer.
* **Impostazioni flessibili e 20 lingue dell’interfaccia.** Supporto per gli spazi colore **sRGB** e **Display P3**, salvataggio opzionale delle impostazioni e delle foto caricate nel browser e guida integrata con tutorial passo dopo passo.

## Formati supportati

* **Tutti i formati aperti e attuali di LUT 3D e 1D.** Il convertitore legge e converte i comuni formati testuali e binari di tabelle 3D e 1D (inclusi `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` e vari formati 1D).
* **File `.XMP`.** Supporta l’importazione e l’esportazione di profili creativi per Adobe Lightroom e Camera Raw contenenti una tabella 3D incorporata. I normali preset di sviluppo con regolazioni tramite cursori (esposizione, curve di viraggio, cursori colore) **non sono supportati** direttamente. Per convertire un preset di questo tipo in una LUT, applicalo a un’immagine **Hald CLUT** di riferimento e carica il risultato nel convertitore (istruzioni dettagliate sono disponibili nell’app).

## Avvio dell’applicazione

Si consiglia vivamente di avviare l’applicazione online tramite **GitHub Pages** all’indirizzo **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (aggiungila ai preferiti del browser) per utilizzare sempre l’ultima versione con tutti gli aggiornamenti e le novità.

Per l’avvio locale (il controllo degli aggiornamenti non funzionerà) non sono necessari processi di build né installazione di dipendenze — avvia semplicemente un qualsiasi server HTTP statico dalla cartella principale dell’applicazione:

#### Opzione 1: Python 3
Nel terminale dalla cartella principale dell’applicazione:

```bash
python -m http.server 8080
```

#### Opzione 2: Node.js
Nel terminale dalla cartella principale dell’applicazione (nessuna installazione richiesta — `npx` avvierà automaticamente un server locale):

```bash
npx serve -l 8080 .
```

Una volta avviato, apri `http://localhost:8080` in un browser moderno (`Chrome`, `Edge`, `Firefox`, `Safari`). Per il trascinamento delle cartelle e le massime prestazioni Canvas sono consigliati i browser basati su Chromium.

> [!WARNING]
> L’apertura diretta di `index.html` dal disco (`file:///`) non funzionerà a causa delle restrizioni di sicurezza dei browser sui moduli ES (`type="module"`).

## Scorciatoie da tastiera

Passa il cursore su **«Scorciatoie da tastiera»** nell’intestazione dell’applicazione per visualizzare la guida rapida completa per il tuo sistema operativo (Windows/Linux o macOS). Tasti principali:

| Tasto | Azione |
| :--- | :--- |
| `↑` / `↓` | LUT precedente / successiva nella coda |
| `Delete` / `Backspace` | Rimuovi i file selezionati dalla coda |
| `Ctrl/Cmd + A` | Seleziona tutti i file nella coda |
| `Ctrl/Cmd + Enter` | Avvia conversione |
| `←` / `→` | Tabella di prova o foto precedente / successiva |
| `1` / `2` / `3` | Modalità monitor: Vista divisa / Solo LUT / Originale |
| `0` | Attiva / disattiva monitor visivo |
| `Ctrl/Cmd + S` | Salva istantanea |
| `Ctrl/Cmd + Shift + S` | Salva istantanea in un altro formato |
| `H` o `?` | Apri guida integrata |
| `Esc` | Chiudi finestra o menu aperto |

## Struttura del progetto

```text
┌── index.html                  # Struttura dell’interfaccia
├── assets/                     # Stili, loghi e font locali
├── js/
│   ├── app.js                  # Inizializzazione e coordinamento dei moduli
│   ├── core/                   # Componenti principali
│   ├── codecs/                 # Parser e generatori di formati
│   └── ui/                     # Componenti UI e finestre modali
├── locales/                    # Dizionari di traduzione (20 lingue)
└── docs/                       # Guida integrata e cronologia versioni
```

---

> [!NOTE]
> L’interfaccia e la documentazione originali sono state scritte in russo. Le traduzioni nelle altre lingue sono state create con l’aiuto dell’IA. Se noti un’inesattezza o vuoi segnalare un bug, apri una **Issue** o una **Pull Request** su GitHub in inglese o russo.

Se questo progetto ti è utile, mettere una stella su GitHub aiuta altri a scoprirlo ⭐

Distribuito con licenza libera **Mozilla Public License 2.0 (MPL-2.0)**. Consulta il file [LICENSE](LICENSE) per i dettagli.

---

<p align="center">
  Dai colore alla tua vita!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Apri Aura LUT Converter →</a></strong>
</p>

---

*Questo progetto non è affiliato, associato, autorizzato, approvato né in alcun modo ufficialmente collegato ad Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, ecc. Tutti i nomi di prodotti, aziende e loghi sono marchi™ o marchi registrati® dei rispettivi proprietari.*
