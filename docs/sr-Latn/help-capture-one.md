# Kreiranje LUT-a iz&nbsp;stilova i&nbsp;podešavanja u&nbsp;Capture One-u

**Capture&nbsp;One** je&nbsp;poznat po&nbsp;svom endžinu boja i&nbsp;fleksibilnom uređivaču boja (*Color Editor*), ali nema ugrađeni izvoz u&nbsp;**.CUBE**. Pomoću **Hald CLUT-a** možete preneti svoje stilove i&nbsp;kolor korekciju iz&nbsp;Capture One-a u&nbsp;punopravnu 3D&nbsp;LUT datoteku.

> [!NOTE]
> **Aura LUT Converter** podržava direktan uvoz paketa stilova **.COSTYLEPACK** i profila boja **.ICC** / **.ICM**. Ako već imate gotovu datoteku stila ili profila, dovoljno je da je jednostavno prevučete u konvertor. Uputstvo u nastavku je korisno u slučajevima kada želite da pretvorite u LUT ručnu korekciju boja ili kombinaciju podešavanja direktno iz radnog projekta Capture One.

> [!IMPORTANT]
> **Specifičnosti endžina boja Capture&nbsp;One-a:** kao i&nbsp;u&nbsp;Lightroom-u, RAW datoteke u&nbsp;Capture One-u koriste **ulazni ICC profil kamere** i&nbsp;osnovnu tonsku krivu (*Film Standard*, *Film Extra Shadow* itd.), dok se&nbsp;uvezena PNG datoteka sa&nbsp;Hald CLUT tabelom obrađuje kao gotova sRGB slika. Pored toga, Capture One prikazuje pregled na&nbsp;osnovu aktivnog recepta obrade (**Proof Profile**)&nbsp;— zato pre početka rada obavezno uključite pregled profila **sRGB**.

## 1. Prenose se&nbsp;savršeno (koristite bez brige)

Ovi alati rade strogo piksel po&nbsp;piksel bez analize susednih oblasti i&nbsp;upisuju se&nbsp;u&nbsp;Hald CLUT sa&nbsp;maksimalnom preciznošću:
* **White Balance (Balans bele)**&nbsp;— klizači *Kelvin* i&nbsp;*Tint* (na&nbsp;PNG datoteci deluju kao linearno pomeranje balansa boja).
* **Exposure, Brightness, Saturation (Ekspozicija, Svetlina, Zasićenost)**&nbsp;— globalna promena svetline i&nbsp;zasićenosti.
* **Levels (Nivoi)**&nbsp;— kako opšti kanal *RGB*, tako i&nbsp;nivoi po&nbsp;kanalima (*Red*, *Green*, *Blue*).
* **Curve (Krive: RGB i&nbsp;Luma)**&nbsp;— prenosi se&nbsp;kako klasična *RGB kriva* (koja istovremeno povećava zasićenost), tako i&nbsp;jedinstvena **Luma kriva** (menja isključivo svetlinu bez izobličenja nijansi).
* **Color Editor (Uređivač boja: Basic, Advanced, Skin Tone)**&nbsp;— glavni alat Capture One-a: pomeranja *Hue*, *Saturation*, *Lightness* i&nbsp;ujednačavanje tonova kože (*Uniformity*) prenose se&nbsp;u&nbsp;LUT gotovo bez gubitaka.
* **Color Balance (Balans boja)**&nbsp;— točkovi boja i&nbsp;klizači svetline za&nbsp;*Shadow*, *Midtone*, *Highlight*, kao i&nbsp;opšti *Master*.
* **Black&nbsp;&amp;&nbsp;White (Crno-belo)**&nbsp;— konverzija u&nbsp;monohromatski prikaz i&nbsp;mikser kanala boja.

## 2. Prenose se&nbsp;sa&nbsp;izobličenjima (bolje zameniti i&nbsp;postaviti na&nbsp;nulu)

