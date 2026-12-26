# Tvorba LUT ze stylů a&nbsp;úprav Capture One

**Capture&nbsp;One** je&nbsp;proslulý svým barevným enginem a&nbsp;flexibilním editorem barev (*Color Editor*), ale nemá vestavěný export do&nbsp;**.CUBE**. Pomocí **Hald CLUT** můžete přenést své styly a&nbsp;barevnou korekci z&nbsp;Capture&nbsp;One do&nbsp;plnohodnotného souboru 3D&nbsp;LUT.

> [!NOTE]
> **Aura LUT Converter** podporuje přímý import balíčků stylů **.COSTYLEPACK** a barevných profilů **.ICC** / **.ICM**. Pokud už máte hotový soubor stylu nebo profilu, stačí jej jednoduše přetáhnout do převodníku. Níže uvedený postup se hodí v případech, kdy potřebujete převést na LUT ruční barevnou úpravu nebo kombinaci nastavení přímo z rozpracovaného projektu Capture One.

> [!IMPORTANT]
> **Specifika barevného enginu Capture&nbsp;One:** stejně jako v&nbsp;Lightroomu používají soubory RAW v&nbsp;Capture&nbsp;One **vstupní ICC profil fotoaparátu** a&nbsp;základní tonální křivku (*Film Standard*, *Film Extra Shadow* atd.), zatímco importovaný soubor PNG s&nbsp;tabulkou Hald CLUT je&nbsp;zpracováván jako hotový sRGB obraz. Capture&nbsp;One navíc vykresluje náhled na&nbsp;základě aktivního receptu zpracování (**Proof Profile**)&nbsp;— proto před zahájením práce bezpodmínečně zapněte náhled profilu **sRGB**.

## 1. Přenášejí se dokonale (používejte bez obav)

Tyto nástroje pracují přísně pixel po&nbsp;pixelu bez analýzy sousedních oblastí a&nbsp;do&nbsp;Hald CLUT se&nbsp;zapisují s&nbsp;maximální přesností:
* **White Balance (Vyvážení bílé)**&nbsp;— posuvníky *Kelvin* a&nbsp;*Tint* (na&nbsp;souboru PNG působí jako lineární posun vyvážení barev).
* **Exposure, Brightness, Saturation (Expozice, Jas, Sytost)**&nbsp;— globální změna jasu a&nbsp;sytosti.
* **Levels (Úrovně)**&nbsp;— jak celkový kanál *RGB*, tak úrovně po&nbsp;kanálech (*Red*, *Green*, *Blue*).
* **Curve (Křivky: RGB a&nbsp;Luma)**&nbsp;— přenáší se&nbsp;jak klasická *křivka RGB* (která současně zvyšuje sytost), tak unikátní **křivka Luma** (mění pouze jas bez zkreslení odstínů).
* **Color Editor (Editor barev: Basic, Advanced, Skin Tone)**&nbsp;— hlavní nástroj Capture&nbsp;One: posuny *Hue*, *Saturation*, *Lightness* a&nbsp;sjednocení pleťových tónů (*Uniformity*) se&nbsp;do&nbsp;LUT přenášejí prakticky beze ztrát.
* **Color Balance (Vyvážení barev)**&nbsp;— barevná kola a&nbsp;posuvníky jasu pro&nbsp;*Shadow*, *Midtone*, *Highlight*, stejně jako celkový *Master*.
* **Black&nbsp;&amp;&nbsp;White (Černobílý)**&nbsp;— převod do&nbsp;monochromu a&nbsp;mixér barevných kanálů.

## 2. Přenášejí se se&nbsp;zkreslením (raději nahradit a&nbsp;vynulovat)

