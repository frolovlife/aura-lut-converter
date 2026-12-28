<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** è un convertitore batch di LUT 3D/1D, un visualizzatore visivo di raccolte LUT e un generatore di riferimenti (identity) Hald CLUT. Il programma è pensato per fotografi, videomaker, fotoritoccatori, montatori video, colorist, streamer e content creator.

L’applicazione funziona interamente in locale nel browser — senza caricamento di file su server, senza registrazione e senza librerie esterne. Tutti i calcoli vengono eseguiti direttamente sul tuo dispositivo tramite interpolazione 3D tetraedrica ad alta precisione.


## Funzionalità

* **Conversione batch e generazione di riferimenti.** Converti decine di LUT tra i formati **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP** (profilo), **.ICC**, **.COSTYLEPACK** e **OBS CLUT**, impacchettando i risultati in un archivio ZIP strutturato. Genera modelli **Hald CLUT** (Levels 4–16) e **OBS CLUT** a 16 bit senza perdita per creare le tue tabelle da zero.
* **Preset e stili degli editor fotografici — pronti per qualsiasi editor video.** Trasforma il color grading di Lightroom, Camera Raw, Capture One, Photoshop o Affinity Photo in LUT 3D universali per DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e monitor on-camera — o viceversa, crea profili colore **.XMP** e stili **.COSTYLEPACK** da LUT esistenti.
* **Visualizzatore visivo completo di LUT.** Carica un’intera cartella o un archivio con decine di tabelle nella coda e scorrile con i tasti freccia sull’ampio monitor visivo. Confronta prima / dopo, valuta i colori su 9 tabelle di calibrazione o sulle tue foto, regola l’intensità della LUT (0–100%) e salva istantanee di confronto.
* **Protezione intelligente contro le LUT difettose.** Il convertitore controlla automaticamente ogni file per rilevare tabelle vuote (identity), rumore e grana, artefatti di nitidezza, discontinuità delle curve ed effetti spaziali come la vignettatura.
* **Privacy totale e velocità istantanea.** I tuoi file sorgente, preset commerciali e foto di prova non lasciano mai il tuo computer. Supporta gli spazi colore **sRGB** e **Display P3**, oltre al salvataggio opzionale delle impostazioni e delle foto caricate nel browser.
* **Comodo controllo da tastiera e 20 lingue.** Localizzazione completa dell’interfaccia e della documentazione con cambio istantaneo, più scorciatoie da tastiera rapide per lavorare senza clic superflui.

Per le specifiche tecniche dettagliate, la descrizione dei formati e i consigli sulla densità della griglia, consulta [Specifiche tecniche e riferimento formati](help-specs.md).

## Cronologia delle versioni

Puoi leggere il registro completo delle modifiche nella pagina [Cronologia delle versioni](changelog.md).

## Informazioni sull’autore

**Aura LUT Converter** è&nbsp;stato creato da&nbsp;**Alexey Frolov**, fotografo, ritoccatore e&nbsp;content creator russo. Il&nbsp;progetto è&nbsp;nato dalla mancanza di&nbsp;uno strumento allo stesso tempo leggero, veloce e&nbsp;affidabile per&nbsp;convertire e&nbsp;controllare le&nbsp;LUT&nbsp;— persino tra i&nbsp;software commerciali.

Il repository del&nbsp;progetto è&nbsp;disponibile su&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> L’interfaccia e&nbsp;la&nbsp;documentazione originali sono state scritte in&nbsp;russo. Le&nbsp;traduzioni nelle altre lingue sono state realizzate con&nbsp;l’aiuto dell’IA. Se&nbsp;noti un’inesattezza o&nbsp;vuoi segnalare un&nbsp;bug, apri una&nbsp;**Issue** o&nbsp;una&nbsp;**Pull Request** su&nbsp;GitHub in&nbsp;inglese o&nbsp;in&nbsp;russo.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*Questo progetto non è affiliato, associato, autorizzato, approvato né in alcun modo ufficialmente collegato ad Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, ecc. Tutti i nomi di prodotti, aziende e loghi sono marchi™ o marchi registrati® dei rispettivi proprietari.*
