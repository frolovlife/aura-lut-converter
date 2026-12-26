# Creare LUT dai livelli di&nbsp;regolazione di&nbsp;Adobe Photoshop

Molti specialisti assemblano la&nbsp;propria correzione colore in&nbsp;Adobe Photoshop per&nbsp;velocizzare il&nbsp;lavoro su&nbsp;foto o&nbsp;video ed&nbsp;esportano il&nbsp;risultato in&nbsp;**.CUBE** tramite lo&nbsp;strumento integrato (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Tuttavia, Photoshop va&nbsp;poco d’accordo con&nbsp;i&nbsp;suoi stessi strumenti: l’esportazione integrata ignora spesso metodi di&nbsp;fusione complessi, gruppi nidificati o&nbsp;livelli duplicati, salvando una LUT con&nbsp;errori o&nbsp;completamente vuota.

> [!TIP]
> **Perché il&nbsp;metodo Hald CLUT è&nbsp;più affidabile dell’esportazione integrata di&nbsp;Photoshop:** l’esportazione nativa tenta di&nbsp;«ricalcolare» matematicamente solo i&nbsp;livelli di&nbsp;regolazione di&nbsp;base sopra un&nbsp;livello di&nbsp;sfondo *Background*. Il&nbsp;metodo tramite **Hald CLUT** funziona diversamente: Photoshop calcola l’intera pila di&nbsp;livelli, metodi di&nbsp;fusione e&nbsp;opacità a&nbsp;16&nbsp;bit direttamente sui pixel della carta, quindi la&nbsp;LUT finale riproduce la&nbsp;correzione colore uno a&nbsp;uno.

## 1. Si trasferiscono perfettamente (usare senza problemi)

Qualsiasi livello di&nbsp;regolazione o&nbsp;di&nbsp;riempimento che modifichi colore e&nbsp;luminosità pixel per&nbsp;pixel viene registrato senza perdita in&nbsp;Hald CLUT:
* **Curves (Curve) e&nbsp;Levels (Valori tonali)**&nbsp;— curva generale e&nbsp;regolazioni per&nbsp;singolo canale (Red, Green, Blue).
* **Selective Color (Correzione colore selettiva)**&nbsp;— regolazione precisa di&nbsp;singoli intervalli cromatici e&nbsp;toni neutri.
* **Color Balance (Bilanciamento colore)**&nbsp;— equilibrio separato di&nbsp;ombre, mezzitoni e&nbsp;luci.
* **Hue/Saturation (Tonalità/Saturazione) e&nbsp;Vibrance (Vividezza)**&nbsp;— a&nbsp;differenza di&nbsp;Lightroom, qui *Vibrance* viene renderizzata direttamente nei pixel e&nbsp;si&nbsp;trasferisce senza sorprese.
* **Channel Mixer (Miscelatore canale) e&nbsp;Black&nbsp;&amp;&nbsp;White (Bianco e&nbsp;nero)**&nbsp;— miscelazione incrociata dei canali e&nbsp;monocromo.
* **Gradient Map (Mappa sfumatura), Photo Filter (Filtro fotografico), Color Lookup (Consultazione colore)**&nbsp;— compresa la&nbsp;combinazione di&nbsp;più LUT pronte in&nbsp;una nuova.
* **Solid Color (Tinta unita) e&nbsp;livelli con&nbsp;metodi di&nbsp;fusione**&nbsp;— riempimenti e&nbsp;livelli di&nbsp;viraggio nei metodi *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* con&nbsp;qualsiasi opacità (*Opacity* e&nbsp;*Fill*).

## 2. Cosa disattivare prima dell’esportazione

Come in&nbsp;qualsiasi 3D&nbsp;LUT, gli effetti spaziali che dipendono dalle coordinate o&nbsp;dai pixel adiacenti si&nbsp;trasformano in&nbsp;artefatti sulla carta:
* **Maschere di&nbsp;livello (Layer Masks)**&nbsp;— maschere sfumate, radiali o&nbsp;dipinte a&nbsp;pennello sui livelli di&nbsp;regolazione (eliminale o&nbsp;disattivale temporaneamente con <kbd>Shift</kbd>&nbsp;+ clic sulla miniatura della maschera).
* **Filtri avanzati, sfocatura, nitidezza e&nbsp;disturbo**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* con&nbsp;texture, grana o&nbsp;vignettatura.
* **Vignettatura e&nbsp;bagliori di&nbsp;luce**&nbsp;— sfumature radiali lungo i&nbsp;bordi del&nbsp;fotogramma e&nbsp;aloni luminosi.

## Procedura passo dopo passo tramite Hald CLUT

1. Genera in&nbsp;**Aura LUT Converter** una carta di&nbsp;riferimento (**Identity Hald CLUT**; per&nbsp;la&nbsp;maggior parte dei lavori è&nbsp;ottimale **Level&nbsp;8&nbsp;— 512×512&nbsp;px**).
2. Apri il&nbsp;file PNG generato in&nbsp;**Adobe Photoshop** e&nbsp;verifica che il&nbsp;documento lavori in&nbsp;modalità **16&nbsp;bit** e&nbsp;profilo sRGB:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (deve esserci il&nbsp;segno di&nbsp;spunta accanto a&nbsp;**16&nbsp;Bits/Channel**).
   * Profilo colore del&nbsp;documento:&nbsp;**sRGB IEC61966-2.1**.
3. Trascina la&nbsp;cartella o&nbsp;il&nbsp;gruppo con&nbsp;i&nbsp;livelli di&nbsp;regolazione dal progetto di&nbsp;lavoro sopra il&nbsp;livello Hald CLUT (oppure applica **Camera Raw Filter** su&nbsp;una copia del&nbsp;livello Hald dopo aver disattivato *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* e&nbsp;*Grain*).
4. Assicurati che sui livelli non ci&nbsp;siano maschere né effetti spaziali e&nbsp;che l’immagine non sia incorniciata né ridimensionata (la&nbsp;dimensione quadro deve restare esattamente 512×512&nbsp;px).
5. Salva il&nbsp;risultato senza perdita tramite **File&nbsp;→ Save a&nbsp;Copy** (oppure **File&nbsp;→ Export&nbsp;→ Export As**):
   * Formato: **PNG (16&nbsp;bit)** o&nbsp;**TIFF (16&nbsp;bit, senza compressione o&nbsp;LZW&nbsp;/ ZIP)**.
   * Se&nbsp;usi *Export As*: togli la&nbsp;spunta a&nbsp;**Convert to&nbsp;sRGB** se&nbsp;il&nbsp;profilo è&nbsp;già sRGB e&nbsp;lascia la&nbsp;scala rigorosamente al&nbsp;**100&nbsp;%**.
6. Aggiungi il&nbsp;file salvato in&nbsp;**Aura LUT Converter** e&nbsp;convertilo in&nbsp;**.CUBE** (si&nbsp;consiglia griglia **33×33×33**) o&nbsp;in&nbsp;qualsiasi altro formato desiderato.

> [!WARNING]
> **Non usare Save for Web (Legacy):** la&nbsp;vecchia funzione *Save for Web* riduce forzatamente la&nbsp;profondità di&nbsp;colore a&nbsp;**8&nbsp;bit**, causando possibili gradini sulle sfumature morbide della LUT finale. Salva sempre Hald CLUT tramite **File&nbsp;→ Save a&nbsp;Copy** in&nbsp;PNG o&nbsp;TIFF a&nbsp;**16&nbsp;bit**.
