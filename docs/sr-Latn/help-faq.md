# Često postavljana pitanja (FAQ)

<details>
<summary>Da&nbsp;li se&nbsp;moje fotografije i&nbsp;LUT-ovi otpremaju na&nbsp;neki server?</summary>

Ne. Sva obrada, generisanje tabela, renderovanje pregleda i&nbsp;pakovanje u&nbsp;ZIP arhivu odvijaju se&nbsp;isključivo u&nbsp;radnoj memoriji vašeg pregledača. Vaše datoteke i&nbsp;autorski preseti nikada ne&nbsp;napuštaju vaš računar.
</details>

<details>
<summary>Koji nivo Hald CLUT-a i&nbsp;veličinu izlaznog LUT-a izabrati?</summary>

Za&nbsp;veliku većinu zadataka obrade fotografija i&nbsp;videa optimalno je&nbsp;generisati referentni obrazac **Level&nbsp;8 (512×512&nbsp;px)** i&nbsp;pri konverziji izabrati mrežu **33×33×33**. Ako radite sa&nbsp;blagim prelazima neba ili logaritamskim materijalom (Log) u&nbsp;filmskim projektima, koristite **Level&nbsp;12** ili **Level&nbsp;16** i&nbsp;izlaznu mrežu **65×65×65**.
</details>

<details>
<summary>Zašto za&nbsp;Hald CLUT koristiti 16-bitni PNG umesto običnog 8-bitnog PNG-a ili JPEG-a?</summary>

8-bitna slika čuva samo 256&nbsp;nivoa osvetljenosti po&nbsp;kanalu&nbsp;— pri kreiranju gustog LUT-a (**Level&nbsp;8** i&nbsp;više) to&nbsp;nije dovoljno, pa&nbsp;se&nbsp;na&nbsp;blagim prelazima neba i&nbsp;kože pojavljuju vidljivi stepenici (banding). Takođe je&nbsp;strogo zabranjeno čuvati Hald CLUT u&nbsp;formatu **JPEG**, jer kompresija sa&nbsp;gubicima menja tačne vrednosti piksela i&nbsp;uništava kocku boja. Koristite isključivo **16-bitni PNG ili TIFF format bez gubitaka**.
</details>

<details>
<summary>Zašto se&nbsp;pri učitavanju Hald CLUT-a pojavilo upozorenje na&nbsp;vinjetiranje, šum ili izoštravanje?</summary>

3D&nbsp;LUT čuva samo globalnu transformaciju boja («koja boja ulazi&nbsp;→ koja boja izlazi») i&nbsp;fizički ne&nbsp;može da&nbsp;reprodukuje lokalne efekte&nbsp;— vinjetiranje, filmsko zrno, izoštravanje, Texture, Clarity ili Dehaze. Ako ti&nbsp;klizači nisu isključeni u&nbsp;Lightroom-u, Camera Raw-u ili Capture One-u pre izvoza Hald tabele, pretvoriće se&nbsp;u&nbsp;nasumične mrlje boja i&nbsp;artefakte. Konvertor vas na&nbsp;to&nbsp;upozorava pre početka rada.
</details>

<details>
<summary>Zašto provera nedostataka ponekad pogreši?</summary>

Prilikom ponovnog čuvanja gotovih datoteka **.CUBE** ili **.3DL** uz veliku promenu gustine mreže (na&nbsp;primer, sa&nbsp;**17³** na&nbsp;**65³**) ili kod ekstremno kontrastnih umetničkih krivih, matematička interpolacija algoritmu može da&nbsp;liči na&nbsp;mikrokontrast ili zrno. Ipak, u&nbsp;velikoj većini slučajeva radi veoma pouzdano i&nbsp;algoritam se&nbsp;stalno usavršava.
</details>

<details>
<summary>Zašto je&nbsp;moja .VLT datoteka preimenovana u&nbsp;kratak naziv od&nbsp;8&nbsp;znakova i&nbsp;dobila mrežu 17³?</summary>

Kompaktna veličina kocke **17³** i&nbsp;kratki nazivi po&nbsp;standardu **8.3** (do&nbsp;8&nbsp;latiničnih znakova bez razmaka) tehnički su&nbsp;zahtevi starijih kamera iz&nbsp;serija **Panasonic VariCam i&nbsp;Lumix**, koje se&nbsp;i&nbsp;dalje široko koriste na&nbsp;snimanjima. Da&nbsp;bi firmver tih kamera pouzdano prepoznao datoteku sa&nbsp;memorijske kartice, konvertor automatski prilagođava naziv i&nbsp;gustinu mreže tom standardu.
</details>

<details>
<summary>Zašto se&nbsp;neke datoteke preskaču sa&nbsp;statusom «Već .CUBE 33³»?</summary>

Ako ulazna datoteka već ima potpuno isti format i&nbsp;veličinu mreže kao što je&nbsp;izabrano na&nbsp;izlazu (na&nbsp;primer, konvertujete **.CUBE 33³** u&nbsp;**.CUBE 33³**), konvertor je&nbsp;preskače kako ne&nbsp;bi nepotrebno prepisivao identičnu datoteku. Ako želite da&nbsp;sačuvate tabelu u&nbsp;drugom formatu ili promenite gustinu kocke, izaberite odgovarajući format ili veličinu mreže.
</details>

