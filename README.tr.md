# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> <b>Türkçe</b> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Toplu 3D/1D LUT dönüştürücü, görsel LUT görüntüleyici ve referans (identity) Hald CLUT oluşturucu.**

Fotoğrafçılar, videografikerler, rötuş uzmanları, renk uzmanları ve yayıncılar için ücretsiz, bağımsız bir web uygulamasıdır. Tamamen tarayıcınızda çalışır — sunucuya dosya yüklemesi, kayıt ve harici bağımlılık yoktur.

## Özellikler

* **Toplu dönüştürme ve referans oluşturma.** Düzinelerce LUT dosyasını tetrahedral 3D enterpolasyon kullanarak `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profil), `.ICC`, `.COSTYLEPACK` ve `OBS CLUT` formatları arasında dönüştürün ve sonuçları düzenli bir ZIP arşivine paketleyin. Kendi tablolarınızı sıfırdan oluşturmak için kayıpsız 16 bit **Hald CLUT** (Levels 4–16) ve **OBS CLUT** şablonları üretin.
* **Fotoğraf düzenleyicilerdeki ön ayarlar ve stiller — her video düzenleyiciye hazır.** Lightroom, Camera Raw, Capture One, Photoshop veya Affinity Photo renk düzenlemelerini DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio ve kamera üstü monitörler için evrensel 3D LUT’lara dönüştürün — ya da tam tersi, mevcut LUT’lardan `.XMP` renk profilleri ve `.COSTYLEPACK` stilleri oluşturun.
* **Tam kapsamlı LUT koleksiyonu görüntüleyici.** Düzinelerce tablo içeren bir klasörü veya arşivi kuyruğa yükleyin ve büyük görsel monitörde ok tuşlarıyla gezinin. Öncesi / sonrası karşılaştırması yapın, renkleri 9 kalibrasyon tablosunda veya kendi fotoğraflarınızda değerlendirin, LUT yoğunluğunu (`0–100%`) ayarlayın ve karşılaştırma görüntüleri kaydedin.
* **Bozuk LUT’lara karşı akıllı koruma.** Dönüştürücü her dosyayı boş (identity) tablolar, gürültü ve gren, keskinleştirme yapaylıkları, eğri kopuklukları ve vinyet gibi uzamsal efektler açısından otomatik olarak denetler.
* **Tam gizlilik ve anında hız.** Tüm dosyalar tarayıcınızın belleğinde yerel olarak çözülür ve işlenir. Kaynak dosyalarınız, ticari ön ayarlarınız ve test fotoğraflarınız bilgisayarınızdan asla çıkmaz.
* **Esnek ayarlar ve 20 arayüz dili.** **sRGB** ve **Display P3** renk uzayları desteği, ayarların ve yüklenen fotoğrafların tarayıcıda isteğe bağlı olarak saklanması ve adım adım kılavuzlar içeren yerleşik yardım.

## Format Desteği

* **Tüm açık ve güncel 3D LUT ve 1D LUT formatları.** Dönüştürücü yaygın metin ve ikili 3D ve 1D tablo formatlarını (`.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` ve çeşitli 1D formatları dahil) okur ve dönüştürür.
* **`.XMP` dosyaları.** Yerleşik 3D tablo içeren Adobe Lightroom ve Camera Raw yaratıcı profillerinin içe ve dışa aktarılmasını destekler. Sürgü ayarlarına dayalı standart geliştirme ön ayarları (pozlama, ton eğrileri, renk sürgüleri) doğrudan **desteklenmez**. Böyle bir ön ayarı LUT’a dönüştürmek için referans **Hald CLUT** görseline uygulayın ve elde edilen görseli dönüştürücüye yükleyin (ayrıntılı talimatlar uygulamanın içinde mevcuttur).

## Çalıştırma

Tüm güncellemelere ve yeniliklere her zaman erişmek için uygulamayı **GitHub Pages** üzerinden **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** adresinde çevrimiçi çalıştırmanız önemle tavsiye edilir (tarayıcı yer imlerinize eklemeyi unutmayın).

Yerel olarak çalıştırmak için (güncelleme kontrolü çalışmayacaktır) derleme veya bağımlılık kurulumu gerekmez — uygulamanın kök klasöründen herhangi bir statik HTTP sunucusu başlatmanız yeterlidir:

#### Seçenek 1: Python 3
Uygulamanın kök klasöründen komut satırında:

```bash
python -m http.server 8080
```

#### Seçenek 2: Node.js
Uygulamanın kök klasöründen komut satırında (paket kurulumu gerekmez — `npx` yerel sunucuyu otomatik başlatır):

```bash
npx serve -l 8080 .
```

Başlattıktan sonra modern bir tarayıcıda (`Chrome`, `Edge`, `Firefox`, `Safari`) `http://localhost:8080` adresini açın. Klasör sürükle-bırak işlemi ve en yüksek Canvas performansı için Chromium tabanlı tarayıcılar önerilir.

