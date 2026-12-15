# Často kladené otázky (FAQ)

<details>
<summary>Nahrávají se&nbsp;moje fotografie a&nbsp;tabulky LUT na&nbsp;nějaký server?</summary>

Ne. Veškeré zpracování, generování tabulek, vykreslování náhledu i&nbsp;balení do&nbsp;archivu ZIP probíhá výhradně v&nbsp;operační paměti vašeho prohlížeče. Vaše soubory a&nbsp;autorské presety nikdy neopustí váš počítač.
</details>

<details>
<summary>Jakou úroveň Hald CLUT a&nbsp;velikost výstupní LUT zvolit?</summary>

Pro&nbsp;naprostou většinu úloh při zpracování fotografií a&nbsp;videa je&nbsp;optimální vygenerovat referenční obrazec **Level&nbsp;8 (512×512&nbsp;px)** a&nbsp;při převodu zvolit mřížku **33×33×33**. Pokud pracujete s&nbsp;jemnými přechody oblohy nebo logaritmickým materiálem (Log) ve&nbsp;filmových projektech, použijte **Level&nbsp;12** nebo **Level&nbsp;16** a&nbsp;výstupní mřížku **65×65×65**.
</details>

<details>
<summary>Proč pro&nbsp;Hald CLUT používat 16bitové PNG místo běžného 8bitového PNG nebo JPEG?</summary>

8bitový obrázek uchovává pouze 256&nbsp;úrovní jasu na&nbsp;kanál&nbsp;— při vytváření husté LUT (**Level&nbsp;8** a&nbsp;vyšší) to nestačí, a&nbsp;na&nbsp;jemných přechodech oblohy a&nbsp;pleti tak vznikají viditelné schody (banding). Stejně tak je&nbsp;přísně nevhodné ukládat Hald CLUT ve&nbsp;formátu **JPEG**, protože ztrátová komprese zkresluje přesné hodnoty pixelů a&nbsp;ničí barevnou krychli. Používejte výhradně **bezztrátový 16bitový formát PNG nebo TIFF**.
</details>

<details>
<summary>Proč se&nbsp;po&nbsp;načtení Hald CLUT zobrazilo varování před vinětací, šumem nebo doostřením?</summary>

3D&nbsp;LUT uchovává pouze globální transformaci barev («jaká barva vstupuje&nbsp;→ jaká barva vystupuje») a&nbsp;fyzicky nedokáže reprodukovat lokální efekty&nbsp;— vinětaci, filmové zrno, doostření, Texture, Clarity ani Dehaze. Pokud tyto posuvníky nebyly v&nbsp;Lightroomu, Camera Raw nebo Capture One před exportem tabulky Hald vypnuty, promění se&nbsp;v&nbsp;náhodné barevné skvrny a&nbsp;artefakty. Převodník vás na&nbsp;to předem upozorní.
</details>

<details>
<summary>Proč se&nbsp;kontrola vad někdy mýlí?</summary>

Při opakovaném ukládání hotových souborů **.CUBE** nebo **.3DL** s&nbsp;výraznou změnou hustoty mřížky (např.&nbsp;z&nbsp;**17³** na&nbsp;**65³**) nebo při extrémně kontrastních uměleckých křivkách může matematická interpolace připomínat algoritmu mikrokontrast nebo zrno. Přesto v&nbsp;drtivé většině případů funguje spolehlivě a&nbsp;algoritmus se&nbsp;neustále zdokonaluje.
</details>

<details>
<summary>Proč byl můj soubor .VLT přejmenován na&nbsp;krátký název o&nbsp;8&nbsp;znacích a&nbsp;dostal mřížku 17³?</summary>

Kompaktní velikost krychle **17³** a&nbsp;krátké názvy ve&nbsp;standardu **8.3** (až 8&nbsp;latinských znaků bez mezer) jsou technické požadavky starších kamer řady **Panasonic VariCam a&nbsp;Lumix**, které se&nbsp;při natáčení stále hojně používají. Aby firmware těchto kamer soubor spolehlivě rozpoznal z&nbsp;paměťové karty, převodník automaticky přizpůsobí název i&nbsp;hustotu mřížky tomuto standardu.
</details>

<details>
<summary>Proč jsou některé soubory přeskakovány se&nbsp;stavem «Již .CUBE 33³»?</summary>

Pokud má vstupní soubor již naprosto stejný formát a&nbsp;velikost mřížky, jaké byly zvoleny na&nbsp;výstupu (např.&nbsp;převádíte **.CUBE 33³** na&nbsp;**.CUBE 33³**), převodník jej přeskočí, aby zbytečně nepřepisoval totožný soubor. Chcete-li tabulku uložit v&nbsp;jiném formátu nebo změnit hustotu krychle, zvolte příslušný formát nebo velikost mřížky.
</details>

