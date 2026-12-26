# Podešavanja programa

Detaljan vodič kroz sve odeljke menija **Podešavanja**, pravila izbora opsega boja prikaza (**sRGB** / **Display P3**) i napredne parametre obrade tonskog opsega prilikom konverzije LUT-ova.

## 1. Čuvanje parametara

Ovaj odeljak određuje koja podešavanja i radne podatke **Aura LUT Converter** pamti u lokalnom skladištu vašeg pregledača između sesija:

* **Veličina mreže (u generatoru)** — pamti izabrani nivo **Hald CLUT** (Level 4–16 ili OBS CLUT) u generatoru referenci.
* **Izlazni format LUT-a** — čuva označene formate izvoza (**.CUBE**, **.3DL**, **.XMP** itd.).
* **Veličina izlazne mreže** — pamti izabranu gustinu konačne kocke (17³–65³ ili «1:1»).
* **Stanje prikaza** — pamti da li je vizuelni monitor uključen ili isključen, kao i izabrani režim prikaza («Podeljeni prikaz», «Samo LUT» ili «Original»).
* **Otpremljene fotografije** — čuva u bazi podataka pregledača vaše dodate sopstvene fotografije (do 15 snimaka), kako ih ne biste ponovo učitavali pri svakom otvaranju programa.
* **Aktivne tabele i fotografije** — čuva stanje svih pojedinačnih i opštih prekidača u galeriji kontrolnih tabela i korisničkih fotografija.
* **Trenutna test tabela ili fotografija** — pamti konkretnu tabelu ili fotografiju koja je bila otvorena u vizuelnom monitoru prilikom zatvaranja kartice.

> [!NOTE]
> Sva sačuvana podešavanja i fotografije čuvaju se isključivo lokalno u vašem pregledaču i nikada se ne šalju na mrežu. U režimu bez arhiviranja (privatnom prozoru) pregledač briše ove podatke odmah nakon zatvaranja prozora.

## 2. Opcije

Opšta podešavanja prikaza interfejsa, reprodukcije boja vizuelnog monitora i čuvanja snimaka poređenja:

