# Cum se&nbsp;aplică LUT-urile în&nbsp;diferite programe

Mai jos sunt prezentate instrucțiuni scurte pentru&nbsp;încărcarea LUT-urilor pregătite în&nbsp;cele mai populare editoare video, editoare foto, programe de&nbsp;streaming și&nbsp;aplicații mobile.

<details>
<summary>Adobe Premiere Pro</summary>

1. Deschide spațiul de&nbsp;lucru **Color** (Culoare) sau panoul **Lumetri Color**.
2. Pentru&nbsp;o&nbsp;corecție tehnică de&nbsp;bază (de&nbsp;exemplu, conversia din Log în&nbsp;Rec.709), deschide fila **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** și&nbsp;selectează fișierul **.CUBE**.
3. Pentru&nbsp;un aspect creativ, deschide fila **Creative&nbsp;→ Look&nbsp;→ Browse...**, alege fișierul **.CUBE** și, dacă este necesar, ajustează intensitatea cu&nbsp;glisorul **Intensity**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Deschide setările proiectului (**File&nbsp;→ Project Settings** sau pictograma roată dințată din dreapta jos) și&nbsp;mergi la&nbsp;secțiunea **Color Management**.
2. În&nbsp;blocul **Lookup Tables**, fă&nbsp;clic pe&nbsp;**Open LUT Folder**, copiază fișierele **.CUBE** sau **.3DL** în&nbsp;folderul deschis, fă&nbsp;clic pe&nbsp;**Update Lists**, apoi pe&nbsp;**Save**.
3. Mergi în&nbsp;fila **Color**, fă&nbsp;clic dreapta pe&nbsp;nodul dorit, alege **LUT** și&nbsp;indică fișierul adăugat (sau trage LUT-ul direct din panoul **LUTs** din stânga sus peste nod).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Deschide panoul **Adjustments** (Ajustări) și&nbsp;creează un&nbsp;strat de&nbsp;ajustare **Color Lookup** (Căutare culori).
2. În&nbsp;panoul **Properties** (Proprietăți), fă&nbsp;clic pe&nbsp;lista derulantă **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...**.
3. Selectează fișierul **.CUBE** sau **.3DL**. Intensitatea efectului poate fi&nbsp;reglată fin prin opacitatea stratului (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. În&nbsp;partea de&nbsp;jos a&nbsp;panoului **Layers** (Straturi), fă&nbsp;clic pe&nbsp;pictograma straturilor de&nbsp;ajustare (**Adjustments**) și&nbsp;alege **LUT**.
2. În&nbsp;fereastra deschisă, fă&nbsp;clic pe&nbsp;**Load LUT...** și&nbsp;selectează fișierul **.CUBE** sau **.3DL**.
3. Dacă este necesar, ajustează opacitatea stratului (*Opacity*) sau modul de&nbsp;amestecare.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Deschide browserul de&nbsp;efecte (**Effects**, comanda rapidă <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) și&nbsp;caută efectul **Custom LUT** în&nbsp;categoria **Color**.
2. Trage **Custom LUT** peste clipul dorit sau peste un&nbsp;strat de&nbsp;ajustare din cronologie.
3. În&nbsp;inspectorul din dreapta, deschide lista **LUT&nbsp;→ Choose Custom LUT...**, alege fișierul **.CUBE** și&nbsp;ajustează intensitatea cu&nbsp;glisorul **Mix**.
</details>

<details>
<summary>OBS Studio</summary>

1. În&nbsp;blocul **Sources** (Surse), fă&nbsp;clic dreapta pe&nbsp;cameră, captura de&nbsp;joc sau scenă și&nbsp;selectează **Filters** (Filtre).
2. În&nbsp;secțiunea **Effect Filters** (Filtre de&nbsp;efecte), fă&nbsp;clic pe&nbsp;**+** și&nbsp;adaugă filtrul **Apply LUT** (Aplică LUT).
3. Fă&nbsp;clic pe&nbsp;**Browse** (Răsfoiește) și&nbsp;selectează un&nbsp;fișier **.CUBE** sau **OBS CLUT** (`*_OBS.png`), apoi reglează intensitatea cu&nbsp;glisorul **Amount** (Cantitate).
</details>

<details>
<summary>Concat</summary>

Interfața **Concat** funcționează la&nbsp;fel pe&nbsp;toate platformele (Windows, macOS, Linux, Android, iOS):
1. Deschide proiectul, selectează clipul video dorit din cronologie și&nbsp;deschide panoul **Adjust** (Ajustare) sau **Filters** (Filtre).
2. Mergi la&nbsp;categoria **LUT**, atinge butonul de&nbsp;import (**+&nbsp;/ Import**) și&nbsp;alege fișierul **.CUBE**.
3. Reglează intensitatea aplicării LUT-ului cu&nbsp;ajutorul glisorului.

*Notă:* în&nbsp;unele versiuni mobile recente ale Concat, dezvoltatorii au&nbsp;ascuns temporar butonul de&nbsp;import pentru&nbsp;LUT-uri personalizate în&nbsp;timpul actualizării motorului&nbsp;— imediat ce&nbsp;funcția revine, importul va&nbsp;funcționa exact la&nbsp;fel.
</details>

<details>
<summary>Movavi</summary>

1. Mergi la&nbsp;fila **Filtre** (pictograma baghetă magică din panoul stâng) și&nbsp;deschide categoria **LUT**.
2. Fă&nbsp;clic pe&nbsp;**Adaugă LUT** (sau pe&nbsp;pictograma **+**) și&nbsp;selectează fișierul **.CUBE** sau **.3DL** de&nbsp;pe&nbsp;computer.
3. Trage LUT-ul adăugat peste fragmentul video dorit din cronologie și&nbsp;ajustează intensitatea făcând clic pe&nbsp;pictograma stea de&nbsp;pe&nbsp;clip.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Deschide fila **Adjustment** (Ajustare) din meniul stânga sus și&nbsp;mergi la&nbsp;secțiunea **LUT**.
2. Fă&nbsp;clic pe&nbsp;**Import** (Importă) și&nbsp;încarcă fișierul **.CUBE** sau **.3DL**.
3. Trage LUT-ul încărcat pe&nbsp;o&nbsp;pistă deasupra clipului video și&nbsp;reglează intensitatea acestuia cu&nbsp;glisorul **Strength**.
</details>

<details>
<summary>VN Video Editor</summary>

1. Selectează videoclipul din cronologie, atinge **Filter** (Filtru) în&nbsp;meniul de&nbsp;jos, apoi butonul **+** (Adaugă) din stânga listei de&nbsp;filtre.
2. Atinge **Import from File App** (Importă din aplicația Fișiere) sau trimite fișierul **.CUBE** către VN prin meniul de&nbsp;sistem «Partajează».
3. Creează sau selectează un&nbsp;folder de&nbsp;preseturi, aplică LUT-ul importat peste clip și&nbsp;ajustează intensitatea acestuia.
</details>
