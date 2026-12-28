# Technické specifikace a přehled formátů

Podrobný popis možností aplikace **Aura LUT Converter**, podporovaných formátů souborů a doporučení pro volbu hustoty 3D mřížky.

## Technické specifikace

* **Generování referencí (Identity CLUT):**
  * Bezztrátové 16bitové rastrové tabulky **Hald CLUT** (**PNG**) pro úrovně **Level 4–16** (mřížky od 16³ do 256³).
  * 16bitový etalon **OBS CLUT** (512×512 px, mřížka 64³ v dlaždicovém rozložení 8×8) pro OBS Studio a XSplit.
* **Import a dekódování formátů:**
  * **Rastrové tabulky Hald CLUT a OBS CLUT:** **PNG** (8/16 bitů, RGB/RGBA) a **TIFF** (8/16 bitů, RGB/RGBA, bez komprese nebo s kompresí **LZW** a **ZIP/Deflate** v pořadí bajtů IBM a Macintosh).
  * **Textové a XML 3D LUT:** **.CUBE** (libovolná kubická velikost a rozsah DOMAIN_MIN / DOMAIN_MAX včetně rozšířeného), **.3DL** (automatická detekce bitové hloubky 8/10/12/16 bitů, podpora vstupní shaper tabulky), **.CSP** (CineSpace s podporou křivek 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML s 3D tabulkou) a **.XMP** (pouze vestavěné 3D LUT profilů Adobe Lightroom a Camera Raw).
  * **Barevné profily a balíčky stylů:** **.ICC** / **.ICM** (barevné profily zařízení se značkami A2B0/B2A0 / mft1/mft2/mAB/mBA) a **.COSTYLEPACK** (balíčky stylů Capture One s vestavěnými soubory **.ICC** a **.COSTYLE**) s automatickým rozbalením všech tabulek z archivu balíčku.
  * **Textové 1D LUT:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** s přímým rozvinutím 1D křivek do cílové 3D mřížky při exportu (nebo do **65³** v režimu **„Jako u zdroje (1:1)“**).
  * **Archivy a složky:** automatické rekurzivní načítání složek při přetažení a rozbalování **ZIP** archivů s odfiltrováním duplicit.
  * **Proudový kanál s minimální spotřebou paměti:** 1D tabulky jsou ve frontě uloženy jako původní křivky a do 3D mřížky se rozvíjejí po jednom souboru při exportu, zatímco objemné 3D tabulky (nad 65³) uvolní RAM ihned po kontrole při importu a načítají se na vyžádání.
* **Kontrola kvality a diagnostika:**
  * Kontrola hlaviček, barevné hloubky, barevného modelu (vyřazení CMYK a stupňů šedi), čtvercového poměru stran a přípustného rozlišení rastrových tabulek.
  * Automatická analýza 3D krychle na prázdné (identity) tabulky, přítomnost šumu a zrna, doostřování (sharpening / mikrokontrast), přerušení křivek a prostorovou nerovnoměrnost (vinětace, přechody, masky).
* **Dávkový převod a balení:**
  * Současné načtení více souborů přetažením (Drag & Drop) nebo přes dialog výběru s flexibilní správou fronty (výběr, inverze, řazení, odstranění) a automatickým přeskočením prázdných operací (převod souboru do stejného formátu a velikosti).
  * Tetraedrická 3D interpolace řídicích bodů (pokud se vstupní a výstupní mřížky liší) pro nejvyšší přesnost převodu.
  * Zabalení vytvořených souborů do jediného **ZIP** archivu s automatickým rozdělením do podsložek při výběru více výstupních formátů.
* **Export:**
  * **.CUBE** — oborový standard s 32bitovou přesností s plovoucí desetinnou čárkou (32-bit float).
  * **.3DL** — 12bitový celočíselný formát (0–4095) s 10bitovou shaper tabulkou (0–1023).
  * **.CSP** — formát CineSpace s 32bitovou přesností s plovoucí desetinnou čárkou (všechny křivky se zapékají přímo do 3D krychle).
  * **.VLT** — 12bitový formát pro kamery Panasonic VariCam a Lumix (pevná mřížka 17³ a automatické přizpůsobení názvů souborů standardu 8.3).
  * **.XMP** — kreativní profil Adobe Lightroom a Camera Raw s vestavěnou 3D tabulkou.
  * **.ICC** — barevný profil zařízení s převodní tabulkou A2B0 (mft2).
  * **.COSTYLEPACK** — hotový balíček stylu pro Capture One se soubory **.ICC** a **.COSTYLE**.
  * **OBS CLUT** — 16bitový rastrový **PNG** bez ztrát (512×512 px, mřížka 64³ v rozložení 8×8 dlaždic).
* **Vizuální monitor a ovládání:**
  * Volba barevného gamutu náhledu (**sRGB** / **Display P3**) s automatickou detekcí podpory monitoru.
  * Porovnání před / po v reálném čase s posuvnou clonou, rychlým přepínáním režimů („Clona“, „LUT“, „Originál“) a nastavením intenzity LUT (0–100%).
  * 9 procedurálních kalibračních tabulek s vestavěnými popisky a načtení až 15 vlastních fotografií s volitelným uložením mezi relacemi.
  * Rychlé ukládání srovnávacích snímků do **JPG** nebo **PNG** (s nastavením kvality a výchozího formátu v Nastavení a ukládáním do obou formátů klávesami <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> a <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Úplná lokalizace rozhraní a vestavěné dokumentace do 20 jazyků s přepínáním za chodu a klávesovými zkratkami.

## Přehled formátů souborů

| Formát | Typ | Kde se používá | Vlastnosti |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Textový (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN aj. | Univerzální oborový standard s plovoucí desetinnou čárkou. Podporuje libovolné velikosti mřížky. |
| **.3DL** | Textový (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, profesionální LUT boxy | Používá celočíselné hodnoty (obvykle 10- nebo 12bitové) se shaper tabulkou. |
| **.CSP** | Textový (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Formát s plovoucí desetinnou čárkou a podporou předběžných 1D křivek (pre-LUT). |
| **.VLT** | Textový (1D / 3D) | Kamery Panasonic VariCam a řady Lumix (S1H, S5, S5II, GH5, GH6 aj.) | Pevná mřížka **17×17×17** a názvy souborů do **8 znaků** (převodník název upraví automaticky). |
| **.XMP** | XML / Profil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Kreativní profil s vestavěným 3D LUT. Presety s posuvníky vyvolání nejsou přímo podporovány. |
| **.ICC / .ICM** | Binární profil (3D) | Systémová správa barev, Photoshop, Capture One, Affinity Photo | Barevný profil zařízení s vícerozměrnou převodní tabulkou (A2B0 / B2A0). |
| **.COSTYLEPACK** | Balíček stylu (3D) | Capture One | Balíček stylů Capture One s vestavěnými **.ICC** a **.COSTYLE**. Při importu se extrahují všechny tabulky z balíčku. |
| **Hald CLUT** | Rastrový (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, přenos presetů z fotoeditorů | Barevná krychle rozvinutá do čtvercového obrazu (**Level 4–16**). |
| **OBS CLUT** | Rastrový (**PNG**) | OBS Studio, XSplit Broadcaster | Dlaždicová tabulka **64³** o rozměrech **512×512 px** (8×8 dlaždic). Okamžitě se načítá do videopaměti. |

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
