# Kreiranje LUT-a iz&nbsp;Lightroom Classic i&nbsp;Camera Raw preseta

Kompletan vodič kroz alate u&nbsp;programu Lightroom Classic prilikom konverzije preseta u&nbsp;3D&nbsp;LUT pomoću Hald CLUT-a. Sva podešavanja su&nbsp;podeljena u&nbsp;tri grupe prema tome koliko precizno matematika LUT tabela može da&nbsp;ih&nbsp;reprodukuje.

> [!IMPORTANT]
> **RAW naspram PNG/TIFF-a:** Lightroom Classic i&nbsp;Adobe Camera Raw koriste drugačiju matematiku endžina boja za&nbsp;**RAW datoteke** i&nbsp;rasterske slike (**JPEG, PNG, TIFF**). Prilikom uvoza referentne tabele Hald CLUT (PNG) nisu dostupni profili kamere (na&nbsp;primer, *Adobe Color*, *Camera Vivid* ili DCP profili trećih strana), a&nbsp;balans bele se&nbsp;preračunava iz&nbsp;kelvina u&nbsp;relativnu skalu `-100…+100`. Zbog ovih tehničkih osobina samog Lightroom-a mnogi RAW preseti ne&nbsp;mogu automatski da&nbsp;se&nbsp;prenesu u&nbsp;LUT sa&nbsp;100% tačnošću i&nbsp;zahtevaju malo ručno doterivanje pre izvoza.

## 1. Prenose se&nbsp;savršeno (koristite bez brige)

