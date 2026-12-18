<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** je&nbsp;aplikacija za&nbsp;rad sa&nbsp;tabelama za&nbsp;pretraživanje boja (LUT) koje se&nbsp;koriste pri kolor korekciji (color gradingu) fotografija, video-zapisa i&nbsp;filmskog materijala. Namenjena je&nbsp;fotografima, snimateljima, retušerima, montažerima, koloristima, strimerima i&nbsp;kreatorima sadržaja.

Ova samostalna veb-aplikacija može da&nbsp;generiše referentne karte Identity Hald CLUT za&nbsp;kreiranje sopstvenih LUT-ova i&nbsp;da&nbsp;serijski, uz visoku preciznost, konvertuje LUT datoteke iz&nbsp;jednog formata u&nbsp;drugi pomoću tetraedarske 3D&nbsp;interpolacije. Ugrađeni interaktivni prikaz Pre / Posle pomaže vam da&nbsp;izaberete odgovarajući LUT za&nbsp;svaki projekat.

**Aura LUT Converter** radi potpuno lokalno u&nbsp;vašem pregledaču, bez slanja datoteka na&nbsp;bilo kakav server i&nbsp;bez spoljnih zavisnosti.

## Glavne funkcije

* **Lightroom i&nbsp;Photoshop preseti&nbsp;— u&nbsp;bilo kom video-editoru.** Pretvorite omiljene presete boja u&nbsp;univerzalne 3D&nbsp;LUT-ove za&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio i&nbsp;monitore na&nbsp;kameri.
* **Potpuna privatnost i&nbsp;trenutna brzina.** Sve datoteke se&nbsp;obrađuju direktno u&nbsp;vašem pregledaču. Izvorni materijal, komercijalni preseti i&nbsp;probni kadrovi nikada ne&nbsp;napuštaju vaš računar.
* **Pregled Pre / Posle uživo na&nbsp;vašim fotografijama i&nbsp;test-kartama.** Procenite ponašanje LUT-a u&nbsp;realnom vremenu pomoću klizača: proverite tonove kože, glatkoću prelaza i&nbsp;odsecanje senki i&nbsp;svetlih delova na&nbsp;dijagnostičkim kartama ili sopstvenim fotografijama.
* **Pametna zaštita od&nbsp;neispravnih LUT-ova.** Konvertor automatski upozorava ako su&nbsp;u&nbsp;LUT greškom dospeli vinjetiranje, filmsko zrno ili izoštravanje, ili ako je&nbsp;tabela prazna (identična).
* **Serijska konverzija.** Prevucite desetine datoteka odjednom, konvertujte ih&nbsp;istovremeno u&nbsp;više formata i&nbsp;preuzmite uredno strukturiranu ZIP arhivu.
* **Kompletan rad sa&nbsp;tastature.** Brzo listajte učitane LUT-ove, menjajte test-karte i&nbsp;fotografije, uključujte ili isključujte pregled i&nbsp;uklanjajte nepotrebne datoteke iz&nbsp;reda pomoću prečica na&nbsp;tastaturi.

## Kompletna lista funkcija

* **Generisanje referentnih karata (Identity Hald CLUT):**
  * PNG karte bez gubitaka **Hald CLUT** u&nbsp;16&nbsp;bita za&nbsp;**Level&nbsp;4–16**.
  * Referentna karta **OBS CLUT** u&nbsp;16&nbsp;bita (mozaički raspored 8×8) za&nbsp;OBS Studio i&nbsp;XSplit.
* **Uvoz i&nbsp;dekodiranje formata:**
  * Rasterske karte **Hald CLUT** i&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;bita, RGB/RGBA) i&nbsp;**TIFF** (8/16&nbsp;bita, RGB/RGBA, nekomprimovan ili komprimovan pomoću **LZW** i&nbsp;**ZIP/Deflate** u&nbsp;redosledu bajtova IBM i&nbsp;Macintosh).
  * Tekstualni 3D&nbsp;LUT-ovi: **.CUBE** (bilo koja kubna veličina mreže i&nbsp;prilagođeni opseg signala/ulaza), **.3DL** (automatsko prepoznavanje dubine od&nbsp;8/10/12/16&nbsp;bita i&nbsp;podrška za&nbsp;shaper tabelu) i&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Tekstualni 1D&nbsp;LUT-ovi: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** sa&nbsp;automatskim razvijanjem krivih u&nbsp;punu 3D&nbsp;kocku od&nbsp;65³.
* **Kontrola kvaliteta i&nbsp;dijagnostika:**
  * Validacija zaglavlja, dubine bita, modela boja (odbacivanje CMYK-a i&nbsp;nijansi sive), kvadratnih proporcija i&nbsp;podržanih rezolucija.
  * Automatska analiza 3D&nbsp;kocke na&nbsp;prazne (identične) tabele, šum/zrno, izoštravanje/mikrokontrast i&nbsp;prostorne neravnomernosti (vinjetiranje, gradijente, maske).
