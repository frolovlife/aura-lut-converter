# Adobe Photoshop ayar katmanlarından LUT oluşturma

Birçok uzman fotoğraf veya video çalışmalarını hızlandırmak için renk derecelendirmesini Adobe Photoshop’ta oluşturur ve sonucu yerleşik araçla (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**) **.CUBE** olarak dışa aktarır. Ancak Photoshop kendi araçlarıyla pek anlaşamaz: yerleşik dışa aktarma genellikle karmaşık karıştırma modlarını, iç içe grupları veya katman kopyalarını yok sayarak LUT’un hatalı ya da tamamen boş kaydedilmesine yol açar.

> [!TIP]
> **Hald CLUT yönteminin Photoshop’un yerleşik dışa aktarımından daha güvenilir olmasının nedeni:** yerleşik dışa aktarma yalnızca *Background* arka plan katmanı üzerindeki temel ayar katmanlarını matematiksel olarak «yeniden hesaplamaya» çalışır. **Hald CLUT** yöntemi ise farklı çalışır: Photoshop tüm katman yığınını, karıştırma modlarını ve opaklıkları 16-bit renk derinliğinde doğrudan tablonun piksellerine işler; böylece son LUT görüntü derecelendirmesini birebir yansıtır.

## 1. Mükemmel şekilde aktarılır (çekinmeden kullanın)

Rengi ve parlaklığı piksel piksel değiştiren tüm ayar katmanları ve dolgu katmanları Hald CLUT’a kayıpsız kaydedilir:
* **Curves (Eğriler) ve Levels (Düzeyler)**&nbsp;— genel parlaklık eğrisi ve kanal bazlı ayarlar (Red, Green, Blue).
* **Selective Color (Seçmeli Renk)**&nbsp;— belirli renk aralıklarının ve nötr tonların hassas ince ayarı.
* **Color Balance (Renk Dengesi)**&nbsp;— gölgeler, orta tonlar ve açık tonlar için ayrı dengeleme.
* **Hue/Saturation (Ton/Doygunluk) ve Vibrance (Canlılık)**&nbsp;— Lightroom’un aksine burada *Vibrance* doğrudan piksellere işlenir ve sürprizsiz aktarılır.
* **Channel Mixer (Kanal Karıştırıcı) ve Black&nbsp;&amp;&nbsp;White (Siyah-Beyaz)**&nbsp;— kanallar arası karıştırma ve monokrom.
* **Gradient Map (Gradyan Eşleme), Photo Filter (Fotoğraf Filtresi), Color Lookup (Renk Arama)**&nbsp;— birden fazla hazır LUT’un tek bir LUT’ta birleştirilmesi dahil.
* **Solid Color (Düz Renk) ve karıştırma modlu katmanlar**&nbsp;— herhangi bir opaklıkta (*Opacity* ve *Fill*) *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* modlarındaki dolgular ve tonlama katmanları.

## 2. Dışa aktarmadan önce kapatılması gerekenler

Her 3D&nbsp;LUT’ta olduğu gibi koordinatlara veya komşu piksellere bağlı uzamsal efektler tabloya aktarıldığında bozulmalara dönüşür:
* **Katman maskeleri (Layer Masks)**&nbsp;— ayar katmanlarındaki gradyan, radyal veya fırçayla boyanmış maskeler (bunları silin veya maske küçük resmine <kbd>Shift</kbd>&nbsp;+ tıklayarak geçici olarak devre dışı bırakın).
* **Akıllı filtreler, bulanıklaştırma, keskinleştirme ve gürültü**&nbsp;— doku, gren veya vinyet içeren *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter*.
* **Vinyet ve ışık parlamaları**&nbsp;— kare kenarlarındaki radyal gradyanlar ve ışık haleleri.

## Hald CLUT ile adım adım LUT oluşturma algoritması

1. **Aura LUT Converter** içinde bir referans kartı oluşturun (**Identity Hald CLUT**&nbsp;— çoğu görev için **Level&nbsp;8&nbsp;— 512×512&nbsp;px** en uygunudur).
2. Oluşturulan PNG dosyasını **Adobe Photoshop** içinde açın ve belgenin **16-bit** modunda ve sRGB profilinde çalıştığından emin olun:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (**16&nbsp;Bits/Channel** seçeneğinin yanında onay işareti olmalıdır).
   * Belgenin renk profili&nbsp;— **sRGB IEC61966-2.1**.
3. Çalışma projenizdeki ayar katmanlarını içeren klasörü veya grubu Hald CLUT katmanının üzerine sürükleyin (veya *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* ve *Grain* ayarlarını kapattıktan sonra Hald katmanının bir kopyasına **Camera Raw Filter** uygulayın).
4. Katmanlarda maske veya uzamsal efekt bulunmadığından ve görüntünün çerçevelenmediğinden ya da yeniden boyutlandırılmadığından emin olun (tuval boyutu tam olarak 512×512&nbsp;px kalmalıdır).
5. Sonucu **File&nbsp;→ Save a&nbsp;Copy** (veya **File&nbsp;→ Export&nbsp;→ Export As**) yoluyla kayıpsız olarak kaydedin:
   * Format: **PNG (16-bit)** veya **TIFF (16-bit, sıkıştırılmamış veya LZW&nbsp;/ ZIP)**.
   * *Export As* kullanıyorsanız: profil zaten sRGB ise **Convert to&nbsp;sRGB** işaretini kaldırın ve ölçeği kesinlikle **%100** olarak bırakın.
6. Kaydedilen dosyayı **Aura LUT Converter** içine yükleyin ve **.CUBE** (önerilen ızgara **33×33×33**) veya istediğiniz başka bir formata dönüştürün.

> [!WARNING]
> **Save for Web (Legacy) kullanmayın:** eski *Save for Web* dışa aktarımı renk derinliğini zorla **8-bit** seviyesine düşürür; bu da son LUT’un yumuşak gradyanlarında basamaklanmalara yol açabilir. Hald CLUT’u her zaman **File&nbsp;→ Save a&nbsp;Copy** üzerinden **16-bit** PNG veya TIFF olarak kaydedin.
