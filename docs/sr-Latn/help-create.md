# Kreiranje sopstvenog LUT-a od&nbsp;nule

Pomoću programa **Aura LUT Converter** možete da&nbsp;pretvorite kolor korekciju iz&nbsp;foto-editora ili grafičkog programa u&nbsp;univerzalnu 3D&nbsp;LUT datoteku&nbsp;— čak i&nbsp;ako sam program ne&nbsp;podržava izvoz LUT-ova. Dovoljno je&nbsp;da&nbsp;editor podržava 16-bitne slike bez gubitaka u&nbsp;prostoru boja sRGB (na&nbsp;primer, Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP itd.).

## Kako to&nbsp;funkcioniše

Princip **Hald CLUT-a** je&nbsp;jednostavan: program generiše kvadratnu referentnu sliku koja sadrži milione nijansi boja. Na&nbsp;nju primenite svoju kolor korekciju u&nbsp;editoru, a&nbsp;**Aura LUT Converter** očita kako se&nbsp;svaka boja promenila i&nbsp;sačuva tu&nbsp;transformaciju u&nbsp;3D&nbsp;LUT datoteku.

## Uputstvo korak po&nbsp;korak

1. **Generišite referentnu Hald CLUT kartu.**
   U&nbsp;modulu **Generator Identity Hald CLUT** izaberite željeni nivo preciznosti i&nbsp;kliknite na&nbsp;**«Generiši i&nbsp;sačuvaj PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— optimalan standard za&nbsp;većinu foto i&nbsp;video zadataka.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— povećana preciznost za&nbsp;glatke gradijente i&nbsp;filmski materijal (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— posebna mozaička referentna karta ako pravite LUT za&nbsp;OBS Studio ili XSplit.
2. **Primenite kolor korekciju na&nbsp;referentnu kartu.**
   Otvorite preuzeti PNG u&nbsp;svom editoru i&nbsp;podesite željene parametre boja i&nbsp;kontrasta.
   * Koristite isključivo globalne alate (krive, balans bele i&nbsp;boja, HSL, zasićenost, kalibraciju).
   * Obavezno isključite vinjetiranje, filmsko zrno, izoštravanje, redukciju šuma i&nbsp;lokalne maske.
   * Detaljna uputstva po&nbsp;programima: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) i&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Sačuvajte obrađenu datoteku bez gubitaka.**
   Izvezite sliku isključivo kao **PNG (16&nbsp;bita)** ili **TIFF (16&nbsp;bita, bez kompresije ili LZW&nbsp;/ ZIP)** u&nbsp;prostoru boja **sRGB**, bez promene rezolucije.
4. **Konvertujte datoteku u&nbsp;željeni LUT format.**
   Prevucite sačuvani PNG/TIFF u&nbsp;**Serijski konvertor**, izaberite izlazni format (na&nbsp;primer, **.CUBE**) i&nbsp;veličinu mreže (**33×33×33** za&nbsp;većinu programa i&nbsp;kamera), a&nbsp;zatim kliknite na&nbsp;**«Konvertuj i&nbsp;sačuvaj»**.

> [!TIP]
> Odmah nakon učitavanja obrađene Hald CLUT karte u&nbsp;red konvertora kliknite na&nbsp;nju u&nbsp;listi da&nbsp;biste pre čuvanja proverili rezultat u&nbsp;**Pregledu LUT-a** na&nbsp;test-kartama ili sopstvenim fotografijama.
