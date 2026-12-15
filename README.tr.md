# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;<b>Türkçe</b></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter**, fotoğraf, video ve&nbsp;sinema renk düzenlemesinde (color grading) kullanılan Arama Tabloları (LUT) ile&nbsp;çalışmak için&nbsp;tasarlanmış özel bir&nbsp;araçtır. Fotoğrafçılar, videografikerler, rötuş uzmanları, video kurgucuları, koloristler, yayıncılar ve&nbsp;içerik üreticileri için&nbsp;geliştirilmiştir.

Bu bağımsız web uygulaması, kendi LUT'larınızı oluşturmanız için&nbsp;kayıpsız nötr (identity) **Hald&nbsp;CLUT** şablonları üretir ve&nbsp;tetrahedral 3D&nbsp;enterpolasyon kullanarak LUT formatları arasında cerrahi hassasiyetle toplu dönüştürme yapar. Dahili etkileşimli Önce&nbsp;/ Sonra görüntüleyici, her çekim için&nbsp;doğru LUT'u değerlendirip seçmenize yardımcı olur.

**Aura LUT Converter** tamamen tarayıcınızda yerel olarak çalışır&nbsp;— hiçbir dosya sunucuya yüklenmez ve&nbsp;hiçbir harici kütüphane kullanılmaz.

## Özellikler

* **Lightroom ve&nbsp;Photoshop ön ayarları&nbsp;— her kurgu yazılımına hazır.** Favori renk ön ayarlarınızı DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio ve&nbsp;kamera üstü monitörler için&nbsp;evrensel 3D&nbsp;LUT'lara dönüştürün.
* **Tam gizlilik ve&nbsp;anında hız.** Her şey doğrudan tarayıcınızın içinde yerel olarak işlenir. Kaynak görselleriniz, ticari ön ayarlarınız ve&nbsp;test kareleriniz bilgisayarınızdan asla dışarı çıkmaz.
* **Fotoğraflarınız ve&nbsp;test kartlarınız üzerinde gerçek zamanlı Önce&nbsp;/ Sonra incelemesi.** Etkileşimli bölme perdesiyle renk düzenlemelerini canlı karşılaştırın: referans kartlarda veya kendi fotoğraflarınızda cilt tonlarını, geçiş yumuşaklığını ve&nbsp;gölge/parlak alan kırpılmalarını kontrol edin.
* **Bozuk LUT'lara karşı akıllı koruma.** Dönüştürücü, bir&nbsp;LUT'un yanlışlıkla vinyet, film greni veya keskinleştirme içerdiğini ya&nbsp;da boş bir&nbsp;identity tablosu olduğunu otomatik olarak algılayıp sizi uyarır.
* **Toplu dönüştürme.** Onlarca dosyayı tek seferde sürükleyip bırakın, aynı anda birden fazla formata dönüştürün ve&nbsp;düzenli bir&nbsp;ZIP arşivi olarak indirin.
* **Hızlı klavye iş akışı.** Sıradaki LUT'lar arasında gezinin, test kartlarını ve&nbsp;fotoğrafları değiştirin, önizlemeyi açıp kapatın ve&nbsp;listeden dosya silme işlemlerini doğrudan klavyeden yapın.

## Tam Özellik Listesi

* **Nötr Referans (Identity) Oluşturma:**
  * **Level&nbsp;4–16** için&nbsp;kayıpsız 16-bit **Hald CLUT** PNG şablonları.
  * OBS Studio ve&nbsp;XSplit için&nbsp;kayıpsız 16-bit **OBS CLUT** şablonu (8×8 döşemeli düzen).
* **Format İçe Aktarma ve&nbsp;Kod Çözme:**
  * Raster **Hald CLUT** ve&nbsp;**OBS CLUT** görselleri: **PNG** (8/16-bit, RGB/RGBA) ve&nbsp;**TIFF** (8/16-bit, RGB/RGBA, sıkıştırılmamışın yanı sıra IBM ve&nbsp;Macintosh bayt sıralamasında **LZW** ve&nbsp;**ZIP/Deflate** sıkıştırmalı).
  * Metin tabanlı 3D&nbsp;LUT'lar: **.CUBE** (herhangi bir kübik ızgara boyutu ve&nbsp;özel giriş sinyali aralığı), **.3DL** (8/10/12/16-bit derinlik otomatik algılama ve&nbsp;shaper tablosu desteği) ve&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Metin tabanlı 1D&nbsp;LUT'lar: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** ve&nbsp;**.LUT** (eğrilerin 65³ 3D&nbsp;küpe otomatik genişletilmesiyle).
* **Kalite Kontrol ve&nbsp;Tanılama:**
  * Başlıkların, bit derinliğinin, renk modelinin (CMYK ve&nbsp;Gri Tonlama reddi), kare en-boy oranının ve&nbsp;desteklenen görüntü çözünürlüklerinin doğrulanması.
  * Boş (identity) tablolar, gürültü ve&nbsp;gren, keskinleştirme&nbsp;/ mikro kontrast haleleri ve&nbsp;uzamsal düzensizlikler (vinyet, gradyanlar, maskeler) için&nbsp;otomatik 3D&nbsp;küp tanılaması.
