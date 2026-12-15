# Crearea LUT din straturi de&nbsp;ajustare Adobe Photoshop

Mulți specialiști își construiesc gradarea de&nbsp;culoare în&nbsp;Adobe Photoshop pentru&nbsp;a&nbsp;accelera lucrul la&nbsp;fotografii sau videoclipuri și&nbsp;exportă rezultatul în&nbsp;**.CUBE** cu&nbsp;ajutorul instrumentului încorporat (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Totuși, Photoshop nu&nbsp;se&nbsp;înțelege prea bine cu&nbsp;propriile sale instrumente: exportul încorporat ignoră adesea modurile de&nbsp;amestecare complexe, grupurile imbricate sau duplicatele de&nbsp;straturi, motiv pentru&nbsp;care LUT-ul se&nbsp;salvează cu&nbsp;erori sau complet gol.

> [!TIP]
> **De&nbsp;ce metoda prin Hald CLUT este mai sigură decât exportul încorporat din Photoshop:** exportul încorporat încearcă să&nbsp;«recalculeze» matematic doar straturile de&nbsp;ajustare simple deasupra stratului de&nbsp;fundal *Background*. Metoda prin **Hald CLUT** funcționează diferit: Photoshop randează corect întreaga stivă de&nbsp;straturi, modurile de&nbsp;amestecare și&nbsp;opacitățile pe&nbsp;16&nbsp;biți direct pe&nbsp;pixelii mirei, astfel încât LUT-ul final reproduce gradarea imaginii unu la&nbsp;unu.

## 1. Ce&nbsp;se&nbsp;transferă perfect (folosește fără griji)

Orice straturi de&nbsp;ajustare și&nbsp;straturi de&nbsp;umplere care modifică culoarea și&nbsp;luminozitatea pixel cu&nbsp;pixel se&nbsp;salvează în&nbsp;Hald CLUT fără pierderi:
* **Curves (Curbe) și&nbsp;Levels (Niveluri)**&nbsp;— curba generală de&nbsp;luminozitate și&nbsp;ajustările pe&nbsp;fiecare canal (Red, Green, Blue).
* **Selective Color (Culoare selectivă)**&nbsp;— ajustarea fină a&nbsp;intervalelor specifice de&nbsp;culoare și&nbsp;a&nbsp;tonurilor neutre.
* **Color Balance (Balans de&nbsp;culori)**&nbsp;— echilibrarea separată a&nbsp;umbrelor, tonurilor medii și&nbsp;zonelor luminoase.
* **Hue/Saturation (Nuanță/Saturație) și&nbsp;Vibrance (Vibranță)**&nbsp;— spre deosebire de&nbsp;Lightroom, aici *Vibrance* se&nbsp;randează direct în&nbsp;pixeli și&nbsp;se&nbsp;transferă fără surprize.
* **Channel Mixer (Mixer de&nbsp;canale) și&nbsp;Black&nbsp;&amp;&nbsp;White (Alb-negru)**&nbsp;— combinarea canalelor și&nbsp;monocrom.
* **Gradient Map (Hartă de&nbsp;gradient), Photo Filter (Filtru foto), Color Lookup (Căutare culori)**&nbsp;— inclusiv combinarea mai multor LUT-uri gata pregătite într-unul singur.
* **Solid Color (Culoare uniformă) și&nbsp;straturi cu&nbsp;moduri de&nbsp;amestecare**&nbsp;— umpleri și&nbsp;straturi de&nbsp;tonifiere în&nbsp;modurile *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* cu&nbsp;orice opacitate (*Opacity* și&nbsp;*Fill*).

## 2. Ce&nbsp;trebuie dezactivat înainte de&nbsp;export

La&nbsp;fel ca&nbsp;în&nbsp;orice 3D&nbsp;LUT, efectele spațiale care depind de&nbsp;coordonate sau de&nbsp;pixelii vecini se&nbsp;transformă în&nbsp;artefacte pe&nbsp;miră:
* **Măștile de&nbsp;strat (Layer Masks)**&nbsp;— măști în&nbsp;gradient, radiale sau pictate cu&nbsp;pensula pe&nbsp;straturile de&nbsp;ajustare (elimină-le sau dezactivează-le temporar prin <kbd>Shift</kbd>&nbsp;+ clic pe&nbsp;miniatura măștii).
* **Filtre inteligente, estompare, claritate și&nbsp;zgomot**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* cu&nbsp;textură, granulație sau vignetare.
* **Vignetare și&nbsp;reflexii luminoase**&nbsp;— gradienți radiali pe&nbsp;marginile cadrului și&nbsp;halouri.

## Algoritm pas cu&nbsp;pas de&nbsp;creare a&nbsp;LUT-ului prin Hald CLUT

1. Generează în&nbsp;**Aura LUT Converter** o&nbsp;miră de&nbsp;referință (**Identity Hald CLUT**&nbsp;— pentru&nbsp;majoritatea sarcinilor este optim **Level&nbsp;8&nbsp;— 512×512&nbsp;px**).
2. Deschide fișierul PNG generat în&nbsp;**Adobe Photoshop** și&nbsp;asigură-te că&nbsp;documentul lucrează în&nbsp;modul pe&nbsp;**16&nbsp;biți** și&nbsp;profilul sRGB:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (trebuie să&nbsp;fie bifată opțiunea **16&nbsp;Bits/Channel**).
   * Profilul de&nbsp;culoare al&nbsp;documentului&nbsp;— **sRGB IEC61966-2.1**.
3. Trage folderul sau grupul tău cu&nbsp;straturi de&nbsp;ajustare din proiectul de&nbsp;lucru deasupra stratului Hald CLUT (sau aplică **Camera Raw Filter** pe&nbsp;o&nbsp;copie a&nbsp;stratului Hald, dezactivând în&nbsp;prealabil *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* și&nbsp;*Grain*).
4. Asigură-te că&nbsp;nu&nbsp;există măști sau efecte spațiale pe&nbsp;straturi și&nbsp;că&nbsp;imaginea nu&nbsp;are chenar și&nbsp;nu&nbsp;a&nbsp;fost redimensionată (dimensiunea pânzei a&nbsp;rămas exact 512×512&nbsp;px).
5. Salvează rezultatul fără pierderi prin **File&nbsp;→ Save a&nbsp;Copy** (sau **File&nbsp;→ Export&nbsp;→ Export As**):
   * Format: **PNG (16&nbsp;biți)** sau **TIFF (16&nbsp;biți, necomprimat sau LZW&nbsp;/ ZIP)**.
   * Dacă folosești *Export As*: debifează **Convert to&nbsp;sRGB** dacă profilul este deja sRGB și&nbsp;lasă scara strict la&nbsp;**100%**.
6. Încarcă fișierul salvat în&nbsp;**Aura LUT Converter** și&nbsp;convertește-l în&nbsp;**.CUBE** (se&nbsp;recomandă grila **33×33×33**) sau în&nbsp;orice alt format dorit.

> [!WARNING]
> **Nu&nbsp;folosi Save for Web (Legacy):** exportul învechit *Save for Web* reduce forțat adâncimea de&nbsp;culoare la&nbsp;**8&nbsp;biți**, ceea ce poate duce la&nbsp;apariția treptelor pe&nbsp;gradienții fini ai LUT-ului final. Salvează întotdeauna Hald CLUT prin **File&nbsp;→ Save a&nbsp;Copy** în&nbsp;PNG sau TIFF pe&nbsp;**16&nbsp;biți**.
