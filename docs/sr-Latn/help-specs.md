# Tehničke karakteristike i pregled formata

Detaljan opis mogućnosti aplikacije **Aura LUT Converter**, podržanih formata datoteka i preporuka za izbor gustine 3D mreže.

## Tehničke karakteristike

* **Generisanje referenci (Identity CLUT):**
  * 16-bitne rasterske tabele **Hald CLUT** bez gubitaka (**PNG**) za nivoe **Level 4–16** (mreže od 16³ do 256³).
  * 16-bitni etalon **OBS CLUT** (512×512 px, mreža 64³ u rasporedu 8×8 pločica) za OBS Studio i XSplit.
* **Uvoz i dekodiranje formata:**
  * **Rasterske tabele Hald CLUT i OBS CLUT:** **PNG** (8/16 bita, RGB/RGBA) i **TIFF** (8/16 bita, RGB/RGBA, bez kompresije ili sa **LZW** i **ZIP/Deflate** kompresijom u IBM i Macintosh redosledu bajtova).
  * **Tekstualni i XML 3D LUT:** **.CUBE** (bilo koja kubična veličina i opseg DOMAIN_MIN / DOMAIN_MAX, uključujući prošireni), **.3DL** (automatsko prepoznavanje dubine 8/10/12/16 bita, podrška za ulaznu shaper tabelu), **.CSP** (CineSpace sa podrškom za 1D pre-LUT krive), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML sa 3D tabelom) i **.XMP** (samo ugrađeni 3D LUT-ovi profila Adobe Lightroom i Camera Raw).
  * **Profili boja i paketi stilova:** **.ICC** / **.ICM** (profili boja uređaja sa oznakama A2B0/B2A0 / mft1/mft2/mAB/mBA) i **.COSTYLEPACK** (paketi stilova Capture One sa ugrađenim **.ICC** i **.COSTYLE** datotekama) uz automatsko raspakivanje svih tabela iz arhive paketa.
  * **Tekstualni 1D LUT:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** sa direktnim razvijanjem 1D krivih u ciljnu 3D mrežu pri izvozu (ili u **65³** u režimu **„Kao kod izvora (1:1)“**).
  * **Arhive i folderi:** automatsko rekurzivno učitavanje foldera prevlačenjem i raspakivanje **ZIP** arhiva uz uklanjanje duplikata.
  * **Protočni cevovod sa minimalnom potrošnjom memorije:** 1D tabele se čuvaju u redu čekanja kao izvorne krive i razvijaju se u 3D mrežu datoteku po datoteku pri izvozu, dok teške 3D tabele (preko 65³) oslobađaju RAM odmah nakon provere pri uvozu i učitavaju se po potrebi.
* **Kontrola kvaliteta i dijagnostika:**
  * Provera zaglavlja, dubine boja, modela boja (isključivanje CMYK i nijansi sive), kvadratnog oblika i dozvoljene rezolucije rasterskih tabela.
  * Automatska analiza 3D kocke na prazne (identity) tabele, prisustvo šuma i zrna, izoštravanje (sharpening / mikrokontrast), prekide krivih i prostornu neravnomernost (vinjetiranje, gradijenti, maske).
* **Grupna konverzija i pakovanje:**
  * Istovremeno učitavanje više datoteka prevlačenjem (Drag & Drop) ili preko dijaloga za izbor uz fleksibilno upravljanje redom čekanja (izbor, inverzija, sortiranje, uklanjanje) i automatsko preskakanje praznih operacija (konverzija datoteke u isti format i veličinu).
  * Tetraedarska 3D interpolacija referentnih tačaka (ako se ulazna i izlazna mreža razlikuju) za najvišu preciznost konverzije.
  * Pakovanje kreiranih datoteka u jedinstvenu **ZIP** arhivu sa automatskim raspoređivanjem po podfolderima pri izboru više izlaznih formata.
