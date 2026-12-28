# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> <b>Bahasa Indonesia</b><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Konverter batch 3D/1D LUT, penampil LUT visual, dan pembuat gambar referensi (identity) Hald CLUT.**

Aplikasi web mandiri gratis untuk fotografer, videografer, retoucher, colorist, dan streamer. Berjalan sepenuhnya di peramban Anda — tanpa mengunggah berkas ke server, tanpa registrasi, dan tanpa dependensi eksternal.

## Fitur Utama

* **Konversi batch & pembuatan referensi.** Konversi puluhan LUT antarformat `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profil), `.ICC`, `.COSTYLEPACK`, dan `OBS CLUT` menggunakan interpolasi 3D tetrahedral, lalu kemas hasilnya ke dalam arsip ZIP terstruktur. Buat templat **Hald CLUT** (Levels 4–16) dan **OBS CLUT** 16-bit tanpa kehilangan kualitas untuk membuat tabel Anda sendiri dari awal.
* **Preset & gaya dari editor foto — siap untuk editor video mana pun.** Ubah gradasi warna dari Lightroom, Camera Raw, Capture One, Photoshop, atau Affinity Photo menjadi 3D LUT universal untuk DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio, dan monitor kamera — atau sebaliknya, buat profil warna `.XMP` dan gaya `.COSTYLEPACK` dari LUT yang sudah ada.
* **Penampil koleksi LUT lengkap.** Muat seluruh folder atau arsip berisi puluhan tabel ke dalam antrean dan telusuri dengan tombol panah pada monitor visual besar. Bandingkan sebelum / sesudah, evaluasi warna pada 9 bagan kalibrasi atau foto Anda sendiri, sesuaikan intensitas LUT (`0–100%`), dan simpan cuplikan perbandingan.
* **Perlindungan cerdas terhadap LUT yang rusak.** Konverter secara otomatis memeriksa setiap berkas dari tabel kosong (identity), derau dan butiran, artefak penajaman, patahan kurva, serta efek spasial seperti vinyet.
* **Privasi penuh & kecepatan instan.** Semua berkas didekodekan dan diproses secara lokal di memori peramban Anda. Berkas sumber, preset komersial, dan foto uji tidak pernah meninggalkan komputer Anda.
* **Pengaturan fleksibel & 20 bahasa antarmuka.** Dukungan ruang warna **sRGB** dan **Display P3**, penyimpanan opsional pengaturan dan foto yang diunggah di peramban, serta bantuan bawaan dengan panduan langkah demi langkah.

## Dukungan Format

* **Semua format terbuka 3D LUT dan 1D LUT terkini.** Konverter membaca dan mengonversi format tabel 3D dan 1D berbasis teks maupun biner yang umum digunakan (termasuk `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT`, dan berbagai format 1D).
* **Berkas `.XMP`.** Mendukung impor dan ekspor profil kreatif untuk Adobe Lightroom dan Camera Raw yang berisi tabel 3D tertanam. Preset pengembangan standar dengan pengaturan penggeser (eksposur, kurva nada, penggeser warna) **tidak didukung** secara langsung. Untuk mengubah preset semacam itu menjadi LUT, terapkan pada gambar referensi **Hald CLUT** dan muat hasilnya ke dalam konverter (petunjuk lengkap tersedia di dalam aplikasi).

## Menjalankan Aplikasi

Sangat disarankan untuk menjalankan aplikasi secara daring melalui **GitHub Pages** di **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (tambahkan ke markah buku peramban Anda) agar selalu menggunakan versi terbaru dengan semua pembaruan dan fitur baru.

Untuk menjalankan secara lokal (pemeriksaan pembaruan tidak akan berfungsi), tidak diperlukan proses build atau instalasi dependensi — cukup jalankan server HTTP statis apa pun dari folder akar aplikasi:

#### Opsi 1: Python 3
Di terminal dari folder akar aplikasi:

```bash
python -m http.server 8080
```

#### Opsi 2: Node.js
Di terminal dari folder akar aplikasi (tidak perlu instalasi paket — `npx` akan menjalankan server lokal secara otomatis):

```bash
npx serve -l 8080 .
```

Setelah berjalan, buka `http://localhost:8080` di peramban modern (`Chrome`, `Edge`, `Firefox`, `Safari`). Peramban berbasis Chromium disarankan untuk seret-lepas folder dan performa Canvas maksimal.

> [!WARNING]
> Membuka `index.html` langsung dari disk (`file:///`) tidak akan berfungsi karena pembatasan keamanan peramban untuk modul ES (`type="module"`).

## Pintasan Keyboard

Arahkan kursor ke **«Pintasan Keyboard»** di bilah atas aplikasi untuk melihat daftar lengkap bagi sistem operasi Anda (Windows/Linux atau macOS). Tombol utama:

| Tombol | Tindakan |
| :--- | :--- |
| `↑` / `↓` | LUT sebelumnya / berikutnya dalam antrean |
| `Delete` / `Backspace` | Hapus berkas yang dipilih dari antrean |
| `Ctrl/Cmd + A` | Pilih semua berkas dalam antrean |
| `Ctrl/Cmd + Enter` | Mulai konversi |
| `←` / `→` | Bagan uji atau foto sebelumnya / berikutnya |
| `1` / `2` / `3` | Mode monitor: Tampilan terpisah / Hanya LUT / Asli |
| `0` | Aktifkan / nonaktifkan monitor visual |
| `Ctrl/Cmd + S` | Simpan cuplikan |
| `Ctrl/Cmd + Shift + S` | Simpan cuplikan dalam format lain |
| `H` atau `?` | Buka bantuan bawaan |
| `Esc` | Tutup jendela atau menu yang terbuka |

## Struktur Proyek

```text
┌── index.html                  # Tata letak antarmuka
├── assets/                     # Gaya, logo, dan font lokal
├── js/
│   ├── app.js                  # Inisialisasi dan koordinasi modul
│   ├── core/                   # Komponen inti
│   ├── codecs/                 # Pengurai dan pembuat format
│   └── ui/                     # Komponen UI dan jendela modal
├── locales/                    # Kamus terjemahan (20 bahasa)
└── docs/                       # Bantuan bawaan dan riwayat versi
```

---

> [!NOTE]
> Antarmuka dan dokumentasi asli ditulis dalam bahasa Rusia. Terjemahan ke bahasa lain dibuat dengan bantuan AI. Jika Anda menemukan ketidaktepatan atau ingin melaporkan bug, silakan buka **Issue** atau **Pull Request** di GitHub dalam bahasa Inggris atau Rusia.

Jika proyek ini bermanfaat bagi Anda, memberikan bintang di GitHub membantu orang lain menemukannya ⭐

Didistribusikan di bawah lisensi bebas **Mozilla Public License 2.0 (MPL-2.0)**. Lihat berkas [LICENSE](LICENSE) untuk detailnya.

---

<p align="center">
  Warnai hidup Anda!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Buka Aura LUT Converter →</a></strong>
</p>

---

*Proyek ini tidak berafiliasi, berasosiasi, diotorisasi, didukung oleh, atau dengan cara apa pun terhubung secara resmi dengan Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, dll. Semua nama produk, nama perusahaan, dan logo adalah merek dagang™ atau merek dagang terdaftar® dari masing-masing pemiliknya.*
