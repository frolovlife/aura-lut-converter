# Konverzija LUT-ova

**Aura LUT Converter** omogućava da u jednom prolazu prevedete desetine, pa čak i stotine tabela boja iz jednog formata u drugi i promenite gustinu njihove mreže sa visokom preciznošću.

## Podržane datoteke

* **Rasterske tabele:** **Hald CLUT** (Level 4–16) i **OBS CLUT** u formatima **PNG** i **TIFF** (8 ili 16 bita).
* **Tekstualni i XML 3D LUT:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** i ugrađeni 3D LUT-ovi profila **.XMP** (Adobe Lightroom / Camera Raw).
* **Profili boja i paketi stilova:** **.ICC** / **.ICM** i paketi stilova Capture One **.COSTYLEPACK**.
* **Tekstualni 1D LUT-ovi:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (pri izvozu se razvijaju direktno u izabranu veličinu izlazne 3D mreže ili u **65³** u režimu **„Kao kod izvora (1:1)“**).
* **Folderi i arhive:** celi folderi prevlačenjem i **ZIP** arhive sa automatskim raspakivanjem svih podržanih tabela.

## Kako izvršiti konverziju

1. **Dodajte datoteke u red čekanja.**
   Prevucite željene datoteke, ceo folder ili **ZIP** arhivu u oblast za uvoz modula **Konvertor** ili kliknite na nju da ručno izaberete datoteke. Ponovljene datoteke se automatski odbacuju.
2. **Izaberite jedan ili više izlaznih formata.**
   U meniju **Izlazni format LUT-a** označite željene formate:
   * **.CUBE** — univerzalni standard za montažu i korekciju boja.
   * **.3DL** — za klasične sisteme grejdinga i profesionalne LUT-boksove.
   * **.CSP** — CineSpace format sa 32-bitnom preciznošću sa pokretnim zarezom.
   * **.VLT** — za kamere Panasonic VariCam i Lumix (fiksna mreža 17³ i imena do 8 znakova).
   * **.XMP** — kreativni profil za Adobe Lightroom i Camera Raw.
   * **.ICC** — profil boja uređaja.
   * **.COSTYLEPACK** — gotov paket stila za Capture One.
   * **OBS CLUT** — gotova datoteka *_OBS.png za filter «Primeni LUT» u OBS Studio.
3. **Zadajte veličinu izlazne mreže.**
   Za ogromnu većinu zadataka birajte **33×33×33**. Ako želite da sačuvate izvornu gustinu kocke bez promene, izaberite **Kao kod izvora (1:1)**.
4. **Pokrenite konverziju.**
   Kliknite na **«Konvertuj»** (ili pritisnite <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Ako se konvertuje jedna datoteka u jedan format, program će ponuditi da je sačuvate direktno; ako je datoteka ili formata više — napraviće strukturiranu **ZIP arhivu** (sa rasporedom po podfolderima pri izboru više izlaznih formata).

> [!NOTE]
> **Provera kvaliteta i preskakanje suvišnih operacija:** pri učitavanju svaki LUT se automatski proverava na defekte (praznu tabelu, šum, izoštravanje, prekide krivih, vinjetu) — pri otkrivanju problema u listi će se pojaviti upozorenje. Pored toga, program automatski preskače «prazne» konverzije ako izvorna datoteka već ima izabrani format i veličinu mreže.
