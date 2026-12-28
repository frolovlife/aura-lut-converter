# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> <b>Srpski (gajica)</b> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Grupni konvertor za 3D/1D LUT, vizuelni pregledač LUT-ova i generator referentnih (identity) Hald CLUT šablona.**

Besplatna samostalna veb-aplikacija za fotografe, snimatelje, retušere, koloriste i strimere. Radi u potpunosti u vašem pregledaču — bez slanja datoteka na server, bez registracije i bez spoljnih zavisnosti.

## Mogućnosti programa

* **Grupna konverzija i generisanje referenci.** Konvertujte desetine LUT-ova između formata `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profil), `.ICC`, `.COSTYLEPACK` i `OBS CLUT` pomoću tetraedarske 3D interpolacije i upakujte rezultate u strukturiranu ZIP arhivu. Generišite 16-bitne **Hald CLUT** (Levels 4–16) i **OBS CLUT** šablone bez gubitaka za pravljenje sopstvenih tabela od nule.
* **Preseti i stilovi iz foto-editora — spremni za svaki video-editor.** Pretvorite korekciju boja iz programa Lightroom, Camera Raw, Capture One, Photoshop ili Affinity Photo u univerzalne 3D LUT-ove za DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio i monitore na kameri — ili obrnuto, napravite `.XMP` profile boja i `.COSTYLEPACK` stilove od postojećih LUT-ova.
* **Potpuni pregledač kolekcija LUT-ova.** Učitajte ceo folder ili arhivu sa desetinama tabela u red čekanja i listajte ih tasterima sa strelicama na velikom vizuelnom monitoru. Upoređujte pre / posle, procenite boje na 9 kalibracionih tabela ili sopstvenim fotografijama, podesite intenzitet LUT-a (`0–100%`) i sačuvajte snimke poređenja.
* **Pametna zaštita od neispravnih LUT-ova.** Konvertor automatski proverava svaku datoteku na prazne (identity) tabele, šum i zrno, artefakte oštrenja, prekide krivih i prostorne efekte poput vinjetiranja.
* **Potpuna privatnost i trenutna brzina.** Sve datoteke se dekodiraju i obrađuju lokalno u memoriji vašeg pregledača. Vaši izvorni fajlovi, komercijalni preseti i probne fotografije nikada ne napuštaju vaš računar.
* **Fleksibilna podešavanja i 20 jezika interfejsa.** Podrška za prostore boja **sRGB** i **Display P3**, opciono čuvanje podešavanja i otpremljenih fotografija u pregledaču, kao i ugrađena pomoć sa detaljnim uputstvima.

## Podrška za formate

* **Svi otvoreni savremeni formati 3D LUT i 1D LUT.** Konvertor čita i konvertuje uobičajene tekstualne i binarne formate 3D i 1D tabela (uključujući `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` i razne 1D formate).
* **`.XMP` datoteke.** Podržava uvoz i izvoz kreativnih profila za Adobe Lightroom i Camera Raw koji sadrže ugrađenu 3D tabelu. Obični preseti sa parametrima obrade (ekspozicija, krive tonova, klizači boja) **nisu direktno podržani**. Da biste takav preset pretvorili u LUT, primenite ga na referentni **Hald CLUT** i učitajte dobijenu sliku u konvertor (detaljnije uputstvo dostupno je u samom programu).

## Pokretanje

Preporučuje se pokretanje aplikacije na mreži putem **GitHub Pages** na adresi **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (dodajte je u obeleživače pregledača) kako biste uvek koristili najnoviju verziju sa svim ažuriranjima i novinama.

Za lokalno pokretanje (provera ažuriranja neće raditi) nije potrebno kompajliranje niti instalacija zavisnosti — dovoljno je pokrenuti bilo koji statički HTTP server iz osnovnog foldera programa:

#### Opcija 1: Python 3
U komandnoj liniji iz osnovnog foldera programa:

```bash
python -m http.server 8080
```

#### Opcija 2: Node.js
U komandnoj liniji iz osnovnog foldera programa (instalacija paketa nije potrebna — `npx` automatski pokreće lokalni server):

```bash
npx serve -l 8080 .
```

Nakon pokretanja otvorite `http://localhost:8080` u savremenom pregledaču (`Chrome`, `Edge`, `Firefox`, `Safari`). Za prevlačenje foldera i maksimalnu brzinu Canvas-a najbolje rade pregledači zasnovani na Chromium-u.

> [!WARNING]
> Direktno otvaranje `index.html` sa diska (`file:///`) neće raditi zbog bezbednosnih ograničenja pregledača za ES module (`type="module"`).

## Prečice na tastaturi

Pređite kursorom preko stavke **«Prečice na tastaturi»** u zaglavlju aplikacije da biste videli kompletan podsetnik za vaš OS (Windows/Linux ili macOS). Osnovni tasteri:

| Taster | Radnja |
| :--- | :--- |
| `↑` / `↓` | Prethodni / sledeći LUT u redu čekanja |
| `Delete` / `Backspace` | Ukloni izabrane datoteke iz reda čekanja |
| `Ctrl/Cmd + A` | Izaberi sve datoteke u redu čekanja |
| `Ctrl/Cmd + Enter` | Pokreni konverziju |
| `←` / `→` | Prethodna / sledeća probna tabela ili fotografija |
| `1` / `2` / `3` | Režimi monitora: Podeljeni prikaz / Samo LUT / Original |
| `0` | Uključi / isključi vizuelni monitor |
| `Ctrl/Cmd + S` | Sačuvaj snimak |
| `Ctrl/Cmd + Shift + S` | Sačuvaj snimak u drugom formatu |
| `H` ili `?` | Otvori ugrađenu pomoć |
| `Esc` | Zatvori otvoreni prozor ili meni |

## Struktura projekta

```text
┌── index.html                  # Struktura interfejsa
├── assets/                     # Stilovi, logotipi i lokalni fontovi
├── js/
│   ├── app.js                  # Inicijalizacija i koordinacija modula
│   ├── core/                   # Komponente jezgra
│   ├── codecs/                 # Parseri i generatori formata
│   └── ui/                     # Komponente interfejsa i modalni prozori
├── locales/                    # Rečnici prevoda (20 jezika)
└── docs/                       # Ugrađena pomoć i istorija verzija
```

---

> [!NOTE]
> Originalni interfejs i dokumentacija napisani su na ruskom jeziku. Prevodi na ostale jezike urađeni su uz pomoć veštačke inteligencije. Ako primetite nepreciznost ili želite da prijavite grešku, otvorite **Issue** ili **Pull Request** na GitHub-u na engleskom ili ruskom jeziku.

Ako vam je ovaj projekat koristan, zvezdica na GitHub-u pomaže drugima da ga pronađu ⭐

Projekat se distribuira pod slobodnom licencom **Mozilla Public License 2.0 (MPL-2.0)**. Detalje pogledajte u datoteci [LICENSE](LICENSE).

---

<p align="center">
  Oboji svoj život!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Otvori Aura LUT Converter →</a></strong>
</p>

---

*Ovaj projekat nije povezan, udružen, ovlašćen, odobren niti na bilo koji način zvanično povezan sa kompanijama Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio itd. Svi nazivi proizvoda, kompanija i logotipi su zaštitni znaci™ ili registrovani® zaštitni znaci njihovih odgovarajućih vlasnika.*