* **Toplu Dönüştürme ve&nbsp;Paketleme:**
  * Otomatik kopya filtreleme ile&nbsp;Sürükle&nbsp;&amp;&nbsp;Bırak veya dosya seçici üzerinden çoklu dosya yükleme.
  * Giriş Hald görsellerini seviyeye göre filtreleme ve&nbsp;gereksiz dönüştürmeleri (dosyayı tamamen aynı format ve&nbsp;ızgara boyutuna dönüştürme) otomatik atlama.
  * Maksimum renk doğruluğu için&nbsp;(giriş ve&nbsp;çıkış ızgara boyutları farklı olduğunda) kontrol noktalarının tetrahedral 3D&nbsp;enterpolasyonu.
  * Birden fazla çıkış formatı seçildiğinde format alt klasörlerine ayrılmış tek bir&nbsp;ZIP arşivine otomatik paketleme.
* **Dışa Aktarma:**
  * **.CUBE**&nbsp;— 32-bit kayan noktalı endüstri standardı format.
  * **.3DL**&nbsp;— 10-bit shaper tablolu (0–1023) 12-bit tam sayı formatı (0–4095).
  * **.VLT**&nbsp;— Panasonic VariCam ve&nbsp;Lumix kameralar için&nbsp;12-bit format (sabit 17³ ızgara ve&nbsp;otomatik 8.3 dosya adı biçimlendirmesi).
  * **OBS CLUT**&nbsp;— OBS Studio ve&nbsp;XSplit için&nbsp;kayıpsız 16-bit PNG (512×512&nbsp;px, 8×8 döşemeli düzende 64³ ızgara).
* **Etkileşimli Önizleme ve&nbsp;Kontroller:**
  * Otomatik ekran yeteneği algılamalı seçilebilir önizleme renk gamı (**sRGB**&nbsp;/ **Display P3**).
  * Sürüklenebilir bölme perdesi ve&nbsp;hızlı görünüm modları (Bölünmüş görünüm, Yalnızca LUT, Yalnızca orijinal) ile&nbsp;gerçek zamanlı Önce&nbsp;/ Sonra karşılaştırması.
  * Dahili açıklamalara sahip 8&nbsp;prosedürel test kartı ve&nbsp;kopya algılamalı 10&nbsp;adede kadar kullanıcı fotoğrafı desteği.
  * Anında canlı geçişli tam arayüz ve&nbsp;belge yerelleştirmesi.
  * LUT kuyruğunda gezinme, öğe silme, dönüştürmeyi başlatma, test kartları/fotoğraflar arasında geçiş yapma ve&nbsp;önizleme modlarını değiştirme için&nbsp;klavye kısayolları.

## Desteklenen Izgara Boyutları

* **Giriş kartları ve&nbsp;tabloları:** **Hald CLUT Level&nbsp;4–16** (16³–256³), herhangi bir kübik ızgara boyutunda metin tabanlı **3D&nbsp;LUT'lar** ve&nbsp;**1D&nbsp;LUT'lar** (otomatik olarak 65³'e genişletilen 256–4.096+ nokta).
* **Çıkış tabloları:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** ve&nbsp;**Kaynakla Eşleşen (1:1)**.

## Uygulamayı Çalıştırma

Her zaman en&nbsp;güncel sürümü kullanmak için&nbsp;uygulamayı **GitHub Pages** üzerinden **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** adresinde çevrimiçi çalıştırmanız (tarayıcınızda yer imlerine eklemeniz) önemle tavsiye edilir.

Gerekirse depoyu indirebilir ve&nbsp;uygulamayı herhangi bir HTTP sunucusu (Python'ın dahili sunucusu veya Node.js gibi) kullanarak yerel olarak çalıştırabilirsiniz:

#### Seçenek 1: Python 3
Projenin kök klasöründen terminalinizde:

```bash
python -m http.server 8080
```

#### Seçenek 2: Node.js
Projenin kök klasöründen terminalinizde (kurulum gerekmez&nbsp;— `npx` otomatik olarak yerel bir&nbsp;sunucu başlatır):

```bash
npx serve -l 8080 .
```

Çalıştırdıktan sonra modern bir&nbsp;tarayıcıda (`Chrome`, `Edge`, `Firefox`, `Safari`) `http://localhost:8080` adresini açın.

> [!WARNING]
> `index.html` dosyasını doğrudan diskten (`file://`) açmak, ES&nbsp;modülleri (`type="module"`) üzerindeki tarayıcı güvenlik kısıtlamaları nedeniyle çalışmayacaktır.

---

> [!NOTE]
> Orijinal arayüz ve&nbsp;belgeler Rusça olarak yazılmıştır. Diğer dillere çeviriler yapay zeka yardımıyla oluşturulmuştur. Bir&nbsp;yanlışlık fark ederseniz veya hata bildirmek isterseniz lütfen GitHub üzerinde İngilizce veya Rusça olarak bir&nbsp;**Issue** ya&nbsp;da **Pull Request** açın.

---

**Mozilla Public License 2.0 (MPL-2.0)** altında dağıtılmaktadır. Ayrıntılar için&nbsp;[LICENSE](LICENSE) dosyasına bakın.
