# Görsel İnceleme ve LUT Seçimi

Yerleşik **Görsel Monitör** modülü, eklenen herhangi bir LUT’un çalışmasını dönüştürmeden önce gerçek zamanlı olarak — hem profesyonel kalibrasyon tablolarında hem de kendi fotoğraflarınızda — değerlendirmenize olanak tanır.

## Kalibrasyon Tabloları ve Kendi Fotoğraflarınız

* **9 yerleşik kalibrasyon tablosu.** Pozlama, kontrast, beyaz dengesi, cilt tonları, geçiş yumuşaklığı ve renk gamlarının hızlı tanısı için sağ paneldeki galeriden özel tablolar seçin. Tam olarak neye bakmanız gerektiğine dair ipucunu görmek için küçük resmin yanındaki <span data-icon="tipInfo"></span> simgesinin üzerine gelin.
* **Kendi fotoğraflarınızı ekleme.** Sağ panelin **«Fotoğraflarım»** alt bölümündeki **«+ Fotoğraf»** düğmesine tıklayın veya en fazla **15 görüntüyü** doğrudan galeriye sürükleyip bırakın. Fotoğraflarınız internete gönderilmez ve **GPU (WebGL2)** üzerinde gerçek zamanlı olarak işlenir. İsterseniz [ayarlar](help-settings.md) bölümünden oturumlar arasında kaydedebilirsiniz. **4K (3840 px)** üzerindeki fotoğraflar yüklenirken bu sınıra küçültülür.
* **Önizleme renk gamı seçimi.** Ayarlarda **sRGB** ve **Display P3** arasında geçiş yapabilirsiniz (monitörünüz ve tarayıcınız geniş renk gamını destekliyorsa). Her iki renk gamıyla çalışmanın ayrıntılarını [program ayarları](help-settings.md) sayfasında okuyabilirsiniz.

## Karşılaştırma Modları

* **Görünümü açma ve mod seçimi.** Varsayılan olarak görsel monitör kapalıdır — görüntüleme alanının sol altındaki anahtarla açın ve üç moddan birini seçin: **«Perde»** (sürüklenebilir perdeli bölünmüş görünüm), **«LUT»** (tüm görüntüleme alanında LUT) veya **«Orijinal»** (tüm görüntüleme alanında kaynak görüntü).
* **LUT Yoğunluğu (0–100%).** Görüntüleme penceresinin altındaki kaydırıcı LUT’un etki gücünü kademesiz olarak ayarlar. Etikete veya yüzde değerine çift tıklamak gücü %100’e sıfırlar.
* **Hızlı karşılaştırma anlık görüntüsü.** Geçerli karşılaştırma karesini **JPG** veya **PNG** olarak kaydetmek için görüntüleme penceresinin altındaki **«Anlık görüntüyü kaydet»** düğmesine tıklayın.
* **Klavye kısayolları.** LUT’ları hızla taramak, tablolar ve fotoğraflar arasında geçiş yapmak, görünüm modlarını değiştirmek ve anlık görüntü kaydetmek için tuş kombinasyonları mevcuttur. Tam kılavuza ana menüdeki **Klavye Kısayolları** öğesinden ulaşabilirsiniz.

> [!TIP]
> **Düşük donanımlı bilgisayarlarda kaynak tasarrufu:** daha yavaş bir bilgisayarda çalışıyorsanız veya her bir dosyaya bakmaya gerek duymadan büyük bir dosya kuyruğunu gözden geçirip sıralıyorsanız görünümü kapatın ve yalnızca listedeki belirli bir LUT’un çalışmasını görmek istediğinizde açın. Bu, 4K fotoğrafların sık yeniden çizilmesinden ve diskten büyük tabloların (**Hald CLUT Level 12/16**, **.CUBE 256³**) yüklenmesinden kaynaklanan yükü ortadan kaldırır; bu tablolar açılırken önizleme penceresi 1–2 saniye boyunca ortada bir bekleme göstergesiyle hafifçe kararır.