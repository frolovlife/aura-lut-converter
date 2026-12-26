# Brzi start i pregled interfejsa

## Brzi start

Ako vam je potrebno samo da konvertujete jedan ili više LUT-ova bez suvišnih podešavanja:

1. **Dodajte datoteke** — prevucite željene LUT-ove (ili ceo folder / ZIP arhivu) direktno u oblast za uvoz u levom panelu ili kliknite na nju da ručno izaberete datoteke.
2. **Izaberite izlazni format** — označite na listi željeni format (na primer, **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** ili **OBS CLUT**).
3. **Kliknite na «Konvertuj»** — program će proveriti LUT-ove na greške, izvršiti proračun prema izabranoj mreži i ponuditi da sačuvate gotovu datoteku ili strukturiranu ZIP arhivu.

Ako želite da napravite sopstveni LUT od nule, fino podesite parametre konverzije ili vizuelno odaberete najbolje LUT-ove na kontrolnim tabelama i sopstvenim fotografijama, u nastavku je dat kratak pregled svih modula programa.

---

## Pregled modula programa

Prozor **Aura LUT Converter** je podeljen na gornji panel sa glavnim menijem i tri panela sa četiri radna modula koji pokrivaju ceo ciklus rada sa bojom.

### 1. Glavni meni

* **Prečice na tastaturi** — kompletan podsetnik kombinacija tastera za vaš operativni sistem.
* **Podešavanja** — izbor opsega boja prikaza (**sRGB** / **Display P3**), upravljanje prikazom modula, ponašanje reda čekanja i obaveštenja, format i kvalitet snimaka ekrana, čuvanje podešavanja i otpremljenih fotografija između sesija, kao i parametri dijagnostike LUT-ova.
* **Pomoć** — detaljna uputstva, podsetnici za foto-editore, tehničke karakteristike i pitanja sa odgovorima.
* **O programu** — kratak opis mogućnosti, istorija verzija i podaci o autoru.
* **Jezik** — trenutno prebacivanje jezika interfejsa i dokumentacije (20 jezika).

### 2. Generator Identity Hald CLUT

Modul u gornjem delu levog panela (može se isključiti u [podešavanjima](help-settings.md)) pravi referentnu neutralnu tabelu bez korekcije boja (16-bitni **PNG** bez gubitaka) za snimanje obrade boja iz bilo kog editora:

* **Level 4–16** — generiše kvadratni **Hald CLUT** sa ekvivalentom 3D mreže od **16³** do **256³**.
* **OBS CLUT (64³)** — pravi **Hald CLUT** sa strukturom od pločica (8×8 pločica, 512×512 px) za OBS Studio i XSplit.

### 3. Konvertor

Glavni radni modul u levom panelu za dekodiranje, proveru i preračunavanje datoteka pomoću tetraedarske 3D interpolacije:

* **Oblast za uvoz i red datoteka** — prima pojedinačne datoteke, cele foldere i ZIP arhive prevlačenjem (Drag & Drop) ili preko istraživača datoteka, automatski odbacujući duplikate. Sadrži alate za grupno označavanje, inverziju, sortiranje i čišćenje, proverava svaki LUT i upozorava na prazne (identity) datoteke, šum, oštrenje, prekide krivih ili vinjetiranje.
* **Izlazni format LUT-a** — format izvoza. Možete odabrati više formata odjednom — program će tada rasporediti rezultate po podfolderima unutar jedinstvene ZIP arhive.
* **Veličina izlazne mreže** — zadaje gustinu konačne 3D kocke («1:1» čuva izvornu gustinu, za **.VLT** se fiksira **17³**, a za **OBS CLUT** — **64³**).

### 4. Vizuelni monitor

Interaktivni modul u centralnom panelu za trenutnu vizuelnu proveru LUT-a izabranog u redu čekanja:

* **Prozor prikaza** — podrazumevano je prikaz isključen; nakon uključivanja radi u tri režima: **«Zavesa»** (podeljeni prikaz sa zavesom), **«LUT»** i **«Original»**.
* **Upravljanje prikazom** — uključivanje i isključivanje prikaza i prekidač režima prikaza.
* **Intenzitet LUT-a (0–100%)** — glatko podešava jačinu primene LUT-a. Dvostruki klik na natpis ili procentualnu vrednost vraća klizač na 100%.
* **Navigacija kroz galeriju i snimak** — dugmad «Nazad» i «Napred» za listanje kontrolnih tabela i fotografija iz galerije, kao i dugme za brzo čuvanje snimka poređenja.

### 5. Galerija kontrolnih tabela i fotografija

Modul u desnom panelu za izbor slike na kojoj se proverava rad LUT-a:

* **Kontrolne tabele** — 9 ugrađenih kalibracionih tabela za procenu tonova kože, glatkoće gradijenata, odsecanja u svetlima i senkama sa detaljnim referentnim objašnjenjima za svaku tabelu.
* **Korisničke fotografije** — mogućnost otpremanja do 15 sopstvenih snimaka za proveru LUT-ova na stvarnim kadrovima i po potrebi njihovo čuvanje između sesija.

Svaka sličica u galeriji ima sopstveni prekidač koji upravlja njenim učešćem u uzastopnom pregledu. Kada je prekidač uključen, tabela ili fotografija učestvuje u listanju strelicama <kbd>←</kbd> / <kbd>→</kbd> na tastaturi i dugmadima «Nazad» / «Napred» ispod prozora prikaza.

Ako isključite nepotrebne sličice, one se ne brišu iz galerije, već se preskaču pri listanju — tako možete sastaviti kratak radni skup od dva-tri odgovarajuća kadra ili tabele i brzo se prebacivati samo između njih.

Pored toga, u zaglavljima pododeljaka «Tabele» i «Moje fotografije» postoje opšti prekidači koji omogućavaju da jednim klikom isključite sve tabele ili sve otpremljene fotografije (pod uslovom da u susednom pododeljku ostane bar jedan aktivan element) i ponovo uključite odjednom sve tabele ili fotografije koje su bile uključene pre opšteg isključivanja.
<br>

> [!NOTE]
> Pređite kursorom preko ikona <span data-icon="tipInfo"></span> i <span data-icon="tipHelp"></span> pored elemenata interfejsa da biste videli detaljna objašnjenja o njihovom radu.
