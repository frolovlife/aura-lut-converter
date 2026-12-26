# Nastavení programu

Podrobný průvodce všemi sekcemi nabídky **Nastavení**, pravidly výběru barevného prostoru zobrazení (**sRGB** / **Display P3**) a pokročilými parametry zpracování tonálního rozsahu při převodu LUT.

## 1. Ukládání parametrů

Tato sekce určuje, jaká nastavení a pracovní data si **Aura LUT Converter** pamatuje v místním úložišti vašeho prohlížeče mezi relacemi:

* **Velikost mřížky (v generátoru)** — pamatuje si zvolenou úroveň **Hald CLUT** (Level 4–16 nebo OBS CLUT) v generátoru etalonů.
* **Výstupní formát LUT** — ukládá vámi zaškrtnuté formáty exportu (**.CUBE**, **.3DL**, **.XMP** aj.).
* **Velikost výstupní mřížky** — pamatuje si zvolenou hustotu výsledné krychle (17³–65³ nebo „1:1“).
* **Stav zobrazení** — pamatuje si, zda je vizuální monitor zapnutý nebo vypnutý, i zvolený režim zobrazení („Rozdělené zobrazení“, „Pouze LUT“ nebo „Originál“).
* **Nahrané fotografie** — ukládá do databáze prohlížeče vámi přidané vlastní fotografie (až 15 snímků), abyste je nemuseli nahrávat znovu při každém otevření programu.
* **Aktivní tabulky a fotografie** — ukládá stav všech jednotlivých i společných přepínačů v galerii kalibračních tabulek a vlastních fotografií.
* **Aktuální testovací tabulka nebo fotografie** — pamatuje si konkrétní tabulku nebo fotografii, která byla otevřena ve vizuálním monitoru při zavření karty.

> [!NOTE]
> Veškerá uložená nastavení a fotografie jsou uchovávána výhradně lokálně ve vašem prohlížeči a nikdy se neodesílají do sítě. V anonymním režimu (soukromém okně) prohlížeč tato data smaže ihned po zavření okna.

## 2. Možnosti

Obecná nastavení zobrazení rozhraní, podání barev vizuálního monitoru a ukládání srovnávacích snímků:

