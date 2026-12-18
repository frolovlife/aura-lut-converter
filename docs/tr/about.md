<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter**, fotoğraflar, videolar ve sinema materyallerinin renk derecelendirmesinde (color grading) kullanılan renk arama tablolarıyla (LUT) çalışmak için geliştirilmiş bir uygulamadır. Fotoğrafçılar, kameramanlar, rötuş uzmanları, kurgucular, renk uzmanları, yayıncılar ve içerik üreticileri için tasarlanmıştır.

Bu bağımsız web uygulaması, kendi LUT’larınızı oluşturmak için Identity Hald CLUT referans kartları üretebilir ve tetrahedral 3D&nbsp;enterpolasyon kullanarak LUT dosyalarını bir formattan diğerine yüksek hassasiyetle toplu olarak dönüştürebilir. Yerleşik etkileşimli Önce / Sonra görüntüleyici, her proje için doğru LUT’u seçmenize yardımcı olur.

**Aura LUT Converter**, herhangi bir sunucuya dosya yüklemeden ve harici bağımlılıklar olmadan tamamen tarayıcınızda yerel olarak çalışır.

## Temel özellikler

* **Lightroom ve Photoshop ön ayarları&nbsp;— her video düzenleyicide.** Favori renk ön ayarlarınızı DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio ve kamera monitörleri için evrensel 3D&nbsp;LUT’lara dönüştürün.
* **Tam gizlilik ve anında hız.** Tüm dosyalar doğrudan tarayıcınızda işlenir. Kaynak dosyalar, ticari ön ayarlar ve test kareleri bilgisayarınızdan asla dışarı çıkmaz.
* **Kendi fotoğraflarınız ve test kartları üzerinde canlı Önce / Sonra incelemesi.** Kaydırıcı ile bir LUT’un davranışını gerçek zamanlı olarak değerlendirin: tanılama kartlarında veya kendi fotoğraflarınızda cilt tonlarını, geçiş yumuşaklığını ve gölge/parlak alan kırpılmasını kontrol edin.
* **Hatalı LUT’lara karşı akıllı koruma.** Dönüştürücü, bir LUT’a yanlışlıkla vinyet, film greni veya keskinleştirme dahil edildiyse ya da tablo boşsa (özdeşlik) sizi otomatik olarak uyarır.
* **Toplu dönüştürme.** Onlarca dosyayı aynı anda sürükleyin, birden fazla formata eşzamanlı dönüştürün ve düzenli bir ZIP arşivi indirin.
* **Tam klavye kontrolü.** Klavye kısayollarıyla yüklü LUT’lar arasında hızla gezinin, test kartları ile fotoğraflar arasında geçiş yapın, önizlemeyi açıp kapatın ve gereksiz dosyaları kuyruktan kaldırın.

## Tam özellik listesi

* **Referans kartı oluşturma (Identity Hald CLUT):**
  * **Level&nbsp;4–16** için kayıpsız 16-bit **Hald CLUT** PNG kartları.
  * OBS Studio ve XSplit için 16-bit **OBS CLUT** referans kartı (8×8 mozaik düzeni).
* **Format içe aktarma ve kod çözme:**
  * Raster **Hald CLUT** ve **OBS CLUT** kartları: **PNG** (8/16-bit, RGB/RGBA) ve **TIFF** (8/16-bit, RGB/RGBA, sıkıştırılmamış veya IBM ve Macintosh bayt sırasında **LZW** ve **ZIP/Deflate** ile sıkıştırılmış).
  * Metin tabanlı 3D&nbsp;LUT’lar: **.CUBE** (herhangi bir kübik ızgara boyutu ve özel sinyal/giriş aralığı), **.3DL** (8/10/12/16-bit derinlik otomatik algılama ve shaper tablosu desteği) ve **.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Metin tabanlı 1D&nbsp;LUT’lar: Eğrileri otomatik olarak tam bir 65³ 3D&nbsp;küpe genişleten **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**.
* **Kalite kontrolü ve tanılama:**
  * Başlıkların, bit derinliğinin, renk modelinin (CMYK ve gri tonlama reddi), kare en-boy oranının ve desteklenen çözünürlüklerin doğrulanması.
  * Boş (özdeşlik) tablolar, gürültü/gren, keskinleştirme/mikro kontrast ve uzamsal düzensizlikler (vinyet, gradyanlar, maskeler) için otomatik 3D&nbsp;küp analizi.
