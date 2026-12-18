# Historie verzí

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
