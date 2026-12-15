# Serijska konverzija gotovih LUT-ova

**Aura LUT Converter** omogućava da&nbsp;u&nbsp;jednom prolazu konvertujete desetine, pa&nbsp;čak i&nbsp;stotine tabela boja iz&nbsp;jednog formata u&nbsp;drugi i&nbsp;da&nbsp;sa&nbsp;visokom preciznošću promenite gustinu njihove mreže.

## Koje datoteke mogu da&nbsp;se&nbsp;učitaju

* **Rasterske karte:** **Hald CLUT** (Level&nbsp;4–16) i&nbsp;**OBS CLUT** u&nbsp;formatima **PNG** i&nbsp;**TIFF** (8&nbsp;ili 16&nbsp;bita).
* **Tekstualni 3D&nbsp;LUT-ovi:** **.CUBE**, **.3DL** i&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) bilo koje kubne veličine mreže.
* **Tekstualni 1D&nbsp;LUT-ovi:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (automatski se&nbsp;razvijaju u&nbsp;punu 3D&nbsp;kocku od&nbsp;65³).

## Kako izvršiti serijsku konverziju

1. **Dodajte datoteke u&nbsp;red.**
   Prevucite željene datoteke (ili ceo sadržaj fascikle) u&nbsp;oblast liste **Serijskog konvertora** ili kliknite na&nbsp;**«Dodaj datoteke»**. Duplikati se&nbsp;automatski filtriraju.
2. **Po&nbsp;potrebi filtrirajte ulazne Hald slike.**
   Ako ste učitali fasciklu sa&nbsp;mešovitim datotekama i&nbsp;želite da&nbsp;konvertujete samo karte određenog nivoa (na&nbsp;primer, samo **Level&nbsp;8**), izaberite željenu veličinu u&nbsp;polju **«Ulazni Hald filter»**. Ovaj filter ne&nbsp;utiče na&nbsp;gotove datoteke **.CUBE**, **.3DL** i&nbsp;**.VLT**.
3. **Izaberite jedan ili više izlaznih formata.**
   U&nbsp;meniju **«Izlazni LUT format»** označite željene formate:
   * **.CUBE**&nbsp;— univerzalni standard za&nbsp;montažu i&nbsp;kolor korekciju.
   * **.3DL**&nbsp;— za&nbsp;klasične sisteme kolor korekcije i&nbsp;pojedine LUT boksove.
   * **.VLT**&nbsp;— za&nbsp;kamere Panasonic VariCam i&nbsp;Lumix (fiksna mreža 17³ i&nbsp;nazivi datoteka do&nbsp;8&nbsp;znakova).
   * **OBS CLUT**&nbsp;— gotova datoteka `*_OBS.png` za&nbsp;filter «Primeni LUT» u&nbsp;OBS Studio-u.
4. **Podesite veličinu izlazne mreže.**
   Za&nbsp;veliku većinu zadataka izaberite **33×33×33**. Ako originalna gustina kocke treba da&nbsp;ostane nepromenjena, izaberite **Kao izvor (1:1)**.
5. **Pokrenite konverziju.**
   Kliknite na&nbsp;**«Konvertuj i&nbsp;sačuvaj»** (ili pritisnite <kbd>Enter</kbd>). Ako se&nbsp;konvertuje jedna datoteka u&nbsp;jedan format, preuzeće se&nbsp;direktno; kod više datoteka ili formata program će napraviti urednu **ZIP arhivu** (raspoređenu po&nbsp;podfasciklama pri izboru više izlaznih formata).

> [!NOTE]
> **Kontrola kvaliteta i&nbsp;preskakanje suvišnih operacija:** pri učitavanju se&nbsp;svaki LUT automatski proverava na&nbsp;nedostatke (prazna tabela, šum, izoštravanje, vinjetiranje)&nbsp;— ako se&nbsp;otkriju problemi, u&nbsp;listi će se&nbsp;pojaviti upozorenje. Pored toga, program automatski preskače nepotrebne konverzije ako izvorna datoteka već ima izabrani format i&nbsp;veličinu mreže.