Ovi alati rade strogo piksel po&nbsp;piksel&nbsp;— menjaju boju i&nbsp;osvetljenost konkretne tačke bez zavisnosti od&nbsp;okolnih piksela. U&nbsp;LUT se&nbsp;upisuju sa&nbsp;maksimalnom preciznošću:
* **White Balance (Temperatura i&nbsp;nijansa&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— linearno pomeranje balansa boja (uzimajući u&nbsp;obzir preračunavanje kelvina, pogledajte ispod).
* **Exposure (Ekspozicija)**&nbsp;— linearna promena ukupne osvetljenosti.
* **Saturation (Zasićenost)**&nbsp;— ravnomerna promena zasićenosti svih boja.
* **Tone Curve (Tonska kriva)**&nbsp;— kako opšta parametarska/tačkasta kriva (RGB), tako i&nbsp;krive pojedinačnih kanala (Red, Green, Blue). *Najbolji alat koji zamenjuje klizače Senke i&nbsp;Svetli delovi.*
* **HSL&nbsp;/ Color Mixer (Mikser boja)**&nbsp;— sve kartice: Hue (Nijansa), Saturation (Zasićenost), Luminance (Svetlina).
* **Color Grading (Kolor grejding&nbsp;/ Podela tonova)**&nbsp;— točkovi boja za&nbsp;Shadows, Midtones, Highlights, kao i&nbsp;klizači Blending i&nbsp;Balance.
* **Calibration (Kalibracija)**&nbsp;— svi klizači na&nbsp;samom dnu (Shadows Tint, Red/Green/Blue Primary Hue i&nbsp;Saturation). Prenose se&nbsp;odlično i&nbsp;ključni su&nbsp;za&nbsp;većinu autorskih preseta (proverite da&nbsp;li je&nbsp;izabrana aktuelna verzija procesa **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Crno-beli mikser)**&nbsp;— konverzija u&nbsp;monohromatski prikaz i&nbsp;podešavanje svetline pojedinačnih boja u&nbsp;CB-u.

## 2. Prenose se&nbsp;sa&nbsp;izobličenjima (bolje zameniti i&nbsp;postaviti na&nbsp;nulu)

Ovi alati koriste adaptivne ili nelinearne algoritme. Prilikom upisa u&nbsp;LUT mrežu gube fleksibilnost i&nbsp;na&nbsp;stvarnim fotografijama daju netačan rezultat:
* **Contrast (Kontrast)**&nbsp;— koristi adaptivnu krivu koja prelazi vidljivi dinamički opseg.
  *Čime zameniti:* blago saviti donji i&nbsp;gornji deo u&nbsp;**Tone Curve**.
* **Vibrance (Živahnost)**&nbsp;— štiti tonove kože, ali je&nbsp;u&nbsp;LUT-u ta&nbsp;zaštita pojednostavljena, pa&nbsp;lica mogu postati previše narandžasta.
  *Čime zameniti:* postaviti na&nbsp;0&nbsp;i&nbsp;povećati zasićenost pojedinačnih boja u&nbsp;**HSL**.
* **Highlights i&nbsp;Shadows (Svetli delovi i&nbsp;Senke)**&nbsp;— u&nbsp;Lightroom-u deluju lokalno (uzimaju u&nbsp;obzir osvetljenost susednih oblasti radi očuvanja detalja). U&nbsp;LUT-u se&nbsp;ponašaju kao gruba kriva i&nbsp;spljoštavaju sliku.
  *Čime zameniti:* blago oblikovati donji i&nbsp;gornji deo u&nbsp;**Tone Curve**.
* **Whites i&nbsp;Blacks (Beli i&nbsp;Crni tonovi)**&nbsp;— rade sa&nbsp;odsecanjem osvetljenosti koje pri konverziji u&nbsp;LUT često prenaglašava ili potapa kontrast na&nbsp;krajevima.
  *Čime zameniti:* pomeriti krajnje tačke u&nbsp;**Tone Curve**.
* **Profile (Profil kamere na&nbsp;samom vrhu)**&nbsp;— sopstveni profili ili profili kamere (*Camera Standard*, *Vivid* itd.) sadrže skrivene LUT-ove i&nbsp;krive koje se&nbsp;ne&nbsp;primenjuju na&nbsp;PNG tabelu Hald CLUT. Ako preset koristi neutralni osnovni profil (**Adobe Standard**&nbsp;/ **Color**)&nbsp;— sve je&nbsp;u&nbsp;redu; ako koristi profil kamere&nbsp;— pri prenosu na&nbsp;PNG mogu se&nbsp;promeniti kontrast i&nbsp;nijanse.
* **Temp i&nbsp;Tint u&nbsp;kelvinima (RAW balans bele)**&nbsp;— ako je&nbsp;preset čuvao balans bele u&nbsp;apsolutnim kelvinima (na&nbsp;primer, *As&nbsp;Shot* ili 5500&nbsp;K), pri primeni na&nbsp;PNG klizač **Temp** na&nbsp;skali `-100…+100` može da&nbsp;se&nbsp;pomeri drugačije nego kod RAW-a. Uvek vizuelno proverite da&nbsp;li se&nbsp;toplina nijanse na&nbsp;Hald tabeli poklapa sa&nbsp;referentnom fotografijom.

## 3. Ne&nbsp;prenose se&nbsp;ili oštećuju LUT (obavezno isključiti)

Ovi alati analiziraju susedne piksele, geometriju kadra ili dodaju teksture. Na&nbsp;glatkom gradijentu Hald tabele stvaraju digitalne artefakte i&nbsp;parazitne boje:
* **Texture (Tekstura)**&nbsp;— lokalni mikrokontrast (postaviti na&nbsp;**0**).
* **Clarity (Jasnoća)**&nbsp;— lokalni kontrast srednjih tonova (postaviti na&nbsp;**0**).
* **Dehaze (Uklanjanje izmaglice)**&nbsp;— prostorna analiza dubine i&nbsp;kontrasta (postaviti na&nbsp;**0**).
* **Sharpening (Izoštravanje) i&nbsp;Noise Reduction (Redukcija šuma)**&nbsp;— na&nbsp;kartici Detail (postaviti sve na&nbsp;**0**).
* **Vignetting (Vinjetiranje)**&nbsp;— na&nbsp;karticama Lens Corrections i&nbsp;Effects (postaviti na&nbsp;**0**).
* **Grain (Zrno)**&nbsp;— dodaje nasumični šum na&nbsp;Hald tabelu, koji se&nbsp;u&nbsp;LUT-u pretvara u&nbsp;oštećene piksele (postaviti na&nbsp;**0**).
* **Lens Corrections** (Korekcija izobličenja i&nbsp;hromatskih aberacija)&nbsp;— isključiti sva polja za&nbsp;potvrdu.
* **Maske (Masks)**&nbsp;— gradijenti, četkice, radijalni filteri, a&nbsp;naročito **AI maske** (izbor neba, objekta, osoba)&nbsp;— potpuno ukloniti pre kopiranja podešavanja na&nbsp;Hald.

## Brzi postupak izvoza Hald-a iz&nbsp;Lightroom Classic-a

1. Uvezite u&nbsp;**Lightroom Classic** referentnu kartu **Hald CLUT** (ili **OBS CLUT**) potrebne veličine, generisanu u&nbsp;programu **Aura LUT Converter**.
2. U&nbsp;modulu **Develop** proverite da&nbsp;li je&nbsp;u&nbsp;odeljku **Basic&nbsp;→ Profile** izabran osnovni profil **Adobe Standard** (ili **Color**).
3. Primenite željeni preset, a&nbsp;zatim postavite na&nbsp;nulu prostorne i&nbsp;adaptivne korekcije: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, kao i&nbsp;uklonite sve lokalne i&nbsp;AI maske.
4. Za&nbsp;fino doterivanje boja i&nbsp;kontrasta koristite isključivo **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** i&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Otvorite prozor za&nbsp;izvoz (**File&nbsp;→ Export**) i&nbsp;proverite 4&nbsp;obavezna parametra:
   * **File Settings&nbsp;→ Image Format:** strogo **PNG** ili **TIFF** (bez kompresije ili sa&nbsp;kompresijom **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** strogo **sRGB** i&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **isključiti** (polje za&nbsp;potvrdu mora biti odznačeno da&nbsp;bi se&nbsp;sačuvala tačna rezolucija tabele, na&nbsp;primer 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **isključiti** (polje izlaznog izoštravanja odznačeno).
6. Konvertujte dobijenu datoteku u&nbsp;**.CUBE** (ili drugi željeni format) u&nbsp;programu **Aura LUT Converter**.

> [!TIP]
> **Praktičan savet za&nbsp;precizno doterivanje boja:** ljudsko oko ne&nbsp;vidi boju na&nbsp;obojenim kvadratićima Hald CLUT-a onako kako je&nbsp;čita matematika. Zato je&nbsp;mnogo praktičnije doterati preset na&nbsp;običnoj kontrolnoj fotografiji uvezenoj u&nbsp;Lightroom kao **rasterska slika (16-bitni PNG ili TIFF u&nbsp;sRGB-u)**, a&nbsp;ne&nbsp;RAW. Takva slika prolazi kroz potpuno isti endžin boja kao i&nbsp;Hald CLUT tabela: uključite režim poređenja sa&nbsp;referencom (**Reference View**, taster <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), uskladite krive i&nbsp;nijanse na&nbsp;kontrolnom PNG/TIFF-u do&nbsp;potpunog poklapanja sa&nbsp;originalnim RAW presetom, a&nbsp;zatim jednostavno kopirajte gotova podešavanja (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> u&nbsp;Windows-u ili <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> u&nbsp;macOS-u) na&nbsp;referentnu Hald CLUT kartu.
