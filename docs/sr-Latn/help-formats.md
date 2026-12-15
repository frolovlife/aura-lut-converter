# Vodič kroz formate i&nbsp;veličine LUT mreža

Različiti programi, kamere i&nbsp;striming endžini koriste različite formate tabela boja i&nbsp;različitu gustinu mreže. U&nbsp;nastavku je&nbsp;kratak pregled koji format i&nbsp;veličinu izabrati za&nbsp;vaš zadatak.

## Formati datoteka

| Format | Tip | Gde se&nbsp;primenjuje | Karakteristike |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Tekstualni (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi i&nbsp;mnogi drugi. | Univerzalni industrijski standard sa&nbsp;pokretnim zarezom. Podržava bilo koje veličine mreže. |
| **.3DL** | Tekstualni (3D) | Starije verzije Autodesk Flame / Lustre, Nuke i&nbsp;Photoshop, profesionalni LUT boksovi | Koristi celobrojne vrednosti (obično 10- ili 12-bitne). |
| **.VLT** | Tekstualni (1D&nbsp;/&nbsp;3D) | Kamere Panasonic VariCam i&nbsp;serija Lumix (S1H, S5, S5II, GH5, GH6 itd.) | Fiksna mreža **17×17×17** i&nbsp;nazivi datoteka do&nbsp;**8&nbsp;znakova** (konvertor automatski prilagođava naziv). |
| **Hald CLUT** | Rasterski (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, prenos preseta iz&nbsp;foto-editora | Kocka boja razvijena u&nbsp;kvadratnu sliku (Level&nbsp;4–16). |
| **OBS CLUT** | Rasterski (PNG) | OBS Studio, XSplit Broadcaster | Mozaička tabela **64³** dimenzija **512×512&nbsp;px** (8×8&nbsp;pločica). Trenutno se&nbsp;učitava u&nbsp;video-memoriju. |

## Kako izabrati veličinu izlazne mreže (gustinu kocke)

Veličina mreže određuje koliko kontrolnih tačaka duž svake od&nbsp;tri ose (Red, Green, Blue) čuva 3D&nbsp;LUT tabela. Što je&nbsp;više tačaka, to&nbsp;su&nbsp;prelazi precizniji i&nbsp;glađi&nbsp;— ali rastu veličina datoteke i&nbsp;opterećenje pri preračunavanju boja.

| Mreža | Kontrolne tačke | Namena i&nbsp;kompatibilnost |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Lagana i&nbsp;brza varijanta za&nbsp;kamere i&nbsp;monitore na&nbsp;kameri (jedina veličina za&nbsp;**.VLT**). Zbog malog broja tačaka ima nižu preciznost reprodukcije boja. |
| **25×25×25** | 15&nbsp;625 | Kompaktan kompromis između brzine obrade i&nbsp;glatkoće tonskih prelaza tamo gde najviša preciznost boja nije presudna. |
| **32×32×32** | 32&nbsp;768 | Izvorna parna veličina mreže za&nbsp;Adobe programe (koji bez problema podržavaju i&nbsp;druge veličine). Veoma brz hardverski proračun. |
| **33×33×33** | 35&nbsp;937 | **Industrijski standard** za&nbsp;DaVinci Resolve, Final Cut Pro, savremene kamere i&nbsp;monitore. Nudi visoku preciznost bez vidljivih odstupanja uz brzu obradu. |
| **64×64×64** | 262&nbsp;144 | Visoka preciznost sa&nbsp;parnom mrežom za&nbsp;hardversku obradu u&nbsp;realnom vremenu (tipično za&nbsp;**Hald CLUT Level&nbsp;8** i&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Maksimalna preciznost za&nbsp;filmsku produkciju (DaVinci Resolve, Autodesk Flame, Baselight) i&nbsp;arhiviranje master LUT-ova. Manje pogodna za&nbsp;realno vreme zbog velike gustine i&nbsp;neparnih strana. |
| **Kao izvor (1:1)** | Kao u&nbsp;izvornoj datoteci | Čuva originalnu gustinu kocke bez preračunavanja mreže (pogodno pri međusobnoj konverziji između **.CUBE** i&nbsp;**.3DL**). |

> [!NOTE]
> **Parna ili neparna mreža?** U&nbsp;programima i&nbsp;hardverskim uređajima 3D&nbsp;LUT tabele sa&nbsp;parnim stranama (**32³**, **64³**) obrađuju se&nbsp;hardverski nešto brže od&nbsp;svojih neparnih pandana, jer je&nbsp;veličina stepen dvojke. Međutim, tabele sa&nbsp;neparnim stranama (**17³**, **33³**, **65³**) preciznije konvertuju boje jer sadrže tačnu kontrolnu tačku za&nbsp;neutralnu sivu (50%).
>
> Zato su&nbsp;za&nbsp;foto, video i&nbsp;filmski materijal pogodnije neparne tabele, dok su&nbsp;za&nbsp;prenose uživo idealne parne tabele.

---

> [!TIP]
> **Koji Hald CLUT nivo izabrati za&nbsp;izvoz iz&nbsp;editora?** Za&nbsp;izlaznu mrežu **33³** sa&nbsp;rezervom je&nbsp;dovoljan obrazac **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)**. Ako pripremate master LUT **65³**, koristite **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** ili **Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
