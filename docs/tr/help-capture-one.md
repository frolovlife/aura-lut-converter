# Capture One stilleri ve ayarlarından LUT oluşturma

**Capture&nbsp;One**, renk motoru ve esnek renk düzenleyicisi (*Color Editor*) ile tanınır, ancak **.CUBE** formatına yerel dışa aktarma özelliğine sahip değildir. **Hald CLUT** ile Capture One’daki stillerinizi ve renk derecelendirmenizi tam teşekküllü bir 3D&nbsp;LUT dosyasına aktarabilirsiniz.

> [!NOTE]
> **Aura LUT Converter**, **.COSTYLEPACK** stil paketlerinin ve **.ICC** / **.ICM** renk profillerinin doğrudan içe aktarılmasını destekler. Elinizde hazır bir stil veya profil dosyası varsa dönüştürücüye sürüklemeniz yeterlidir. Aşağıdaki kılavuz, doğrudan aktif bir Capture One projesindeki manuel renk düzenlemesini veya ayar kombinasyonunu LUT’a dönüştürmek istediğiniz durumlarda işinize yarayacaktır.

> [!IMPORTANT]
> **Capture&nbsp;One renk motorunun özellikleri:** Lightroom’da olduğu gibi Capture One’daki RAW dosyaları da **kameranın giriş ICC profilini** ve temel bir ton eğrisini (*Film Standard*, *Film Extra Shadow* vb.) kullanırken, Hald CLUT tablosuyla içe aktarılan bir PNG dosyası hazır bir sRGB görüntüsü olarak işlenir. Ayrıca Capture One önizlemeyi etkin işleme tarifesine (**Proof Profile**) göre oluşturur&nbsp;— bu nedenle çalışmaya başlamadan önce mutlaka **sRGB** profili önizlemesini etkinleştirin.

## 1. Mükemmel şekilde aktarılır (çekinmeden kullanın)

Bu araçlar komşu alanları analiz etmeden kesinlikle piksel piksel çalışır ve Hald CLUT’a maksimum hassasiyetle kaydedilir:
* **White Balance (Beyaz Dengesi)**&nbsp;— *Kelvin* ve *Tint* kaydırıcıları (PNG dosyasında renk dengesinin doğrusal kayması olarak çalışır).
* **Exposure, Brightness, Saturation (Pozlama, Parlaklık, Doygunluk)**&nbsp;— parlaklık ve doygunluğun global değişimi.
* **Levels (Düzeyler)**&nbsp;— hem genel *RGB* kanalı hem de kanal bazlı düzeyler (*Red*, *Green*, *Blue*).
* **Curve (Eğriler: RGB ve Luma)**&nbsp;— hem klasik *RGB eğrisi* (aynı anda doygunluğu da artırır) hem de benzersiz **Luma eğrisi** (tonları bozmadan yalnızca parlaklığı değiştirir) aktarılır.
* **Color Editor (Renk Düzenleyici: Basic, Advanced, Skin Tone)**&nbsp;— Capture One’ın ana aracı: *Hue*, *Saturation*, *Lightness* kaydırmaları ve cilt tonu eşitleme (*Uniformity*) LUT’a neredeyse kayıpsız aktarılır.
* **Color Balance (Renk Dengesi)**&nbsp;— *Shadow*, *Midtone*, *Highlight* ve genel *Master* için renk tekerlekleri ile parlaklık kaydırıcıları.
* **Black&nbsp;&amp;&nbsp;White (Siyah-Beyaz)**&nbsp;— tek renge dönüştürme ve renk kanalı karıştırıcı.

## 2. Bozulmalarla aktarılır (değiştirip sıfırlamak daha iyidir)

Bu araçlar uyarlanabilir algoritmalar kullanır ve giriş profiline bağlıdır:
* **Contrast (Kontrast)**&nbsp;— temel profile bağlı doğrusal olmayan bir S eğrisi kullanır.
  *Ne ile değiştirilmeli:* 0’a sıfırlayın ve kontrastı **Curve** (*RGB* veya *Luma*) içinde oluşturun.
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— Capture One’da komşu pikselleri dikkate alarak yerel çalışır. LUT içinde sert bir eğriye dönüşür ve görüntüyü düzleştirir.
  *Ne ile değiştirilmeli:* 4&nbsp;kaydırıcının tümünü sıfırlayın ve uç noktaları **Curve** veya **Levels** içinde hafifçe bükün.
