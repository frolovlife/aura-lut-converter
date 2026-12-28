# Istorija verzija

## v2.1

### Novo
* **Striming obrada sa minimalnom potrošnjom memorije.** 1D LUT-ovi se pri uvozu više ne šire u velike 3D nizove: u memoriji ostaje samo izvorna 1D kriva, koja se direktno iscrtava na GPU-u u monitoru i preračunava u 3D mrežu fajl po fajl pri izvozu. Teške 3D tabele (preko 65³, uključujući Hald CLUT Level 12/16 i .CUBE 256³) oslobađaju RAM odmah nakon provere pri uvozu i učitavaju se na zahtev (sa kešom za poslednja 2 fajla i mikro-kašnjenjem pri brzom listanju liste tastaturom). Striming režim blago usporava konverziju i otvaranje velikih kadrova u monitoru, ali drastično štedi RAM — omogućavajući držanje stotina teških tabela u redu čekanja bez uticaja na istovremeno pokrenute DaVinci Resolve, Photoshop i druge zahtevne programe.
* **Indikator učitavanja teških LUT-ova u monitoru.** Pri otvaranju velikih tabela prozor pregleda (uključujući liniju podele i ručicu) blago se zatamnjuje sa centralnim indikatorom čekanja, dok su dugme i prečice za snimak ekrana privremeno zaključani dok kadar ne bude spreman.

* **Upozorenje pri uvozu velikih ZIP arhiva.** Pri pokušaju učitavanja arhive veće od 200&nbsp;MB program unapred upozorava na rizik od nedostatka memorije dodeljene pregledaču tokom raspakivanja i traži potvrdu pre otvaranja.
### Izmenjeno
* **Potpuno GPU iscrtavanje u monitoru.** Hardversko WebGL2 ubrzanje sada pokriva ne samo glavni mehanizam pregleda, već i ceo proceduralni generator kalibracionih tabela.
* **Adaptivna podrška za 4K slike i HiDPI ekrane.** Ograničenje rezolucije korisničkih fotografija u monitoru povećano je na 3840 px (4K), a rezolucija test tabela se automatski prilagođava gustini piksela ekrana.

### Ispravljeno
* **Uvoz .CMS (FilmLight Nucoda).** Ispravljena je greška u prepoznavanju zaglavlja zbog koje su ispravni .cms fajlovi odbijani kao nepodržani.
* **Lažna upozorenja na 1D LUT-ovima.** Kalibrisan je detektor prekida za logaritamske i filmske 1D krive sa strmim početnim usponom.
* **Poliranje interfejsa.** Redovi fajlova u redu čekanja sada se simetrično šire kada nema trake za pomeranje i uredno se skupljaju kada se ona pojavi.

## v2.0

Veliko arhitektonsko unapređenje: **Aura LUT Converter** je prerastao iz jednostavnog uslužnog programa u punopravan studijski alat za rad sa bojom, analizu tabela i vizuelnu kontrolu.

* **Tropanelni studijski interfejs.** Radni prostor je preuređen po logici sistema za kolor-korekciju: generator referentnih tabela i konvertor levo, veliki vizuelni monitor u sredini i galerija test-tabela i fotografija desno.
* **Novi formati, profili boja i arhive.** Dodati su uvoz i izvoz u **.CSP** (sa podrškom za ulazne krive 1D Pre-LUT), **XMP profili** za Adobe Lightroom i Camera Raw, profili boja **.ICC** / **.ICM** i paketi stilova **.COSTYLEPACK** za Capture One, kao i automatsko raspakivanje **ZIP arhiva** pri uvozu.
* **Proširena podrška za 1D LUT.** Omogućen je uvoz profesionalnih studijskih 1D tabela: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planarni i prepleteni), **Truelight Cube**, **Digital Vision Nucoda**, kao i **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** i **.TXT**.
* **Fleksibilna kontrola dinamičkog opsega.** Dodato je očuvanje proširenog HDR opsega bez odsecanja (za **.CUBE** i **.CSP**), meko sažimanje na granicama opsega (*Soft Knee*) i mogućnost isključivanja ulaznih 1D kriva pri uvozu **.CSP**.
* **Hardverski GPU pogon vizuelnog monitora.** Iscrtavanje pregleda u potpunosti radi preko **WebGL2** sa hardverskim 3D teksturama i proračunima u pokretnom zarezu, što višestruko ubrzava rad pri visokim rezolucijama i gustim mrežama.
* **Nove mogućnosti pregleda.** Dodate su test-tabela za neonske i visoko zasićene boje, kao i podesivo čuvanje snimaka pregleda u **JPG / PNG** formatu sa podešavanjem kvaliteta.
* **Veća preciznost dijagnostike.** Doradjeni su algoritmi za analizu LUT-a, zahvaljujući čemu provera defekata i anomalija radi preciznije.
* **Jedinstveni meni podešavanja.** Svi parametri rada, opsega boja, snimaka, matematičke obrade i evidencije grešaka okupljeni su na jednom mestu u glavnom meniju uz fleksibilno čuvanje izabranih opcija.
* **Funkcionalniji redosled datoteka.** Dodati su prevlačenje stavki radi promene redosleda obrade, fleksibilne mogućnosti izbora datoteka i osvežena telemetrija statusa zadataka.
* **Napredno upravljanje tastaturom.** Značajno su proširene prečice za kretanje kroz listu i galeriju, promenu režima monitora, čuvanje snimaka i pomeranje dokumentacije.
* **Prerađena dokumentacija.** Ugrađena pomoć je temeljno dorađena, proširena i u potpunosti usklađena sa novom arhitekturom na svih 20 jezika.
* **Osvežen vizuelni identitet i logotip.** Logotip je osmišljen na principima čistog minimalizma i funkcionalizma, gde forma strogo prati suštinu: svedena kocka sa usmerenim strelicama precizno prenosi smisao LUT konverzije i transformacije boja.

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