* **Toplu dönüştürme ve paketleme:**
  * Otomatik kopya filtreleme ile sürükle-bırak veya dosya seçici üzerinden çoklu yükleme.
  * Giriş Hald seviyesine göre filtreleme ve gereksiz dönüştürmelerin otomatik atlanması (bir dosyayı tam olarak aynı format ve ızgara boyutuna dönüştürme).
  * Maksimum renk doğruluğu için düğümlerin tetrahedral 3D&nbsp;enterpolasyonu (giriş ve çıkış ızgara boyutları farklı olduğunda).
  * Birden fazla çıkış formatı seçildiğinde otomatik olarak alt klasörlere ayrılmış tek bir ZIP arşivinde paketleme.
* **Dışa aktarma:**
  * **.CUBE**&nbsp;— 32-bit kayan nokta hassasiyetine sahip endüstri standardı.
  * **.3DL**&nbsp;— 10-bit shaper tablosuna (0–1023) sahip 12-bit format (0–4095).
  * **.VLT**&nbsp;— Panasonic VariCam ve Lumix kameralar için 12-bit format (sabit 17³ ızgara ve 8.3 dosya adı standardına otomatik normalizasyon).
  * **OBS CLUT**&nbsp;— kayıpsız 16-bit raster PNG (512×512&nbsp;px, 8×8 mozaik düzeninde 64³ ızgara).
* **Etkileşimli önizleme ve kontroller:**
  * Monitör desteğinin otomatik algılanmasıyla önizleme renk gamı seçimi (**sRGB**&nbsp;/ **Display P3**).
  * Gerçek zamanlı Önce / Sonra karşılaştırma kaydırıcısı ve anında mod değiştirme (Bölünmüş görünüm, Yalnızca LUT, Yalnızca orijinal).
  * Yerleşik açıklamalara sahip 8&nbsp;prosedürel tanılama test kartı ve kopya algılamalı en fazla 10&nbsp;özel fotoğraf desteği.
  * Anında geçişli tam arayüz ve yerleşik belge yerelleştirmesi.
  * Klavye navigasyonu: kuyruktaki LUT’lar arasında gezinme, öğeleri kaldırma, dönüştürmeyi başlatma, test kartları ile fotoğrafları değiştirme ve görüntüleme modlarını kontrol etme.

## Desteklenen ızgara boyutları

* **Giriş kartları ve tabloları:** **Hald CLUT Level&nbsp;4–16** (16³–256³), herhangi bir kübik boyutta metin tabanlı **3D&nbsp;LUT’lar** ve **1D&nbsp;LUT’lar** (otomatik olarak 65³’e genişletilen 256–4.096+ nokta).
* **Çıkış tabloları:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** ve **Kaynak ile aynı (1:1)**. Ayrıntılı teknik özellikler ve seçim önerileri için [LUT Formatları ve Izgara Boyutları Başvuru Kılavuzu](help-formats.md) sayfasına bakın.

## Sürüm Geçmişi

Tüm değişiklik günlüğünü [Sürüm Geçmişi](changelog.md) sayfasında okuyabilirsiniz.

## Yazar hakkında

**Aura LUT Converter**, Rus fotoğrafçı, rötuş uzmanı ve içerik üreticisi **Alexey Frolov** tarafından oluşturulmuştur. Proje, ticari yazılımlar arasında bile LUT tablolarını dönüştürmek ve kontrol etmek için aynı anda hafif, hızlı ve güvenilir bir aracın eksikliğinden doğmuştur.

Proje deposuna [GitHub](https://github.com/frolovlife/aura-lut-converter) üzerinden ulaşabilirsiniz.

> [!NOTE]
> Orijinal arayüz ve belgeler Rusça yazılmıştır. Diğer dillere çeviriler yapay zeka yardımıyla oluşturulmuştur. Bir yanlışlık fark ederseniz veya hata bildirmek isterseniz lütfen GitHub’da İngilizce veya Rusça olarak bir **Issue** ya da **Pull Request** açın.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
