# Sürüm Geçmişi

## v2.1

### Yenilikler
* **Minimum bellek tüketimli akış (streaming) işleme hattı.** 1D LUT’lar içe aktarma sırasında artık ağır 3D dizilere genişletilmez: bellekte yalnızca kaynak 1D eğrisi tutulur, monitörde doğrudan GPU üzerinde çizilir ve dışa aktarma sırasında dosya bazında 3D ızgaraya dönüştürülür. Ağır 3D tablolar (65³ üzeri, Hald CLUT Level 12/16 ve .CUBE 256³ dahil) içe aktarma doğrulamasından hemen sonra RAM’i serbest bırakır ve isteğe bağlı olarak yüklenir (son 2 dosya için önbellek ve klavyeyle hızlı gezinmede mikro gecikme ile). Akış modu dönüştürmeyi ve monitörde büyük karelerin açılmasını biraz yavaşlatsa da RAM’den büyük ölçüde tasarruf sağlar; böylece aynı anda çalışan DaVinci Resolve, Photoshop ve diğer bellek yoğun programları etkilemeden kuyrukta yüzlerce ağır tablo tutulabilir.
* **Monitörde ağır LUT yükleme göstergesi.** Büyük tablolar açılırken önizleme alanı (bölme çizgisi ve tutamaç dahil) ortada bir bekleme göstergesiyle hafifçe kararır ve kare hazır olana kadar ekran görüntüsü düğmesi ile kısayolları geçici olarak kilitlenir.

* **Büyük ZIP arşivlerini içe aktarırken uyarı.** 200&nbsp;MB’tan büyük bir arşiv yüklenmeye çalışıldığında program, ayıklama sırasında tarayıcıya ayrılan belleğin yetersiz kalma riskine karşı önceden uyarır ve açmadan önce onay ister.
### Değişiklikler
* **Monitörde tam GPU çizimi.** Donanım hızlandırmalı WebGL2 artık yalnızca ana önizleme motorunu değil, prosedürel test tablosu oluşturucusunun tamamını da kapsar.
* **4K görüntüler ve HiDPI ekranlar için uyarlanabilir destek.** Monitördeki kullanıcı fotoğraflarının çözünürlük sınırı 3840 px (4K) değerine yükseltildi ve test tablolarının çözünürlüğü ekran piksel yoğunluğuna otomatik olarak uyum sağlar.

### Düzeltmeler
* **.CMS içe aktarma (FilmLight Nucoda).** Geçerli .cms dosyalarının desteklenmiyor olarak reddedilmesine yol açan üstbilgi tanıma hatası düzeltildi.
* **1D LUT’larda hatalı uyarılar.** Başlangıç eğimi dik olan logaritmik ve film 1D eğrileri için süreksizlik algılayıcı kalibre edildi.
* **Arayüz iyileştirmeleri.** Kuyruktaki dosya satırları artık kaydırma çubuğu yokken simetrik olarak genişler ve kaydırma çubuğu göründüğünde düzgün biçimde daralır.

## v2.0

Büyük mimari güncelleme: **Aura LUT Converter**, basit bir yardımcı programdan renk çalışması, tablo analizi ve görsel kontrol için tam donanımlı bir stüdyo aracına dönüştü.

