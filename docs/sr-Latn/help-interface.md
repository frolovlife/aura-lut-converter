# Pregled interfejsa i modula programa

Prozor programa **Aura LUT Converter** podeljen je na gornju traku sa glavnim menijem i tri radna modula koji pokrivaju ceo proces: od generisanja Hald CLUT šablona do grupne konverzije i vizuelne provere.

## 1. Glavni meni

* **Opseg boja (`sRGB` / `Display P3`)** — prekidač profila boja oblasti pregleda.
* **Prečice** — podsetnik za prečice na tastaturi.
* **Pomoć** — detaljna uputstva, podsetnici za foto-editore, pregled formata i česta pitanja.
* **O programu** — mogućnosti programa, kompletna lista funkcija i informacije o verziji.
* **Jezik** — prekidač jezika interfejsa i dokumentacije.

## 2. Generator Identity Hald CLUT-a

Modul u gornjem levom uglu stvara neutralnu referentnu tabelu bez korekcije boja (16-bitni PNG bez gubitaka) za snimanje podešavanja boja iz bilo kog editora:

* **Level 4–16** — generiše kvadratni Hald CLUT ekvivalentan 3D mreži od **16³** do **256³**.
* **OBS CLUT (64³)** — kreira Hald CLUT sa strukturom pločica za OBS Studio i XSplit.

## 3. Grupni LUT konvertor

Glavni radni modul u levoj koloni za dekodiranje, proveru i preračunavanje datoteka pomoću tetraedarske interpolacije:

* **Filter ulaznih Hald-ova** — izdvaja rasterske Hald CLUT datoteke neželjenih dimenzija pre konverzije (`Auto` omogućava konverziju svih podržanih veličina).
* **Izlazni LUT format** — format LUT-a pri izvozu. Možete izabrati više opcija odjednom.
* **Veličina izlazne mreže** — određuje gustinu ciljne 3D kocke (`Auto` zadržava izvornu dimenziju, `.VLT` je fiksiran na **17³**, a `OBS CLUT` na **64³**).
* **Red uvezenih datoteka** — podržava prevlačenje mišem, višestruki izbor i uklanjanje datoteka iz reda. Ističe odbačene datoteke i upozorava na moguće probleme.

## 4. Pregled LUT-a

Interaktivni modul u desnoj koloni za trenutnu proveru LUT-a izabranog u redu čekanja:

* **Prozor pregleda** — ima tri režima: sa zavesom (podrazumevano), sa LUT-om i bez LUT-a.
* **Intenzitet LUT-a (0%–100%)** — glatko podešava jačinu primenjenog LUT-a. Dvoklik na natpis ili procenat vraća klizač na 100%.
* **Kontrole prikaza** — dugme za uključivanje i isključivanje pregleda i prekidač režima.
* **Test tabele i fotografije** — ugrađene kalibracione tabele i vaše otpremljene fotografije.

<br>

> [!NOTE]
> Pređite kursorom preko ikona <span data-icon="info"></span> i <span data-icon="help"></span> pored kontrola interfejsa da biste videli detaljne savete o njihovom radu.
