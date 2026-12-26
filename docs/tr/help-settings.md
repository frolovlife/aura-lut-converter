# Program Ayarları

**Ayarlar** menüsündeki tüm bölümler, önizleme renk alanını (**sRGB** / **Display P3**) seçme kuralları ve LUT dönüştürme sırasındaki gelişmiş ton aralığı işleme parametreleri için ayrıntılı kılavuz.

## 1. Parametreleri kaydetme

Bu bölüm, **Aura LUT Converter**’ın oturumlar arasında tarayıcınızın yerel depolama alanında hangi ayarları ve çalışma verilerini hatırlayacağını yönetir:

* **Izgara boyutu (oluşturucuda)** — referans oluşturucuda seçilen **Hald CLUT** düzeyini (Level 4–16 veya OBS CLUT) hatırlar.
* **Çıkış LUT formatı** — işaretlediğiniz dışa aktarma formatlarını (**.CUBE**, **.3DL**, **.XMP** vb.) kaydeder.
* **Çıkış ızgara boyutu** — hedef küp için seçilen yoğunluğu (17³–65³ veya «1:1») hatırlar.
* **Görünüm durumu** — görsel monitörün açık veya kapalı olduğunu ve seçilen görüntüleme modunu («Bölünmüş görünüm», «Yalnızca LUT» veya «Orijinal») hatırlar.
* **Yüklenen fotoğraflar** — eklediğiniz özel fotoğrafları (en fazla 15 kare) tarayıcı veritabanına kaydeder; böylece programı her açtığınızda yeniden yüklemeniz gerekmez.
* **Etkin tablolar ve fotoğraflar** — kalibrasyon tabloları ve özel fotoğraflar galerisindeki tüm tekil ve genel anahtarların durumunu kaydeder.
* **Geçerli test tablosu veya fotoğraf** — sekme kapatılırken görsel monitörde açık olan belirli tabloyu veya fotoğrafı hatırlar.

> [!NOTE]
> Kaydedilen tüm ayarlar ve fotoğraflar yalnızca tarayıcınızda yerel olarak saklanır ve asla ağa gönderilmez. Gizli modda (özel pencerede), pencere kapatılır kapatılmaz tarayıcı bu verileri temizler.

## 2. Seçenekler

Arayüz görünümü, görsel monitör renk üretimi ve karşılaştırma anlık görüntülerinin kaydedilmesine yönelik genel ayarlar:

* **Hald CLUT oluşturucuyu göster** — sol paneldeki referans oluşturucu modülünü gösterir veya gizler. Yalnızca hazır LUT’larla çalışıyorsanız ve dosya kuyruğu için daha fazla yer açmak istiyorsanız kapatmanız kullanışlıdır.
* **sRGB yerine Display P3** — görsel monitörün renk gamını standart **sRGB**’den genişletilmiş **Display P3**’e geçirir (bu seçenek yalnızca ekranınız ve tarayıcınız geniş P3 renk gamını destekliyorsa etkindir).
* **JPG yerine PNG anlık görüntü** — birincil anlık görüntü kaydetme formatını belirler (görsel monitörün altındaki düğme ve <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> tuşları için). Varsayılan olarak anlık görüntüler hafif **JPG** formatında kaydedilir. Seçenek etkinleştirildiğinde kayıpsız **PNG** birincil format olur; <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> bileşimi ise her zaman alternatif formatta kaydeder.
* **JPG kalitesi** — karşılaştırma anlık görüntülerini **JPG** formatında kaydederken uygulanan sıkıştırma derecesi (varsayılan: 92 — kalite ile dosya boyutu arasında en uygun denge).

### sRGB veya Display P3: Gereksiz yere Display P3 neden açılmamalıdır

İlk bakışta monitör desteklediği sürece **Display P3** modunun her zaman daha iyi olduğu düşünülebilir. Uygulamada durum böyle değildir — çoğu çalışma senaryosunda standart **sRGB**’yi bırakmak daha doğrudur:

1. **LUT’ların büyük çoğunluğu Rec.709 / sRGB için oluşturulur.** Video, canlı yayın, sosyal medya ve web yayınları için klasik yaratıcı LUT’lar **sRGB** (ve ona çok yakın olan **Rec.709**) renk gamına göre tasarlanmıştır. Koordinatlarını zorla daha geniş olan **Display P3** üçgenine yayarsanız doygun kırmızı, yeşil ve turuncu tonlar yapay biçimde aşırı doygun ve neon görünür — sıradan ekranlardaki izleyiciler sizin gördüğünüzden bambaşka bir görüntü görür.
2. **Yerleşik kalibrasyon tabloları ve çoğu fotoğraf sRGB profiline sahiptir.** Sıradan bir sRGB görüntüyü **Display P3** modunda görüntülerseniz ekrandaki renklerin doygunluğu görsel olarak «şişer» ve incelenen LUT’un gerçek etkisini göremezsiniz.
3. **Display P3 ne zaman gerçekten gereklidir:** bu modu yalnızca geniş gamlı bir iş akışı için (örneğin Apple cihazları veya sinema gösterimi için **Display P3** / **DCI-P3** kurgusunda) bilinçli olarak LUT test ederken ve uygun geniş gamlı test görüntüleri kullanırken etkinleştirin.

## 3. Gelişmiş ayarlar

Bu bloktaki parametreler karmaşık logaritmik (Log), HDR veya standart dışı dönüşüm tablolarıyla çalışan deneyimli kullanıcılara yöneliktir. Varsayılan olarak her üç anahtar da kapalıdır — çoğu görev için en uygun ve en öngörülebilir mod budur.