* **Prikaži generator Hald CLUT** — uključuje ili skriva modul generatora referenci u levom panelu. Zgodno je isključiti ako radite samo sa gotovim LUT-ovima i želite da oslobodite više prostora za red datoteka.
* **Display P3 umesto sRGB** — prebacuje opseg boja vizuelnog monitora sa standardnog **sRGB** na prošireni **Display P3** (stavka je aktivna samo ako vaš ekran i pregledač podržavaju široki opseg boja P3).
* **Snimak u PNG umesto JPG** — zadaje osnovni format čuvanja snimka (za dugme ispod vizuelnog monitora i tastere <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Podrazumevano se snimci čuvaju u lagani **JPG**. Uključivanjem ove opcije osnovni format postaje **PNG** bez gubitaka, dok kombinacija <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> uvek čuva snimak u alternativnom formatu.
* **Kvalitet JPG** — stepen kompresije prilikom čuvanja snimaka poređenja u formatu **JPG** (podrazumevano: 92 — optimalan balans između kvaliteta i veličine datoteke).

### sRGB ili Display P3: zašto ne treba uključivati Display P3 bez potrebe

Na prvi pogled deluje da je režim **Display P3** uvek bolji čim ga monitor podržava. U praksi nije tako — u većini radnih scenarija ispravnije je ostaviti standardni **sRGB**:

1. **Ogromna većina LUT-ova pravi se za Rec.709 / sRGB.** Klasični kreativni LUT-ovi za video, striming, društvene mreže i veb-objave predviđeni su za opseg boja **sRGB** (i njemu blizak **Rec.709**). Ako prinudno rastegnete njihove koordinate u širi trougao **Display P3**, zasićene crvene, zelene i narandžaste nijanse postaće veštački prezasićene i neonske — gledaoci na običnim ekranima videće sasvim drugačiju sliku od one koju vi vidite.
2. **Ugrađene kontrolne tabele i većina fotografija imaju sRGB profil.** Ako u pregledač učitate običnu sRGB sliku u režimu **Display P3**, boje na ekranu vizuelno će se «naduati» po zasićenosti i nećete videti stvarni efekat LUT-a koji pregledate.
3. **Kada je Display P3 zaista potreban:** uključujte ovaj režim samo kada ciljano proveravate LUT-ove za širokoopsežni radni tok (na primer, za montažu u **Display P3** / **DCI-P3** za Apple uređaje ili bioskopsku projekciju) i koristite odgovarajuće širokoopsežne test snimke.

## 3. Napredna podešavanja

Parametri u ovom bloku namenjeni su iskusnim korisnicima koji rade sa složenim logaritamskim (Log), HDR ili nestandardnim tabelama transformacije. Podrazumevano su sva tri prekidača isključena — to je optimalan i najpredvidljiviji režim za većinu zadataka.

### Sačuvaj prošireni opseg

Većina standardnih 3D LUT-ova radi u normalizovanom opsegu vrednosti signala od 0.0 (apsolutna crna) do 1.0 (vršna bela). Međutim, neke tabele u formatima **.CUBE** i **.CSP** koriste prošireni ulazni i izlazni opseg (DOMAIN_MIN / DOMAIN_MAX) koji izlazi van granica 0.0–1.0 (na primer, od -0.1 do 1.5 radi rezerve u senkama i svetlima pri radu sa Log ili HDR materijalom).

* **Kada je isključeno (podrazumevano):** izlazni LUT se svodi na standardni opseg 0.0–1.0, što garantuje potpunu kompatibilnost sa svim video-editorima, kamerama, monitorima na kameri i formatima koji ne podržavaju nestandardne granice signala (kao što su **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** i **OBS CLUT**).
* **Kada je uključeno:** pri izvozu u formate sa pokretnim zarezom (**.CUBE** i **.CSP**) konvertor čuva izvorne proširene granice DOMAIN_MIN / DOMAIN_MAX i vrednosti van 0.0–1.0, bez odsecanja rezerve u svetlima i senkama.

> [!WARNING]
> Uključujte čuvanje proširenog opsega samo ako ste sigurni da vaš program za montažu ili radni tok ispravno čita DOMAIN_MIN / DOMAIN_MAX i negativne / supersvetle vrednosti. Neki programi i plejeri ignorišu nestandardno zaglavlje domena ili dovode do pomeranja kontrasta i boje.

### Meko koleno na granicama opsega

Ako izvorni LUT sadrži vrednosti koje izlaze van standardnog opsega 0.0–1.0, ali ga konvertujete u standardni opseg (kada je opcija **Sačuvaj prošireni opseg** isključena ili ciljni format podržava samo 0.0–1.0), postavlja se pitanje: šta uraditi sa vrhovima koji ne staju u 0.0–1.0?

* **Kada je isključeno (tvrdo odsecanje / Hard Clip, podrazumevano):** sve vrednosti ispod 0.0 i iznad 1.0 strogo se odsecaju na granicama opsega. Unutar samog radnog opsega 0.0–1.0 matematika krive ostaje 100% netaknuta.
* **Kada je uključeno (meko koleno / Soft Knee):** u blizini donje i gornje granice opsega primenjuje se glatko kompresiono zaobljenje (roll-off), koje meko smešta vrhove van granica u 0.0–1.0 bez naglog reza i oštrih stepenica u dubokim senkama i jakim svetlima.

> [!TIP]
> Ako konvertujete umetnički Log-to-Rec.709 LUT sa izuzetno jakim odsjajima u običan **.CUBE** ili **.VLT** za kameru i primećujete oštar «stepenik» odsecanja u svetlima, pokušajte da uključite **Meko koleno na granicama opsega**. Za tehničke i merne LUT-ove držite ovaj prekidač isključenim kako ne biste narušili linearnost na ivicama opsega.

### Isključi 1D Pre-LUT iz .CSP

Format CineSpace (**.CSP**) omogućava da se u jednoj datoteci čuva ne samo sam 3D kub, već i prethodne jednodimenzionalne krive (1D Pre-LUT) koje se primenjuju na signal *pre* ulaska u 3D tabelu (često se koriste za prevođenje iz Log u linearni ili gama oblik).

* **Kada je isključeno (podrazumevano):** pri uvozu **.CSP** konvertor uzima u obzir prethodne 1D krive i pažljivo ih ugrađuje zajedno sa glavnim 3D kubom, kako bi konačni LUT davao potpuno istu sliku kao u CineSpace-u.
* **Kada je uključeno:** prethodne 1D krive se pri uvozu **.CSP** ignorišu i iz datoteke se izdvaja samo čist 3D kub. Ovo je korisno kada ulazni 1D Pre-LUT u **.CSP** obavlja transformaciju prostora boja (na primer, Log-to-Lin) koju već radite posebnim čvorom ili podešavanjem Color Management u svom editoru.

## 4. Otklanjanje grešaka

Servisni odeljak u desnoj koloni menija Podešavanja za dijagnostiku rada parsera i sklapanja datoteka:

* **Evidentiranje parsera uvoza** — zapisuje u interni dnevnik detaljne tehničke informacije o prepoznavanju zaglavlja, mreže, bitne dubine i proveri kvaliteta učitanih datoteka.
* **Evidentiranje izvoza i sklapanja** — beleži faze interpolacije, transformacije opsega, pakovanja datoteka i formiranja konačne arhive.
* **Sačuvaj dnevnik (.log)** — preuzima prikupljeni tekstualni dnevnik otklanjanja grešaka na disk. Korisno pri traženju uzroka nestandardnog ponašanja retke datoteke ili pri prijavljivanju greške (Issue) programa na GitHub-u.
