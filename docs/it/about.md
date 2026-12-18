<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** è&nbsp;un’applicazione per&nbsp;lavorare con&nbsp;le&nbsp;tabelle di&nbsp;ricerca colore (LUT) utilizzate nel&nbsp;color grading di&nbsp;fotografie, video e&nbsp;materiale cinematografico. È&nbsp;pensata per&nbsp;fotografi, videomaker, ritoccatori, montatori, colorist, streamer e&nbsp;creatori di&nbsp;contenuti.

Questa web app autonoma può generare carte Identity Hald CLUT per&nbsp;creare le&nbsp;tue LUT personalizzate e&nbsp;convertire in&nbsp;batch i&nbsp;file LUT da&nbsp;un&nbsp;formato all’altro con&nbsp;elevata precisione grazie all’interpolazione 3D&nbsp;tetraedrica. Un&nbsp;visualizzatore interattivo Prima / Dopo integrato ti&nbsp;aiuta a&nbsp;scegliere la&nbsp;LUT giusta per&nbsp;ogni progetto.

**Aura LUT Converter** funziona completamente in&nbsp;locale nel&nbsp;tuo browser, senza caricare file su&nbsp;alcun server e&nbsp;senza dipendenze esterne.

## Funzionalità principali

* **Preset di&nbsp;Lightroom e&nbsp;Photoshop&nbsp;— in&nbsp;qualsiasi editor video.** Trasforma i&nbsp;tuoi preset colore preferiti in&nbsp;3D&nbsp;LUT universali per&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e&nbsp;monitor on-camera.
* **Privacy totale e&nbsp;velocità istantanea.** Tutti i&nbsp;file vengono elaborati direttamente nel&nbsp;tuo browser. Sorgenti, preset commerciali e&nbsp;fotogrammi di&nbsp;prova non lasciano mai il&nbsp;tuo computer.
* **Ispezione Prima / Dopo dal&nbsp;vivo sulle tue foto e&nbsp;carte di&nbsp;controllo.** Valuta il&nbsp;comportamento di&nbsp;una LUT in&nbsp;tempo reale con&nbsp;il&nbsp;cursore a&nbsp;scorrimento: controlla incarnati, fluidità delle sfumature e&nbsp;clipping di&nbsp;ombre e&nbsp;alte luci su&nbsp;carte diagnostiche o&nbsp;sulle tue fotografie.
* **Protezione intelligente contro le&nbsp;LUT difettose.** Il&nbsp;convertitore ti&nbsp;avvisa automaticamente se&nbsp;nella LUT sono finiti per&nbsp;errore vignettatura, grana della pellicola o&nbsp;nitidezza, oppure se&nbsp;la&nbsp;tabella è&nbsp;vuota (identità).
* **Conversione in&nbsp;batch.** Trascina decine di&nbsp;file contemporaneamente, convertili in&nbsp;più formati allo stesso tempo e&nbsp;scarica un&nbsp;archivio ZIP ordinato e&nbsp;strutturato.
* **Flusso di&nbsp;lavoro completo da&nbsp;tastiera.** Scorri rapidamente le&nbsp;LUT caricate, cambia carte di&nbsp;controllo e&nbsp;foto, attiva o&nbsp;disattiva l’anteprima ed&nbsp;elimina i&nbsp;file superflui dalla coda tramite scorciatoie da&nbsp;tastiera.

## Elenco completo delle funzionalità

* **Generazione di&nbsp;carte di&nbsp;riferimento (Identity Hald CLUT):**
  * Carte PNG **Hald CLUT** a&nbsp;16&nbsp;bit senza perdita per&nbsp;**Level&nbsp;4–16**.
  * Carta di&nbsp;riferimento **OBS CLUT** a&nbsp;16&nbsp;bit (layout a&nbsp;mosaico 8×8) per&nbsp;OBS Studio e&nbsp;XSplit.
* **Importazione e&nbsp;decodifica dei formati:**
  * Carte raster **Hald CLUT** e&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;bit, RGB/RGBA) e&nbsp;**TIFF** (8/16&nbsp;bit, RGB/RGBA, non compresso o&nbsp;compresso con&nbsp;**LZW** e&nbsp;**ZIP/Deflate** in&nbsp;ordine di&nbsp;byte IBM e&nbsp;Macintosh).
  * 3D&nbsp;LUT testuali: **.CUBE** (qualsiasi dimensione cubica della griglia e&nbsp;intervallo di&nbsp;segnale/ingresso personalizzato), **.3DL** (rilevamento automatico della profondità a&nbsp;8/10/12/16&nbsp;bit e&nbsp;supporto della tabella shaper) e&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * 1D&nbsp;LUT testuali: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** con&nbsp;espansione automatica delle curve in&nbsp;un&nbsp;cubo 3D&nbsp;65³.
* **Controllo qualità e&nbsp;diagnostica:**
  * Verifica di&nbsp;intestazioni, profondità di&nbsp;bit, modello colore (esclusione di&nbsp;CMYK e&nbsp;scala di&nbsp;grigi), proporzioni quadrate e&nbsp;risoluzioni supportate.
  * Analisi automatica del&nbsp;cubo 3D&nbsp;per&nbsp;rilevare tabelle vuote (identità), rumore/grana, nitidezza/microcontrasto e&nbsp;disuniformità spaziali (vignettatura, sfumature, maschere).
