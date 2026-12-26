# Hızlı Başlangıç ve Arayüze Genel Bakış

## Hızlı Başlangıç

Ekstra ayarlarla uğraşmadan yalnızca bir veya birkaç LUT dosyasını dönüştürmeniz gerekiyorsa:

1. **Dosyaları ekleyin** — istediğiniz LUT dosyalarını (veya tüm klasörü / ZIP arşivini) doğrudan sol paneldeki içe aktarma alanına sürükleyip bırakın ya da dosyaları manuel seçmek için alana tıklayın.
2. **Çıkış formatını seçin** — listeden istediğiniz formatı işaretleyin (örneğin **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** veya **OBS CLUT**).
3. **«Dönüştür» düğmesine tıklayın** — program LUT’ları hatalara karşı denetler, seçilen ızgaraya göre hesaplamayı yapar ve hazır dosyayı veya yapılandırılmış ZIP arşivini kaydetmenizi önerir.

Sıfırdan kendi LUT dosyanızı oluşturmak, dönüştürme parametrelerini ince ayarlamak veya kalibrasyon tabloları ve kendi fotoğraflarınız üzerinde en iyi LUT’ları görsel olarak seçmek istiyorsanız aşağıda programın tüm modüllerine ilişkin kısa bir genel bakış yer almaktadır.

---

## Program Modüllerine Genel Bakış

**Aura LUT Converter** penceresi, ana menüyü içeren üst çubuk ve renk iş akışının tamamını kapsayan dört çalışma modülüne sahip üç panele ayrılmıştır.

### 1. Ana Menü

* **Klavye Kısayolları** — işletim sisteminiz için tuş kombinasyonlarının tam kılavuzu.
* **Ayarlar** — önizleme renk gamı seçimi (**sRGB** / **Display P3**), modül görünürlüğü yönetimi, kuyruk ve bildirim davranışı, ekran görüntüsü formatı ve kalitesi, oturumlar arasında ayarların ve yüklenen fotoğrafların saklanması ve LUT tanılama parametreleri.
* **Yardım** — adım adım kılavuzlar, fotoğraf düzenleyici ipuçları, teknik özellikler ve sık sorulan sorular ile yanıtları.
* **Hakkında** — özelliklerin kısa özeti, sürüm geçmişi ve geliştirici bilgileri.
* **Dil** — arayüz ve belgelerin dilini anında değiştirme (20 dil).

### 2. Identity Hald CLUT Oluşturucu

Sol panelin üst kısmındaki bu modül ([ayarlardan](help-settings.md) kapatılabilir), herhangi bir düzenleyiciden renk ayarını yakalamak için renk derecelendirmesi içermeyen nötr bir referans tablosu (kayıpsız 16 bit **PNG**) oluşturur:

* **Level 4–16** — **16³** ile **256³** arası 3D ızgaraya eşdeğer kare **Hald CLUT** üretir.
* **OBS CLUT (64³)** — OBS Studio ve XSplit için karo yapılı (8×8 karo, 512×512 px) **Hald CLUT** oluşturur.

### 3. Dönüştürücü

Dosyaların kodunu çözmek, doğrulamak ve tetrahedral 3D enterpolasyonla yeniden örneklemek için sol paneldeki ana çalışma modülü:

* **İçe Aktarma Alanı ve Dosya Kuyruğu** — tek tek dosyaları, tüm klasörleri ve ZIP arşivlerini Drag & Drop veya dosya gezgini aracılığıyla kabul eder ve yinelenenleri otomatik olarak ayıklar. Toplu seçim, tersine çevirme, sıralama ve temizleme araçları içerir; her LUT’u denetler ve boş (identity) dosyalar, gürültü, keskinleştirme, eğri kopuklukları veya vinyet konusunda uyarır.
* **Çıkış LUT Formatı** — dışa aktarma formatı. Aynı anda birden fazla format seçebilirsiniz — program sonuçları tek bir ZIP arşivi içindeki alt klasörlere düzenler.
* **Çıkış ızgara boyutu** — son 3D küpün yoğunluğunu belirler («1:1» kaynak yoğunluğunu korur, **.VLT** için **17³**, **OBS CLUT** için ise **64³** sabitlenir).

### 4. Görsel Monitör

Kuyrukta seçilen LUT’un anında görsel kontrolü için orta paneldeki etkileşimli modül:

* **Görüntüleme penceresi** — varsayılan olarak görünüm kapalıdır; açıldıktan sonra üç modda çalışır: **«Perde»** (perdeli bölünmüş görünüm), **«LUT»** ve **«Orijinal»**.
* **Görünüm Kontrolleri** — görünümü açma ve kapatma ile görüntüleme modları arasında geçiş düğmesi.
* **LUT Yoğunluğu (0–100%)** — LUT uygulama gücünü kademesiz olarak ayarlar. Etikete veya yüzde değerine çift tıklamak kaydırıcıyı %100’e sıfırlar.
* **Galeri Gezinmesi ve Anlık Görüntü** — galerideki kalibrasyon tabloları ve fotoğraflar arasında geçiş yapmak için «Geri» ve «İleri» düğmeleri ile karşılaştırma anlık görüntüsünü hızla kaydetme düğmesi.

### 5. Kalibrasyon Tabloları ve Fotoğraf Galerisi

LUT’un etkisinin test edildiği görüntüyü seçmek için sağ paneldeki modül:

* **Kalibrasyon Tabloları** — cilt tonlarını, geçiş yumuşaklığını, parlak alan ve gölge kırpılmasını değerlendirmek için her tabloya özel ayrıntılı açıklamalara sahip 9 yerleşik kalibrasyon tablosu.
* **Özel Fotoğraflar** — LUT’ları gerçek karelerde test etmek ve gerekirse oturumlar arasında saklamak için en fazla 15 kendi fotoğrafınızı yükleme imkânı.

Galerideki her küçük resmin, sıralı görüntülemeye katılımını kontrol eden kendi anahtarı vardır. Anahtar açık olduğunda tablo veya fotoğraf, klavyedeki <kbd>←</kbd> / <kbd>→</kbd> ok tuşları ve görüntüleme penceresinin altındaki «Geri» / «İleri» düğmeleriyle gezinmeye dahil edilir.

Gereksiz küçük resimleri kapatırsanız galeriden silinmezler ancak gezinme sırasında atlanırlar — böylece uygun iki veya üç kare ya da tablodan oluşan kısa bir çalışma seti oluşturabilir ve yalnızca bunlar arasında hızla geçiş yapabilirsiniz.

Ayrıca «Tablolar» ve «Fotoğraflarım» alt bölümlerinin başlıklarında, tek tıklamayla tüm tabloları veya yüklenen tüm fotoğrafları kapatmanıza (komşu alt bölümde en az bir etkin öğe kalması koşuluyla) ve toplu kapatmadan önce açık olan tüm tablo veya fotoğrafları tek seferde yeniden açmanıza olanak tanıyan genel anahtarlar bulunur.
<br>

> [!NOTE]
> Nasıl çalıştıklarına dair ayrıntılı ipuçlarını görmek için arayüz öğelerinin yanındaki <span data-icon="tipInfo"></span> ve <span data-icon="tipHelp"></span> simgelerinin üzerine gelin.