<details>
<summary>Proč se&nbsp;mohou barvy v&nbsp;náhledu mírně lišit od mého videoeditoru nebo přehrávače?</summary>

Zobrazení ovlivňuje barevný gamut vašeho monitoru (**sRGB** nebo **Display P3**&nbsp;— přepínatelný v&nbsp;záhlaví převodníku) a&nbsp;barevný prostor zdrojového materiálu (**Rec.709** oproti **Log / HLG / PQ**). Převodník aplikuje LUT přímo v&nbsp;prostoru zvoleného gamutu, bez skrytých systémových posunů gama a&nbsp;dodatečných barevných úprav editoru.
</details>

<details>
<summary>K&nbsp;čemu OBS Studio potřebuje formát OBS CLUT, když už rozumí .CUBE?</summary>

Formát **OBS CLUT** je&nbsp;nativní textura pro&nbsp;OBS Studio o&nbsp;rozměrech **512×512&nbsp;px** (mřížka 64³), která se&nbsp;načítá přímo do&nbsp;videopaměti bez parsování textových souřadnic a&nbsp;přepočítávání mřížky. V&nbsp;praxi to přináší tři výhody:
1. **Okamžité spuštění a&nbsp;přepínání scén** bez mikrosekání, i&nbsp;když je&nbsp;na&nbsp;zdrojích aktivních více náročných LUT.
2. **Vyšší hustota tabulky (64³)** oproti standardním **.CUBE** (33³), což zabraňuje vzniku schodků na&nbsp;jemných přechodech pozadí nebo osvětlení streamera.
3. **Nižší zátěž GPU v&nbsp;reálném čase:** nativní 2D&nbsp;texturu ve&nbsp;formátu PNG/RGBA čte shader OBS přímo s&nbsp;hardwarovou bilineární filtrací, což je&nbsp;znatelné zejména na&nbsp;slabších počítačích a&nbsp;noteboocích s&nbsp;integrovanou grafikou.
</details>

<details>
<summary>Lze přenést preset z&nbsp;Lightroomu nebo Photoshopu do&nbsp;formátu pro&nbsp;OBS Studio?</summary>

Ano, a&nbsp;to bez dvojité konverze: v&nbsp;generátoru rovnou vyberte referenční obrazec **OBS CLUT (512×512&nbsp;px)**, aplikujte na&nbsp;něj svůj preset v&nbsp;Lightroomu nebo Photoshopu a&nbsp;exportujte jako 16bitové PNG&nbsp;— výsledný soubor je&nbsp;připraven k&nbsp;použití ve&nbsp;filtru «Použít LUT» v&nbsp;OBS Studio. Podrobnosti o&nbsp;správném přenosu presetů najdete v&nbsp;článcích o&nbsp;[Lightroomu](help-lightroom.md) a&nbsp;[Photoshopu](help-photoshop.md).
</details>

<details>
<summary>Proč se&nbsp;moje 1D&nbsp;LUT převádějí na&nbsp;3D&nbsp;krychli 65³?</summary>

Formáty **.3DL**, **.VLT**, **Hald CLUT** a&nbsp;**OBS CLUT** jsou ze&nbsp;své podstaty trojrozměrné (3D). Abyste mohli své 1D&nbsp;křivky používat v&nbsp;jakýchkoli programech, kamerách a&nbsp;streamovacích přehrávačích bez nejmenší ztráty plynulosti tonálních přechodů, převodník automaticky rozvine 1D&nbsp;tabulku do&nbsp;husté 3D&nbsp;krychle o&nbsp;rozměrech **65×65×65**.
</details>

<details>
<summary>Proč některé moje 1D&nbsp;LUT nejsou správně rozpoznány?</summary>

Různé programy a&nbsp;kalibrátory mohou používat stejnou příponu souboru (např.&nbsp;**.lut**, **.1dl** nebo **.1dlut**) pro&nbsp;strukturálně odlišné formáty&nbsp;— od&nbsp;textových tabulek Iridas po&nbsp;proprietární binární soubory, křivky s&nbsp;nestandardními hlavičkami nebo tabulky s&nbsp;vestavěným shaperem. Vzhledem k&nbsp;absenci jednotného standardu pro&nbsp;tyto přípony nedokáže univerzální parser vždy jednoznačně rozpoznat vzácný dialekt. V&nbsp;takových případech se&nbsp;doporučuje tabulku předem exportovat z&nbsp;původního programu do&nbsp;standardního formátu **.CUBE**.
</details>
