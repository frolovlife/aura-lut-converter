# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;<b>Bahasa Indonesia</b></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** adalah alat khusus untuk bekerja dengan Look-Up Table (LUT) yang digunakan dalam pewarnaan (color grading) foto, video, dan sinema. Aplikasi ini dirancang untuk fotografer, videografer, retoucher, editor video, colorist, streamer, dan kreator konten.

Aplikasi web mandiri ini menghasilkan **Hald CLUT** netral (identity) tanpa kehilangan kualitas untuk membuat LUT Anda sendiri serta melakukan konversi batch antarformat LUT dengan presisi tinggi menggunakan interpolasi 3D tetrahedral. Penampil interaktif Sebelum / Sesudah bawaan membantu Anda mengevaluasi dan memilih LUT yang tepat untuk setiap bidikan.

**Aura LUT Converter** berjalan sepenuhnya secara lokal di browser Anda — tidak ada file yang pernah diunggah ke server, dan tidak menggunakan pustaka eksternal apa pun.

## Fitur Unggulan

* **Preset Lightroom &amp; Photoshop — siap untuk perangkat lunak editing apa pun.** Ubah preset warna favorit Anda menjadi 3D LUT universal untuk DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio, dan monitor kamera.
* **Privasi penuh &amp; kecepatan instan.** Semuanya diproses secara lokal langsung di dalam browser Anda. Gambar sumber, preset komersial, dan bingkai uji Anda tidak pernah meninggalkan komputer Anda.
* **Inspeksi Sebelum / Sesudah secara real-time pada foto dan bagan uji Anda.** Bandingkan hasil gradasi secara langsung menggunakan tirai pemisah interaktif: periksa warna kulit, kehalusan gradien, serta clipping bayangan/sorotan pada bagan referensi atau foto Anda sendiri.
* **Perlindungan cerdas terhadap LUT yang rusak.** Konverter secara otomatis memperingatkan Anda jika sebuah LUT tidak sengaja menyertakan vinyet, grain film, penajaman, atau ternyata berupa tabel netral kosong.
* **Konversi batch.** Seret puluhan file sekaligus, konversikan ke beberapa format secara bersamaan, dan unduh arsip ZIP yang tertata rapi.
* **Alur kerja keyboard yang cepat.** Telusuri antrean LUT, ganti bagan uji dan foto, aktifkan/nonaktifkan pratinjau, serta hapus file dari daftar langsung melalui keyboard Anda.

## Daftar Fitur Lengkap

* **Pembuatan Referensi Netral (Identity):**
  * Template PNG **Hald CLUT** 16-bit lossless untuk **Level 4–16**.
  * Template **OBS CLUT** 16-bit lossless (tata letak ubin 8×8) untuk OBS Studio dan XSplit.
* **Impor &amp; Dekode Format:**
  * Gambar raster **Hald CLUT** dan **OBS CLUT**: **PNG** (8/16-bit, RGB/RGBA) dan **TIFF** (8/16-bit, RGB/RGBA, tanpa kompresi serta terkompresi **LZW** dan **ZIP/Deflate** dalam urutan byte IBM dan Macintosh).
  * 3D LUT teks: **.CUBE** (ukuran kisi kubik apa pun dan rentang sinyal input kustom), **.3DL** (deteksi otomatis kedalaman 8/10/12/16-bit dan dukungan tabel shaper), serta **.VLT** (Panasonic VariCam / Lumix).
  * 1D LUT teks: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, dan **.LUT** dengan ekspansi kurva otomatis menjadi kubus 3D 65³.
* **Kontrol Kualitas &amp; Diagnostik:**
  * Validasi header, kedalaman bit, model warna (menolak CMYK dan Grayscale), rasio aspek persegi, dan resolusi gambar yang didukung.
  * Diagnostik kubus 3D otomatis untuk tabel kosong (identity), derau dan grain, halo penajaman / mikrokontras, dan ketidakmerataan spasial (vinyet, gradien, masker).
