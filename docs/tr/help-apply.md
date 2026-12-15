# LUT’lar farklı programlarda nasıl uygulanır

Aşağıda en popüler video düzenleyicilerde, fotoğraf düzenleyicilerde, yayın yazılımlarında ve mobil uygulamalarda hazır LUT’ların nasıl yükleneceğine dair kısa talimatlar yer almaktadır.

<details>
<summary>Adobe Premiere Pro</summary>

1. **Color** (Renk) çalışma alanını veya **Lumetri Color** panelini açın.
2. Temel teknik düzeltme için (örneğin Log’dan Rec.709’a dönüşüm) **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** sekmesini açın ve **.CUBE** dosyasını seçin.
3. Yaratıcı renk derecelendirmesi için **Creative&nbsp;→ Look&nbsp;→ Browse...** sekmesini açın, **.CUBE** dosyasını seçin ve gerekirse **Intensity** kaydırıcısıyla yoğunluğu ayarlayın.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Proje ayarlarını (**File&nbsp;→ Project Settings** veya sağ alttaki dişli çark simgesi) açın ve **Color Management** bölümüne gidin.
2. **Lookup Tables** bloğunda **Open LUT Folder** düğmesine tıklayın, **.CUBE** veya **.3DL** dosyalarınızı açılan klasöre kopyalayın, ardından **Update Lists** ve **Save** düğmelerine tıklayın.
3. **Color** sayfasına geçin, istediğiniz düğüme (node) sağ tıklayın, **LUT** seçeneğini belirleyin ve eklediğiniz dosyayı seçin (veya LUT’u sol üstteki **LUTs** panelinden doğrudan düğümün üzerine sürükleyin).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. **Adjustments** (Ayarlamalar) panelini açın ve bir **Color Lookup** (Renk Arama) ayar katmanı oluşturun.
2. **Properties** (Özellikler) panelinde **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...** açılır listesine tıklayın.
3. **.CUBE** veya **.3DL** dosyasını seçin. Efektin yoğunluğu katman opaklığı (*Opacity*) üzerinden hassas biçimde ayarlanabilir.
</details>

<details>
<summary>Affinity Photo</summary>

1. **Layers** (Katmanlar) panelinin alt kısmında ayar katmanları simgesine (**Adjustments**) tıklayın ve **LUT** seçeneğini belirleyin.
2. Açılan pencerede **Load LUT...** düğmesine tıklayın ve **.CUBE** veya **.3DL** dosyasını seçin.
3. Gerekirse katman opaklığını (*Opacity*) veya karıştırma modunu ayarlayın.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Efekt tarayıcısını (**Effects**, kısayol <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) açın ve **Color** kategorisinde **Custom LUT** efektini bulun.
2. **Custom LUT** efektini zaman çizelgesindeki istediğiniz klibin veya ayar katmanının üzerine sürükleyin.
3. Sağdaki denetçide **LUT&nbsp;→ Choose Custom LUT...** listesini açın, **.CUBE** dosyasını seçin ve **Mix** kaydırıcısıyla yoğunluğu ayarlayın.
</details>

<details>
<summary>OBS Studio</summary>

1. **Sources** (Kaynaklar) bloğunda kameraya, oyun yakalamaya veya sahneye sağ tıklayın ve **Filters** (Filtreler) seçeneğini seçin.
2. **Effect Filters** (Efekt Filtreleri) bölümünde **+** simgesine tıklayın ve **Apply LUT** (LUT Uygula) filtresini ekleyin.
3. **Browse** (Gözat) düğmesine tıklayın ve **.CUBE** veya **OBS CLUT** (`*_OBS.png`) dosyasını seçin, ardından **Amount** (Miktar) kaydırıcısıyla yoğunluğu ayarlayın.
</details>

<details>
<summary>Concat</summary>

**Concat** arayüzü tüm platformlarda (Windows, macOS, Linux, Android, iOS) aynı şekilde düzenlenmiştir:
1. Projeyi açın, zaman çizelgesinde istediğiniz video klibi seçin ve **Adjust** (Ayarla) veya **Filters** (Filtreler) panelini açın.
2. **LUT** kategorisine gidin, içe aktarma düğmesine (**+&nbsp;/ Import**) dokunun ve **.CUBE** dosyasını seçin.
3. Kaydırıcıyı kullanarak LUT uygulama yoğunluğunu ayarlayın.

*Not:* Concat’ın bazı son mobil sürümlerinde geliştiriciler motor güncellemesi sırasında özel LUT içe aktarma düğmesini geçici olarak gizlemiştir&nbsp;— özellik geri döndüğünde içe aktarma aynı şekilde çalışacaktır.
</details>

<details>
<summary>Movavi</summary>

1. **Filtreler** sekmesine (sol paneldeki sihirli değnek simgesi) gidin ve **LUT** kategorisini açın.
2. **LUT Ekle** düğmesine (veya **+** simgesine) tıklayın ve bilgisayarınızdaki **.CUBE** veya **.3DL** dosyasını seçin.
3. Eklenen LUT’u zaman çizelgesindeki istediğiniz video parçasına sürükleyin ve klip üzerindeki yıldız simgesine tıklayarak yoğunluğu ayarlayın.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Sol üst menüde **Adjustment** (Ayarlama) sekmesini açın ve **LUT** bölümüne gidin.
2. **Import** (İçe Aktar) düğmesine tıklayın ve **.CUBE** veya **.3DL** dosyasını yükleyin.
3. Yüklenen LUT’u videonun üzerindeki bir parçaya sürükleyin ve **Strength** kaydırıcısıyla gücünü ayarlayın.
</details>

<details>
<summary>VN Video Editor</summary>

1. Zaman çizelgesinde videoyu seçin, alt menüde **Filter** (Filtre) öğesine ve ardından filtre listesinin solundaki **+** (Ekle) düğmesine dokunun.
2. **Import from File App** (Dosyalar Uygulamasından İçe Aktar) seçeneğine dokunun veya **.CUBE** dosyasını sistemin «Paylaş» menüsü üzerinden VN’ye gönderin.
3. Ön ayarlar için bir klasör oluşturun veya seçin, içe aktarılan LUT’u klibe uygulayın ve yoğunluğunu ayarlayın.
</details>
