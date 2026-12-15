# Sıfırdan kendi LUT’unuzu oluşturma

**Aura LUT Converter** ile bir fotoğraf düzenleyicideki veya grafik programındaki renk derecelendirmesini evrensel bir 3D&nbsp;LUT dosyasına dönüştürebilirsiniz&nbsp;— programın kendisi LUT dışa aktarmayı desteklemese bile. Düzenleyicinin sRGB renk alanında kayıpsız 16-bit görüntüleri desteklemesi yeterlidir (örneğin Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP vb.).

## Nasıl çalışır

**Hald CLUT** prensibi basittir: program, milyonlarca renk tonu içeren kare bir referans görüntüsü üretir. Düzenleyicide bunun üzerine kendi renk derecelendirmenizi uygularsınız ve **Aura LUT Converter** her rengin nasıl değiştiğini okuyarak bu dönüşümü bir 3D&nbsp;LUT dosyasına kaydeder.

## Adım adım talimatlar

1. **Referans Hald CLUT kartı oluşturun.**
   **Identity Hald CLUT Oluşturucu** modülünde istediğiniz doğruluk seviyesini seçin ve **«PNG Oluştur ve Kaydet»** düğmesine tıklayın:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— çoğu fotoğraf ve video görevi için en uygun standart.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— yumuşak gradyanlar ve sinema materyalleri (Log) için artırılmış hassasiyet.
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— OBS Studio veya XSplit için LUT oluşturuyorsanız özel mozaik referans kartı.
2. **Referans kartına renk derecelendirmenizi uygulayın.**
   İndirilen PNG dosyasını düzenleyicinizde açın ve istediğiniz renk ve kontrast ayarlarını uygulayın.
   * Yalnızca global araçları kullanın (eğriler, renk dengesi, HSL, doygunluk, kalibrasyon).
   * Vinyet, film greni, keskinleştirme, gürültü azaltma ve yerel maskeleri mutlaka kapatın.
   * Programlara göre ayrıntılı kılavuzlar: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) ve [Affinity&nbsp;Photo](help-affinity.md).
3. **İşlenmiş dosyayı kayıpsız olarak kaydedin.**
   Görüntüyü çözünürlüğü değiştirmeden **sRGB** renk alanında kesinlikle **PNG (16-bit)** veya **TIFF (16-bit, sıkıştırılmamış veya LZW&nbsp;/ ZIP)** olarak dışa aktarın.
4. **Dosyayı istediğiniz LUT formatına dönüştürün.**
   Kaydedilen PNG/TIFF dosyasını **Toplu Dönüştürücü** içine sürükleyin, çıkış formatını (örneğin **.CUBE**) ve ızgara boyutunu (çoğu program ve kamera için **33×33×33**) seçin ve **«Dönüştür ve Kaydet»** düğmesine tıklayın.

> [!TIP]
> İşlenmiş Hald CLUT kartını dönüştürücü kuyruğuna yükledikten hemen sonra listede üzerine tıklayarak kaydetmeden önce sonucu **LUT Önizleme** modülünde test kartları veya kendi fotoğraflarınız üzerinde kontrol edin.