* **Izvoz:**
  * **.CUBE** — industrijski standard sa 32-bitnom preciznošću sa pokretnim zarezom (32-bit float).
  * **.3DL** — 12-bitni celobrojni format (0–4095) sa 10-bitnom shaper tabelom (0–1023).
  * **.CSP** — CineSpace format sa 32-bitnom preciznošću sa pokretnim zarezom (sve krive se direktno ugrađuju u 3D kocku).
  * **.VLT** — 12-bitni format za kamere Panasonic VariCam i Lumix (fiksna mreža 17³ i automatsko prilagođavanje naziva datoteka standardu 8.3).
  * **.XMP** — kreativni profil Adobe Lightroom i Camera Raw sa ugrađenom 3D tabelom.
  * **.ICC** — profil boja uređaja sa tabelom konverzije A2B0 (mft2).
  * **.COSTYLEPACK** — gotov paket stila za Capture One sa datotekama **.ICC** i **.COSTYLE**.
  * **OBS CLUT** — 16-bitni rasterski **PNG** bez gubitaka (512×512 px, mreža 64³ u rasporedu 8×8 pločica).
* **Vizuelni monitor i upravljanje:**
  * Izbor opsega boja pregleda (**sRGB** / **Display P3**) sa automatskim prepoznavanjem podrške monitora.
  * Poređenje pre / posle u realnom vremenu sa pokretnom zavesom, brzim prebacivanjem režima («Zavesa», «LUT», «Original») i podešavanjem intenziteta LUT-a (0–100%).
  * 9 proceduralnih kalibracionih tabela sa ugrađenim objašnjenjima i učitavanje do 15 sopstvenih fotografija sa opcionim čuvanjem između sesija.
  * Brzo čuvanje snimaka poređenja u **JPG** ili **PNG** (uz podešavanje kvaliteta i osnovnog formata u Podešavanjima i čuvanje u oba formata tasterima <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> i <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Potpuna lokalizacija interfejsa i ugrađene dokumentacije na 20 jezika sa trenutnim prebacivanjem i prečicama na tastaturi.

## Pregled formata datoteka

| Format | Tip | Gde se koristi | Osobine |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Tekstualni (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN itd. | Univerzalni industrijski standard sa pokretnim zarezom. Podržava sve veličine mreže. |
| **.3DL** | Tekstualni (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, profesionalni LUT-boksovi | Koristi celobrojne vrednosti (obično 10- ili 12-bitne) sa shaper tabelom. |
| **.CSP** | Tekstualni (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Format sa pokretnim zarezom i podrškom za prethodne 1D krive (pre-LUT). |
| **.VLT** | Tekstualni (1D / 3D) | Kamere Panasonic VariCam i serije Lumix (S1H, S5, S5II, GH5, GH6 itd.) | Fiksna mreža **17×17×17** i nazivi datoteka do **8 znakova** (konvertor automatski prilagođava naziv). |
| **.XMP** | XML / Profil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Kreativni profil sa ugrađenim 3D LUT-om. Preseti sa klizačima obrade nisu direktno podržani. |
| **.ICC / .ICM** | Binarni profil (3D) | Sistemsko upravljanje bojama, Photoshop, Capture One, Affinity Photo | Profil boja uređaja sa višedimenzionalnom tabelom konverzije (A2B0 / B2A0). |
| **.COSTYLEPACK** | Paket stila (3D) | Capture One | Paket stilova Capture One sa ugrađenim **.ICC** i **.COSTYLE**. Pri uvozu se izdvajaju sve tabele iz paketa. |
| **Hald CLUT** | Rasterski (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, prenos preseta iz foto-editora | Kocka boja razvijena u kvadratnu sliku (**Level 4–16**). |
| **OBS CLUT** | Rasterski (**PNG**) | OBS Studio, XSplit Broadcaster | Tabela od pločica **64³** veličine **512×512 px** (8×8 pločica). Trenutno se učitava u video memoriju. |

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
