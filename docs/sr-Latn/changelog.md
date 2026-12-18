# Istorija verzija

## v1.2

### Novo
* Dodat je glatki klizač intenziteta LUT-a (0%–100%) u panelu pregleda sa hardverskim ubrzanjem i vraćanjem na 100% dvostrukim klikom na oznaku ili procentualnu vrednost.
* Dodato je dugme **Ukloni neispravne** u zaglavlju reda, koje omogućava da jednim klikom očistite listu od datoteka sa greškama, preskočenih stavki i dijagnostičkih upozorenja.
* Dodate su nove prečice na tastaturi za izbor u listi datoteka: izaberi sve, poništi izbor, obrni izbor, uključi/isključi izbor trenutnog reda i uključuj/isključuj izbor sa pomeranjem nagore/nadole (sve prečice se nalaze u podsetniku).
* Dodat je kratak vodič **Pregled interfejsa i modula programa** u odeljak **Pomoć** na svih 20 jezika.
* Dodato je automatsko obaveštenje pri izlasku nove verzije sa brzim prelaskom na istoriju verzija.

### Izmenjeno
* Broj trenutne verzije se sada prikazuje pored glavnog naziva u zaglavlju programa.
* U komentare zaglavlja izvezenih .CUBE i .3DL datoteka upisuje se broj verzije pomoću koje su te datoteke napravljene. Ovo pomaže da se brže dijagnostikuju greške konverzije ako budu otkrivene.
* Redizajniran je podsetnik **Prečice**: dodat je dvokolonski prikaz sa ikonicama radnji mišem i simbolima macOS tastera.
* Uključivanje i isključivanje pregleda prebačeno je na taster <kbd>0</kbd>, a taster <kbd>\</kbd> je dodat kao zamena za režim podeljenog prikaza.
* Poboljšani su raspored i pozadina dijaloga za potvrdu uklanjanja.
* Urađeno je refaktorisanje upravljanja redom datoteka, modalnog prozora potvrde i renderovanja pregleda u zasebne čiste module sa trenutnim ažuriranjem izbora.

### Ispravljeno
* Prečice za promenu režima pregleda (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) sada pouzdano rade na glavnoj tastaturi pri bilo kom rasporedu tastera.
* Ispravljeno je fiksiranje početne tačke pri izboru opsega datoteka pomoću <kbd>Shift</kbd> + Klik u redu datoteka.
* Ujednačene su veličine ikonica informacija i pomoći u interfejsu i dokumentaciji.

## v1.1

### Novo
* Dodata je mogućnost izbora nevažećih i nepodržanih datoteka u redu (klikom ili sa tastature) radi brzog uklanjanja tasterima <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Dodat je višestruki izbor datoteka u redu pomoću <kbd>Ins</kbd>, miša i modifikatorskih tastera sa brojačem izabranih datoteka i dijalogom potvrde uklanjanja (sve prečice se nalaze u podsetniku).
* Dodato je prikazivanje ikonice greške na sredini oblasti pregleda pri izboru nevažeće datoteke.
* Dodata su dugmad za brzu promenu režima prikaza (Podeljeni prikaz, Sa LUT-om, Bez LUT-a) pored liste test tabela.

### Izmenjeno
* Font MPLUSRounded1c je zamenjen varijabilnim fontom Noto Sans JP, a imenovanje CJK fontova je ujednačeno u stilovima dokumentacije.
* Skraćene su poruke o greškama provere datoteka i formata na svih 20 jezika.
* Tasteri <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> i <kbd>End</kbd> su prenamenjeni za navigaciju kroz red datoteka, a promena režima pregleda je prebačena na <kbd>/</kbd>, <kbd>+</kbd> i <kbd>-</kbd>.
* Ponovo su nacrtane maskota-ilustracije oblasti pregleda.
* Promenjen je redosled bedževa u zaglavlju README datoteka.

### Ispravljeno
* Otklonjeno je prelamanje dugih poruka o greškama u dva reda i njihovo preklapanje sa ikonicama u redu datoteka.
* Poravnate su leve uvlake numerisanih lista, lista sa nabrajanjem i lista zadataka unutar spojlera u dokumentaciji.
* Obezbeđeno je glatko skrolovanje reda datoteka bez odsecanja okvira aktivne stavke pri navigaciji sa tastature.

## v1.0

Prvo javno izdanje **Aura LUT Converter** — samostalne veb-aplikacije bez spoljnih zavisnosti za generisanje, konverziju, dijagnostiku i pregled 3D i 1D LUT-ova lokalno u pregledaču.

### Glavne mogućnosti
* **Generator etalona:** 16-bitni PNG šabloni bez gubitaka Hald CLUT (nivoi 4–16) i OBS CLUT (pločasti raspored 8×8).
* **Multiformatni uvoz i izvoz:** puna podrška za .CUBE, .3DL (sa 10-bitnom shaper tabelom), .VLT (Panasonic VariCam / Lumix sa automatskim 8.3 imenima datoteka), 1D LUT (.1DLUT, .1DL, .ILUT, .LUT), kao i 8/16-bitne PNG / TIFF Hald i OBS CLUT slike.
* **Visokoprecizna 3D interpolacija:** tetraedarska interpolacija za proizvoljne veličine mreža (17³, 25³, 32³, 33³, 64³, 65³ ili 1:1).
* **Pametna dijagnostika LUT-a:** automatsko otkrivanje praznih tabela (identity), filmskog zrna i šuma, oreola izoštravanja i prostorne neravnomernosti (vinjetiranja i gradijenata).
* **Pregledač „Pre / Posle“ u realnom vremenu:** interaktivna zavesa, podrška za prostore boja sRGB i Display P3, 8 proceduralnih test tabela i učitavanje sopstvenih fotografija.
* **20 jezika i oflajn dokumentacija:** potpuna lokalizacija interfejsa, ugrađene dokumentacije i README datoteka.
