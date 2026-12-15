# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;<b>Srpski (gajica)</b></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** je&nbsp;specijalizovani alat za&nbsp;rad sa&nbsp;tabelama za&nbsp;mapiranje boja (LUT) koje se&nbsp;koriste u&nbsp;kolor korekciji fotografija, videa i&nbsp;filmskog materijala. Namenjen je&nbsp;fotografima, snimateljima, retušerima, video-montažerima, koloristima, strimerima i&nbsp;kreatorima sadržaja.

Ova samostalna veb-aplikacija generiše neutralne (identity) **Hald&nbsp;CLUT** šablone bez&nbsp;gubitaka za&nbsp;kreiranje sopstvenih LUT-ova i&nbsp;obavlja grupnu konverziju između LUT formata sa&nbsp;hirurškom preciznošću pomoću tetraedarske 3D&nbsp;interpolacije. Ugrađeni interaktivni pregledač Pre&nbsp;/ Posle pomaže vam da&nbsp;ocenite i&nbsp;izaberete odgovarajući LUT za&nbsp;svaki kadar.

**Aura LUT Converter** radi u&nbsp;potpunosti lokalno u&nbsp;vašem pregledaču&nbsp;— nijedna datoteka se&nbsp;nikada ne&nbsp;šalje na&nbsp;server i&nbsp;ne&nbsp;koriste se&nbsp;nikakve spoljne biblioteke.

## Mogućnosti

* **Lightroom i&nbsp;Photoshop preseti&nbsp;— spremni za&nbsp;svaki program za&nbsp;montažu.** Pretvorite svoje omiljene kolor presete u&nbsp;univerzalne 3D&nbsp;LUT-ove za&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio i&nbsp;monitore na&nbsp;kameri.
* **Potpuna privatnost i&nbsp;trenutna brzina.** Sve se&nbsp;obrađuje lokalno direktno u&nbsp;vašem pregledaču. Vaše izvorne slike, komercijalni preseti i&nbsp;testni kadrovi nikada ne&nbsp;napuštaju vaš računar.
* **Provera Pre&nbsp;/ Posle u&nbsp;realnom vremenu na&nbsp;vašim fotografijama i&nbsp;test-kartama.** Uporedite kolor korekciju uživo pomoću interaktivne zavese za&nbsp;podelu: proverite tonove kože, glatkoću prelaza i&nbsp;odsecanje senki i&nbsp;svetlih delova na&nbsp;referentnim kartama ili&nbsp;sopstvenim fotografijama.
* **Pametna zaštita od&nbsp;neispravnih LUT-ova.** Konvertor vas automatski upozorava ako su&nbsp;u&nbsp;LUT slučajno ugrađeni vinjeta, filmsko zrno, izoštravanje ili&nbsp;ako se&nbsp;pokaže da&nbsp;je&nbsp;tabela prazna (identity).
* **Grupna konverzija.** Prevucite desetine datoteka odjednom, konvertujte ih&nbsp;istovremeno u&nbsp;više formata i&nbsp;preuzmite uredno organizovanu ZIP arhivu.
* **Brz rad pomoću tastature.** Krećite se&nbsp;kroz LUT-ove u&nbsp;redu čekanja, menjajte test-karte i&nbsp;fotografije, uključujte/isključujte pregled i&nbsp;uklanjajte datoteke sa&nbsp;liste direktno sa&nbsp;tastature.

## Kompletna lista funkcija

* **Generisanje neutralnih referenci (Identity):**
  * 16-bitni **Hald CLUT** PNG šabloni bez&nbsp;gubitaka za&nbsp;nivoe **Level&nbsp;4–16**.
  * 16-bitni **OBS CLUT** šablon bez&nbsp;gubitaka (raspored pločica 8×8) za&nbsp;OBS Studio i&nbsp;XSplit.
* **Uvoz i&nbsp;dekodiranje formata:**
  * Rasterske **Hald CLUT** i&nbsp;**OBS CLUT** slike: **PNG** (8/16-bit, RGB/RGBA) i&nbsp;**TIFF** (8/16-bit, RGB/RGBA, nekomprimovano kao i&nbsp;komprimovano pomoću **LZW** i&nbsp;**ZIP/Deflate** u&nbsp;IBM i&nbsp;Macintosh redosledu bajtova).
  * Tekstualni 3D&nbsp;LUT-ovi: **.CUBE** (bilo koja kubna veličina mreže i&nbsp;prilagođeni opseg ulaznog signala), **.3DL** (automatsko prepoznavanje dubine od&nbsp;8/10/12/16&nbsp;bita i&nbsp;podrška za&nbsp;shaper tabelu) i&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Tekstualni 1D&nbsp;LUT-ovi: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** i&nbsp;**.LUT** sa&nbsp;automatskim proširivanjem krivih u&nbsp;3D&nbsp;kocku 65³.
* **Kontrola kvaliteta i&nbsp;dijagnostika:**
  * Provera zaglavlja, dubine bita, modela boja (odbacivanje CMYK-a i&nbsp;sivih tonova), kvadratnog odnosa stranica i&nbsp;podržanih rezolucija slike.
  * Automatska dijagnostika 3D&nbsp;kocke na&nbsp;prazne (identity) tabele, šum i&nbsp;zrno, oreole izoštravanja&nbsp;/ mikrokontrasta i&nbsp;prostornu neravnomernost (vinjetiranje, gradijente, maske).