Tyto nástroje používají adaptivní algoritmy a&nbsp;závislost na&nbsp;vstupním profilu:
* **Contrast (Kontrast)**&nbsp;— používá nelineární S-křivku závislou na&nbsp;základním profilu.
  *Čím nahradit:* vynulovat na&nbsp;0&nbsp;a&nbsp;vytvořit kontrast v&nbsp;**Curve** (*RGB* nebo *Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— v&nbsp;Capture&nbsp;One působí lokálně s&nbsp;ohledem na&nbsp;okolní pixely. V&nbsp;LUT se&nbsp;promění v&nbsp;hrubou křivku a&nbsp;obraz zploští.
  *Čím nahradit:* vynulovat všechny 4&nbsp;posuvníky a&nbsp;jemně prohnout okraje v&nbsp;**Curve** nebo **Levels**.
* **Base Characteristics (Základní charakteristiky: ICC Profile a&nbsp;Curve)**&nbsp;— na&nbsp;RAW snímku přidává křivka *Film Standard* již znatelný základní kontrast, zatímco na&nbsp;PNG tabulce se&nbsp;používá lineární profil sRGB. Pokud byl váš styl vytvořen pro&nbsp;*Film Standard*, po&nbsp;aplikaci stylu na&nbsp;Hald CLUT přidejte lehkou S-křivku v&nbsp;**Curve**.

## 3. Nepřenášejí se nebo poškozují LUT (bezpodmínečně vypnout)

Prostorové filtry a&nbsp;texturové efekty generují barevné artefakty a&nbsp;šum při aplikaci na&nbsp;tabulku Hald CLUT:
* **Clarity a&nbsp;Structure (Zřetelnost a&nbsp;Struktura)**&nbsp;— při jakékoli metodě (*Natural*, *Punch*, *Neutral*, *Classic*) vypnout na&nbsp;**0**.
* **Dehaze (Odstranění oparu)**&nbsp;— vypnout na&nbsp;**0**.
* **Sharpening a&nbsp;Noise Reduction (Doostření a&nbsp;Redukce šumu)**&nbsp;— v&nbsp;nástroji *Details* nastavit na&nbsp;**0**.
* **Film Grain (Filmové zrno)**&nbsp;— vypnout (*Impact* na&nbsp;**0**).
* **Vignetting a&nbsp;Lens Correction (Vinětace a&nbsp;Korekce objektivu)**&nbsp;— vypnout vinětaci, zkreslení a&nbsp;chromatickou aberaci.
* **Layers (Vrstvy s&nbsp;maskami)**&nbsp;— odstranit všechny vrstvy úprav s&nbsp;maskami, přechody a&nbsp;luminančními maskami.
* **Výběrové masky v&nbsp;Color Editor**&nbsp;— před exportem se&nbsp;ujistěte, že&nbsp;je&nbsp;odškrtnuta volba **View Selected Color Range** (jinak se&nbsp;tabulka vyexportuje černobíle s&nbsp;vydělenou barvou!).

## Postup krok za&nbsp;krokem při exportu Hald z&nbsp;Capture One

1. Vygenerujte v&nbsp;**Aura LUT Converter** referenční obrazec (**Identity Hald CLUT**&nbsp;— optimálně **Level&nbsp;8&nbsp;— 512×512&nbsp;px** nebo **OBS CLUT**, pokud vytváříte LUT pro&nbsp;streamování).
2. Importujte soubor do&nbsp;katalogu nebo relace **Capture&nbsp;One** a&nbsp;zapněte náhled profilu sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Použijte požadovaný styl nebo úpravy a&nbsp;poté vynulujte zakázané nástroje: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** a&nbsp;odstraňte všechny vrstvy s&nbsp;maskami.
4. Pro&nbsp;jemné doladění barev a&nbsp;kontrastu používejte výhradně **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** a&nbsp;**Color Balance**.
5. Nastavte exportní recept (**Export / Process Recipe**) s&nbsp;přísnými parametry:
   * **Format:** **PNG** nebo **TIFF** (bez komprese nebo **ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bitů** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%** (velikost výstupního souboru musí zůstat přesně 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (výstupní doostření zcela vypnuto).
6. Přidejte vyexportovaný soubor do&nbsp;modulu **Převodník** v&nbsp;**Aura LUT Converter** a&nbsp;převeďte jej do&nbsp;**.CUBE** (doporučuje se mřížka **33×33×33**) nebo jiného požadovaného formátu.

> [!TIP]
> **Pohodlné doladění stylu před exportem:** stejně jako v&nbsp;Lightroomu je&nbsp;ladění stylu na&nbsp;barevných čtverečcích Hald CLUT nepohodlné. Importujte do&nbsp;Capture&nbsp;One kontrolní fotografii v&nbsp;**16bitovém PNG nebo TIFF v&nbsp;sRGB**, zapněte režim porovnání (**Before / After**, klávesa <kbd>Y</kbd>), na&nbsp;tomto snímku dolaďte křivky a&nbsp;*Color Editor* do&nbsp;shody s&nbsp;původním RAW stylem a&nbsp;poté přeneste úpravy na&nbsp;referenční Hald CLUT pomocí **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) a&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