### Genişletilmiş aralığı koru

Standart 3D LUT’ların çoğu 0.0 (tam siyah) ile 1.0 (tepe beyaz) arasındaki normalleştirilmiş sinyal aralığında çalışır. Ancak **.CUBE** ve **.CSP** formatlarındaki bazı tablolar 0.0–1.0 sınırlarının dışına çıkan genişletilmiş giriş ve çıkış aralığı (DOMAIN_MIN / DOMAIN_MAX) kullanır (örneğin Log veya HDR materyalle çalışırken gölgelerde ve parlak alanlarda pay bırakmak için -0.1 ile 1.5 arası).

* **Kapalıyken (varsayılan):** çıkış LUT’u standart 0.0–1.0 aralığına getirilir; bu da tüm video düzenleyiciler, kameralar, kamera üstü monitörler ve özel sinyal sınırlarını desteklemeyen formatlarla (**.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** ve **OBS CLUT** gibi) tam uyumluluk sağlar.
* **Açıkken:** kayan noktalı formatlara (**.CUBE** ve **.CSP**) dışa aktarırken dönüştürücü, parlak alan ve gölge payını kırpmadan özgün genişletilmiş DOMAIN_MIN / DOMAIN_MAX sınırlarını ve 0.0–1.0 dışındaki değerleri korur.

> [!WARNING]
> Genişletilmiş aralığı korumayı yalnızca kurgu programınızın veya iş akışınızın DOMAIN_MIN / DOMAIN_MAX başlığını ve negatif / aşırı parlak değerleri doğru okuduğundan kesinlikle eminseniz etkinleştirin. Bazı programlar ve oynatıcılar standart dışı alan başlığını yok sayar veya kontrast ve renk kaymasına yol açar.

### Aralık sınırlarında yumuşak diz

Kaynak LUT standart 0.0–1.0 aralığını aşan değerler içeriyorsa ancak onu standart aralığa dönüştürüyorsanız (**Genişletilmiş aralığı koru** kapalıyken veya hedef format yalnızca 0.0–1.0 desteklediğinde), 0.0–1.0 içine sığmayan tepelere ne yapılmalıdır?

* **Kapalıyken (sert kırpma / Hard Clip, varsayılan):** 0.0 altındaki ve 1.0 üstündeki tüm değerler aralık sınırlarında kesin olarak kesilir. 0.0–1.0 çalışma aralığının kendi içinde eğri matematiği %100 dokunulmadan kalır.
* **Açıkken (yumuşak diz / Soft Knee):** alt ve üst aralık sınırlarının yakınında yumuşak bir sıkıştırma yuvarlatması (roll-off) uygulanır; bu da derin gölgelerde ve parlak alanlarda ani kesilme ve sert basamaklar olmadan taşan tepeleri 0.0–1.0 içine yumuşakça yerleştirir.

> [!TIP]
> Çok parlak yansımalara sahip sanatsal bir Log-to-Rec.709 LUT’unu kamera için sıradan bir **.CUBE** veya **.VLT** dosyasına dönüştürürken parlak alanlarda keskin bir kırpma «basamağı» fark ederseniz **Aralık sınırlarında yumuşak diz** seçeneğini açmayı deneyin. Teknik ve ölçüm LUT’larında aralık kenarlarındaki doğrusallığa dokunmamak için bu anahtarı kapalı tutun.

### .CSP içinden 1D Pre-LUT’u hariç tut

CineSpace (**.CSP**) formatı tek bir dosya içinde yalnızca 3D küpün kendisini değil, sinyal 3D tabloya girmeden *önce* uygulanan ön tek boyutlu eğrileri (1D Pre-LUT) de saklayabilir (çoğunlukla Log’dan doğrusal veya gama kodlamalı görünüme geçiş için kullanılır).

* **Kapalıyken (varsayılan):** **.CSP** içe aktarılırken dönüştürücü ön 1D eğrileri hesaba katar ve sonuçtaki LUT’un CineSpace ile birebir aynı görüntüyü vermesi için bunları ana 3D küple birlikte özenle pişirir.
* **Açıkken:** **.CSP** içe aktarılırken ön 1D eğriler yok sayılır ve dosyadan yalnızca saf 3D küp çıkarılır. Bu, **.CSP** içindeki giriş 1D Pre-LUT’unun düzenleyicinizde zaten ayrı bir düğüm veya Color Management ayarıyla yaptığınız bir renk alanı dönüşümünü (örneğin Log-to-Lin) gerçekleştirdiği durumlarda kullanışlıdır.

## 4. Hata ayıklama

Ayrıştırıcıların çalışmasını ve dosya derlemesini tanılamak için Ayarlar menüsünün sağ sütunundaki servis bölümü:

* **İçe aktarma ayrıştırıcılarını günlüğe kaydet** — yüklenen dosyaların üstbilgi tanıma, ızgara, bit derinliği ve kalite kontrolüne ilişkin ayrıntılı teknik bilgileri dahili günlüğe kaydeder.
* **Dışa aktarma ve derlemeyi günlüğe kaydet** — enterpolasyon, aralık dönüşümü, dosya paketleme ve son arşivin oluşturulma aşamalarını kaydeder.
* **Günlüğü kaydet (.log)** — biriken metin hata ayıklama günlüğünü diske indirir. Nadir bir dosyanın olağandışı davranışının nedenini araştırırken veya GitHub üzerinde program için hata bildirimi (Issue) oluştururken kullanışlıdır.
