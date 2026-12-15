# Sıkça Sorulan Sorular (SSS)

<details>
<summary>Fotoğraflarım ve LUT’larım herhangi bir sunucuya yükleniyor mu?</summary>

Hayır. Tüm işleme, tablo oluşturma, önizleme oluşturma ve ZIP arşivleme işlemleri yalnızca tarayıcınızın çalışma belleğinde gerçekleşir. Dosyalarınız ve özel ön ayarlarınız bilgisayarınızdan asla dışarı çıkmaz.
</details>

<details>
<summary>Hangi Hald CLUT seviyesini ve çıkış LUT boyutunu seçmeliyim?</summary>

Fotoğraf ve video işleme görevlerinin büyük çoğunluğu için **Level&nbsp;8 (512×512&nbsp;px)** referans kartı oluşturmak ve dönüştürme sırasında **33×33×33** ızgarasını seçmek en uygunudur. Sinema projelerinde yumuşak gökyüzü geçişleri veya logaritmik materyaller (Log) ile çalışıyorsanız **Level&nbsp;12** veya **Level&nbsp;16** ve **65×65×65** çıkış ızgarasını kullanın.
</details>

<details>
<summary>Hald CLUT için neden normal 8-bit PNG veya JPEG yerine 16-bit PNG kullanılmalıdır?</summary>

8-bit bir görüntü kanal başına yalnızca 256&nbsp;parlaklık seviyesi depolar&nbsp;— yoğun bir LUT (**Level&nbsp;8** ve üzeri) oluştururken bu yetersiz kalır ve gökyüzü ile cilt tonlarının yumuşak geçişlerinde belirgin basamaklanmalar (banding) oluşur. Ayrıca Hald CLUT’un **JPEG** formatında kaydedilmesi kesinlikle yasaktır; çünkü kayıplı sıkıştırma kesin piksel değerlerini bozar ve renk küpünü tahrip eder. Yalnızca **kayıpsız 16-bit PNG veya TIFF formatı** kullanın.
</details>

<details>
<summary>Hald CLUT yüklenirken neden vinyet, gürültü veya keskinleştirme uyarısı göründü?</summary>

3D&nbsp;LUT yalnızca global renk dönüşümünü («hangi renk girer&nbsp;→ hangi renk çıkar») saklar ve yerel efektleri (vinyet, film greni, keskinleştirme, Texture, Clarity veya Dehaze) fiziksel olarak yeniden üretemez. Hald tablosunu dışa aktarmadan önce Lightroom, Camera Raw veya Capture One’da bu kaydırıcılar kapatılmadıysa, rastgele renk lekelerine ve bozulmalara dönüşürler. Dönüştürücü bu konuda sizi önceden uyarır.
</details>

<details>
<summary>Kusur kontrolü neden bazen yanılıyor?</summary>

Mevcut **.CUBE** veya **.3DL** dosyalarını ızgara yoğunluğunda büyük bir değişiklikle (örneğin **17³**’ten **65³**’e) veya aşırı kontrastlı sanatsal eğrilerle yeniden kaydederken, matematiksel enterpolasyon algoritmaya mikro kontrast veya gren gibi görünebilir. Yine de durumların büyük çoğunluğunda oldukça güvenilir çalışır ve algoritma sürekli geliştirilmektedir.
</details>

<details>
<summary>.VLT dosyam neden 8&nbsp;karakterli kısa bir ada yeniden adlandırıldı ve 17³ ızgara aldı?</summary>

Kompakt **17³** küp boyutu ve **8.3** standardındaki kısa adlar (boşluksuz en fazla 8&nbsp;Latin karakteri), çekimlerde hâlâ yaygın olarak kullanılan eski **Panasonic VariCam ve Lumix** serisi kameraların teknik gereksinimleridir. Bu kameraların donanım yazılımının dosyayı bellek kartından sorunsuz tanıması için dönüştürücü adı ve ızgara yoğunluğunu otomatik olarak bu standarda uyarlar.
</details>

<details>
<summary>Bazı dosyalar neden «Zaten .CUBE 33³» durumuyla atlanıyor?</summary>