* **Grupna konverzija i&nbsp;pakovanje:**
  * Učitavanje više datoteka prevlačenjem (Drag&nbsp;&amp;&nbsp;Drop) ili&nbsp;izborom datoteka uz&nbsp;automatsko filtriranje duplikata.
  * Filtriranje ulaznih Hald slika po&nbsp;nivou i&nbsp;automatsko preskakanje suvišnih konverzija (konverzija datoteke u&nbsp;potpuno isti format i&nbsp;veličinu mreže).
  * Tetraedarska 3D&nbsp;interpolacija kontrolnih tačaka (kad god se&nbsp;veličine ulazne i&nbsp;izlazne mreže razlikuju) za&nbsp;maksimalnu tačnost boja.
  * Automatsko pakovanje grupnih rezultata u&nbsp;jedinstvenu ZIP arhivu, sortiranu u&nbsp;podfascikle po&nbsp;formatima kada je&nbsp;izabrano više izlaznih formata.
* **Izvoz:**
  * **.CUBE**&nbsp;— industrijski standard u&nbsp;32-bitnom formatu sa&nbsp;pokretnim zarezom.
  * **.3DL**&nbsp;— 12-bitni celobrojni format (0–4095) sa&nbsp;10-bitnom shaper tabelom (0–1023).
  * **.VLT**&nbsp;— 12-bitni format za&nbsp;Panasonic VariCam i&nbsp;Lumix kamere (fiksna mreža 17³ i&nbsp;automatsko formatiranje naziva datoteka u&nbsp;8.3).
  * **OBS CLUT**&nbsp;— 16-bitni PNG bez&nbsp;gubitaka (512×512&nbsp;px, mreža 64³ u&nbsp;rasporedu pločica 8×8) za&nbsp;OBS Studio i&nbsp;XSplit.
* **Interaktivni pregled i&nbsp;kontrole:**
  * Izbor opsega boja pregleda (**sRGB**&nbsp;/ **Display P3**) sa&nbsp;automatskim prepoznavanjem mogućnosti monitora.
  * Poređenje Pre&nbsp;/ Posle u&nbsp;realnom vremenu sa&nbsp;pokretnom zavesom i&nbsp;režimima brzog pregleda (Podeljeni prikaz, Samo LUT, Samo original).
  * 8&nbsp;proceduralnih test-karti sa&nbsp;ugrađenim opisima i&nbsp;podrška za&nbsp;do&nbsp;10&nbsp;korisničkih fotografija sa&nbsp;otkrivanjem duplikata.
  * Potpuna lokalizacija interfejsa i&nbsp;dokumentacije sa&nbsp;trenutnim prebacivanjem uživo.
  * Prečice na&nbsp;tastaturi za&nbsp;kretanje kroz red LUT-ova, uklanjanje stavki, pokretanje konverzije, promenu test-karti/fotografija i&nbsp;promenu režima pregleda.

## Podržane veličine mreže

* **Ulazne karte i&nbsp;tabele:** **Hald CLUT Level&nbsp;4–16** (16³–256³), tekstualni **3D&nbsp;LUT-ovi** bilo koje kubne veličine mreže i&nbsp;**1D&nbsp;LUT-ovi** (256–4.096+ tačaka automatski proširenih na&nbsp;65³).
* **Izlazne tabele:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** i&nbsp;**Kao izvor (1:1)**.

## Pokretanje aplikacije

Toplo se&nbsp;preporučuje pokretanje aplikacije na&nbsp;mreži putem **GitHub Pages** na&nbsp;adresi **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (sačuvajte je&nbsp;u&nbsp;obeleživače pregledača) kako biste uvek koristili najnoviju verziju.

Po&nbsp;potrebi možete preuzeti repozitorijum i&nbsp;pokrenuti aplikaciju lokalno pomoću bilo kog HTTP servera (kao što je&nbsp;ugrađeni Python server ili&nbsp;Node.js):

#### Opcija 1: Python 3
U&nbsp;terminalu iz&nbsp;osnovne fascikle projekta:

```bash
python -m http.server 8080
```

#### Opcija 2: Node.js
U&nbsp;terminalu iz&nbsp;osnovne fascikle projekta (nije potrebna instalacija&nbsp;— `npx` će&nbsp;automatski pokrenuti lokalni server):

```bash
npx serve -l 8080 .
```

Nakon pokretanja otvorite `http://localhost:8080` u&nbsp;savremenom pregledaču (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Direktno otvaranje datoteke `index.html` sa&nbsp;diska (`file://`) neće raditi zbog bezbednosnih ograničenja pregledača za&nbsp;ES module (`type="module"`).

---

> [!NOTE]
> Originalni interfejs i&nbsp;dokumentacija su&nbsp;napisani na&nbsp;ruskom jeziku. Prevodi na&nbsp;ostale jezike su&nbsp;napravljeni uz&nbsp;pomoć AI. Ako primetite nepreciznost ili&nbsp;želite da&nbsp;prijavite grešku, otvorite **Issue** ili&nbsp;**Pull Request** na&nbsp;GitHubu na&nbsp;engleskom ili&nbsp;ruskom jeziku.

---

Distribuirano pod&nbsp;**Mozilla Public License 2.0 (MPL-2.0)**. Pogledajte [LICENSE](LICENSE) za&nbsp;detalje.
