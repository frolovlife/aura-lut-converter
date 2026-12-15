# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;<b>Română</b></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** este un&nbsp;instrument dedicat lucrului cu&nbsp;tabele de&nbsp;căutare a&nbsp;culorilor (LUT) utilizate în&nbsp;gradarea culorilor pentru&nbsp;fotografie, video și&nbsp;cinema. Este conceput pentru&nbsp;fotografi, videografi, retușori, editori video, coloriști, streameri și&nbsp;creatori de&nbsp;conținut.

Această aplicație web independentă generează șabloane **Hald&nbsp;CLUT** neutre (identity) fără&nbsp;pierderi pentru&nbsp;crearea propriilor LUT-uri și&nbsp;efectuează conversii în&nbsp;lot între formate LUT cu&nbsp;precizie chirurgicală folosind interpolarea 3D&nbsp;tetraedrică. Un&nbsp;vizualizator interactiv Înainte&nbsp;/ După integrat vă&nbsp;ajută să&nbsp;evaluați și&nbsp;să&nbsp;alegeți LUT-ul potrivit pentru&nbsp;fiecare cadru.

**Aura LUT Converter** rulează complet local în&nbsp;browserul dvs.&nbsp;— niciun fișier nu&nbsp;este încărcat vreodată pe&nbsp;un&nbsp;server și&nbsp;nu&nbsp;sunt utilizate biblioteci externe.

## Funcționalități

* **Preseturi din&nbsp;Lightroom și&nbsp;Photoshop&nbsp;— gata pentru&nbsp;orice editor video.** Transformați preseturile de&nbsp;culoare preferate în&nbsp;LUT-uri 3D&nbsp;universale pentru&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio și&nbsp;monitoare de&nbsp;cameră.
* **Confidențialitate totală și&nbsp;viteză instantanee.** Totul este procesat local direct în&nbsp;browserul dvs. Imaginile sursă, preseturile comerciale și&nbsp;cadrele de&nbsp;test nu&nbsp;părăsesc niciodată computerul.
* **Inspecție Înainte&nbsp;/ După în&nbsp;timp real pe&nbsp;fotografiile și&nbsp;grilele dvs. de&nbsp;test.** Comparați gradările live folosind cortina despărțitoare interactivă: verificați tonurile pielii, finețea tranzițiilor și&nbsp;decuparea umbrelor și&nbsp;a&nbsp;luminilor pe&nbsp;grile de&nbsp;referință sau&nbsp;pe&nbsp;propriile fotografii.
* **Protecție inteligentă împotriva LUT-urilor defecte.** Convertorul vă&nbsp;avertizează automat dacă un&nbsp;LUT a&nbsp;inclus accidental vignetare, granulație de&nbsp;film, accentuare a&nbsp;clarității sau&nbsp;dacă este un&nbsp;tabel neutru gol.
* **Conversie în&nbsp;lot.** Trageți zeci de&nbsp;fișiere odată, convertiți-le simultan în&nbsp;mai multe formate și&nbsp;descărcați o&nbsp;arhivă ZIP bine organizată.
* **Flux de&nbsp;lucru rapid din&nbsp;tastatură.** Parcurgeți LUT-urile din&nbsp;coadă, schimbați grilele de&nbsp;test și&nbsp;fotografiile, activați/dezactivați previzualizarea și&nbsp;eliminați fișiere din&nbsp;listă direct de&nbsp;la&nbsp;tastatură.

## Lista completă a&nbsp;funcțiilor

* **Generarea referințelor neutre (Identity):**
  * Șabloane PNG **Hald CLUT** pe&nbsp;16&nbsp;biți fără&nbsp;pierderi pentru&nbsp;nivelurile **Level&nbsp;4–16**.
  * Șablon **OBS CLUT** pe&nbsp;16&nbsp;biți fără&nbsp;pierderi (aranjament tip mozaic 8×8) pentru&nbsp;OBS Studio și&nbsp;XSplit.