* **Üç panelli stüdyo arayüzü.** Çalışma alanı renk derecelendirme sistemleri mantığına göre yeniden düzenlendi: solda referans tablo oluşturucu ve dönüştürücü, ortada büyük bir görsel monitör, sağda ise test tabloları ve fotoğraflar galerisi yer alıyor.
* **Yeni formatlar, renk profilleri ve arşivler.** **.CSP** (1D Pre-LUT giriş eğrileri desteğiyle), Adobe Lightroom ve Camera Raw için **XMP profilleri**, Capture One için **.ICC** / **.ICM** renk profilleri ve **.COSTYLEPACK** stil paketleri için içe ve dışa aktarma ile içe aktarma sırasında otomatik **ZIP arşivi** açma eklendi.
* **Genişletilmiş 1D LUT desteği.** Profesyonel stüdyo 1D tablolarının içe aktarımı eklendi: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (düzlemsel ve taramalı), **Truelight Cube**, **Digital Vision Nucoda** ve ayrıca **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** ve **.TXT**.
* **Esnek dinamik aralık kontrolü.** Kırpma olmadan genişletilmiş HDR aralığını koruma (**.CUBE** ve **.CSP** için), aralık sınırlarında yumuşak sıkıştırma (*Soft Knee*) ve **.CSP** içe aktarırken giriş 1D eğrilerini hariç tutma seçeneği eklendi.
* **Görsel monitör için donanım GPU motoru.** Önizleme çizimi tamamen donanım 3D dokuları ve kayan nokta hesaplamalarıyla **WebGL2** üzerine taşındı; bu da yüksek çözünürlüklerde ve yoğun ızgaralarda hızı katbekat artırdı.
* **Yeni görüntüleme özellikleri.** Neon ve yüksek doygunluklu renkler test tablosu ile kalite ayarlı özelleştirilebilir **JPG / PNG** önizleme anlık görüntüsü kaydetme eklendi.
* **Daha yüksek tanılama doğruluğu.** LUT analiz algoritmaları geliştirilerek kusur ve anomali tespiti daha isabetli hale getirildi.
* **Birleşik ayarlar menüsü.** Çalışma tercihleri, renk gamı, anlık görüntüler, matematiksel işleme ve hata ayıklama günlüklerine ait tüm parametreler ana menüde tek bir yerde toplandı ve esnek kaydetme özelliği eklendi.
* **Daha işlevsel dosya kuyruğu.** İşlem sırasını değiştirmek için sürükle-bırak, esnek dosya seçim araçları ve yenilenmiş görev durumu telemetrisi eklendi.
* **Gelişmiş klavye kontrolü.** Kuyruk ve galeride gezinme, monitör modlarını değiştirme, anlık görüntü kaydetme ve belgeleri kaydırma kısayolları önemli ölçüde geliştirildi.
* **Yeniden yapılandırılmış belgeler.** Yerleşik yardım kapsamlı biçimde geliştirildi, genişletildi ve 20 dilin tamamında yeni mimariyle tam uyumlu hale getirildi.
* **Yenilenmiş kurumsal kimlik ve logo.** Logo, biçimin işlevi sıkı sıkıya takip ettiği saf minimalizm ve işlevselcilik ilkeleriyle yeniden tasarlandı: yönlü oklara sahip sade küp, LUT dönüştürme ve renk dönüşümünün özünü tam olarak yansıtıyor.

## v1.2

### Yeni
* Önizleme paneline donanım hızlandırmalı ve etikete veya yüzde değerine çift tıklandığında %100'e sıfırlanan akıcı bir LUT yoğunluğu kaydırıcısı (%0–%100) eklendi.
* Kuyruk başlığına hatalı, atlanan ve tanılama uyarısı içeren dosyaları tek tıkla temizlemeyi sağlayan **Hatalıları kaldır** düğmesi eklendi.
* Dosya listesinde seçim için yeni klavye kısayolları eklendi: tümünü seç, seçimi kaldır, seçimi tersine çevir, geçerli satırın seçimini değiştir ve yukarı/aşağı kaydırarak seçimi değiştir (tüm kısayollar kısayol kılavuzunda yer alır).
* Tüm 20 dilde **Yardım** bölümüne kısa **Arayüz ve Program Modülleri Genel Bakışı** kılavuzu eklendi.
* Yeni sürüm çıktığında sürüm geçmişine hızlı erişim sunan otomatik bildirim eklendi.

### Değiştirildi
* Geçerli sürüm numarası artık program başlığının yanında görüntüleniyor.
* Dışa aktarılan .CUBE ve .3DL dosyalarının üst bilgi yorumlarına bu dosyaların oluşturulduğu sürüm numarası ekleniyor. Bu, dönüştürme hataları tespit edilirse daha hızlı tanı konulmasına yardımcı olur.
* **Kısayollar** bilgi kartı fare eylemi simgeleri ve macOS tuş sembolleriyle iki sütunlu modüler bir düzende yeniden tasarlandı.
* Önizlemeyi açma/kapatma <kbd>0</kbd> tuşuna taşındı ve bölünmüş görünüm modu için alternatif kısayol olarak <kbd>\</kbd> tuşu eklendi.
* Silme onay iletişim kutusunun düzeni ve arka planı iyileştirildi.
* Dosya kuyruğu yönetimi, onay penceresi ve önizleme oluşturma işlemleri anında seçim güncellemesiyle temiz, bağımsız modüllere ayrıldı.

