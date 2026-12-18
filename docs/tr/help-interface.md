# Arayüz ve Modüllere Genel Bakış

**Aura LUT Converter** penceresi, ana menüyü içeren üst çubuk ve tüm iş akışını kapsayan üç çalışma modülüne ayrılmıştır: Hald CLUT şablonu oluşturmadan toplu dönüştürmeye ve görsel kontrole kadar.

## 1. Ana Menü

* **Renk gamı (`sRGB` / `Display P3`)** — önizleme alanının renk profili seçicisi.
* **Kısayollar** — klavye kısayolları hızlı başvuru kartı.
* **Yardım** — adım adım kılavuzlar, fotoğraf düzenleyiciler için ipucu kartları, format referansı ve SSS.
* **Hakkında** — programın yetenekleri, tam özellik listesi ve sürüm bilgileri.
* **Dil** — arayüz ve dokümantasyon dil seçicisi.

## 2. Identity Hald CLUT Oluşturucu

Sol üst köşedeki modül, herhangi bir düzenleyiciden renk ayarlarını yakalamak için renk düzeltmesi içermeyen nötr bir referans tablosu (kayıpsız 16-bit PNG) oluşturur:

* **Level 4–16** — **16³** ile **256³** arası 3D ızgaraya eşdeğer kare bir Hald CLUT oluşturur.
* **OBS CLUT (64³)** — OBS Studio ve XSplit için döşeme yapısına sahip bir Hald CLUT oluşturur.

## 3. Toplu LUT Dönüştürücü

Tetrahedral enterpolasyon kullanarak dosyaları çözen, doğrulayan ve dönüştüren sol sütundaki ana çalışma modülü:

* **Giriş Hald filtresi** — dönüştürme öncesinde istenmeyen boyutlardaki raster Hald CLUT dosyalarını eler (`Otomatik`, desteklenen tüm boyutların dönüştürülmesine olanak tanır).
* **Çıkış LUT formatı** — dışa aktarma için LUT formatı. Aynı anda birden fazla seçenek belirlenebilir.
* **Çıkış ızgara boyutu** — hedef 3D küpün yoğunluğunu belirler (`Otomatik` kaynak boyutu korur, `.VLT` için **17³**, `OBS CLUT` için **64³** sabitlenir).
* **İçe aktarılan dosya kuyruğu** — sürükle-bırak, çoklu seçim ve kuyruktan dosya kaldırmayı destekler. Reddedilen dosyaları vurgular ve olası sorunlar konusunda uyarır.

## 4. LUT Önizleme

Kuyrukta seçilen LUT’u anında incelemek için sağ sütundaki etkileşimli modül:

* **Önizleme penceresi** — üç moda sahiptir: perdeli (varsayılan), LUT ile ve LUT olmadan.
* **LUT yoğunluğu (%0–%100)** — uygulanan LUT’un gücünü akıcı biçimde ayarlar. Etikete veya yüzde değerine çift tıklamak kaydırıcıyı %100 değerine sıfırlar.
* **Görünüm kontrolleri** — önizlemeyi açıp kapatma düğmesi ve mod seçici.
* **Test tabloları ve fotoğraflar** — yerleşik kalibrasyon tabloları ve yüklediğiniz fotoğraflar.

<br>

> [!NOTE]
> Nasıl çalıştıklarına dair ayrıntılı ipuçlarını görmek için arayüz öğelerinin yanındaki <span data-icon="info"></span> ve <span data-icon="help"></span> simgelerinin üzerine gelin.
