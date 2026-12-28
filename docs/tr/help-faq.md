# Sıkça Sorulan Sorular (SSS)

<details>
<summary>Fotoğraflarım ve LUT’larım herhangi bir sunucuya yükleniyor mu?</summary>

Hayır. Tüm işleme, tablo oluşturma, görsel monitör oluşturma ve ZIP arşivi derleme işlemleri yalnızca tarayıcınızın belleğinde (RAM) gerçekleşir. Dosyalarınız ve özel ön ayarlarınız asla bilgisayarınızdan dışarı çıkmaz.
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
<summary>Bazı dosyalar neden «Yinelenen» durumuyla atlanıyor?</summary>

Giriş dosyası çıkış için seçilen format ve ızgara boyutuyla zaten birebir aynıysa (örneğin **.CUBE 33³** dosyasını **.CUBE 33³** formatına dönüştürüyorsanız), dönüştürücü aynı dosyayı boşuna üzerine yazmamak için dosyayı **«Yinelenen»** durumuyla atlar. Tabloyu başka bir formatta yeniden kaydetmek veya küp yoğunluğunu değiştirmek istiyorsanız uygun formatı veya ızgara boyutunu seçin.
</details>

<details>
<summary>Görsel monitördeki renkler video düzenleyicimden veya oynatıcımdan neden biraz farklı görünebilir?</summary>

Görüntüleme, monitörünüzün renk gamından (**sRGB** veya **Display P3** — [ayarlardan](help-settings.md) değiştirilir) ve kaynak görüntünün renk alanından (**Rec.709** ve **Log / HLG / PQ**) etkilenir. Görsel monitör, gizli sistem gama kaymaları veya düzenleyicideki ek renk ayarları olmadan LUT’u doğrudan seçilen renk gamı alanında uygular.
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
<summary>1D&nbsp;LUT’larım neden 3D&nbsp;küpe dönüştürülüyor?</summary>

1D eğrilerinizi ton geçişlerinin akıcılığından en ufak bir kayıp vermeden her türlü program, kamera ve yayın oynatıcısında kullanabilmeniz için dönüştürücü 1D tabloyu otomatik olarak tam teşekküllü bir 3D küpe genişletir. Belirli bir çıkış ızgara boyutu seçildiğinde 1D eğri doğrudan o boyuta genişletilir; **“Kaynakla Eşleştir (1:1)”** modunda ise **65³** boyutunda yüksek yoğunluklu bir ızgara kullanılır.
</details>