### Düzeltildi
* Önizleme görünüm modu kısayolları (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) artık herhangi bir klavye düzeninde ana klavyede kararlı şekilde çalışıyor.
* Kuyrukta <kbd>Shift</kbd> + Tıklama ile aralık seçimi yapılırken başlangıç noktasının sabitlenmesi düzeltildi.
* Arayüz ve belgelerdeki bilgi ve yardım simgelerinin boyutları eşitlendi.

## v1.1

### Yeni
* Geçersiz ve desteklenmeyen dosyaların kuyrukta (tıklayarak veya klavyeyle) seçilip <kbd>Delete</kbd> / <kbd>Backspace</kbd> tuşlarıyla hızlıca kaldırılabilmesi eklendi.
* Seçilen dosya sayacı ve silme onay iletişim kutusuyla birlikte <kbd>Ins</kbd>, fare ve değiştirici tuşlar kullanılarak kuyrukta çoklu dosya seçimi eklendi (tüm kısayollar kısayol kılavuzunda yer alır).
* Geçersiz bir dosya seçildiğinde önizleme alanının ortasında hata simgesi görüntülenmesi eklendi.
* Test tabloları listesinin yanına hızlı görünüm modu değiştirme düğmeleri (Bölünmüş görünüm, LUT ile, LUT olmadan) eklendi.

### Değiştirildi
* MPLUSRounded1c yazı tipi değişken Noto Sans JP ile değiştirildi ve belge stillerinde CJK yazı tipi adlandırması standartlaştırıldı.
* Tüm 20 dilde dosya doğrulama ve biçim hata mesajları kısaltıldı.
* <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> ve <kbd>End</kbd> tuşları dosya kuyruğunda gezinmeye atandı; önizleme modu geçişleri <kbd>/</kbd>, <kbd>+</kbd> ve <kbd>-</kbd> tuşlarına taşındı.
* Önizleme alanındaki maskot çizimleri yeniden çizildi.
* README dosyalarının üst bilgisindeki rozetlerin sırası değiştirildi.

### Düzeltildi
* Uzun hata mesajlarının iki satıra taşması ve dosya kuyruğundaki simgelerin üzerine binmesi giderildi.
* Belgelerdeki açılır bölümlerin içindeki numaralı, madde işaretli ve görev listelerinin sol girintileri hizalandı.
* Klavyeyle gezinirken etkin öğenin kenarlığı kesilmeden dosya kuyruğunun akıcı şekilde kaydırılması sağlandı.

## v1.0

**Aura LUT Converter**'ın ilk genel sürümü — 3D ve 1D LUT'ları tarayıcıda yerel olarak oluşturmak, dönüştürmek, tanılamak ve önizlemek için harici bağımlılığı olmayan bağımsız bir web uygulaması.

### Temel özellikler
* **Referans oluşturucu:** kayıpsız 16 bit PNG şablonları Hald CLUT (seviye 4–16) ve OBS CLUT (8×8 döşeme düzeni).
* **Çoklu biçim içe ve dışa aktarma:** .CUBE, .3DL (10 bit shaper tablosuyla), .VLT (otomatik 8.3 dosya adlarıyla Panasonic VariCam / Lumix), 1D LUT (.1DLUT, .1DL, .ILUT, .LUT) ve 8/16 bit PNG / TIFF Hald ve OBS CLUT görüntüleri için tam destek.
* **Yüksek hassasiyetli 3D enterpolasyon:** özel ızgara boyutları için tetrahedral enterpolasyon (17³, 25³, 32³, 33³, 64³, 65³ veya 1:1).
* **Akıllı LUT tanılaması:** boş tabloların (identity), film greni ve gürültünün, keskinleştirme halelerinin ve uzamsal dengesizliklerin (vinyet ve gradyanlar) otomatik algılanması.
* **Gerçek zamanlı Önce / Sonra önizleyici:** etkileşimli perde, sRGB ve Display P3 renk uzayı desteği, 8 prosedürel test tablosu ve kendi fotoğraflarınızı yükleme imkânı.
* **20 dil ve çevrimdışı belgeler:** arayüzün, yerleşik belgelerin ve README dosyalarının tam yerelleştirmesi.