* **Base Characteristics (Temel Özellikler: ICC Profile ve Curve)**&nbsp;— bir RAW karesinde *Film Standard* eğrisi zaten belirgin bir temel kontrast eklerken, PNG tablosunda doğrusal bir sRGB profili kullanılır. Stiliniz *Film Standard* için tasarlandıysa, stili Hald CLUT’a uyguladıktan sonra **Curve** içinde hafif bir S eğrisi ekleyin.

## 3. Aktarılmaz veya LUT’u bozar (mutlaka kapatın)

Uzamsal filtreler ve doku efektleri Hald CLUT tablosuna uygulandığında renk bozulmaları ve gürültü oluşturur:
* **Clarity ve Structure (Netlik ve Yapı)**&nbsp;— herhangi bir yöntemde (*Natural*, *Punch*, *Neutral*, *Classic*) **0**’a kapatın.
* **Dehaze (Sis Kaldırma)**&nbsp;— **0**’a kapatın.
* **Sharpening ve Noise Reduction (Keskinleştirme ve Gürültü Azaltma)**&nbsp;— *Details* aracında **0**’a ayarlayın.
* **Film Grain (Film Greni)**&nbsp;— kapatın (*Impact* değeri **0**).
* **Vignetting ve Lens Correction (Vinyet ve Lens Düzeltmesi)**&nbsp;— vinyet, bozulma ve renk sapmalarını kapatın.
* **Layers (Maskeli Katmanlar)**&nbsp;— maske, gradyan ve parlaklık maskesi içeren tüm ayar katmanlarını silin.
* **Color Editor içindeki seçim maskeleri**&nbsp;— dışa aktarmadan önce **View Selected Color Range** seçeneğinin işaretli olmadığından emin olun (aksi takdirde tablo yalnızca seçilen renk vurgulanmış olarak siyah-beyaz dışa aktarılır!).

## Capture One’dan adım adım Hald dışa aktarma algoritması

1. **Aura LUT Converter** içinde bir referans kartı oluşturun (**Identity Hald CLUT**&nbsp;— ideal olarak **Level&nbsp;8&nbsp;— 512×512&nbsp;px** veya yayınlar için LUT oluşturuyorsanız **OBS CLUT**).
2. Dosyayı bir **Capture&nbsp;One** kataloğuna veya oturumuna aktarın ve sRGB profili önizlemesini etkinleştirin: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. İstediğiniz stili veya ayarlamaları uygulayın, ardından yasaklı araçları sıfırlayın: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** ve maskeli tüm katmanları silin.
4. Renk ve kontrast ince ayarı için yalnızca **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** ve **Color Balance** araçlarını kullanın.
5. Katı parametrelere sahip bir dışa aktarma tarifi (**Export / Process Recipe**) yapılandırın:
   * **Format:** **PNG** veya **TIFF** (sıkıştırılmamış veya **ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bit** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— %100** (çıkış dosyası boyutu tam olarak 512×512&nbsp;px kalmalıdır).
   * **Adjustments / Sharpening:** **No Output Sharpening** (çıkış keskinleştirme tamamen kapalı).
6. Dışa aktarılan dosyayı **Dönüştürücü** içindeki **«Toplu Dönüştürücü»** modülüne yükleyin ve **.CUBE** (önerilen ızgara **33×33×33**) veya istediğiniz başka bir formata dönüştürün.

> [!TIP]
> **Dışa aktarmadan önce rahat stil ince ayarı:** Lightroom’da olduğu gibi Hald CLUT’un renkli karecikleri üzerinde bir stili ayarlamak zordur. Capture&nbsp;One içine **sRGB’de 16-bit PNG veya TIFF** olarak bir kontrol fotoğrafı aktarın, karşılaştırma modunu (**Before / After**, <kbd>Y</kbd> tuşu) açın, bu kare üzerinde eğrileri ve *Color Editor* ayarlarını orijinal RAW stiliyle eşleşene kadar düzenleyin ve ardından **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) ve **Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>) ile ayarları referans Hald CLUT kartına aktarın.