* **Serijska konverzija i&nbsp;pakovanje:**
  * Višestruko učitavanje prevlačenjem i&nbsp;puštanjem (Drag&nbsp;&amp;&nbsp;Drop) ili preko izbora datoteka sa&nbsp;automatskim filtriranjem duplikata.
  * Filtriranje po&nbsp;ulaznom Hald nivou i&nbsp;automatsko preskakanje suvišnih konverzija (konverzija datoteke u&nbsp;potpuno isti format i&nbsp;veličinu mreže).
  * Tetraedarska 3D&nbsp;interpolacija čvorova (kada se&nbsp;veličine ulazne i&nbsp;izlazne mreže razlikuju) za&nbsp;maksimalnu vernost boja.
  * Pakovanje konvertovanih datoteka u&nbsp;jednu ZIP arhivu sa&nbsp;automatskim raspoređivanjem u&nbsp;podfascikle pri izboru više izlaznih formata.
* **Izvoz:**
  * **.CUBE**&nbsp;— industrijski standard sa&nbsp;32-bitnom preciznošću u&nbsp;pokretnom zarezu.
  * **.3DL**&nbsp;— 12-bitni format (0–4095) sa&nbsp;10-bitnom shaper tabelom (0–1023).
  * **.VLT**&nbsp;— 12-bitni format za&nbsp;kamere Panasonic VariCam i&nbsp;Lumix (fiksna mreža 17³ i&nbsp;automatska normalizacija naziva datoteka na&nbsp;standard 8.3).
  * **OBS CLUT**&nbsp;— 16-bitni rasterski PNG bez gubitaka (512×512&nbsp;px, mreža 64³ u&nbsp;mozaiku 8×8).
* **Interaktivni pregled i&nbsp;kontrole:**
  * Izbor gamuta boja pregleda (**sRGB**&nbsp;/ **Display P3**) sa&nbsp;automatskim prepoznavanjem podrške monitora.
  * Klizač za&nbsp;poređenje Pre / Posle u&nbsp;realnom vremenu i&nbsp;trenutna promena režima (Podeljeni prikaz, Samo LUT, Samo original).
  * 8&nbsp;proceduralnih dijagnostičkih test-karata sa&nbsp;ugrađenim opisima i&nbsp;podrška za&nbsp;do&nbsp;10&nbsp;sopstvenih fotografija sa&nbsp;otkrivanjem duplikata.
  * Potpuna lokalizacija interfejsa i&nbsp;ugrađene dokumentacije sa&nbsp;trenutnim prebacivanjem.
  * Navigacija tastaturom: listanje LUT-ova u&nbsp;redu, uklanjanje stavki, pokretanje konverzije, promena test-karata i&nbsp;fotografija i&nbsp;kontrola režima prikaza.

## Podržane veličine mreže

* **Ulazne karte i&nbsp;tabele:** **Hald CLUT Level&nbsp;4–16** (16³–256³), tekstualni **3D&nbsp;LUT-ovi** bilo koje kubne veličine i&nbsp;**1D&nbsp;LUT-ovi** (256–4.096+ tačaka automatski razvijenih u&nbsp;65³).
* **Izlazne tabele:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** i&nbsp;**Kao izvor (1:1)**. Detaljne specifikacije i&nbsp;savete za&nbsp;izbor mreže potražite u&nbsp;[Vodiču kroz formate i&nbsp;veličine LUT mreža](help-formats.md).

## Istorija verzija

Kompletnu listu izmena možete pročitati na stranici [Istorija verzija](changelog.md).

## O autoru

**Aura LUT Converter** je&nbsp;napravio **Alexey Frolov**, ruski fotograf, retušer i&nbsp;kreator sadržaja. Projekat je&nbsp;nastao zbog nedostatka alata koji bi&nbsp;istovremeno bio lagan, brz i&nbsp;pouzdan za&nbsp;konverziju i&nbsp;proveru LUT tabela&nbsp;— čak i&nbsp;među komercijalnim softverom.

Repozitorijum projekta je&nbsp;dostupan na&nbsp;[GitHub-u](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Originalni interfejs i&nbsp;dokumentacija napisani su&nbsp;na&nbsp;ruskom jeziku. Prevodi na&nbsp;druge jezike nastali su&nbsp;uz pomoć veštačke inteligencije (AI). Ako primetite nepreciznost ili želite da&nbsp;prijavite grešku, otvorite **Issue** ili **Pull Request** na&nbsp;GitHub-u na&nbsp;engleskom ili ruskom jeziku.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
