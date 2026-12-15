# Ghidul formatelor și&nbsp;dimensiunilor de&nbsp;grilă LUT

Diferite programe, camere și&nbsp;motoare de&nbsp;streaming utilizează formate diferite de&nbsp;tabele de&nbsp;culoare și&nbsp;densități diferite ale grilei. Mai jos găsești un&nbsp;rezumat scurt al&nbsp;formatului și&nbsp;dimensiunii potrivite pentru&nbsp;sarcina ta.

## Formate de&nbsp;fișiere

| Format | Tip | Unde se&nbsp;aplică | Caracteristici |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Text (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi și&nbsp;multe altele. | Standard industrial universal în&nbsp;virgulă mobilă. Acceptă orice dimensiuni de&nbsp;grilă. |
| **.3DL** | Text (3D) | Versiuni mai vechi de&nbsp;Autodesk Flame / Lustre, Nuke și&nbsp;Photoshop, cutii LUT profesionale | Utilizează valori întregi (de obicei pe&nbsp;10 sau 12&nbsp;biți). |
| **.VLT** | Text (1D&nbsp;/&nbsp;3D) | Camerele Panasonic VariCam și&nbsp;seria Lumix (S1H, S5, S5II, GH5, GH6 etc.) | Grilă fixă **17×17×17** și&nbsp;nume de&nbsp;fișiere de&nbsp;până la&nbsp;**8&nbsp;caractere** (convertorul ajustează automat numele). |
| **Hald CLUT** | Raster (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, transferul preseturilor din editoare foto | Cub de&nbsp;culoare desfășurat într-o imagine pătrată (Level&nbsp;4–16). |
| **OBS CLUT** | Raster (PNG) | OBS Studio, XSplit Broadcaster | Tabel tip mozaic **64³** de&nbsp;**512×512&nbsp;px** (8×8&nbsp;dale). Se&nbsp;încarcă instantaneu în&nbsp;memoria video. |

## Cum să&nbsp;alegi dimensiunea grilei de&nbsp;ieșire (densitatea cubului)

Dimensiunea grilei determină câte puncte de&nbsp;control de-a lungul fiecăreia dintre cele trei axe (Red, Green, Blue) stochează tabelul 3D&nbsp;LUT. Cu&nbsp;cât sunt mai multe puncte, cu&nbsp;atât tranzițiile sunt mai precise și&nbsp;mai fine&nbsp;— dar cresc dimensiunea fișierului și&nbsp;încărcarea sistemului la&nbsp;recalcularea culorilor.

| Grilă | Puncte de&nbsp;control | Scop și&nbsp;compatibilitate |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Variantă ușoară și&nbsp;rapidă pentru&nbsp;camere și&nbsp;monitoare de&nbsp;cameră (singura dimensiune pentru&nbsp;**.VLT**). Din cauza numărului redus de&nbsp;puncte, are o&nbsp;precizie mai mică a&nbsp;culorilor. |
| **25×25×25** | 15&nbsp;625 | Compromis compact între viteza de&nbsp;procesare și&nbsp;finețea tranzițiilor tonale acolo unde precizia maximă a&nbsp;culorilor nu&nbsp;este critică. |
| **32×32×32** | 32&nbsp;768 | Dimensiune nativă pară a&nbsp;grilei pentru&nbsp;programele Adobe (deși acceptă fără probleme și&nbsp;alte dimensiuni). Calcul hardware foarte rapid. |
| **33×33×33** | 35&nbsp;937 | **Standard industrial** pentru&nbsp;DaVinci Resolve, Final Cut Pro, camere moderne și&nbsp;monitoare. Oferă precizie ridicată fără erori vizibile, la&nbsp;o&nbsp;viteză mare de&nbsp;procesare. |
| **64×64×64** | 262&nbsp;144 | Precizie ridicată cu&nbsp;grilă pară pentru&nbsp;procesare hardware în&nbsp;timp real (tipică pentru&nbsp;**Hald CLUT Level&nbsp;8** și&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Precizie maximă pentru&nbsp;producții cinematografice (DaVinci Resolve, Autodesk Flame, Baselight) și&nbsp;arhivarea master LUT-urilor. Mai puțin potrivită pentru&nbsp;timp real din cauza densității mari și&nbsp;a&nbsp;laturilor impare. |
| **Ca sursa (1:1)** | Ca în&nbsp;fișierul sursă | Păstrează densitatea originală a&nbsp;cubului fără recalcularea grilei (util la&nbsp;conversia reciprocă între **.CUBE** și&nbsp;**.3DL**). |

> [!NOTE]
> **Grilă pară sau impară?** În&nbsp;programe și&nbsp;dispozitive hardware, tabelele 3D&nbsp;LUT cu&nbsp;laturi pare (**32³**, **64³**) sunt procesate hardware puțin mai rapid decât echivalentele lor impare, deoarece dimensiunea este o&nbsp;putere a&nbsp;lui doi. Totuși, tabelele cu&nbsp;laturi impare (**17³**, **33³**, **65³**) convertesc culorile mai exact, deoarece au&nbsp;un punct de&nbsp;control exact pentru&nbsp;griul neutru (50%).
>
> Prin urmare, pentru&nbsp;materiale foto, video și&nbsp;cinematografice sunt mai potrivite tabelele impare, în&nbsp;timp ce&nbsp;pentru&nbsp;transmisiunile în&nbsp;direct sunt ideale tabelele pare.

---

> [!TIP]
> **Ce&nbsp;nivel Hald CLUT să&nbsp;alegi pentru&nbsp;exportul din editor?** Pentru&nbsp;grila de&nbsp;ieșire **33³** este suficient cu&nbsp;rezervă etalonul **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)**. Dacă pregătești un&nbsp;master LUT de&nbsp;**65³**, folosește **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** sau **Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