* **Conversione in&nbsp;batch e&nbsp;impacchettamento:**
  * Caricamento multiplo tramite trascinamento (Drag&nbsp;&amp;&nbsp;Drop) o&nbsp;selettore file con&nbsp;filtraggio automatico dei duplicati.
  * Filtraggio per&nbsp;livello Hald di&nbsp;ingresso e&nbsp;esclusione automatica delle operazioni superflue (conversione di&nbsp;un&nbsp;file esattamente nello stesso formato e&nbsp;dimensione di&nbsp;griglia).
  * Interpolazione 3D&nbsp;tetraedrica dei nodi (quando le&nbsp;griglie di&nbsp;ingresso e&nbsp;di&nbsp;uscita differiscono) per&nbsp;la&nbsp;massima precisione cromatica.
  * Creazione di&nbsp;un&nbsp;unico archivio ZIP organizzato automaticamente in&nbsp;sottocartelle quando si&nbsp;selezionano più formati di&nbsp;uscita.
* **Esportazione:**
  * **.CUBE**&nbsp;— standard industriale con&nbsp;precisione a&nbsp;virgola mobile a&nbsp;32&nbsp;bit.
  * **.3DL**&nbsp;— formato a&nbsp;12&nbsp;bit (0–4095) con&nbsp;tabella shaper a&nbsp;10&nbsp;bit (0–1023).
  * **.VLT**&nbsp;— formato a&nbsp;12&nbsp;bit per&nbsp;fotocamere Panasonic VariCam e&nbsp;Lumix (griglia fissa 17³ e&nbsp;normalizzazione automatica dei nomi file nello standard 8.3).
  * **OBS CLUT**&nbsp;— PNG raster a&nbsp;16&nbsp;bit senza perdita (512×512&nbsp;px, griglia 64³ in&nbsp;layout a&nbsp;mosaico 8×8).
* **Anteprima interattiva e&nbsp;controlli:**
  * Selezione dello spazio colore di&nbsp;anteprima (**sRGB**&nbsp;/ **Display P3**) con&nbsp;rilevamento automatico del&nbsp;supporto del&nbsp;monitor.
  * Cursore di&nbsp;confronto Prima / Dopo in&nbsp;tempo reale e&nbsp;cambio rapido delle modalità (Vista divisa, Solo LUT, Solo originale).
  * 8&nbsp;carte diagnostiche procedurali con&nbsp;descrizioni integrate e&nbsp;caricamento fino a&nbsp;10&nbsp;foto personalizzate con&nbsp;rilevamento dei duplicati.
  * Localizzazione completa dell’interfaccia e&nbsp;della documentazione integrata con&nbsp;cambio immediato.
  * Navigazione da&nbsp;tastiera: scorrimento delle LUT in&nbsp;coda, rimozione dei file, avvio della conversione, cambio delle carte di&nbsp;controllo e&nbsp;delle foto, controllo delle modalità di&nbsp;visualizzazione.

## Dimensioni della griglia supportate

* **Carte e&nbsp;tabelle di&nbsp;ingresso:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **3D&nbsp;LUT** testuali di&nbsp;qualsiasi dimensione cubica e&nbsp;**1D&nbsp;LUT** (256–4.096+ punti espansi automaticamente in&nbsp;65³).
* **Tabelle di&nbsp;uscita:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** e&nbsp;**Come l’origine (1:1)**. Consulta la&nbsp;[Guida ai&nbsp;formati e&nbsp;alle dimensioni delle griglie LUT](help-formats.md) per&nbsp;le&nbsp;specifiche dettagliate e&nbsp;i&nbsp;consigli sulla scelta della griglia.

## Cronologia delle versioni

Puoi leggere il registro completo delle modifiche nella pagina [Cronologia delle versioni](changelog.md).

## Informazioni sull’autore

**Aura LUT Converter** è&nbsp;stato creato da&nbsp;**Alexey Frolov**, fotografo, ritoccatore e&nbsp;content creator russo. Il&nbsp;progetto è&nbsp;nato dalla mancanza di&nbsp;uno strumento allo stesso tempo leggero, veloce e&nbsp;affidabile per&nbsp;convertire e&nbsp;controllare le&nbsp;LUT&nbsp;— persino tra i&nbsp;software commerciali.

Il repository del&nbsp;progetto è&nbsp;disponibile su&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> L’interfaccia e&nbsp;la&nbsp;documentazione originali sono state scritte in&nbsp;russo. Le&nbsp;traduzioni nelle altre lingue sono state realizzate con&nbsp;l’aiuto dell’IA. Se&nbsp;noti un’inesattezza o&nbsp;vuoi segnalare un&nbsp;bug, apri una&nbsp;**Issue** o&nbsp;una&nbsp;**Pull Request** su&nbsp;GitHub in&nbsp;inglese o&nbsp;in&nbsp;russo.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
