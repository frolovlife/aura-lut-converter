# LUT Formatları ve Izgara Boyutları Başvuru Kılavuzu

Farklı programlar, kameralar ve yayın motorları farklı renk tablosu formatları ve farklı ızgara yoğunlukları kullanır. Göreviniz için hangi formatı ve boyutu seçmeniz gerektiğine dair kısa bir özet aşağıdadır.

## Dosya formatları

| Format | Tür | Kullanım yeri | Özellikler |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Metin (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi ve diğerleri. | Evrensel kayan noktalı endüstri standardı. Her türlü ızgara boyutunu destekler. |
| **.3DL** | Metin (3D) | Autodesk Flame / Lustre, Nuke ve Photoshop’un eski sürümleri, profesyonel LUT kutuları | Tam sayı değerler kullanır (genellikle 10 veya 12-bit). |
| **.VLT** | Metin (1D&nbsp;/&nbsp;3D) | Panasonic VariCam kameralar ve Lumix serisi (S1H, S5, S5II, GH5, GH6 vb.) | Sabit **17×17×17** ızgara ve en fazla **8&nbsp;karakterli** dosya adları (dönüştürücü adı otomatik olarak uyarlar). |
| **Hald CLUT** | Raster (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, fotoğraf düzenleyicilerden ön ayar aktarımı | Kare bir görüntüye açılmış renk küpü (Level&nbsp;4–16). |
| **OBS CLUT** | Raster (PNG) | OBS Studio, XSplit Broadcaster | **512×512&nbsp;px** boyutunda mozaik **64³** tablo (8×8 karo). Video belleğine anında yüklenir. |

## Çıkış ızgara boyutu nasıl seçilir (küp yoğunluğu)

Izgara boyutu, 3D&nbsp;LUT tablosunun üç eksenin (Red, Green, Blue) her biri boyunca kaç kontrol noktası sakladığını belirler. Ne kadar çok nokta olursa geçişler o kadar hassas ve yumuşak olur&nbsp;— ancak dosya boyutu ve renk yeniden hesaplama sırasındaki sistem yükü artar.

| Izgara | Kontrol noktaları | Amaç ve uyumluluk |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Kameralar ve kamera monitörleri için hafif ve hızlı seçenek (**.VLT** için tek boyut). Düşük nokta sayısı nedeniyle renk doğruluğu daha düşüktür. |
| **25×25×25** | 15&nbsp;625 | En yüksek renk doğruluğunun kritik olmadığı durumlarda işlem hızı ile ton geçişi yumuşaklığı arasında kompakt bir denge. |
| **32×32×32** | 32&nbsp;768 | Adobe programları için yerel çift ızgara boyutu (ancak diğer boyutları da sorunsuz destekler). Donanımsal olarak çok hızlı hesaplanır. |
| **33×33×33** | 35&nbsp;937 | DaVinci Resolve, Final Cut Pro, modern kameralar ve monitörler için **endüstri standardı**. Görünür renk hataları olmadan yüksek hassasiyet ve hızlı işleme sunar. |
| **64×64×64** | 262&nbsp;144 | Gerçek zamanlı donanım işlemesi için çift ızgaralı yüksek hassasiyet (**Hald CLUT Level&nbsp;8** ve **OBS CLUT** için tipiktir). |
| **65×65×65** | 274&nbsp;625 | Sinema prodüksiyonları (DaVinci Resolve, Autodesk Flame, Baselight) ve master LUT arşivleme için maksimum hassasiyet. Yüksek yoğunluk ve tek kenarlar nedeniyle gerçek zamanlı kullanım için daha az uygundur. |
| **Kaynak ile aynı (1:1)** | Kaynak dosyadaki gibi | Izgarayı yeniden hesaplamadan orijinal küp yoğunluğunu korur (**.CUBE** ve **.3DL** arasındaki karşılıklı dönüştürmelerde kullanışlıdır). |

> [!NOTE]
> **Çift mi tek mi ızgara?** Programlarda ve donanım cihazlarında çift kenarlı 3D&nbsp;LUT tabloları (**32³**, **64³**), boyut ikinin kuvveti olduğu için tek kenarlı muadillerine göre donanımsal olarak biraz daha hızlı işlenir. Ancak tek kenarlı tablolar (**17³**, **33³**, **65³**) nötr gri (%50) için tam bir kontrol noktasına sahip olduklarından renkleri daha doğru dönüştürür.
>
> Bu nedenle fotoğraf, video ve sinema materyalleri için tek tablolar daha uygunken, canlı yayınlar için çift tablolar idealdir.

---

> [!TIP]
> **Düzenleyiciden dışa aktarmak için hangi Hald CLUT seviyesi seçilmeli?** **33³** çıkış ızgarası için **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** fazlasıyla yeterlidir. **65³** master LUT hazırlıyorsanız **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** veya **Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)** kullanın.