Giriş dosyası zaten çıkışta seçilen format ve ızgara boyutuyla birebir aynıysa (örneğin **.CUBE 33³** dosyasını **.CUBE 33³** olarak dönüştürüyorsanız), dönüştürücü aynı dosyayı gereksiz yere yeniden yazmamak için onu atlar. Tabloyu başka bir formatta kaydetmek veya küp yoğunluğunu değiştirmek istiyorsanız ilgili formatı veya ızgara boyutunu seçin.
</details>

<details>
<summary>Önizlemedeki renkler neden video düzenleyicimden veya oynatıcımdan biraz farklı görünebilir?</summary>

Görüntüleme, monitörünüzün renk gamından (**sRGB** veya **Display P3**&nbsp;— dönüştürücü üst bilgisinden değiştirilebilir) ve kaynak materyalin renk alanından (**Rec.709** ve **Log / HLG / PQ**) etkilenir. Dönüştürücü, gizli sistem gama kaymaları veya düzenleyicinin ek renk ayarları olmadan LUT’u doğrudan seçilen gam alanında uygular.
</details>

<details>
<summary>OBS Studio zaten .CUBE destekliyorsa neden OBS CLUT formatına ihtiyaç duyar?</summary>

**OBS CLUT** formatı, OBS Studio için **512×512&nbsp;px** (64³ ızgara) boyutunda yerel bir dokudur; metin koordinatları ayrıştırılmadan ve ızgara yeniden hesaplanmadan doğrudan video belleğine yüklenir. Uygulamada bunun üç avantajı vardır:
1. **Anında başlatma ve sahne geçişi** (kaynaklarda birden fazla yoğun LUT etkin olsa bile takılma olmadan).
2. **Daha yüksek tablo yoğunluğu (64³)** (standart **.CUBE** 33³ ile karşılaştırıldığında arka plan veya yayıncı aydınlatmasının yumuşak gradyanlarındaki basamaklanmaları önler).
3. **Gerçek zamanlı olarak daha düşük GPU yükü:** PNG/RGBA formatındaki yerel 2D&nbsp;doku, OBS gölgelendiricisi tarafından doğrudan donanımsal çift doğrusal filtreleme ile okunur; bu özellikle düşük güçlü bilgisayarlarda ve dahili grafikli dizüstü bilgisayarlarda fark edilir.
</details>

<details>
<summary>Lightroom veya Photoshop’taki bir ön ayarı OBS Studio formatına aktarmak mümkün müdür?</summary>

Evet, hem de çift dönüştürme olmadan: oluşturucuda doğrudan **OBS CLUT (512×512&nbsp;px)** referans kartını seçin, Lightroom veya Photoshop’ta ön ayarınızı buna uygulayın ve 16-bit PNG olarak dışa aktarın&nbsp;— elde edilen dosya OBS Studio’daki «LUT Uygula» filtresinde kullanılmaya hazırdır. Ön ayarların doğru aktarımı hakkında ayrıntılı bilgi için [Lightroom](help-lightroom.md) ve [Photoshop](help-photoshop.md) makalelerine göz atın.
</details>

<details>
<summary>1D&nbsp;LUT’larım neden 65³ 3D&nbsp;küpe dönüştürülüyor?</summary>

**.3DL**, **.VLT**, **Hald CLUT** ve **OBS CLUT** formatları doğası gereği üç boyutludur (3D). 1D&nbsp;eğrilerinizi ton geçişlerinin yumuşaklığından en ufak bir kayıp vermeden tüm programlarda, kameralarda ve yayın oynatıcılarında kullanabilmeniz için dönüştürücü 1D&nbsp;tabloyu otomatik olarak **65×65×65** boyutunda yoğun bir 3D&nbsp;küpe genişletir.
</details>

<details>
<summary>Bazı 1D&nbsp;LUT’larım neden doğru tanınmıyor?</summary>

Farklı programlar ve kalibratörler yapısal olarak farklı formatlar için aynı dosya uzantısını (örneğin **.lut**, **.1dl** veya **.1dlut**) kullanabilir&nbsp;— Iridas metin tablolarından özel ikili dosyalara, standart dışı başlıklı eğrilere veya yerleşik shaper içeren tablolara kadar. Bu uzantılar için tek bir standart bulunmadığından, evrensel bir ayrıştırıcı nadir bir lehçeyi her zaman kesin olarak tanıyamayabilir. Bu gibi durumlarda tablonun kaynak programdan standart **.CUBE** formatında önceden dışa aktarılması önerilir.
</details>
