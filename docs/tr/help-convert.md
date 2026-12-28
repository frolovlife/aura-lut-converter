# LUT Dönüştürme

**Aura LUT Converter**, tek geçişte onlarca hatta yüzlerce renk tablosunu bir formattan diğerine dönüştürmenize ve ızgara yoğunluklarını yüksek hassasiyetle değiştirmenize olanak tanır.

## Desteklenen dosyalar

* **Raster tablolar:** **PNG** ve **TIFF** formatlarında **Hald CLUT** (Level 4–16) ve **OBS CLUT** (8 veya 16 bit).
* **Metin ve XML 3D LUT’lar:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** ve **.XMP** profillerindeki yerleşik 3D LUT’lar (Adobe Lightroom / Camera Raw).
* **Renk profilleri ve stil paketleri:** **.ICC** / **.ICM** ve Capture One stil paketleri **.COSTYLEPACK**.
* **Metin tabanlı 1D LUT’lar:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (dışa aktarma sırasında doğrudan seçilen çıkış 3D ızgara boyutuna veya **“Kaynakla Eşleştir (1:1)”** modunda **65³** boyutuna genişletilir).
* **Klasörler ve arşivler:** sürükle-bırak ile tüm klasörler ve desteklenen tüm tabloları otomatik çıkaran **ZIP** arşivleri.

## Dönüştürme nasıl yapılır

1. **Dosyaları kuyruğa ekleyin.**
   İstediğiniz dosyaları, tüm klasörü veya **ZIP** arşivini **Dönüştürücü** modülünün içe aktarma alanına sürükleyip bırakın ya da dosyaları manuel seçmek için alana tıklayın. Yinelenen dosyalar otomatik olarak elenir.
2. **Bir veya birkaç çıkış formatı seçin.**
   **Çıkış LUT Formatı** menüsünde istediğiniz formatları işaretleyin:
   * **.CUBE** — kurgu ve renk düzenleme için evrensel standart.
   * **.3DL** — klasik renk derecelendirme sistemleri ve profesyonel LUT kutuları için.
   * **.CSP** — 32 bit kayan nokta hassasiyetine sahip CineSpace formatı.
   * **.VLT** — Panasonic VariCam ve Lumix kameralar için (sabit 17³ ızgara ve en fazla 8 karakterlik adlar).
   * **.XMP** — Adobe Lightroom ve Camera Raw için yaratıcı profil.
   * **.ICC** — aygıt renk profili.
   * **.COSTYLEPACK** — Capture One için hazır stil paketi.
   * **OBS CLUT** — OBS Studio’daki «LUT Uygula» filtresi için hazır *_OBS.png dosyası.
3. **Çıkış ızgara boyutunu belirleyin.**
   Görevlerin büyük çoğunluğu için **33×33×33** seçin. Kaynak küp yoğunluğunu değiştirmeden korumak istiyorsanız **Kaynakla aynı (1:1)** seçeneğini belirleyin.
4. **Dönüştürmeyi başlatın.**
   **«Dönüştür»** düğmesine tıklayın (veya <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd> tuşlarına basın). Tek bir dosya tek bir formata dönüştürülüyorsa program dosyayı doğrudan kaydetmenizi önerir; birden fazla dosya veya format varsa yapılandırılmış bir **ZIP arşivi** oluşturur (birden fazla çıkış formatı seçildiğinde alt klasörlere ayrılır).

> [!NOTE]
> **Kalite kontrolü ve gereksiz işlemlerin atlanması:** yükleme sırasında her LUT kusurlara (boş tablo, gürültü, keskinleştirme, eğri kopuklukları, vinyet) karşı otomatik denetlenir — sorun tespit edilirse listede uyarı görünür. Ayrıca kaynak dosya zaten seçilen format ve ızgara boyutuna sahipse program «boş» dönüştürmeleri otomatik olarak atlar.
