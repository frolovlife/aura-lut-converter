# Tvorba vlastní LUT od&nbsp;nuly

Pomocí **Aura LUT Converter** můžete převést barevnou korekci z&nbsp;fotoeditoru nebo grafického programu do&nbsp;univerzálního souboru 3D&nbsp;LUT&nbsp;— i&nbsp;když samotný program export LUT nepodporuje. Stačí, aby editor podporoval bezztrátové 16bitové obrázky v&nbsp;barevném prostoru sRGB (např.&nbsp;Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP atd.).

## Jak to&nbsp;funguje

Princip **Hald CLUT** je&nbsp;jednoduchý: program vygeneruje čtvercový referenční obrazec obsahující miliony barevných odstínů. V&nbsp;editoru na&nbsp;něj aplikujete svou barevnou korekci a&nbsp;**Aura LUT Converter** přečte, jak se&nbsp;každá barva změnila, a&nbsp;tuto transformaci uloží do&nbsp;souboru 3D&nbsp;LUT.

## Postup krok za&nbsp;krokem

1. **Vygenerujte referenční obrazec Hald CLUT.**
   V&nbsp;modulu **Generátor Identity Hald CLUT** zvolte požadovanou úroveň přesnosti a&nbsp;klikněte na&nbsp;**«Generovat a&nbsp;uložit PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— optimální standard pro&nbsp;většinu foto a&nbsp;video projektů.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— zvýšená přesnost pro&nbsp;jemné přechody a&nbsp;filmový materiál (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— speciální dlaždicový vzor, pokud vytváříte LUT pro&nbsp;OBS Studio nebo XSplit.
2. **Aplikujte barevnou korekci na&nbsp;referenční obrazec.**
   Otevřete stažený soubor PNG ve&nbsp;svém editoru a&nbsp;proveďte požadované úpravy barev a&nbsp;kontrastu.
   * Používejte pouze globální nástroje (křivky, vyvážení barev, HSL, sytost, kalibrace).
   * Bezpodmínečně vypněte vinětaci, filmové zrno, doostření, redukci šumu a&nbsp;lokální masky.
   * Podrobné návody pro&nbsp;jednotlivé programy: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) a&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Uložte upravený soubor bezztrátově.**
   Exportujte obrázek výhradně jako **PNG (16&nbsp;bitů)** nebo **TIFF (16&nbsp;bitů, bez komprese nebo LZW&nbsp;/ ZIP)** v&nbsp;barevném prostoru **sRGB**, aniž byste měnili rozlišení.
4. **Převeďte soubor do&nbsp;požadovaného formátu LUT.**
   Přetáhněte uložený soubor PNG/TIFF do&nbsp;**Dávkového převodníku**, vyberte výstupní formát (např.&nbsp;**.CUBE**) a&nbsp;velikost mřížky (**33×33×33** pro&nbsp;většinu programů a&nbsp;kamer) a&nbsp;klikněte na&nbsp;**«Převést a&nbsp;uložit»**.

> [!TIP]
> Ihned po&nbsp;načtení upraveného obrazce Hald CLUT do&nbsp;fronty na&nbsp;něj klikněte v&nbsp;seznamu a&nbsp;před uložením si zkontrolujte výsledek v&nbsp;**Náhledu LUT** na&nbsp;testovacích obrazcích nebo vlastních fotografiích.