Ovi alati koriste adaptivne algoritme i&nbsp;zavisnost od&nbsp;ulaznog profila:
* **Contrast (Kontrast)**&nbsp;— koristi nelinearnu S-krivu zavisnu od&nbsp;osnovnog profila.
  *Čime zameniti:* postaviti na&nbsp;0&nbsp;i&nbsp;izgraditi kontrast u&nbsp;**Curve** (*RGB* ili *Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— u&nbsp;Capture One-u deluje lokalno uzimajući u&nbsp;obzir susedne piksele. U&nbsp;LUT-u se&nbsp;pretvara u&nbsp;grubu krivu i&nbsp;spljoštava sliku.
  *Čime zameniti:* postaviti sva 4&nbsp;klizača na&nbsp;nulu i&nbsp;blago saviti krajeve u&nbsp;**Curve** ili **Levels**.
* **Base Characteristics (Osnovne karakteristike: ICC Profile i&nbsp;Curve)**&nbsp;— na&nbsp;RAW snimku kriva *Film Standard* već dodaje primetan osnovni kontrast, dok se&nbsp;na&nbsp;PNG tabeli koristi linearni sRGB profil. Ako je&nbsp;vaš stil napravljen za&nbsp;*Film Standard*, nakon primene stila na&nbsp;Hald CLUT dodajte blagu S-krivu u&nbsp;**Curve**.

## 3. Ne&nbsp;prenose se&nbsp;ili oštećuju LUT (obavezno isključiti)

Prostorni filteri i&nbsp;efekti teksture stvaraju artefakte boja i&nbsp;šum pri primeni na&nbsp;Hald CLUT tabelu:
* **Clarity i&nbsp;Structure (Jasnoća i&nbsp;Struktura)**&nbsp;— kod bilo koje metode (*Natural*, *Punch*, *Neutral*, *Classic*) isključiti na&nbsp;**0**.
* **Dehaze (Uklanjanje izmaglice)**&nbsp;— isključiti na&nbsp;**0**.
* **Sharpening i&nbsp;Noise Reduction (Izoštravanje i&nbsp;Redukcija šuma)**&nbsp;— u&nbsp;alatu *Details* postaviti na&nbsp;**0**.
* **Film Grain (Filmsko zrno)**&nbsp;— isključiti (*Impact* na&nbsp;**0**).
* **Vignetting i&nbsp;Lens Correction (Vinjetiranje i&nbsp;Korekcija objektiva)**&nbsp;— isključiti vinjetu, izobličenje i&nbsp;hromatske aberacije.
* **Layers (Slojevi sa&nbsp;maskama)**&nbsp;— ukloniti sve slojeve podešavanja sa&nbsp;maskama, gradijentima i&nbsp;luminantnim maskama.
* **Maske izbora u&nbsp;Color Editor-u**&nbsp;— pre izvoza proverite da&nbsp;li je&nbsp;odznačena opcija **View Selected Color Range** (u&nbsp;suprotnom će tabela biti izvezena crno-belo sa&nbsp;izdvojenom bojom!).

## Postupak korak po&nbsp;korak za&nbsp;izvoz Hald-a iz&nbsp;Capture One-a

1. Generišite u&nbsp;programu **Aura LUT Converter** referentnu kartu (**Identity Hald CLUT**&nbsp;— optimalno **Level&nbsp;8&nbsp;— 512×512&nbsp;px** ili **OBS CLUT**, ako pravite LUT za&nbsp;prenose uživo).
2. Uvezite datoteku u&nbsp;katalog ili sesiju programa **Capture&nbsp;One** i&nbsp;uključite pregled profila sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Primenite željeni stil ili podešavanja, a&nbsp;zatim postavite na&nbsp;nulu zabranjene alate: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** i&nbsp;uklonite sve slojeve sa&nbsp;maskama.
4. Za&nbsp;fino doterivanje boja i&nbsp;kontrasta koristite isključivo **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** i&nbsp;**Color Balance**.
5. Podesite recept za&nbsp;izvoz (**Export / Process Recipe**) sa&nbsp;strogim parametrima:
   * **Format:** **PNG** ili **TIFF** (bez kompresije ili **ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bita** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%** (veličina izlazne datoteke mora ostati tačno 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (izlazno izoštravanje potpuno isključeno).
6. Dodajte izvezenu datoteku u&nbsp;modul **Konvertor** u&nbsp;programu **Aura LUT Converter** i&nbsp;konvertujte je&nbsp;u&nbsp;**.CUBE** (preporučuje se mreža **33×33×33**) ili drugi željeni format.

> [!TIP]
> **Praktično doterivanje stila pre izvoza:** kao i&nbsp;u&nbsp;Lightroom-u, podešavanje stila na&nbsp;obojenim kvadratićima Hald CLUT-a je&nbsp;nezgodno. Uvezite u&nbsp;Capture&nbsp;One kontrolnu fotografiju u&nbsp;**16-bitnom PNG-u ili TIFF-u u&nbsp;sRGB-u**, uključite režim poređenja (**Before / After**, taster <kbd>Y</kbd>), na&nbsp;tom snimku uskladite krive i&nbsp;*Color Editor* do&nbsp;poklapanja sa&nbsp;originalnim RAW stilom, a&nbsp;zatim prenesite podešavanja na&nbsp;referentni Hald CLUT pomoću **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) i&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
