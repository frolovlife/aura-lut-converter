# Creare una LUT personalizzata da&nbsp;zero

Con&nbsp;**Aura LUT Converter** puoi trasformare la&nbsp;correzione colore di&nbsp;un&nbsp;editor fotografico o&nbsp;di&nbsp;un&nbsp;programma di&nbsp;grafica in&nbsp;un&nbsp;file 3D&nbsp;LUT universale, anche se&nbsp;il&nbsp;programma stesso non supporta l’esportazione di&nbsp;LUT. È&nbsp;sufficiente che l’editor gestisca immagini a&nbsp;16&nbsp;bit senza perdita nello spazio colore sRGB (ad&nbsp;esempio Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP, ecc.).

## Come funziona

Il&nbsp;principio di&nbsp;**Hald CLUT** è&nbsp;semplice: il&nbsp;programma genera un’immagine quadrata di&nbsp;riferimento contenente milioni di&nbsp;sfumature cromatiche. Applichi su&nbsp;di&nbsp;essa la&nbsp;tua correzione colore nell’editor e&nbsp;**Aura LUT Converter** legge come è&nbsp;cambiato ogni colore, salvando la&nbsp;trasformazione in&nbsp;una 3D&nbsp;LUT.

## Istruzioni passo dopo passo

1. **Genera una carta Hald CLUT di&nbsp;riferimento.**
   Nel&nbsp;modulo **Generatore Identity Hald CLUT**, seleziona il&nbsp;livello di&nbsp;precisione desiderato e&nbsp;fai clic su&nbsp;**«Genera e&nbsp;salva PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— standard ottimale per&nbsp;la&nbsp;maggior parte dei lavori foto e&nbsp;video.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— precisione superiore per&nbsp;sfumature complesse e&nbsp;materiale cinematografico (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— carta di&nbsp;riferimento a&nbsp;mosaico se&nbsp;stai creando una LUT per&nbsp;OBS Studio o&nbsp;XSplit.
2. **Applica la&nbsp;correzione colore alla carta di&nbsp;riferimento.**
   Apri il&nbsp;file PNG scaricato nel&nbsp;tuo editor e&nbsp;applica le&nbsp;regolazioni di&nbsp;colore e&nbsp;contrasto desiderate.
   * Usa esclusivamente strumenti globali (curve, bilanciamento colore, HSL, saturazione, calibrazione).
   * Disattiva obbligatoriamente vignettatura, grana, nitidezza, riduzione del&nbsp;rumore e&nbsp;maschere locali.
   * Guide dettagliate per&nbsp;ogni programma: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) e&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Salva il&nbsp;file elaborato senza perdita.**
   Esporta l’immagine rigorosamente in&nbsp;**PNG (16&nbsp;bit)** o&nbsp;**TIFF (16&nbsp;bit, senza compressione o&nbsp;LZW&nbsp;/ ZIP)** nello spazio colore **sRGB**, senza modificare la&nbsp;risoluzione.
4. **Converti il&nbsp;file nel&nbsp;formato LUT desiderato.**
   Trascina il&nbsp;PNG/TIFF salvato nel&nbsp;**Convertitore batch**, scegli il&nbsp;formato di&nbsp;uscita (ad&nbsp;esempio **.CUBE**) e&nbsp;la&nbsp;dimensione della griglia (**33×33×33** per&nbsp;la&nbsp;maggior parte dei software e&nbsp;delle fotocamere), quindi fai clic su&nbsp;**«Converti e&nbsp;salva»**.

> [!TIP]
> Subito dopo aver caricato la&nbsp;Hald CLUT elaborata nella coda del&nbsp;convertitore, fai clic su&nbsp;di&nbsp;essa nell’elenco per&nbsp;verificare il&nbsp;risultato nel&nbsp;modulo **Anteprima LUT** sulle carte di&nbsp;controllo o&nbsp;sulle tue foto prima del&nbsp;salvataggio.