* **Importul și&nbsp;decodarea formatelor:**
  * Imagini raster **Hald CLUT** și&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;biți, RGB/RGBA) și&nbsp;**TIFF** (8/16&nbsp;biți, RGB/RGBA, necomprimat precum și&nbsp;comprimat cu&nbsp;**LZW** și&nbsp;**ZIP/Deflate** în&nbsp;ordinea octeților IBM și&nbsp;Macintosh).
  * LUT-uri 3D&nbsp;text: **.CUBE** (orice dimensiune cubică a&nbsp;grilei și&nbsp;interval personalizat al&nbsp;semnalului de&nbsp;intrare), **.3DL** (detectare automată a&nbsp;adâncimii de&nbsp;8/10/12/16&nbsp;biți și&nbsp;suport pentru&nbsp;tabel shaper) și&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * LUT-uri 1D&nbsp;text: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** și&nbsp;**.LUT** cu&nbsp;extinderea automată a&nbsp;curbelor într-un cub 3D&nbsp;de&nbsp;65³.
* **Controlul calității și&nbsp;diagnosticare:**
  * Validarea antetelor, a&nbsp;adâncimii de&nbsp;biți, a&nbsp;modelului de&nbsp;culoare (respingerea CMYK și&nbsp;a&nbsp;tonurilor de&nbsp;gri), a&nbsp;raportului de&nbsp;aspect pătrat și&nbsp;a&nbsp;rezoluțiilor acceptate.
  * Diagnosticare automată a&nbsp;cubului 3D&nbsp;pentru&nbsp;tabele goale (identity), zgomot și&nbsp;granulație, halouri de&nbsp;claritate&nbsp;/ micro-contrast și&nbsp;neuniformități spațiale (vignetare, gradiente, măști).
* **Conversie în&nbsp;lot și&nbsp;arhivare:**
  * Încărcarea mai multor fișiere prin Drag&nbsp;&amp;&nbsp;Drop sau&nbsp;selector de&nbsp;fișiere cu&nbsp;filtrare automată a&nbsp;duplicatelor.
  * Filtrarea imaginilor Hald de&nbsp;intrare după nivel și&nbsp;omiterea automată a&nbsp;conversiilor redundante (conversia unui&nbsp;fișier în&nbsp;exact același format și&nbsp;aceeași dimensiune a&nbsp;grilei).
  * Interpolare 3D&nbsp;tetraedrică a&nbsp;punctelor de&nbsp;control (ori de&nbsp;câte ori dimensiunile grilei de&nbsp;intrare și&nbsp;ieșire diferă) pentru&nbsp;precizie maximă a&nbsp;culorilor.
  * Împachetarea automată a&nbsp;rezultatelor lotului într-o singură arhivă ZIP, sortată în&nbsp;subfoldere pe&nbsp;formate atunci când sunt selectate mai multe formate de&nbsp;ieșire.
* **Export:**
  * **.CUBE**&nbsp;— format standard în&nbsp;industrie în&nbsp;virgulă mobilă pe&nbsp;32&nbsp;de&nbsp;biți.
  * **.3DL**&nbsp;— format întreg pe&nbsp;12&nbsp;biți (0–4095) cu&nbsp;tabel shaper pe&nbsp;10&nbsp;biți (0–1023).
  * **.VLT**&nbsp;— format pe&nbsp;12&nbsp;biți pentru&nbsp;camerele Panasonic VariCam și&nbsp;Lumix (grilă fixă de&nbsp;17³ și&nbsp;formatare automată a&nbsp;numelor de&nbsp;fișiere în&nbsp;8.3).
  * **OBS CLUT**&nbsp;— PNG pe&nbsp;16&nbsp;biți fără&nbsp;pierderi (512×512&nbsp;px, grilă de&nbsp;64³ în&nbsp;aranjament mozaic 8×8) pentru&nbsp;OBS Studio și&nbsp;XSplit.
