<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** adalah aplikasi untuk bekerja dengan tabel pencarian warna (LUT) yang digunakan dalam gradasi warna (color grading) foto, video, dan materi sinema. Aplikasi ini dirancang untuk fotografer, videografer, retoucher, editor, colorist, streamer, dan kreator konten.

Aplikasi web mandiri ini dapat menghasilkan bagan referensi Identity Hald CLUT untuk membuat LUT Anda sendiri serta mengonversi file LUT secara massal dari satu format ke format lain dengan presisi tinggi menggunakan interpolasi 3D&nbsp;tetrahedral. Penampil interaktif Sebelum / Sesudah bawaan membantu Anda memilih LUT yang tepat untuk setiap proyek.

**Aura LUT Converter** berjalan sepenuhnya secara lokal di&nbsp;browser Anda, tanpa mengunggah file ke server mana pun dan tanpa ketergantungan eksternal.

## Fitur utama

* **Preset Lightroom dan Photoshop&nbsp;— di&nbsp;editor video mana pun.** Ubah preset warna favorit Anda menjadi 3D&nbsp;LUT universal untuk DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio, dan monitor kamera.
* **Privasi penuh dan kecepatan instan.** Semua file diproses langsung di&nbsp;browser Anda. Materi sumber, preset komersial, dan gambar uji tidak pernah meninggalkan komputer Anda.
* **Inspeksi Sebelum / Sesudah secara langsung pada foto Anda dan bagan uji.** Evaluasi cara kerja LUT secara real-time dengan penggeser: periksa warna kulit, kehalusan gradasi, serta pemotongan bayangan dan sorotan pada bagan diagnostik atau foto Anda sendiri.
* **Perlindungan cerdas terhadap LUT yang rusak.** Konverter otomatis memberi peringatan jika vinyet, butiran film, atau penajaman tidak sengaja masuk ke dalam LUT, atau jika tabel kosong (identitas).
* **Konversi massal.** Seret puluhan file sekaligus, konversi ke beberapa format secara bersamaan, dan unduh arsip ZIP yang tersusun rapi.
* **Alur kerja keyboard lengkap.** Telusuri LUT yang dimuat dengan cepat, beralih antara bagan uji dan foto, aktifkan atau nonaktifkan pratinjau, serta hapus file yang tidak diperlukan dari antrean menggunakan pintasan keyboard.

## Daftar fitur lengkap

* **Pembuatan bagan referensi (Identity Hald CLUT):**
  * Bagan PNG **Hald CLUT** 16-bit lossless untuk **Level&nbsp;4–16**.
  * Bagan referensi **OBS CLUT** 16-bit (tata letak ubin 8×8) untuk OBS Studio dan XSplit.
* **Impor dan dekode format:**
  * Bagan raster **Hald CLUT** dan **OBS CLUT**: **PNG** (8/16-bit, RGB/RGBA) dan **TIFF** (8/16-bit, RGB/RGBA, tanpa kompresi atau dikompresi dengan **LZW** dan **ZIP/Deflate** dalam urutan byte IBM dan Macintosh).
  * 3D&nbsp;LUT berbasis teks: **.CUBE** (ukuran kisi kubik apa pun dan rentang sinyal/input kustom), **.3DL** (deteksi otomatis kedalaman 8/10/12/16-bit serta dukungan tabel shaper), dan **.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * 1D&nbsp;LUT berbasis teks: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** dengan perluasan kurva otomatis menjadi kubus 3D&nbsp;65³ penuh.
* **Kontrol kualitas dan diagnostik:**
  * Validasi header, kedalaman bit, model warna (penolakan CMYK dan skala abu-abu), rasio aspek persegi, dan resolusi yang didukung.
  * Analisis otomatis kubus 3D&nbsp;untuk tabel kosong (identitas), noise/butiran, penajaman/mikrokontras, dan ketidakmerataan spasial (vinyet, gradasi, masker).
* **Konversi massal dan pengemasan:**
  * Pemuatan banyak file melalui seret dan lepas atau dialog pemilihan file dengan pemfilteran duplikat otomatis.
  * Pemfilteran berdasarkan level Hald input dan pelewatan otomatis konversi yang berlebihan (mengonversi file ke format dan ukuran kisi yang persis sama).
  * Interpolasi 3D&nbsp;tetrahedral pada titik kisi (ketika ukuran kisi input dan output berbeda) untuk akurasi warna maksimal.
  * Pengemasan file hasil konversi ke dalam satu arsip ZIP yang otomatis dibagi ke dalam subfolder saat memilih beberapa format output.
* **Ekspor:**
  * **.CUBE**&nbsp;— standar industri dengan presisi floating-point 32-bit.
  * **.3DL**&nbsp;— format 12-bit (0–4095) dengan tabel shaper 10-bit (0–1023).
  * **.VLT**&nbsp;— format 12-bit untuk kamera Panasonic VariCam dan Lumix (kisi tetap 17³ dan normalisasi otomatis nama file ke standar 8.3).
  * **OBS CLUT**&nbsp;— PNG raster 16-bit lossless (512×512&nbsp;px, kisi 64³ dalam tata letak ubin 8×8).
* **Pratinjau interaktif dan kontrol:**
  * Pemilihan gamut warna pratinjau (**sRGB**&nbsp;/ **Display P3**) dengan deteksi otomatis dukungan monitor.
  * Penggeser perbandingan Sebelum / Sesudah secara real-time dan peralihan mode instan (Tampilan terpisah, Hanya LUT, Hanya asli).
  * 8&nbsp;bagan uji diagnostik prosedural dengan deskripsi bawaan serta dukungan hingga 10&nbsp;foto kustom dengan deteksi duplikat.
  * Lokalisasi penuh antarmuka dan dokumentasi bawaan dengan peralihan instan.
  * Navigasi keyboard: menelusuri LUT dalam antrean, menghapus item, memulai konversi, beralih bagan uji dan foto, serta mengontrol mode tampilan.

## Ukuran kisi yang didukung

* **Bagan dan tabel input:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **3D&nbsp;LUT** berbasis teks dengan ukuran kubik apa pun, dan **1D&nbsp;LUT** (256–4.096+ titik yang otomatis diperluas menjadi 65³).
* **Tabel output:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³**, dan **Sama seperti sumber (1:1)**. Lihat [Panduan Referensi Format dan Ukuran Kisi LUT](help-formats.md) untuk spesifikasi mendetail dan rekomendasi pemilihan.

## Riwayat Versi

Anda dapat membaca catatan perubahan lengkap di halaman [Riwayat Versi](changelog.md).

## Tentang pembuat

**Aura LUT Converter** dibuat oleh **Alexey Frolov**, seorang fotografer, retoucher, dan kreator konten asal Rusia. Proyek ini lahir dari kurangnya alat yang ringan, cepat, sekaligus andal untuk mengonversi dan memeriksa tabel LUT&nbsp;— bahkan di&nbsp;antara perangkat lunak komersial.

Repositori proyek tersedia di&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Antarmuka dan dokumentasi asli ditulis dalam bahasa Rusia. Terjemahan ke bahasa lain dibuat dengan bantuan AI. Jika Anda menemukan ketidakakuratan atau ingin melaporkan bug, silakan buka **Issue** atau **Pull Request** di&nbsp;GitHub dalam bahasa Inggris atau bahasa Rusia.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
