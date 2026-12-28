# Historie verzí

## v2.1

### Novinky
* **Streamovací zpracování s minimální spotřebou paměti.** 1D LUT se při importu již nerozbalují do objemných 3D polí: v paměti zůstává pouze výchozí 1D křivka, která se v monitoru vykresluje přímo na GPU a do 3D mřížky se převádí po jednom souboru až při exportu. Objemné 3D tabulky (nad 65³, včetně Hald CLUT Level 12/16 a .CUBE 256³) uvolní operační paměť ihned po kontrole při importu a načítají se na vyžádání (s mezipamětí pro poslední 2 soubory a mikro-zpožděním při rychlém listování frontou pomocí klávesnice). Streamovací režim mírně zpomaluje dávkovou konverzi a otevírání velkých snímků v monitoru, ale výrazně šetří RAM – umožňuje mít ve frontě stovky velkých tabulek bez omezení souběžně spuštěných programů DaVinci Resolve, Photoshop a dalších náročných aplikací.
* **Indikátor načítání objemných LUT v monitoru.** Při otevírání velkých tabulek se okno náhledu (včetně dělicí čáry a úchytu) jemně ztlumí se středovým indikátorem čekání a tlačítko i klávesové zkratky pro snímek obrazovky se do připravení snímku dočasně zablokují.

* **Upozornění při importu velkých ZIP archivů.** Při pokusu o načtení archivu většího než 200&nbsp;MB program předem upozorní na riziko nedostatku paměti vyhrazené prohlížeči při rozbalování a vyžádá si potvrzení před otevřením.
### Změny
* **Plné vykreslování na GPU v monitoru.** Hardwarová akcelerace WebGL2 nyní pokrývá nejen hlavní vykreslovací jádro náhledu, ale i celý procedurální generátor kalibračních tabulek.
* **Adaptivní podpora 4K obrázků a HiDPI displejů.** Limit rozlišení uživatelských fotografií v monitoru byl navýšen na 3840 px (4K) a rozlišení testovacích tabulek se automaticky přizpůsobuje hustotě pixelů obrazovky.

### Opravy
* **Import .CMS (FilmLight Nucoda).** Opravena chyba rozpoznávání hlavičky, kvůli které byly platné soubory .cms odmítány jako nepodporované.
* **Falešná varování u 1D LUT.** Kalibrován detektor nespojitostí pro logaritmické a filmové 1D křivky se strmým počátečním nárůstem.
* **Vyladění rozhraní.** Řádky souborů ve frontě se nyní bez posuvníku roztahují symetricky a při jeho zobrazení se úhledně zúží.

## v2.0

Zásadní architektonická aktualizace: **Aura LUT Converter** se proměnil z jednoduché utility v plnohodnotný studiový nástroj pro práci s barvami, analýzu tabulek a vizuální kontrolu.

* **Třípanelové studiové rozhraní.** Pracovní plocha je přepracována podle logiky koloristických systémů: generátor referenčních tabulek a konvertor vlevo, velký vizuální monitor uprostřed a galerie testovacích tabulek a fotografií vpravo.
* **Nové formáty, barevné profily a archivy.** Přidán import a export do **.CSP** (s podporou vstupních křivek 1D Pre-LUT), **XMP profilů** pro Adobe Lightroom a Camera Raw, barevných profilů **.ICC** / **.ICM** a balíčků stylů **.COSTYLEPACK** pro Capture One, stejně jako automatické rozbalování **ZIP archivů** při importu.
* **Rozšířená podpora 1D LUT.** Implementován import profesionálních studiových 1D tabulek: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planární a prokládaný), **Truelight Cube**, **Digital Vision Nucoda** a také **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** a **.TXT**.
* **Flexibilní řízení dynamického rozsahu.** Přidáno zachování rozšířeného HDR rozsahu bez ořezu (pro **.CUBE** a **.CSP**), měkká komprese na hranicích rozsahu (*Soft Knee*) a možnost vyloučit vstupní 1D křivky při importu **.CSP**.
* **Hardwarový GPU engine vizuálního monitoru.** Vykreslování náhledu je plně postaveno na **WebGL2** s hardwarovými 3D texturami a výpočty v plovoucí desetinné čárce, což mnohonásobně zrychlilo práci ve vysokém rozlišení a u hustých mřížek.
* **Nové možnosti zobrazení.** Přidána testovací tabulka neonových a vysoce sytých barev a konfigurovatelné ukládání snímků náhledu do **JPG / PNG** s nastavením kvality.
* **Vyšší přesnost diagnostiky.** Vylepšeny algoritmy analýzy LUT, díky čemuž kontrola vad a anomálií pracuje přesněji.
* **Jednotná nabídka nastavení.** Všechny parametry práce, barevného gamutu, snímků, matematického zpracování a ladicích protokolů jsou soustředěny na jednom místě v hlavní nabídce s flexibilním ukládáním voleb.
* **Funkčnější fronta souborů.** Přidáno přetahování položek pro změnu pořadí zpracování, flexibilní výběr souborů a aktualizovaná telemetrie stavu úloh.
* **Pokročilé ovládání z klávesnice.** Výrazně rozšířené klávesové zkratky pro navigaci ve frontě a galerii, přepínání režimů monitoru, ukládání snímků a posouvání dokumentace.
* **Přepracovaná dokumentace.** Vestavěná nápověda byla zásadně dopracována, rozšířena a uvedena do plného souladu s novou architekturou ve všech 20 jazycích.
* **Obnovený vizuální styl a logo.** Logo bylo přepracováno na principech čistého minimalismu a funkcionalismu, kde forma přísně následuje obsah: strohá krychle se směrovými šipkami výstižně vyjadřuje podstatu konverze LUT a transformace barev.