* **Previzualizare interactivă și&nbsp;comenzi:**
  * Spațiu de&nbsp;culoare selectabil pentru&nbsp;previzualizare (**sRGB**&nbsp;/ **Display P3**) cu&nbsp;detectare automată a&nbsp;capacităților monitorului.
  * Comparație Înainte&nbsp;/ După în&nbsp;timp real cu&nbsp;cortină despărțitoare glisantă și&nbsp;moduri de&nbsp;vizualizare rapidă (Vizualizare divizată, Doar LUT, Doar original).
  * 8&nbsp;grile de&nbsp;test procedurale cu&nbsp;descrieri integrate plus suport pentru&nbsp;până la&nbsp;10&nbsp;fotografii ale&nbsp;utilizatorului cu&nbsp;detectarea duplicatelor.
  * Localizare completă a&nbsp;interfeței și&nbsp;a&nbsp;documentației cu&nbsp;comutare instantanee live.
  * Comenzi rapide de&nbsp;la&nbsp;tastatură pentru&nbsp;navigarea în&nbsp;coada LUT, eliminarea elementelor, pornirea conversiei, schimbarea grilelor de&nbsp;test/fotografiilor și&nbsp;schimbarea modurilor de&nbsp;previzualizare.

## Dimensiuni de&nbsp;grilă acceptate

* **Grile și&nbsp;tabele de&nbsp;intrare:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **LUT-uri 3D** text de&nbsp;orice dimensiune cubică și&nbsp;**LUT-uri 1D** (256–4.096+ puncte extinse automat la&nbsp;65³).
* **Tabele de&nbsp;ieșire:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** și&nbsp;**Ca&nbsp;sursa (1:1)**.

## Rularea aplicației

Se&nbsp;recomandă cu&nbsp;tărie rularea aplicației online prin **GitHub Pages** la&nbsp;adresa **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (salvați-o în&nbsp;marcajele browserului) pentru&nbsp;a&nbsp;utiliza întotdeauna cea&nbsp;mai recentă versiune.

Dacă este necesar, puteți descărca depozitul și&nbsp;rula aplicația local folosind orice server HTTP (cum ar&nbsp;fi serverul încorporat Python sau&nbsp;Node.js):

#### Opțiunea 1: Python 3
În&nbsp;terminal, din&nbsp;folderul rădăcină al&nbsp;proiectului:

```bash
python -m http.server 8080
```

#### Opțiunea 2: Node.js
În&nbsp;terminal, din&nbsp;folderul rădăcină al&nbsp;proiectului (nu&nbsp;necesită instalare&nbsp;— `npx` va&nbsp;porni automat un&nbsp;server local):

```bash
npx serve -l 8080 .
```

După pornire, deschideți `http://localhost:8080` într-un browser modern (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Deschiderea directă a&nbsp;fișierului `index.html` de&nbsp;pe&nbsp;disc (`file://`) nu&nbsp;va&nbsp;funcționa din&nbsp;cauza restricțiilor de&nbsp;securitate ale&nbsp;browserelor pentru&nbsp;modulele ES (`type="module"`).

---

> [!NOTE]
> Interfața și&nbsp;documentația originale au&nbsp;fost scrise în&nbsp;limba rusă. Traducerile în&nbsp;celelalte limbi au&nbsp;fost realizate cu&nbsp;ajutorul AI. Dacă observați o&nbsp;inexactitate sau&nbsp;doriți să&nbsp;raportați o&nbsp;eroare, deschideți un&nbsp;**Issue** sau&nbsp;un&nbsp;**Pull Request** pe&nbsp;GitHub în&nbsp;engleză sau&nbsp;rusă.

---

Distribuit sub&nbsp;**Mozilla Public License 2.0 (MPL-2.0)**. Consultați [LICENSE](LICENSE) pentru&nbsp;detalii.