<details>
<summary>Zašto se&nbsp;boje u&nbsp;pregledu mogu blago razlikovati od&nbsp;mog video-editora ili plejera?</summary>

Na&nbsp;prikaz utiču gamut boja vašeg monitora (**sRGB** ili **Display P3**&nbsp;— menja se&nbsp;u&nbsp;zaglavlju konvertora) i&nbsp;prostor boja izvornog materijala (**Rec.709** naspram **Log / HLG / PQ**). Konvertor primenjuje LUT direktno u&nbsp;prostoru izabranog gamuta, bez skrivenih sistemskih gama pomeranja i&nbsp;dodatnih podešavanja boja u&nbsp;editoru.
</details>

<details>
<summary>Zašto je&nbsp;OBS Studio-u potreban format OBS CLUT kada već podržava .CUBE?</summary>

Format **OBS CLUT** je&nbsp;nativna tekstura za&nbsp;OBS Studio dimenzija **512×512&nbsp;px** (mreža 64³), koja se&nbsp;učitava direktno u&nbsp;video-memoriju bez parsiranja tekstualnih koordinata i&nbsp;preračunavanja mreže. U&nbsp;praksi to&nbsp;donosi tri prednosti:
1. **Trenutno pokretanje i&nbsp;promena scena** bez mikroseckanja, čak i&nbsp;kada je&nbsp;na&nbsp;izvorima aktivno više zahtevnih LUT-ova.
2. **Veća gustina tabele (64³)** u&nbsp;poređenju sa&nbsp;standardnim **.CUBE** (33³), čime se&nbsp;izbegavaju stepenici na&nbsp;blagim prelazima pozadine ili osvetljenja strimera.
3. **Manje opterećenje GPU-a u&nbsp;realnom vremenu:** nativnu 2D&nbsp;teksturu u&nbsp;formatu PNG/RGBA šejder OBS-a čita direktno uz hardversko bilinearno filtriranje, što je&nbsp;posebno primetno na&nbsp;slabijim računarima i&nbsp;laptopovima sa&nbsp;integrisanom grafikom.
</details>

<details>
<summary>Može li se&nbsp;preset iz&nbsp;Lightroom-a ili Photoshop-a preneti u&nbsp;format za&nbsp;OBS Studio?</summary>

Da, i&nbsp;to&nbsp;bez dvostruke konverzije: u&nbsp;generatoru odmah izaberite referentnu kartu **OBS CLUT (512×512&nbsp;px)**, primenite na&nbsp;nju svoj preset u&nbsp;Lightroom-u ili Photoshop-u i&nbsp;izvezite kao 16-bitni PNG&nbsp;— dobijena datoteka je&nbsp;spremna za&nbsp;upotrebu u&nbsp;filteru «Primeni LUT» u&nbsp;OBS Studio-u. Više o&nbsp;pravilnom prenosu preseta pročitajte u&nbsp;člancima o&nbsp;[Lightroom-u](help-lightroom.md) i&nbsp;[Photoshop-u](help-photoshop.md).
</details>

<details>
<summary>Zašto se&nbsp;moji 1D&nbsp;LUT-ovi konvertuju u&nbsp;3D&nbsp;kocku 65³?</summary>

Formati **.3DL**, **.VLT**, **Hald CLUT** i&nbsp;**OBS CLUT** su&nbsp;po&nbsp;svojoj prirodi trodimenzionalni (3D). Da&nbsp;biste mogli da&nbsp;koristite svoje 1D&nbsp;krive u&nbsp;bilo kojim programima, kamerama i&nbsp;striming plejerima bez najmanjeg gubitka glatkoće tonskih prelaza, konvertor automatski razvija 1D&nbsp;tabelu u&nbsp;gustu 3D&nbsp;kocku dimenzija **65×65×65**.
</details>

<details>
<summary>Zašto neki moji 1D&nbsp;LUT-ovi nisu ispravno prepoznati?</summary>

Različiti programi i&nbsp;kalibratori mogu da&nbsp;koriste istu ekstenziju datoteke (na&nbsp;primer, **.lut**, **.1dl** ili **.1dlut**) za&nbsp;strukturno različite formate&nbsp;— od&nbsp;tekstualnih Iridas tabela do&nbsp;vlasničkih binarnih datoteka, krivih sa&nbsp;nestandardnim zaglavljima ili tabela sa&nbsp;ugrađenim shaper-om. Zbog nepostojanja jedinstvenog standarda za&nbsp;te&nbsp;ekstenzije, univerzalni parser ne&nbsp;može uvek nedvosmisleno da&nbsp;prepozna redak dijalekt. U&nbsp;takvim slučajevima preporučuje se&nbsp;da&nbsp;tabelu unapred izvezete iz&nbsp;izvornog programa u&nbsp;standardni format **.CUBE**.
</details>
