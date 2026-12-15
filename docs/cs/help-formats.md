# Příručka formátů a&nbsp;velikostí mřížky LUT

Různé programy, kamery a&nbsp;streamovací enginy používají různé formáty barevných tabulek a&nbsp;různou hustotu mřížky. Níže najdete stručný přehled toho, jaký formát a&nbsp;velikost zvolit pro&nbsp;váš úkol.

## Formáty souborů

| Formát | Typ | Kde se&nbsp;používá | Vlastnosti |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Textový (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi a&nbsp;mnoho dalších. | Univerzální oborový standard s&nbsp;plovoucí desetinnou čárkou. Podporuje libovolné velikosti mřížky. |
| **.3DL** | Textový (3D) | Starší verze Autodesk Flame / Lustre, Nuke a&nbsp;Photoshop, profesionální LUT boxy | Používá celočíselné hodnoty (obvykle 10- nebo 12bitové). |
| **.VLT** | Textový (1D&nbsp;/&nbsp;3D) | Kamery Panasonic VariCam a&nbsp;řada Lumix (S1H, S5, S5II, GH5, GH6 atd.) | Pevná mřížka **17×17×17** a&nbsp;názvy souborů do&nbsp;**8&nbsp;znaků** (převodník název automaticky upraví). |
| **Hald CLUT** | Rastrový (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, přenos presetů z&nbsp;fotoeditorů | Barevná krychle rozvinutá do&nbsp;čtvercového obrazu (Level&nbsp;4–16). |
| **OBS CLUT** | Rastrový (PNG) | OBS Studio, XSplit Broadcaster | Dlaždicová tabulka **64³** o&nbsp;rozměrech **512×512&nbsp;px** (8×8&nbsp;dlaždic). Okamžitě se&nbsp;načítá do&nbsp;videopaměti. |

## Jak zvolit velikost výstupní mřížky (hustotu krychle)

Velikost mřížky určuje, kolik řídicích bodů podél každé ze tří os (Red, Green, Blue) uchovává tabulka 3D&nbsp;LUT. Čím více bodů, tím přesnější a&nbsp;plynulejší jsou přechody&nbsp;— roste však velikost souboru a&nbsp;zátěž při přepočtu barev.

| Mřížka | Řídicí body | Určení a&nbsp;kompatibilita |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Lehká a&nbsp;rychlá varianta pro&nbsp;kamery a&nbsp;náhledové monitory (jediná velikost pro&nbsp;**.VLT**). Kvůli malému počtu bodů má nižší barevnou přesnost. |
| **25×25×25** | 15&nbsp;625 | Kompaktní kompromis mezi rychlostí zpracování a&nbsp;plynulostí tonálních přechodů tam, kde není kritická nejvyšší přesnost barev. |
| **32×32×32** | 32&nbsp;768 | Nativní sudá velikost mřížky pro&nbsp;programy Adobe (které však bez potíží podporují i&nbsp;jiné velikosti). Velmi rychlý hardwarový výpočet. |
| **33×33×33** | 35&nbsp;937 | **Oborový standard** pro&nbsp;DaVinci Resolve, Final Cut Pro, moderní kamery a&nbsp;monitory. Nabízí vysokou přesnost bez viditelných odchylek při rychlém zpracování. |
| **64×64×64** | 262&nbsp;144 | Vysoká přesnost se&nbsp;sudou mřížkou pro&nbsp;hardwarové zpracování v&nbsp;reálném čase (typické pro&nbsp;**Hald CLUT Level&nbsp;8** a&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Maximální přesnost pro&nbsp;filmovou produkci (DaVinci Resolve, Autodesk Flame, Baselight) a&nbsp;archivaci master LUT. Méně vhodná pro&nbsp;reálný čas kvůli vysoké hustotě a&nbsp;lichým stranám. |
| **Jako zdroj (1:1)** | Jako ve&nbsp;zdrojovém souboru | Zachovává původní hustotu krychle bez přepočtu mřížky (vhodné při vzájemném převodu mezi **.CUBE** a&nbsp;**.3DL**). |

> [!NOTE]
> **Sudá nebo lichá mřížka?** V&nbsp;programech a&nbsp;hardwarových zařízeních se&nbsp;tabulky 3D&nbsp;LUT se&nbsp;sudými stranami (**32³**, **64³**) zpracovávají hardwarově o&nbsp;něco rychleji než jejich liché protějšky, protože velikost je&nbsp;mocninou dvou. Tabulky s&nbsp;lichými stranami (**17³**, **33³**, **65³**) však převádějí barvy přesněji, protože obsahují přesný řídicí bod pro&nbsp;neutrální šedou (50&nbsp;%).
>
> Proto se&nbsp;pro&nbsp;foto, video a&nbsp;filmový materiál lépe hodí liché tabulky, zatímco pro&nbsp;živé vysílání jsou ideální tabulky sudé.

---

> [!TIP]
> **Jakou úroveň Hald CLUT zvolit pro&nbsp;export z&nbsp;editoru?** Pro&nbsp;výstupní mřížku **33³** s&nbsp;rezervou postačí vzor **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)**. Pokud připravujete master LUT **65³**, použijte **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** nebo **Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
