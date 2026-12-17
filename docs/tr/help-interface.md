# Arayüz ve Modüllere Genel Bakış

**Aura LUT Converter** penceresi, ana menüyü içeren üst çubuk ve tüm iş akışını kapsayan üç çalışma modülüne ayrılmıştır: Identity Hald CLUT şablonu oluşturmadan toplu dönüştürmeye ve görsel kontrole kadar.

## 1. Ana Menü

* **Renk gamı (`sRGB` / `Display P3`)** — önizleme alanının renk profilini değiştirir (`Display P3`, geniş renk gamını destekleyen monitör ve tarayıcılarda etkindir).
* **Kısayollar** — kuyruk, önizleme ve dokümantasyon penceresi için klavye kısayolları ve fare eylemlerini içeren hızlı başvuru kartını açar.
* **Yardım** — adım adım kılavuzlar, fotoğraf düzenleyiciler için ipucu kartları, format referansı ve SSS.
* **Hakkında** — programın yetenekleri, tam özellik listesi ve sürüm bilgileri.
* **Dil** — arayüzü ve tüm dokümantasyonu 20 dil arasında anında değiştirir.

## 2. Identity Hald CLUT Oluşturucu

Sol üst köşedeki modül, herhangi bir düzenleyiciden renk ayarlarını yakalamak için renk düzeltmesi içermeyen nötr bir referans tablosu (kayıpsız 16-bit PNG) oluşturur:

* **Level 4–16** — **16³** ile **256³** arası 3D ızgaraya eşdeğer kare bir Hald CLUT oluşturur (hız ve hassasiyet için en uygun denge **Level 8**, **64³** değeridir).
* **OBS CLUT (64³)** — OBS Studio’daki **LUT Uygula** filtresi için hazır, döşeme yapısına sahip **512×512 px** kare tablo oluşturur.

## 3. Toplu LUT Dönüştürücü

Tetrahedral enterpolasyon kullanarak dosyaları çözen, doğrulayan ve dönüştüren sol sütundaki ana çalışma modülü:

* **Giriş boyutu filtresi** — dönüştürme öncesinde istenmeyen boyutlardaki raster Hald CLUT dosyalarını eler (`Otomatik`, desteklenen tüm boyutların dönüştürülmesine olanak tanır).
* **Çıkış formatları** — `.CUBE`, `.3DL`, `.VLT` ve `OBS CLUT` çoklu seçimi. Birden fazla format aynı anda seçildiğinde oluşturulan ZIP arşivi bunları ayrı klasörlere ayırır.
* **Çıkış ızgara boyutu** — hedef 3D küpün yoğunluğunu belirler (`Otomatik` kaynak boyutu korur; `.VLT` için **17³**, `OBS CLUT` için **64³** sabitlenir).
* **Dosya kuyruğu** — sürükle-bırak, çoklu seçim ve dosya silmeyi destekler (tüm klavye ve fare kısayolları ana menüdeki hızlı başvuru kartında yer alır).
* **Tanılama ve temizleme** — geçersiz dosyaları otomatik olarak vurgular ve olası sorunlar konusunda uyarır (değişiklik içermeyen boş LUT, aralık kırpılması, ani renk sıçramaları). **Geçersizleri kaldır** düğmesi hatalı dosyaları tek tıkla kuyruktan temizler.

## 4. LUT Önizleme

Kuyrukta seçilen LUT’u anında incelemek için sağ sütundaki etkileşimli modül:

* **Karşılaştırma penceresi** — perdeyi sürüklemek orijinal görüntüyü (sol) ve LUT uygulanmış sonucu (sağ) karşılaştırır.
* **LUT yoğunluğu (%0–%100)** — uygulanan LUT’un gücünü akıcı biçimde ayarlar. Etikete veya yüzde değerine çift tıklamak kaydırıcıyı **%100** değerine sıfırlar.
* **Test tabloları ve özel fotoğraflar** — 8 yerleşik kalibrasyon tablosu (sinema miksi, cilt tonları, 24 yamalı tablo, gradyanlar, kırpma, bölge sistemi, vektörskop ve renk gamı) ile kendi görsellerinizi yükleme imkânı.
* **Görünüm kontrolleri** — göz düğmesi önizlemeyi açıp kapatır; listenin yanındaki mod seçici ise görünümü hızlıca **Bölünmüş**, **LUT ile** veya **LUT olmadan** moduna geçirir.