## v1.2

### Novinky
* Přidán plynulý posuvník intenzity LUT (0%–100%) v panelu náhledu s hardwarovou akcelerací a obnovením na 100% dvojitým kliknutím na popisek nebo procentuální hodnotu.
* Přidáno tlačítko **Odebrat vadné** v záhlaví fronty, které umožňuje jedním kliknutím vyčistit seznam od souborů s chybami, přeskočených položek a diagnostických varování.
* Přidány nové klávesové zkratky pro výběr ve frontě souborů: vybrat vše, zrušit výběr, invertovat výběr, přepnout výběr aktuálního řádku a přepínat výběr s posunem nahoru/dolů (všechny zkratky jsou uvedeny v taháku).
* Přidán stručný průvodce **Přehled rozhraní a modulů programu** do sekce **Nápověda** ve všech 20 jazycích.
* Přidáno automatické upozornění při vydání nové verze s rychlým přechodem do historie verzí.

### Změny
* Číslo aktuální verze se nyní zobrazuje vedle hlavního názvu v záhlaví programu.
* Do komentářů v záhlaví exportovaných souborů .CUBE a .3DL se zapisuje číslo verze, pomocí které byly tyto soubory vytvořeny. To pomůže rychleji diagnostikovat chyby převodu, pokud budou zjištěny.
* Přepracován tahák **Klávesové zkratky** do modulárního dvousloupcového zobrazení s ikonami akcí myši a symboly kláves macOS.
* Přepínání náhledu (zap./vyp.) bylo přesunuto na klávesu <kbd>0</kbd> a klávesa <kbd>\</kbd> byla přidána jako zástupná zkratka pro režim rozděleného zobrazení.
* Vylepšeno rozvržení a pozadí potvrzovacího dialogu odstranění.
* Proveden refaktoring správy fronty souborů, potvrzovacího okna a vykreslování náhledu do čistých, samostatných modulů s okamžitou aktualizací výběru.

### Opravy
* Klávesové zkratky pro přepínání režimů náhledu (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) nyní spolehlivě fungují na hlavní klávesnici při jakémkoli rozložení.
* Opraveno ukotvení počátečního bodu při výběru rozsahu souborů pomocí <kbd>Shift</kbd> + Kliknutí ve frontě.
* Sjednoceny velikosti ikon informací a nápovědy v rozhraní i dokumentaci.

## v1.1

### Novinky
* Přidána možnost vybírat neplatné a nepodporované soubory ve frontě (kliknutím nebo z klávesnice) pro rychlé odebrání klávesami <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Přidán vícenásobný výběr souborů ve frontě pomocí <kbd>Ins</kbd>, myši a modifikačních kláves s počítadlem vybraných souborů a dialogem potvrzení odstranění (všechny zkratky jsou uvedeny v taháku).
* Přidáno zobrazení ikony chyby uprostřed oblasti náhledu při výběru neplatného souboru.
* Přidána tlačítka rychlého přepínání režimů zobrazení (Rozdělené zobrazení, S LUT, Bez LUT) vedle výběru testovacích tabulek.

### Změny
* Písmo MPLUSRounded1c bylo nahrazeno variabilním písmem Noto Sans JP a pojmenování CJK písem bylo sjednoceno ve stylech dokumentace.
* Zkráceny chybové zprávy ověření souborů a formátů ve všech 20 jazycích.
* Klávesy <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> a <kbd>End</kbd> byly přeřazeny na navigaci ve frontě souborů a přepínání režimů náhledu bylo přesunuto na <kbd>/</kbd>, <kbd>+</kbd> a <kbd>-</kbd>.
* Překresleny ilustrace maskotů v oblasti náhledu.
* Změněno pořadí odznaků v záhlaví souborů README.

### Opravy
* Odstraněno zalamování dlouhých chybových zpráv na dva řádky a jejich překrývání s ikonami ve frontě souborů.
* Zarovnáno levé odsazení číslovaných seznamů, seznamů s odrážkami a seznamů úkolů uvnitř rozbalovacích bloků v dokumentaci.
* Zajištěno plynulé posouvání fronty souborů bez ořezávání okraje aktivní položky při navigaci z klávesnice.

## v1.0

První veřejné vydání **Aura LUT Converter** — samostatné webové aplikace bez externích závislostí pro místní generování, převod, diagnostiku a náhled 3D a 1D LUT přímo v prohlížeči.

### Hlavní funkce
* **Generátor etalonů:** 16bitové bezztrátové šablony PNG Hald CLUT (úrovně 4–16) a OBS CLUT (dlaždicové rozložení 8×8).
* **Víceformátový import a export:** plná podpora .CUBE, .3DL (s 10bitovou tabulkou shaper), .VLT (Panasonic VariCam / Lumix s automatickými názvy souborů 8.3), 1D LUT (.1DLUT, .1DL, .ILUT, .LUT) a 8/16bitových obrázků PNG / TIFF Hald a OBS CLUT.
* **Vysoce přesná 3D interpolace:** tetraedrická interpolace pro libovolné velikosti mřížek (17³, 25³, 32³, 33³, 64³, 65³ nebo 1:1).
* **Chytrá diagnostika LUT:** automatická detekce prázdných tabulek (identity), filmového zrna a šumu, haló efektů doostření a prostorové nerovnoměrnosti (vinětace a přechodů).
* **Náhled Před / Po v reálném čase:** interaktivní clona, podpora barevných prostorů sRGB a Display P3, 8 procedurálních testovacích tabulek a načítání vlastních fotografií.
* **20 jazyků a offline dokumentace:** plná lokalizace rozhraní, vestavěné dokumentace a souborů README.
