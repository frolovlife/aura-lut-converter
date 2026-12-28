<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** je dávkový převodník 3D/1D LUT, vizuální prohlížeč kolekcí LUT a generátor referenčních obrazců (identity) Hald CLUT. Program je určen pro fotografy, kameramany, retušéry, střihače, koloristy, streamery a tvůrce obsahu.

Aplikace funguje kompletně lokálně ve vašem prohlížeči — bez nahrávání souborů na server, bez registrace a bez externích knihoven. Veškeré výpočty probíhají přímo na vašem zařízení pomocí vysoce přesné tetraedrické 3D interpolace.


## Funkce programu

* **Dávkový převod a generování referencí.** Převádějte desítky LUT mezi formáty **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP** (profil), **.ICC**, **.COSTYLEPACK** a **OBS CLUT** se zabalením výsledků do strukturovaného archivu ZIP. Generujte bezztrátové 16bitové šablony **Hald CLUT** (Levels 4–16) a **OBS CLUT** pro tvorbu vlastních tabulek od nuly.
* **Presety a styly z fotoeditorů — připravené pro jakýkoli videoeditor.** Převeďte barevné úpravy z Lightroom, Camera Raw, Capture One, Photoshop nebo Affinity Photo do univerzálních 3D LUT pro DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio a kamerové monitory — nebo naopak vytvářejte barevné profily **.XMP** a styly **.COSTYLEPACK** z existujících LUT.
* **Plnohodnotný vizuální prohlížeč LUT.** Načtěte do fronty celou složku nebo archiv s desítkami tabulek a procházejte je šipkami na klávesnici na velkém vizuálním monitoru. Porovnávejte před / po, hodnoťte barvy na 9 kalibračních tabulkách nebo vlastních fotografiích, upravujte intenzitu LUT (0–100%) a ukládejte srovnávací snímky.
* **Chytrá ochrana proti vadným LUT.** Převodník automaticky kontroluje každý soubor na prázdné (identity) tabulky, šum a zrno, artefakty doostření, nespojitosti křivek a prostorové efekty, jako je vinětace.
* **Naprosté soukromí a okamžitá rychlost.** Vaše zdrojové soubory, komerční presety a testovací fotografie nikdy neopustí váš počítač. Podporuje barevné prostory **sRGB** a **Display P3** i volitelné ukládání nastavení a nahraných fotografií v prohlížeči.
* **Pohodlné ovládání klávesnicí a 20 jazyků.** Úplná lokalizace rozhraní a dokumentace s přepínáním za chodu a rychlé klávesové zkratky pro práci bez zbytečného klikání.

Podrobné technické parametry, popis formátů a doporučení pro volbu hustoty mřížky najdete v části [Technické specifikace a přehled formátů](help-specs.md).

## Historie verzí

Úplný seznam změn si můžete přečíst na stránce [Historie verzí](changelog.md).

## O autorovi

**Aura LUT Converter** vytvořil **Alexey Frolov**, ruský fotograf, retušér a&nbsp;tvůrce obsahu. Projekt vznikl z&nbsp;nedostatku nástroje, který by byl zároveň lehký, rychlý a&nbsp;spolehlivý při převodu a&nbsp;kontrole tabulek LUT&nbsp;— a&nbsp;to i&nbsp;mezi komerčním softwarem.

Repozitář projektu je&nbsp;dostupný na&nbsp;[GitHubu](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Původní rozhraní a&nbsp;dokumentace byly napsány v&nbsp;ruštině. Překlady do&nbsp;ostatních jazyků vznikly s&nbsp;pomocí AI. Pokud narazíte na&nbsp;nepřesnost nebo chcete nahlásit chybu, založte prosím **Issue** nebo **Pull Request** na&nbsp;GitHubu v&nbsp;angličtině nebo ruštině.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*Tento projekt není přidružen, spojen, autorizován, schválen ani jakýmkoli způsobem oficiálně propojen se společnostmi Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio atd. Všechny názvy produktů, společností a loga jsou ochrannými známkami™ nebo registrovanými® ochrannými známkami jejich příslušných vlastníků.*