> [!WARNING]
> Tarayıcıların ES modülleri (`type="module"`) üzerindeki güvenlik kısıtlamaları nedeniyle `index.html` dosyasını doğrudan diskten (`file:///`) açmak çalışmayacaktır.

## Klavye Kısayolları

İşletim sisteminize (Windows/Linux veya macOS) uygun tam kısayol listesini görmek için uygulama üst çubuğundaki **«Klavye Kısayolları»** öğesinin üzerine gelin. Temel tuşlar:

| Tuş | İşlem |
| :--- | :--- |
| `↑` / `↓` | Kuyruktaki önceki / sonraki LUT |
| `Delete` / `Backspace` | Seçili dosyaları kuyruktan kaldır |
| `Ctrl/Cmd + A` | Kuyruktaki tüm dosyaları seç |
| `Ctrl/Cmd + Enter` | Dönüştürmeyi başlat |
| `←` / `→` | Önceki / sonraki test tablosu veya fotoğraf |
| `1` / `2` / `3` | Monitör modları: Bölünmüş görünüm / Yalnızca LUT / Orijinal |
| `0` | Görsel monitörü aç / kapat |
| `Ctrl/Cmd + S` | Anlık görüntüyü kaydet |
| `Ctrl/Cmd + Shift + S` | Anlık görüntüyü başka formatta kaydet |
| `H` veya `?` | Yerleşik yardımı aç |
| `Esc` | Açık pencereyi veya menüyü kapat |

## Proje Yapısı

```text
┌── index.html                  # Arayüz iskeleti
├── assets/                     # Stiller, logolar ve yerel yazı tipleri
├── js/
│   ├── app.js                  # Başlatma ve modül koordinasyonu
│   ├── core/                   # Çekirdek bileşenler
│   ├── codecs/                 # Format ayrıştırıcıları ve oluşturucuları
│   └── ui/                     # Arayüz bileşenleri ve modüler pencereler
├── locales/                    # Çeviri sözlükleri (20 dil)
└── docs/                       # Yerleşik yardım ve sürüm geçmişi
```

---

> [!NOTE]
> Orijinal arayüz ve belgeler Rusça olarak yazılmıştır. Diğer dillere çeviriler yapay zeka yardımıyla oluşturulmuştur. Bir yanlışlık fark ederseniz veya hata bildirmek isterseniz lütfen GitHub üzerinde İngilizce veya Rusça olarak bir **Issue** veya **Pull Request** açın.

Bu projeyi faydalı bulduysanız GitHub’da yıldız vermeniz başkalarının da keşfetmesine yardımcı olur ⭐

Özgür **Mozilla Public License 2.0 (MPL-2.0)** lisansı altında dağıtılmaktadır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.

---

<p align="center">
  Hayatına renk kat!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Aura LUT Converter’ı Aç →</a></strong>
</p>

---

*Bu proje Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio vb. ile bağlantılı, ilişkili, yetkili, onaylı veya herhangi bir şekilde resmi olarak ilişkili değildir. Tüm ürün, şirket adları ve logolar ilgili sahiplerinin ticari markaları™ veya tescilli® ticari markalarıdır.*
