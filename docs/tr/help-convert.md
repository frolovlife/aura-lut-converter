# Hazır LUT’ların toplu dönüştürülmesi

**Aura LUT Converter**, tek geçişte onlarca hatta yüzlerce renk tablosunu bir formattan diğerine dönüştürmenize ve ızgara yoğunluklarını yüksek hassasiyetle değiştirmenize olanak tanır.

## Hangi dosyalar yüklenebilir

* **Raster kartlar:** **PNG** ve **TIFF** formatlarında (8 veya 16-bit) **Hald CLUT** (Level&nbsp;4–16) ve **OBS CLUT**.
* **Metin tabanlı 3D&nbsp;LUT’lar:** Herhangi bir kübik ızgara boyutunda **.CUBE**, **.3DL** ve **.VLT** (Panasonic VariCam&nbsp;/ Lumix).
* **Metin tabanlı 1D&nbsp;LUT’lar:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (otomatik olarak tam bir 65³ 3D&nbsp;küpe genişletilir).

## Toplu dönüştürme nasıl yapılır

1. **Dosyaları kuyruğa ekleyin.**
   İstediğiniz dosyaları (veya bir klasörün tüm içeriğini) **Toplu Dönüştürücü** liste alanına sürükleyin ya da **«Dosya Ekle»** düğmesine tıklayın. Kopya dosyalar otomatik olarak filtrelenir.
2. **İsteğe bağlı olarak giriş Hald görüntülerini filtreleyin.**
   Karışık dosyalar içeren bir klasör yüklediyseniz ve yalnızca belirli bir seviyedeki kartları dönüştürmek istiyorsanız (örneğin yalnızca **Level&nbsp;8**), **«Giriş Hald Filtresi»** alanında istediğiniz boyutu seçin. Bu filtre hazır **.CUBE**, **.3DL** ve **.VLT** dosyalarını etkilemez.
3. **Bir veya daha fazla çıkış formatı seçin.**
   **«Çıkış LUT Formatı»** menüsünde istediğiniz formatları işaretleyin:
   * **.CUBE**&nbsp;— kurgu ve renk derecelendirme için evrensel standart.
   * **.3DL**&nbsp;— klasik renk derecelendirme sistemleri ve bazı LUT kutuları için.
   * **.VLT**&nbsp;— Panasonic VariCam ve Lumix kameralar için (sabit 17³ ızgara ve en fazla 8 karakterli dosya adları).
   * **OBS CLUT**&nbsp;— OBS Studio’daki «LUT Uygula» filtresi için hazır `*_OBS.png` dosyası.
4. **Çıkış ızgara boyutunu ayarlayın.**
   Görevlerin büyük çoğunluğu için **33×33×33** seçin. Orijinal küp yoğunluğunun değişmeden kalması gerekiyorsa **Kaynak ile aynı (1:1)** seçeneğini belirleyin.
5. **Dönüştürmeyi başlatın.**
   **«Dönüştür ve Kaydet»** düğmesine tıklayın (veya <kbd>Enter</kbd> tuşuna basın). Tek bir dosya tek bir formata dönüştürülüyorsa doğrudan indirilir; birden fazla dosya veya format varsa program düzenli bir **ZIP arşivi** oluşturur (birden fazla çıkış formatı seçildiğinde alt klasörlere ayrılır).

> [!NOTE]
> **Kalite kontrolü ve gereksiz işlemlerin atlanması:** yükleme sırasında her LUT kusurlara karşı otomatik olarak kontrol edilir (boş tablo, gürültü, keskinleştirme, vinyet)&nbsp;— sorun tespit edilirse listede bir uyarı görünür. Ayrıca kaynak dosya zaten seçilen formata ve ızgara boyutuna sahipse program gereksiz dönüştürmeleri otomatik olarak atlar.
