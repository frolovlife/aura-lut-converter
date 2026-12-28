# Převod LUT

**Aura LUT Converter** umožňuje v jediném průchodu převádět desítky či dokonce stovky barevných tabulek z jednoho formátu do druhého a měnit hustotu jejich mřížky s vysokou přesností.

## Podporované soubory

* **Rastrové tabulky:** **Hald CLUT** (Level 4–16) a **OBS CLUT** ve formátech **PNG** a **TIFF** (8 nebo 16 bitů).
* **Textové a XML 3D LUT:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** a vestavěné 3D LUT profilů **.XMP** (Adobe Lightroom / Camera Raw).
* **Barevné profily a balíčky stylů:** **.ICC** / **.ICM** a balíčky stylů Capture One **.COSTYLEPACK**.
* **Textové 1D LUT:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (při exportu se rozbalují přímo do zvolené velikosti výstupní 3D mřížky nebo do **65³** v režimu **„Jako u zdroje (1:1)“**).
* **Složky a archivy:** celé složky při přetažení a **ZIP** archivy s automatickým rozbalením všech podporovaných tabulek.

## Jak provést převod

1. **Přidejte soubory do fronty.**
   Přetáhněte požadované soubory, celou složku nebo **ZIP** archiv do oblasti importu modulu **Převodník** nebo na ni klikněte a vyberte soubory ručně. Opakující se soubory se odfiltrují automaticky.
2. **Vyberte jeden nebo více výstupních formátů.**
   V nabídce **Výstupní formát LUT** zaškrtněte požadované formáty:
   * **.CUBE** — univerzální standard pro střih a barevné korekce.
   * **.3DL** — pro klasické gradingové systémy a profesionální LUT boxy.
   * **.CSP** — formát CineSpace s 32bitovou přesností s plovoucí desetinnou čárkou.
   * **.VLT** — pro kamery Panasonic VariCam a Lumix (pevná mřížka 17³ a názvy do 8 znaků).
   * **.XMP** — kreativní profil pro Adobe Lightroom a Camera Raw.
   * **.ICC** — barevný profil zařízení.
   * **.COSTYLEPACK** — hotový balíček stylu pro Capture One.
   * **OBS CLUT** — hotový soubor *_OBS.png pro filtr „Použít LUT“ v OBS Studio.
3. **Nastavte velikost výstupní mřížky.**
   Pro naprostou většinu úloh zvolte **33×33×33**. Chcete-li zachovat původní hustotu krychle beze změny, vyberte **Stejná jako zdroj (1:1)**.
4. **Spusťte převod.**
   Klikněte na **„Převést“** (nebo stiskněte <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Pokud převádíte jeden soubor do jednoho formátu, program nabídne jeho přímé uložení; je-li souborů nebo formátů více, sestaví strukturovaný **ZIP archiv** (s roztříděním do podsložek při výběru více výstupních formátů).

> [!NOTE]
> **Kontrola kvality a přeskočení zbytečných operací:** při načtení je každý LUT automaticky zkontrolován na vady (prázdná tabulka, šum, doostření, přerušení křivek, vinětace) — při zjištění problémů se v seznamu zobrazí upozornění. Program navíc automaticky přeskakuje „prázdné“ převody, pokud zdrojový soubor již má zvolený formát a velikost mřížky.
