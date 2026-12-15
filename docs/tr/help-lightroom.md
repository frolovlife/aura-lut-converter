# Lightroom Classic ve Camera Raw ön ayarlarından LUT oluşturma

Hald CLUT kullanarak bir ön ayarı 3D&nbsp;LUT’a dönüştürürken Lightroom Classic araçlarına ilişkin kapsamlı kılavuz. Tüm ayarlar, LUT tablolarının matematiğinin bunları ne kadar doğru yeniden üretebildiğine göre üç gruba ayrılmıştır.

> [!IMPORTANT]
> **RAW ve PNG/TIFF farkı:** Lightroom Classic ve Adobe Camera Raw, **RAW dosyaları** ile raster görüntüler (**JPEG, PNG, TIFF**) için farklı bir renk motoru matematiği kullanır. Hald CLUT referans tablosu (PNG) içe aktarıldığında kamera profilleri (örneğin *Adobe Color*, *Camera Vivid* veya üçüncü taraf DCP profilleri) kullanılamaz ve beyaz dengesi Kelvin değerinden `-100…+100` göreceli ölçeğine yeniden hesaplanır. Lightroom’un bu teknik özellikleri nedeniyle birçok RAW ön ayarı otomatik olarak %100 doğrulukla bir LUT’a aktarılamaz ve dışa aktarmadan önce küçük bir manuel ince ayar gerektirir.

## 1. Mükemmel şekilde aktarılır (çekinmeden kullanın)

