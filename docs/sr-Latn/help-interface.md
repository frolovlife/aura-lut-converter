# Pregled interfejsa i modula programa

Prozor programa **Aura LUT Converter** podeljen je na gornju traku sa glavnim menijem i tri radna modula koji pokrivaju ceo proces: od generisanja Identity Hald CLUT šablona do grupne konverzije i vizuelne provere.

## 1. Glavni meni

* **Opseg boja (`sRGB` / `Display P3`)** — menja profil boja oblasti pregleda (`Display P3` je aktivan na monitorima i u pregledačima sa podrškom za široki opseg boja).
* **Prečice** — otvara podsetnik prečica na tastaturi i radnji mišem za red čekanja, pregled i dokumentaciju.
* **Pomoć** — detaljna uputstva, podsetnici za foto-editore, pregled formata i česta pitanja.
* **O programu** — mogućnosti programa, kompletna lista funkcija i informacije o verziji.
* **Jezik** — trenutno prebacivanje interfejsa i kompletne dokumentacije između 20 jezika.

## 2. Generator Identity Hald CLUT-a

Modul u gornjem levom uglu stvara neutralnu referentnu tabelu bez korekcije boja (16-bitni PNG bez gubitaka) za snimanje podešavanja boja iz bilo kog editora:

* **Level 4–16** — generiše kvadratni Hald CLUT ekvivalentan 3D mreži od **16³** do **256³** (optimalan balans brzine i preciznosti je **Level 8**, **64³**).
* **OBS CLUT (64³)** — kreira kvadratnu tabelu **512×512 px** sa strukturom pločica spremnu za filter **Primeni LUT** u OBS Studiju.

## 3. Grupni LUT konvertor

Glavni radni modul u levoj koloni za dekodiranje, proveru i preračunavanje datoteka pomoću tetraedarske interpolacije:

* **Filter ulazne veličine** — izdvaja rasterske Hald CLUT datoteke neželjenih dimenzija pre konverzije (`Auto` omogućava konverziju svih podržanih veličina).
* **Izlazni formati** — višestruki izbor `.CUBE`, `.3DL`, `.VLT` i `OBS CLUT`. Kada je izabrano više formata odjednom, rezultujuća ZIP arhiva ih razvrstava u zasebne fascikle.
* **Veličina izlazne mreže** — određuje gustinu ciljne 3D kocke (`Auto` zadržava izvornu dimenziju; `.VLT` je fiksiran na **17³**, a `OBS CLUT` na **64³**).
* **Red čekanja datoteka** — podržava prevlačenje mišem, višestruki izbor i uklanjanje datoteka (sve prečice tastature i miša nalaze se u podsetniku u glavnom meniju).
* **Dijagnostika i čišćenje** — automatski ističe neispravne datoteke i upozorava na moguće probleme (prazan LUT bez izmena, odsecanje opsega, nagli skokovi boja). Dugme **Ukloni neispravne** jednim klikom uklanja datoteke sa greškama.

## 4. Pregled LUT-a

Interaktivni modul u desnoj koloni za trenutnu proveru LUT-a izabranog u redu čekanja:

* **Prozor za poređenje** — prevlačenje zavese upoređuje izvornu sliku (levo) i rezultat sa LUT-om (desno).
* **Intenzitet LUT-a (0%–100%)** — glatko podešava jačinu primenjenog LUT-a. Dvoklik na natpis ili procenat vraća klizač na **100%**.
* **Test tabele i sopstvene fotografije** — 8 ugrađenih kalibracionih tabela (filmski miks, tonovi kože, tabela sa 24 polja, gradijenti, odsecanje, zonski sistem, vektorskop i opseg boja) uz učitavanje sopstvenih slika.
* **Kontrole prikaza** — dugme oka uključuje i isključuje pregled, dok prekidač režima pored liste brzo prebacuje prikaz na **Zavesu**, **Sa LUT-om** ili **Bez LUT-a**.
