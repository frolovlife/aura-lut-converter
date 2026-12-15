# Creare LUT dai livelli di&nbsp;regolazione di&nbsp;Affinity Photo

**Affinity Photo** offre un&nbsp;comodo set di&nbsp;livelli di&nbsp;regolazione (*Adjustment Layers*), ma non dispone dell’esportazione nativa del&nbsp;proprio stack di&nbsp;correzioni in&nbsp;**.CUBE** o&nbsp;**.3DL** (la&nbsp;funzione *Infer LUT* serve solo a&nbsp;stimare il&nbsp;colore da&nbsp;due fotografie senza controllo sulla griglia). Con&nbsp;**Hald CLUT** puoi salvare qualsiasi correzione colore di&nbsp;Affinity Photo in&nbsp;una 3D&nbsp;LUT completa senza perdita di&nbsp;qualità.

## 1. Cosa si&nbsp;trasferisce perfettamente (usare senza problemi)

Qualsiasi livello di&nbsp;regolazione (**Adjustment Layers**) o&nbsp;livello di&nbsp;riempimento che modifichi colore e&nbsp;luminosità pixel per&nbsp;pixel viene registrato in&nbsp;Hald CLUT senza distorsioni:
* **Curves (Curve) e&nbsp;Levels (Valori tonali)**&nbsp;— curva complessiva di&nbsp;luminosità (*Master*) e&nbsp;regolazioni per&nbsp;singolo canale (*Red*, *Green*, *Blue*).
* **Selective Color (Correzione colore selettiva)**&nbsp;— regolazione precisa di&nbsp;singoli intervalli cromatici e&nbsp;toni neutri.
* **Color Balance (Bilanciamento colore)**&nbsp;— equilibrio separato di&nbsp;ombre, mezzitoni e&nbsp;luci.
* **HSL (Tonalità&nbsp;/ Saturazione&nbsp;/ Luminosità) e&nbsp;Vibrance (Vividezza)**&nbsp;— correzione globale e&nbsp;settoriale della saturazione.
* **Channel Mixer (Miscelatore canale) e&nbsp;Black&nbsp;&amp;&nbsp;White (Bianco e&nbsp;nero)**&nbsp;— miscelazione incrociata dei canali e&nbsp;monocromo.
* **Gradient Map (Mappa sfumatura), Photo Filter (Filtro fotografico), Recolour e&nbsp;LUT**&nbsp;— compresa la&nbsp;combinazione di&nbsp;più LUT pronte in&nbsp;una sola.
* **Fill Layer (Livelli di&nbsp;riempimento) e&nbsp;metodi di&nbsp;fusione**&nbsp;— livelli tonali nei metodi *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* con&nbsp;qualsiasi opacità (*Opacity*).

## 2. Cosa disattivare prima dell’esportazione

Come negli altri editor, gli effetti spaziali e&nbsp;le&nbsp;maschere che dipendono dalle coordinate dei pixel provocano artefatti sulla carta:
* **Maschere di&nbsp;livello (Masks)**&nbsp;— maschere integrate nei livelli di&nbsp;regolazione e&nbsp;livelli maschera separati (eliminale o&nbsp;togli il&nbsp;segno di&nbsp;spunta alla visibilità nel&nbsp;pannello *Layers*).
* **Filtri live (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (disattivali completamente o&nbsp;eliminale).
* **Effetti livello (Layer Effects / FX)**&nbsp;— bagliori, sovrapposizioni sfumatura (*Gradient Overlay*) e&nbsp;tracce.

## Procedura passo dopo passo tramite Hald CLUT

1. Genera in&nbsp;**Aura LUT Converter** una carta di&nbsp;riferimento (**Identity Hald CLUT**; l’opzione ottimale è&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px** oppure **OBS CLUT**).
2. Apri il&nbsp;PNG scaricato in&nbsp;**Affinity Photo** e&nbsp;verifica profondità colore e&nbsp;profilo del&nbsp;documento tramite **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bit per&nbsp;canale).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Copia il&nbsp;tuo gruppo di&nbsp;livelli di&nbsp;regolazione dal documento di&nbsp;lavoro sopra il&nbsp;livello con&nbsp;la&nbsp;Hald CLUT (oppure applica le&nbsp;regolazioni nel&nbsp;modulo **Develop Persona** dopo aver disattivato *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* e&nbsp;*Post-Crop Vignette*).
4. Assicurati che tutte le&nbsp;maschere e&nbsp;i&nbsp;filtri live siano disattivati e&nbsp;che la&nbsp;dimensione del&nbsp;quadro resti invariata (512×512&nbsp;px).
5. Apri la&nbsp;finestra di&nbsp;esportazione (**File&nbsp;→ Export**) e&nbsp;configura i&nbsp;parametri:
   * **Formato:** **PNG** o&nbsp;**TIFF**.
   * **Pixel Format:** **Use document format** oppure esplicitamente **RGB 16-bit** (16&nbsp;bit).
   * **Size:** mantieni la&nbsp;dimensione originale (512×512&nbsp;px) senza ridimensionamento.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Carica il&nbsp;file salvato nel&nbsp;modulo **«Convertitore batch»** di&nbsp;**Aura LUT Converter** e&nbsp;convertilo in&nbsp;**.CUBE** (si&nbsp;consiglia griglia **33×33×33**) o&nbsp;nel&nbsp;formato desiderato.

> [!TIP]
> Se&nbsp;stai creando una correzione colore in&nbsp;**Affinity Photo** da&nbsp;zero appositamente per&nbsp;una futura LUT, è&nbsp;molto comodo inserire nel&nbsp;documento due livelli inferiori: una foto di&nbsp;prova e&nbsp;la&nbsp;carta **Hald CLUT**, aggiungendo sopra un&nbsp;gruppo comune di&nbsp;livelli di&nbsp;regolazione. Regola il&nbsp;colore osservando la&nbsp;foto e, prima di&nbsp;esportare, nascondi semplicemente il&nbsp;livello della foto affinché resti solo la&nbsp;**Hald CLUT** elaborata.