Bu araçlar kesinlikle piksel piksel çalışır&nbsp;— komşu piksellere bağlı kalmadan belirli bir noktanın rengini ve parlaklığını değiştirir. LUT’a maksimum hassasiyetle kaydedilirler:
* **White Balance (Sıcaklık ve Renk Tonu&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— renk dengesinin doğrusal kayması (Kelvin dönüşümü dikkate alınarak, aşağıya bakın).
* **Exposure (Pozlama)**&nbsp;— genel parlaklığın doğrusal değişimi.
* **Saturation (Doygunluk)**&nbsp;— tüm renklerin doygunluğunun eşit biçimde değişimi.
* **Tone Curve (Ton Eğrisi)**&nbsp;— hem genel parametrik/noktasal eğri (RGB) hem de tekil kanal eğrileri (Red, Green, Blue). *Gölgeler ve Açık Tonlar kaydırıcılarının yerini alan en iyi araçtır.*
* **HSL&nbsp;/ Color Mixer (Renk Karıştırıcı)**&nbsp;— tüm sekmeler: Hue (Ton), Saturation (Doygunluk), Luminance (Parlaklık).
* **Color Grading (Renk Derecelendirme&nbsp;/ Ton Bölme)**&nbsp;— Shadows, Midtones, Highlights renk tekerlekleri ile Blending ve Balance kaydırıcıları.
* **Calibration (Kalibrasyon)**&nbsp;— en alttaki tüm kaydırıcılar (Shadows Tint, Red/Green/Blue Primary Hue ve Saturation). Mükemmel aktarılır ve çoğu özel ön ayar için kritik öneme sahiptir (güncel işlem sürümü **Process Version&nbsp;5/6** seçili olduğundan emin olun).
* **Black&nbsp;&amp;&nbsp;White (Siyah-Beyaz Karıştırıcı)**&nbsp;— tek renge dönüştürme ve siyah-beyazda tekil renklerin parlaklığını ayarlama.

## 2. Bozulmalarla aktarılır (değiştirip sıfırlamak daha iyidir)

Bu araçlar uyarlanabilir veya doğrusal olmayan algoritmalar kullanır. LUT ızgarasına kaydedildiklerinde esnekliklerini kaybeder ve gerçek fotoğraflarda yanlış sonuç verirler:
* **Contrast (Kontrast)**&nbsp;— görünür dinamik aralığı aşan uyarlanabilir bir eğri kullanır.
  *Ne ile değiştirilmeli:* **Tone Curve** içinde alt ve üst kısmı hafifçe bükün.
* **Vibrance (Canlılık)**&nbsp;— cilt tonlarını korur ancak LUT içinde bu koruma basitleştirilir ve yüzler aşırı turuncu görünebilir.
  *Ne ile değiştirilmeli:* 0’a sıfırlayın ve **HSL** içinde tekil renklerin doygunluğunu artırın.
* **Highlights ve Shadows (Açık Tonlar ve Gölgeler)**&nbsp;— Lightroom’da yerel olarak çalışır (ayrıntıları korumak için komşu alanların parlaklığını dikkate alır). LUT içinde sert bir eğri gibi davranır ve görüntüyü düzleştirir.
  *Ne ile değiştirilmeli:* **Tone Curve** içinde alt ve üst kısmı yumuşak biçimde şekillendirin.
* **Whites ve Blacks (Beyazlar ve Siyahlar)**&nbsp;— LUT’a dönüştürüldüğünde uç noktalardaki kontrastı sıklıkla abartan veya boğan parlaklık kırpmasıyla çalışır.
  *Ne ile değiştirilmeli:* **Tone Curve** içinde uç noktaları kaydırın.
* **Profile (En üstteki kamera profili)**&nbsp;— özel profiller veya kamera profilleri (*Camera Standard*, *Vivid* vb.), PNG Hald CLUT tablosuna uygulanmayan gizli LUT’lar ve eğriler içerir. Ön ayar nötr bir temel profil (**Adobe Standard**&nbsp;/ **Color**) kullanıyorsa sorun yoktur; kamera profili kullanıyorsa PNG’ye aktarımda kontrast ve tonlar değişebilir.
* **Kelvin cinsinden Temp ve Tint (RAW beyaz dengesi)**&nbsp;— ön ayar beyaz dengesini mutlak Kelvin değerinde (örneğin *As&nbsp;Shot* veya 5500&nbsp;K) kaydettiyse, PNG’ye uygulandığında `-100…+100` ölçeğindeki **Temp** kaydırıcısı RAW’dakinden farklı kayabilir. Hald tablosundaki ton sıcaklığının referans fotoğrafla eşleştiğini her zaman görsel olarak kontrol edin.

## 3. Aktarılmaz veya LUT’u bozar (mutlaka kapatın)

Bu araçlar komşu pikselleri, kare geometrisini analiz eder veya doku ekler. Hald tablosunun yumuşak gradyanında dijital bozulmalar ve istenmeyen renk lekeleri oluştururlar:
* **Texture (Doku)**&nbsp;— yerel mikro kontrast (**0**’a sıfırlayın).
* **Clarity (Netlik)**&nbsp;— orta tonların yerel kontrastı (**0**’a sıfırlayın).
* **Dehaze (Sis Kaldırma)**&nbsp;— derinlik ve kontrastın uzamsal analizi (**0**’a sıfırlayın).
* **Sharpening (Keskinleştirme) ve Noise Reduction (Gürültü Azaltma)**&nbsp;— Detail sekmesinde tümünü **0**’a sıfırlayın.
* **Vignetting (Vinyet)**&nbsp;— Lens Corrections ve Effects sekmelerinde **0**’a sıfırlayın.
* **Grain (Gren)**&nbsp;— Hald tablosuna rastgele gürültü ekler ve bu LUT’ta bozuk piksellere dönüşür (**0**’a sıfırlayın).
* **Lens Corrections** (Bozulma ve renk sapması düzeltmesi)&nbsp;— tüm onay kutularını kaldırın.
* **Maskeler (Masks)**&nbsp;— gradyanlar, fırçalar, radyal filtreler ve özellikle **yapay zeka maskeleri** (gökyüzü, özne, kişi seçimi)&nbsp;— ayarları Hald’a kopyalamadan önce tamamen silin.

## Lightroom Classic’ten hızlı Hald dışa aktarma algoritması

1. **Aura LUT Converter** içinde oluşturulan gerekli boyuttaki **Hald CLUT** (veya **OBS CLUT**) referans kartını **Lightroom Classic** içine aktarın.
2. **Develop** modülünde **Basic&nbsp;→ Profile** bölümünde temel profil olarak **Adobe Standard** (veya **Color**) seçili olduğundan emin olun.
3. İstediğiniz ön ayarı uygulayın, ardından uzamsal ve uyarlanabilir düzeltmeleri sıfırlayın: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain** ve tüm yerel ile yapay zeka maskelerini silin.
4. Renk ve kontrast ince ayarı için yalnızca **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** ve **Black&nbsp;&amp;&nbsp;White** araçlarını kullanın.
5. Dışa aktarma penceresini (**File&nbsp;→ Export**) açın ve 4&nbsp;zorunlu parametreyi kontrol edin:
   * **File Settings&nbsp;→ Image Format:** kesinlikle **PNG** veya **TIFF** (sıkıştırılmamış veya **LZW&nbsp;/ ZIP** sıkıştırmalı).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** kesinlikle **sRGB** ve **16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **kapatın** (tablonun tam çözünürlüğünü, örneğin 512×512&nbsp;px korumak için onay kutusu işaretli olmamalıdır).
   * **Output Sharpening&nbsp;→ Sharpen For:** **kapatın** (çıkış keskinleştirme onay kutusu kaldırılmış olmalıdır).
6. Elde edilen dosyayı **Aura LUT Converter** içinde **.CUBE** (veya istediğiniz başka bir formata) dönüştürün.

> [!TIP]
> **Hassas renk ince ayarı için pratik ipucu:** insan gözü Hald CLUT’un renkli kareciklerindeki rengi matematiğin okuduğu gibi görmez. Bu nedenle ön ayarı RAW olarak değil, Lightroom’a **raster görüntü (sRGB’de 16-bit PNG veya TIFF)** olarak aktarılan sıradan bir kontrol fotoğrafı üzerinde eşleştirip ayarlamak çok daha rahattır. Böyle bir görüntü Hald CLUT tablosuyla birebir aynı renk motorundan geçer: referansla karşılaştırma modunu (**Reference View**, <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd> tuşu) açın, kontrol PNG/TIFF üzerindeki eğrileri ve tonları orijinal RAW ön ayarıyla tam eşleşene kadar ayarlayın ve ardından hazır ayarları (Windows’ta <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> veya macOS’ta <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>) referans Hald CLUT kartına kopyalayın.