* **Konversi Batch &amp; Pengemasan:**
  * Pemuatan banyak file melalui Drag &amp; Drop atau pemilih file dengan penyaringan duplikat otomatis.
  * Penyaringan gambar Hald input berdasarkan level dan melewati konversi tanpa perubahan (mengonversi file ke format dan ukuran kisi yang persis sama) secara otomatis.
  * Interpolasi 3D tetrahedral titik kontrol (setiap kali ukuran kisi input dan output berbeda) untuk akurasi warna maksimal.
  * Pengemasan otomatis hasil batch ke dalam satu arsip ZIP, diurutkan ke dalam subfolder format saat beberapa format output dipilih.
* **Ekspor:**
  * **.CUBE** — format floating-point 32-bit standar industri.
  * **.3DL** — format bilangan bulat 12-bit (0–4095) dengan tabel shaper 10-bit (0–1023).
  * **.VLT** — format 12-bit untuk kamera Panasonic VariCam dan Lumix (kisi tetap 17³ dan pemformatan nama file 8.3 otomatis).
  * **OBS CLUT** — PNG 16-bit lossless (512×512 px, kisi 64³ dalam tata letak ubin 8×8) untuk OBS Studio dan XSplit.
* **Pratinjau Interaktif &amp; Kontrol:**
  * Gamut warna pratinjau yang dapat dipilih (**sRGB** / **Display P3**) dengan deteksi kemampuan layar otomatis.
  * Perbandingan Sebelum / Sesudah secara real-time dengan tirai pemisah yang dapat digeser dan mode tampilan cepat (Tampilan terpisah, Hanya LUT, Hanya asli).
  * 8 bagan uji prosedural dengan deskripsi bawaan serta dukungan hingga 10 foto pengguna dengan deteksi duplikat.
  * Lokalisasi penuh antarmuka dan dokumentasi dengan peralihan langsung secara instan.
  * Pintasan keyboard untuk menavigasi antrean LUT, menghapus item, menjalankan konversi, mengganti bagan uji/foto, dan mengubah mode pratinjau.

## Ukuran Kisi yang Didukung

* **Bagan &amp; tabel input:** **Hald CLUT Level 4–16** (16³–256³), **3D LUT** teks dengan ukuran kisi kubik apa pun, dan **1D LUT** (256–4.096+ titik yang otomatis diperluas menjadi 65³).
* **Tabel output:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³**, dan **Sesuai Sumber (1:1)**.

## Menjalankan Aplikasi

Sangat disarankan untuk menjalankan aplikasi secara online melalui **GitHub Pages** di **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (simpan di bookmark browser Anda) agar Anda selalu menggunakan versi terbaru.

Jika perlu, Anda dapat mengunduh repositori dan menjalankan aplikasi secara lokal menggunakan server HTTP apa pun (seperti server bawaan Python atau Node.js):

#### Opsi 1: Python 3
Di terminal Anda dari folder root proyek:

```bash
python -m http.server 8080
```

#### Opsi 2: Node.js
Di terminal Anda dari folder root proyek (tidak perlu instalasi — `npx` akan menjalankan server lokal secara otomatis):

```bash
npx serve -l 8080 .
```

Setelah berjalan, buka `http://localhost:8080` di browser modern mana pun (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Membuka `index.html` secara langsung dari disk (`file://`) tidak akan berfungsi karena pembatasan keamanan browser terhadap modul ES (`type="module"`).

---

> [!NOTE]
> Antarmuka dan dokumentasi asli ditulis dalam bahasa Rusia. Terjemahan ke bahasa lain dibuat dengan bantuan AI. Jika Anda menemukan ketidakakuratan atau ingin melaporkan bug, silakan buka **Issue** atau **Pull Request** di GitHub dalam bahasa Inggris atau Rusia.

---

Didistribusikan di bawah **Mozilla Public License 2.0 (MPL-2.0)**. Lihat [LICENSE](LICENSE) untuk detail selengkapnya.
