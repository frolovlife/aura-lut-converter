# Teknik Özellikler ve Format Başvurusu

**Aura LUT Converter** özelliklerinin, desteklenen dosya formatlarının ve 3D ızgara yoğunluğu seçimine ilişkin önerilerin ayrıntılı açıklaması.

## Teknik Özellikler

* **Referans Oluşturma (Identity CLUT):**
  * **Level 4–16** seviyeleri (16³ ile 256³ arası ızgaralar) için kayıpsız 16 bit raster **Hald CLUT** tabloları (**PNG**).
  * OBS Studio ve XSplit için 16 bit **OBS CLUT** referansı (512×512 px, 8×8 karo düzeninde 64³ ızgara).
* **İçe Aktarma ve Format Çözümleme:**
  * **Hald CLUT ve OBS CLUT raster tabloları:** **PNG** (8/16 bit, RGB/RGBA) ve **TIFF** (8/16 bit, RGB/RGBA, sıkıştırmasız veya IBM ve Macintosh bayt sırasıyla **LZW** ve **ZIP/Deflate** sıkıştırmalı).
  * **Metin ve XML 3D LUT’lar:** **.CUBE** (genişletilmiş aralık dahil herhangi bir kübik boyut ve DOMAIN_MIN / DOMAIN_MAX aralığı), **.3DL** (otomatik 8/10/12/16 bit derinlik algılama, giriş shaper tablosu desteği), **.CSP** (1D pre-LUT eğri destekli CineSpace), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (3D tablolu Iridas / SpeedGrade XML) ve **.XMP** (yalnızca Adobe Lightroom ve Camera Raw profillerindeki gömülü 3D LUT’lar).
  * **Renk profilleri ve stil paketleri:** **.ICC** / **.ICM** (A2B0/B2A0 / mft1/mft2/mAB/mBA etiketli aygıt renk profilleri) ve **.COSTYLEPACK** (gömülü **.ICC** ve **.COSTYLE** dosyaları içeren Capture One stil paketleri; paket arşivindeki tüm tablolar otomatik çıkarılır).
  * **Metin 1D LUT’lar:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (dışa aktarma sırasında 1D eğriler doğrudan hedef 3D ızgaraya veya **“Kaynakla Eşleştir (1:1)”** modunda **65³** boyutuna genişletilir).
  * **Arşivler ve klasörler:** sürükle-bırak sırasında klasörlerin otomatik özyinelemeli okunması ve yinelenen dosyaların ayıklanmasıyla **ZIP** arşivlerinin açılması.
  * **Minimum bellek tüketimli akış hattı:** 1D tablolar kuyrukta orijinal eğriler olarak tutulur ve dışa aktarma sırasında dosya bazında 3D ızgaraya genişletilir; büyük 3D tablolar (65³ üzeri) ise içe aktarma denetiminden hemen sonra RAM’i serbest bırakır ve gerektiğinde yüklenir.
* **Kalite Kontrolü ve Tanılama:**
  * Dosya üstbilgilerinin, renk derinliğinin, renk modelinin (CMYK ve gri tonlamanın elenmesi), kare oranın ve raster tabloların geçerli çözünürlüklerinin denetlenmesi.
  * 3D küpün boş (identity) tablolar, gürültü ve gren, keskinleştirme yapaylıkları (mikrokontrast), eğri kopuklukları ve uzamsal düzensizlikler (vinyet, gradyanlar, maskeler) açısından otomatik analizi.
* **Toplu Dönüştürme ve Paketleme:**
  * Sürükle-bırak veya dosya seçici ile birden çok dosyanın aynı anda yüklenmesi, esnek kuyruk yönetimi (seçme, tersine çevirme, sıralama, kaldırma) ve boş işlemlerin (dosyanın birebir aynı format ve boyuta dönüştürülmesi) otomatik atlanması.
  * En yüksek dönüştürme hassasiyeti için kontrol noktalarının tetrahedral 3D enterpolasyonu (giriş ve çıkış ızgaraları farklı olduğunda).
  * Birden fazla çıkış formatı seçildiğinde alt klasörlere otomatik yerleştirme ile oluşturulan dosyaların tek bir **ZIP** arşivinde paketlenmesi.
* **Dışa Aktarma:**
  * **.CUBE** — 32 bit kayan nokta hassasiyetine sahip endüstri standardı (32-bit float).
  * **.3DL** — 10 bit shaper tablolu (0–1023) 12 bit tamsayı formatı (0–4095).
  * **.CSP** — 32 bit kayan nokta hassasiyetine sahip CineSpace formatı (tüm eğriler doğrudan 3D küpün içine gömülür).
  * **.VLT** — Panasonic VariCam ve Lumix kameralar için 12 bit format (sabit 17³ ızgara ve dosya adlarının otomatik olarak 8.3 standardına uyarlanması).
  * **.XMP** — gömülü 3D tabloya sahip Adobe Lightroom ve Camera Raw yaratıcı profili.
  * **.ICC** — A2B0 (mft2) dönüşüm tablosuna sahip aygıt renk profili.
  * **.COSTYLEPACK** — **.ICC** ve **.COSTYLE** dosyalarını içeren Capture One için hazır stil paketi.
  * **OBS CLUT** — kayıpsız 16 bit raster **PNG** (512×512 px, 8×8 karo düzeninde 64³ ızgara).