* **Zobrazit generátor Hald CLUT** — zobrazí nebo skryje modul generátoru etalonů v levém panelu. Praktické vypnout, pokud pracujete jen s hotovými LUT a chcete uvolnit více místa pro frontu souborů.
* **Display P3 místo sRGB** — přepne barevný gamut vizuálního monitoru ze standardního **sRGB** na rozšířený **Display P3** (položka je aktivní pouze tehdy, pokud váš displej i prohlížeč podporují široký gamut P3).
* **Snímek v PNG místo JPG** — nastavuje výchozí formát ukládání snímku (pro tlačítko pod vizuálním monitorem a klávesy <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Ve výchozím nastavení se snímky ukládají jako úsporné **JPG**. Po zapnutí této volby se hlavním formátem stane bezztrátové **PNG**, zatímco kombinace <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> vždy uloží snímek v alternativním formátu.
* **Kvalita JPG** — stupeň komprese při ukládání srovnávacích snímků ve formátu **JPG** (výchozí: 92 — optimální vyvážení mezi kvalitou a velikostí souboru).

### sRGB nebo Display P3: proč nezapínat Display P3 bez nutnosti

Na první pohled se zdá, že režim **Display P3** je vždy lepší, když jej monitor podporuje. V praxi tomu tak není — ve většině pracovních scénářů je správnější ponechat standardní **sRGB**:

1. **Naprostá většina LUT je vytvořena pro Rec.709 / sRGB.** Klasické kreativní LUT pro video, streamování, sociální sítě a webové publikování jsou navrženy pro barevný gamut **sRGB** (a jemu blízký **Rec.709**). Pokud jejich souřadnice násilně roztáhnete do širšího trojúhelníku **Display P3**, syté červené, zelené a oranžové odstíny budou uměle přesycené a neonové — diváci na běžných obrazovkách uvidí zcela jiný obraz než vy.
2. **Vestavěné kalibrační tabulky a většina fotografií mají profil sRGB.** Pokud v režimu **Display P3** zobrazíte běžný sRGB snímek, barvy na obrazovce se vizuálně „nafouknou“ v sytosti a neuvidíte skutečný účinek prohlíženého LUT.
3. **Kdy je Display P3 skutečně potřeba:** zapínejte tento režim pouze tehdy, když cíleně kontrolujete LUT pro širokogamutový workflow (například střih v **Display P3** / **DCI-P3** pro zařízení Apple nebo filmovou projekci) a používáte odpovídající širokogamutové testovací snímky.

## 3. Pokročilá nastavení

Parametry v tomto bloku jsou určeny pro pokročilé uživatele pracující se složitými logaritmickými (Log), HDR nebo nestandardními převodními tabulkami. Ve výchozím nastavení jsou všechny tři přepínače vypnuté — to je optimální a nejpředvídatelnější režim pro většinu úloh.

### Zachovat rozšířený rozsah

Většina standardních 3D LUT pracuje v normalizovaném rozsahu hodnot signálu od 0.0 (absolutní černá) do 1.0 (špičková bílá). Některé tabulky ve formátech **.CUBE** a **.CSP** však používají rozšířený vstupní a výstupní rozsah (DOMAIN_MIN / DOMAIN_MAX), který přesahuje 0.0–1.0 (například od -0.1 do 1.5 pro rezervu ve stínech a světlech při práci s Log nebo HDR materiálem).

* **Když je vypnuto (výchozí):** výstupní LUT je převeden do standardního rozsahu 0.0–1.0, což zaručuje plnou kompatibilitu se všemi videoeditory, kamerami, kamerovými monitory i formáty, které nepodporují nestandardní hranice signálu (jako **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** a **OBS CLUT**).
* **Když je zapnuto:** při exportu do formátů s plovoucí desetinnou čárkou (**.CUBE** a **.CSP**) převodník zachová původní rozšířené hranice DOMAIN_MIN / DOMAIN_MAX i hodnoty mimo 0.0–1.0 bez ořezání rezervy ve světlech a stínech.

> [!WARNING]
> Zachování rozšířeného rozsahu zapínejte pouze v případě, že si jste jisti, že váš střižní program nebo workflow správně čte DOMAIN_MIN / DOMAIN_MAX i záporné a super-bílé hodnoty. Některé programy a přehrávače nestandardní hlavičku domény ignorují nebo způsobují posun kontrastu a barev.

### Měkké koleno na hranicích rozsahu

Pokud zdrojový LUT obsahuje hodnoty přesahující standardní rozsah 0.0–1.0, ale převádíte jej do standardního rozsahu (když je volba **Zachovat rozšířený rozsah** vypnutá nebo cílový formát podporuje pouze 0.0–1.0), vyvstává otázka: co udělat se špičkami, které se do 0.0–1.0 nevejdou?

* **Když je vypnuto (tvrdý ořez / Hard Clip, výchozí):** všechny hodnoty pod 0.0 a nad 1.0 se přísně odříznou na hranicích rozsahu. Uvnitř samotného pracovního rozsahu 0.0–1.0 zůstává matematika křivky ze 100 % nedotčena.
* **Když je zapnuto (měkké koleno / Soft Knee):** poblíž dolní a horní hranice rozsahu se použije plynulé kompresní zaoblení (roll-off), které špičky přesahující meze jemně uloží do 0.0–1.0 bez ostrého uříznutí a tvrdých schodů v hlubokých stínech a jasných světlech.

> [!TIP]
> Pokud převádíte umělecký Log-to-Rec.709 LUT s velmi jasnými odlesky do běžného **.CUBE** nebo **.VLT** pro kameru a všimnete si ostrého „schodu“ ořezu ve světlech, zkuste zapnout **Měkké koleno na hranicích rozsahu**. Pro technické a měřicí LUT nechte tento přepínač vypnutý, aby nebyla narušena linearita u okrajů rozsahu.

### Vyloučit 1D Pre-LUT z .CSP

Formát CineSpace (**.CSP**) umožňuje v jediném souboru uchovávat nejen samotnou 3D krychli, ale i předběžné jednorozměrné křivky (1D Pre-LUT), které se na signál aplikují *před* vstupem do 3D tabulky (často se používají pro převod z Log do lineární nebo gama podoby).

* **Když je vypnuto (výchozí):** při importu **.CSP** převodník zohlední předběžné 1D křivky a pečlivě je zapeče společně s hlavní 3D krychlí, aby výsledný LUT poskytoval přesně stejný obraz jako v CineSpace.
* **Když je zapnuto:** předběžné 1D křivky jsou při importu **.CSP** ignorovány a ze souboru se extrahuje pouze čistá 3D krychle. To je užitečné v případech, kdy vstupní 1D Pre-LUT v **.CSP** provádí převod barevného prostoru (například Log-to-Lin), který už provádíte samostatným uzlem nebo nastavením Color Management ve svém editoru.

## 4. Ladění

Servisní sekce v pravém sloupci nabídky Nastavení pro diagnostiku činnosti parserů a sestavování souborů:

* **Protokolování parserů importu** — zapisuje do interního protokolu podrobné technické informace o rozpoznávání hlaviček, mřížky, bitové hloubky a kontrole kvality načítaných souborů.
* **Protokolování exportu a sestavení** — zaznamenává fáze interpolace, převodu rozsahu, balení souborů a vytváření výsledného archivu.
* **Uložit protokol (.log)** — stáhne nashromážděný textový protokol ladění na disk. Užitečné při hledání příčiny nestandardního chování vzácného souboru nebo při zakládání hlášení o chybě (Issue) programu na GitHubu.
