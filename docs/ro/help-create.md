# Crearea propriului LUT de&nbsp;la&nbsp;zero

Cu&nbsp;**Aura LUT Converter** poți transforma corecția de&nbsp;culoare dintr-un editor foto sau program grafic într-un fișier 3D&nbsp;LUT universal&nbsp;— chiar dacă programul respectiv nu&nbsp;permite exportul de&nbsp;LUT-uri. Este suficient ca&nbsp;editorul să&nbsp;accepte imagini pe&nbsp;16&nbsp;biți fără pierderi în&nbsp;spațiul de&nbsp;culoare sRGB (de&nbsp;exemplu, Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP etc.).

## Cum funcționează

Principiul **Hald CLUT** este simplu: programul generează o&nbsp;imagine pătrată de&nbsp;referință care conține milioane de&nbsp;nuanțe de&nbsp;culoare. Aplici pe&nbsp;ea gradarea ta de&nbsp;culoare în&nbsp;editor, iar **Aura LUT Converter** citește modul în&nbsp;care s-a modificat fiecare culoare și&nbsp;salvează această transformare într-un fișier 3D&nbsp;LUT.

## Instrucțiuni pas cu&nbsp;pas

1. **Generează o&nbsp;miră de&nbsp;referință Hald CLUT.**
   În&nbsp;modulul **Generator Identity Hald CLUT**, selectează nivelul de&nbsp;precizie dorit și&nbsp;fă&nbsp;clic pe&nbsp;**«Generează și&nbsp;salvează PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— standard optim pentru&nbsp;majoritatea sarcinilor foto și&nbsp;video.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— precizie sporită pentru&nbsp;gradienți fini și&nbsp;materiale cinematografice (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— miră de&nbsp;referință specială tip mozaic dacă creezi un&nbsp;LUT pentru&nbsp;OBS Studio sau XSplit.
2. **Aplică gradarea de&nbsp;culoare pe&nbsp;mira de&nbsp;referință.**
   Deschide fișierul PNG descărcat în&nbsp;editorul tău și&nbsp;aplică ajustările dorite de&nbsp;culoare și&nbsp;contrast.
   * Folosește exclusiv instrumente globale (curbe, balans de&nbsp;alb și&nbsp;culoare, HSL, saturație, calibrare).
   * Dezactivează obligatoriu vignetarea, granulația de&nbsp;film, claritatea (sharpening), reducerea zgomotului și&nbsp;măștile locale.
   * Ghiduri detaliate pentru&nbsp;fiecare program: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) și&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Salvează fișierul prelucrat fără pierderi.**
   Exportă imaginea strict ca&nbsp;**PNG (16&nbsp;biți)** sau **TIFF (16&nbsp;biți, necomprimat sau LZW&nbsp;/ ZIP)** în&nbsp;spațiul de&nbsp;culoare **sRGB**, fără a&nbsp;modifica rezoluția.
4. **Convertește fișierul în&nbsp;formatul LUT dorit.**
   Trage fișierul PNG/TIFF salvat în&nbsp;**Convertorul în&nbsp;lot**, alege formatul de&nbsp;ieșire (de&nbsp;exemplu, **.CUBE**) și&nbsp;dimensiunea grilei (**33×33×33** pentru&nbsp;majoritatea programelor și&nbsp;camerelor), apoi fă&nbsp;clic pe&nbsp;**«Convertește și&nbsp;salvează»**.

> [!TIP]
> Imediat după încărcarea mirei Hald CLUT prelucrate în&nbsp;coada convertorului, fă&nbsp;clic pe&nbsp;ea în&nbsp;listă pentru&nbsp;a&nbsp;verifica rezultatul în&nbsp;**Previzualizare LUT** pe&nbsp;mire de&nbsp;test sau pe&nbsp;propriile fotografii înainte de&nbsp;salvare.