* **Görsel Monitör ve Kontrol:**
  * Monitör desteğinin otomatik algılanmasıyla önizleme renk gamı seçimi (**sRGB** / **Display P3**).
  * Kaydırılabilir perde, hızlı mod geçişi («Perde», «LUT», «Orijinal») ve LUT yoğunluğu ayarı (0–100%) ile gerçek zamanlı öncesi / sonrası karşılaştırması.
  * Yerleşik açıklamalı 9 prosedürel kalibrasyon tablosu ve oturumlar arasında isteğe bağlı saklama ile 15 adede kadar özel fotoğraf yükleme.
  * Karşılaştırma anlık görüntülerinin **JPG** veya **PNG** olarak hızlı kaydedilmesi (Ayarlar’da kalite ve varsayılan format yapılandırması ve <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> ile <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> tuşlarıyla her iki formatta kaydetme).
  * Anında geçiş ve klavye kısayollarıyla arayüzün ve yerleşik belgelerin 20 dile tam yerelleştirilmesi.

## Dosya Formatları Başvurusu

| Format | Tür | Kullanım Alanı | Özellikler |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Metin (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN vb. | Evrensel kayan noktalı endüstri standardı. Her türlü ızgara boyutunu destekler. |
| **.3DL** | Metin (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, profesyonel LUT kutuları | Shaper tablosuyla birlikte tamsayı değerler (genellikle 10 veya 12 bit) kullanır. |
| **.CSP** | Metin (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Ön 1D eğrileri (pre-LUT) destekleyen kayan noktalı format. |
| **.VLT** | Metin (1D / 3D) | Panasonic VariCam ve Lumix serisi kameralar (S1H, S5, S5II, GH5, GH6 vb.) | Sabit **17×17×17** ızgara ve en fazla **8 karakterlik** dosya adları (dönüştürücü adı otomatik uyarlar). |
| **.XMP** | XML / Profil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Gömülü 3D LUT içeren yaratıcı profil. Geliştirme sürgülerine sahip ön ayarlar doğrudan desteklenmez. |
| **.ICC / .ICM** | İkili profil (3D) | Sistem renk yönetimi, Photoshop, Capture One, Affinity Photo | Çok boyutlu dönüşüm tablosuna (A2B0 / B2A0) sahip aygıt renk profili. |
| **.COSTYLEPACK** | Stil paketi (3D) | Capture One | Gömülü **.ICC** ve **.COSTYLE** içeren Capture One stil paketi. İçe aktarmada paketteki tüm tablolar çıkarılır. |
| **Hald CLUT** | Raster (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, fotoğraf düzenleyicilerden ön ayar aktarımı | Kare görüntüye açılmış renk küpü (**Level 4–16**). |
| **OBS CLUT** | Raster (**PNG**) | OBS Studio, XSplit Broadcaster | **512×512 px** boyutunda (8×8 karo) **64³** karolu tablo. Video belleğine anında yüklenir. |

## Çıkış ızgara boyutu nasıl seçilir (küp yoğunluğu)

Izgara boyutu, 3D&nbsp;LUT tablosunun üç eksenin (Red, Green, Blue) her biri boyunca kaç kontrol noktası sakladığını belirler. Ne kadar çok nokta olursa geçişler o kadar hassas ve yumuşak olur&nbsp;— ancak dosya boyutu ve renk yeniden hesaplama sırasındaki sistem yükü artar.

| Izgara | Kontrol noktaları | Amaç ve uyumluluk |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Kameralar ve kamera monitörleri için hafif ve hızlı seçenek (**.VLT** için tek boyut). Düşük nokta sayısı nedeniyle renk doğruluğu daha düşüktür. |
| **25×25×25** | 15&nbsp;625 | En yüksek renk doğruluğunun kritik olmadığı durumlarda işlem hızı ile ton geçişi yumuşaklığı arasında kompakt bir denge. |
| **32×32×32** | 32&nbsp;768 | Adobe programları için yerel çift ızgara boyutu (ancak diğer boyutları da sorunsuz destekler). Donanımsal olarak çok hızlı hesaplanır. |
| **33×33×33** | 35&nbsp;937 | DaVinci Resolve, Final Cut Pro, modern kameralar ve monitörler için **endüstri standardı**. Görünür renk hataları olmadan yüksek hassasiyet ve hızlı işleme sunar. |
| **64×64×64** | 262&nbsp;144 | Gerçek zamanlı donanım işlemesi için çift ızgaralı yüksek hassasiyet (**Hald CLUT Level&nbsp;8** ve **OBS CLUT** için tipiktir). |
| **65×65×65** | 274&nbsp;625 | Sinema prodüksiyonları (DaVinci Resolve, Autodesk Flame, Baselight) ve master LUT arşivleme için maksimum hassasiyet. Yüksek yoğunluk ve tek kenarlar nedeniyle gerçek zamanlı kullanım için daha az uygundur. |
| **Kaynak ile aynı (1:1)** | Kaynak dosyadaki gibi | Izgarayı yeniden hesaplamadan orijinal küp yoğunluğunu korur (**.CUBE** ve **.3DL** arasındaki karşılıklı dönüştürmelerde kullanışlıdır). |

> [!NOTE]
> **Çift mi tek mi ızgara?** Programlarda ve donanım cihazlarında çift kenarlı 3D&nbsp;LUT tabloları (**32³**, **64³**), boyut ikinin kuvveti olduğu için tek kenarlı muadillerine göre donanımsal olarak biraz daha hızlı işlenir. Ancak tek kenarlı tablolar (**17³**, **33³**, **65³**) nötr gri (%50) için tam bir kontrol noktasına sahip olduklarından renkleri daha doğru dönüştürür.
>
> Bu nedenle fotoğraf, video ve sinema materyalleri için tek tablolar daha uygunken, canlı yayınlar için çift tablolar idealdir.

---

> [!TIP]
> **Düzenleyiciden dışa aktarmak için hangi Hald CLUT seviyesi seçilmeli?** **33³** çıkış ızgarası için **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** fazlasıyla yeterlidir. **65³** master LUT hazırlıyorsanız **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** veya **Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)** kullanın.
