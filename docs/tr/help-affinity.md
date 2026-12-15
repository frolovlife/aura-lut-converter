# Affinity Photo ayar katmanlarından LUT oluşturma

**Affinity Photo** kullanışlı bir ayar katmanları (*Adjustment Layers*) seti sunar, ancak düzeltme yığınının **.CUBE** veya **.3DL** formatına yerel dışa aktarımı yoktur (*Infer LUT* işlevi yalnızca iki fotoğraftan renk tahmini yapar ve ızgara üzerinde kontrol sağlamaz). **Hald CLUT** ile Affinity Photo’daki herhangi bir renk derecelendirmesini kalite kaybı olmadan tam teşekküllü bir 3D&nbsp;LUT dosyasına kaydedebilirsiniz.

## 1. Mükemmel şekilde aktarılır (çekinmeden kullanın)

Rengi ve parlaklığı piksel piksel değiştiren tüm ayar katmanları (**Adjustment Layers**) ve dolgu katmanları Hald CLUT’a bozulma olmadan kaydedilir:
* **Curves (Eğriler) ve Levels (Düzeyler)**&nbsp;— genel parlaklık eğrisi (*Master*) ve kanal bazlı ayarlar (*Red*, *Green*, *Blue*).
* **Selective Color (Seçmeli Renk)**&nbsp;— belirli renk aralıklarının ve nötr tonların hassas ince ayarı.
* **Color Balance (Renk Dengesi)**&nbsp;— gölgeler, orta tonlar ve açık tonlar için ayrı dengeleme.
* **HSL (Ton&nbsp;/ Doygunluk&nbsp;/ Parlaklık) ve Vibrance (Canlılık)**&nbsp;— global ve bölgesel doygunluk düzeltmesi.
* **Channel Mixer (Kanal Karıştırıcı) ve Black&nbsp;&amp;&nbsp;White (Siyah-Beyaz)**&nbsp;— kanallar arası çalışma ve monokrom.
* **Gradient Map (Gradyan Eşleme), Photo Filter (Fotoğraf Filtresi), Recolour ve LUT**&nbsp;— birden fazla hazır LUT’un tek bir LUT’ta birleştirilmesi dahil.
* **Fill Layer (Dolgu Katmanları) ve karıştırma modları**&nbsp;— herhangi bir opaklıkta (*Opacity*) *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* modlarındaki tonlama katmanları.

## 2. Dışa aktarmadan önce kapatılması gerekenler

Diğer düzenleyicilerde olduğu gibi piksel koordinatlarına bağlı uzamsal efektler ve maskeler tabloda bozulmalara yol açar:
* **Katman maskeleri (Masks)**&nbsp;— ayar katmanlarına gömülü maskeler ve ayrı maske katmanları (bunları silin veya *Layers* panelinde görünürlük işaretini kaldırın).
* **Canlı filtreler (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (tamamen kapatın veya silin).
* **Katman efektleri (Layer Effects / FX)**&nbsp;— parlamalar, gradyan kaplamaları (*Gradient Overlay*) ve konturlar.

## Hald CLUT ile adım adım LUT oluşturma algoritması

1. **Aura LUT Converter** içinde bir referans kartı oluşturun (**Identity Hald CLUT**&nbsp;— ideal olarak **Level&nbsp;8&nbsp;— 512×512&nbsp;px** veya **OBS CLUT**).
2. İndirilen PNG dosyasını **Affinity Photo** içinde açın ve **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile** üzerinden belge renk derinliğini ve profilini kontrol edin:
   * **Color Format:** **RGB/16** (kanal başına 16&nbsp;bit).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Çalışma belgenizdeki ayar katmanları grubunu Hald CLUT katmanının üzerine kopyalayın (veya *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* ve *Post-Crop Vignette* ayarlarını kapattıktan sonra **Develop Persona** modülünde ayarlamaları uygulayın).
4. Tüm maskelerin ve canlı filtrelerin kapalı olduğundan ve tuval boyutunun değişmediğinden (512×512&nbsp;px) emin olun.
5. Dışa aktarma penceresini (**File&nbsp;→ Export**) açın ve parametreleri ayarlayın:
   * **Format:** **PNG** veya **TIFF**.
   * **Pixel Format:** **Use document format** veya açıkça **RGB 16-bit** (16&nbsp;bit).
   * **Size:** ölçeklendirme yapmadan orijinal boyutu (512×512&nbsp;px) koruyun.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Kaydedilen dosyayı **Aura LUT Converter** içindeki **«Toplu Dönüştürücü»** modülüne yükleyin ve **.CUBE** (önerilen ızgara **33×33×33**) veya ihtiyacınız olan formata dönüştürün.

> [!TIP]
> **Affinity Photo** içinde gelecekteki bir LUT için sıfırdan renk derecelendirmesi oluşturuyorsanız, belgeye iki alt katman (bir test fotoğrafı ve **Hald CLUT** tablosu) yerleştirmek ve bunların üzerine ortak bir ayar katmanları grubu eklemek çok pratiktir. Fotoğrafa bakarak rengi ayarlayın ve dışa aktarmadan önce yalnızca işlenmiş **Hald CLUT** kalacak şekilde fotoğraf katmanını gizleyin.
