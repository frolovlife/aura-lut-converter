# Kako primeniti LUT-ove u&nbsp;različitim programima

U&nbsp;nastavku su&nbsp;data kratka uputstva za&nbsp;učitavanje gotovih LUT tabela u&nbsp;najpopularnijim video-editorima, foto-editorima, programima za&nbsp;striming i&nbsp;mobilnim aplikacijama.

<details>
<summary>Adobe Premiere Pro</summary>

1. Otvorite radni prostor **Color** (Boja) ili panel **Lumetri Color**.
2. Za&nbsp;osnovnu tehničku korekciju (na&nbsp;primer, konverziju iz&nbsp;Log u&nbsp;Rec.709) otvorite karticu **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** i&nbsp;izaberite datoteku **.CUBE**.
3. Za&nbsp;kreativno toniranje otvorite karticu **Creative&nbsp;→ Look&nbsp;→ Browse...**, izaberite datoteku **.CUBE** i&nbsp;po&nbsp;potrebi podesite jačinu klizačem **Intensity**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Otvorite podešavanja projekta (**File&nbsp;→ Project Settings** ili ikonu zupčanika u&nbsp;donjem desnom uglu) i&nbsp;idite na&nbsp;odeljak **Color Management**.
2. U&nbsp;bloku **Lookup Tables** kliknite na&nbsp;**Open LUT Folder**, kopirajte svoje datoteke **.CUBE** ili **.3DL** u&nbsp;otvorenu fasciklu, kliknite na&nbsp;**Update Lists**, a&nbsp;zatim na&nbsp;**Save**.
3. Pređite na&nbsp;stranicu **Color**, kliknite desnim tasterom miša na&nbsp;željeni čvor (node), izaberite **LUT** i&nbsp;odaberite dodatu datoteku (ili prevucite LUT direktno iz&nbsp;panela **LUTs** u&nbsp;gornjem levom uglu na&nbsp;čvor).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Otvorite panel **Adjustments** (Podešavanja) i&nbsp;napravite sloj podešavanja **Color Lookup** (Pretraživanje boja).
2. U&nbsp;panelu **Properties** (Svojstva) kliknite na&nbsp;padajuću listu **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...**.
3. Izaberite datoteku **.CUBE** ili **.3DL**. Intenzitet efekta može se&nbsp;glatko podešavati neprozirnošću sloja (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. U&nbsp;donjem delu panela **Layers** (Slojevi) kliknite na&nbsp;ikonu slojeva podešavanja (**Adjustments**) i&nbsp;izaberite **LUT**.
2. U&nbsp;otvorenom prozoru kliknite na&nbsp;**Load LUT...** i&nbsp;odaberite datoteku **.CUBE** ili **.3DL**.
3. Po&nbsp;potrebi podesite neprozirnost sloja (*Opacity*) ili režim mešanja.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Otvorite pregledač efekata (**Effects**, prečica <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) i&nbsp;pronađite efekat **Custom LUT** u&nbsp;kategoriji **Color**.
2. Prevucite **Custom LUT** na&nbsp;željeni klip ili sloj podešavanja na&nbsp;vremenskoj liniji.
3. U&nbsp;inspektoru sa&nbsp;desne strane otvorite listu **LUT&nbsp;→ Choose Custom LUT...**, izaberite datoteku **.CUBE** i&nbsp;podesite intenzitet klizačem **Mix**.
</details>

<details>
<summary>OBS Studio</summary>

1. U&nbsp;bloku **Sources** (Izvori) kliknite desnim tasterom miša na&nbsp;kameru, snimanje igre ili scenu i&nbsp;izaberite **Filters** (Filteri).
2. U&nbsp;odeljku **Effect Filters** (Filteri efekata) kliknite na&nbsp;**+** i&nbsp;dodajte filter **Apply LUT** (Primeni LUT).
3. Kliknite na&nbsp;**Browse** (Pregledaj) i&nbsp;izaberite datoteku **.CUBE** ili **OBS CLUT** (`*_OBS.png`), a&nbsp;zatim podesite jačinu klizačem **Amount** (Količina).
</details>

<details>
<summary>Concat</summary>

Interfejs programa **Concat** je&nbsp;na&nbsp;svim platformama (Windows, macOS, Linux, Android, iOS) organizovan na&nbsp;isti način:
1. Otvorite projekat, izaberite željeni video-klip na&nbsp;vremenskoj liniji i&nbsp;otvorite panel **Adjust** (Podesi) ili **Filters** (Filteri).
2. Idite u&nbsp;kategoriju **LUT**, dodirnite dugme za&nbsp;uvoz (**+&nbsp;/ Import**) i&nbsp;izaberite datoteku **.CUBE**.
3. Podesite intenzitet primene LUT-a pomoću klizača.

*Napomena:* u&nbsp;nekim najnovijim mobilnim verzijama programa Concat programeri su&nbsp;privremeno sakrili dugme za&nbsp;uvoz prilagođenih LUT-ova tokom ažuriranja endžina&nbsp;— čim se&nbsp;funkcija vrati, uvoz će raditi po&nbsp;istom principu.
</details>

<details>
<summary>Movavi</summary>

1. Pređite na&nbsp;karticu **Filteri** (ikona čarobnog štapića u&nbsp;levom panelu) i&nbsp;otvorite kategoriju **LUT**.
2. Kliknite na&nbsp;**Dodaj LUT** (ili na&nbsp;ikonu **+**) i&nbsp;izaberite datoteku **.CUBE** ili **.3DL** na&nbsp;računaru.
3. Prevucite dodati LUT na&nbsp;željeni video-isečak na&nbsp;vremenskoj liniji i&nbsp;podesite jačinu klikom na&nbsp;ikonu zvezdice na&nbsp;klipu.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Otvorite karticu **Adjustment** (Podešavanje) u&nbsp;gornjem levom meniju i&nbsp;idite na&nbsp;odeljak **LUT**.
2. Kliknite na&nbsp;**Import** (Uvezi) i&nbsp;učitajte datoteku **.CUBE** ili **.3DL**.
3. Prevucite učitani LUT na&nbsp;traku iznad video-zapisa i&nbsp;regulišite njegovu jačinu klizačem **Strength**.
</details>

<details>
<summary>VN Video Editor</summary>

1. Izaberite video na&nbsp;vremenskoj liniji, dodirnite **Filter** u&nbsp;donjem meniju, a&nbsp;zatim dugme **+** (Dodaj) levo od&nbsp;liste filtera.
2. Dodirnite **Import from File App** (Uvezi iz&nbsp;aplikacije Datoteke) ili pošaljite datoteku **.CUBE** u&nbsp;VN putem sistemskog menija «Podeli».
3. Napravite ili izaberite fasciklu za&nbsp;presete, primenite uvezeni LUT na&nbsp;klip i&nbsp;podesite njegov intenzitet.
</details>
