# Spesifikasi Teknis dan Referensi Format

Deskripsi terperinci mengenai kemampuan **Aura LUT Converter**, format berkas yang didukung, dan rekomendasi pemilihan kepadatan kisi 3D.

## Spesifikasi Teknis

* **Pembuatan Referensi (Identity CLUT):**
  * Tabel raster **Hald CLUT** 16-bit tanpa kehilangan kualitas (**PNG**) untuk **Level 4–16** (kisi dari 16³ hingga 256³).
  * Referensi **OBS CLUT** 16-bit (512×512 px, kisi 64³ dalam tata letak ubin 8×8) untuk OBS Studio dan XSplit.
* **Impor dan Dekode Format:**
  * **Tabel raster Hald CLUT dan OBS CLUT:** **PNG** (8/16-bit, RGB/RGBA) dan **TIFF** (8/16-bit, RGB/RGBA, tanpa kompresi atau dengan kompresi **LZW** dan **ZIP/Deflate** dalam urutan byte IBM dan Macintosh).
  * **3D LUT teks dan XML:** **.CUBE** (ukuran kubik apa pun dan rentang DOMAIN_MIN / DOMAIN_MAX, termasuk rentang yang diperluas), **.3DL** (deteksi otomatis kedalaman 8/10/12/16-bit, dukungan tabel shaper masukan), **.CSP** (CineSpace dengan dukungan kurva 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML dengan tabel 3D), dan **.XMP** (hanya 3D LUT tertanam dari profil Adobe Lightroom dan Camera Raw).
  * **Profil warna dan paket gaya:** **.ICC** / **.ICM** (profil warna perangkat dengan tag A2B0/B2A0 / mft1/mft2/mAB/mBA) dan **.COSTYLEPACK** (paket gaya Capture One dengan berkas **.ICC** dan **.COSTYLE** tertanam) disertai ekstraksi otomatis seluruh tabel dari arsip paket.
  * **1D LUT teks:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** dengan perluasan langsung kurva 1D ke kisi 3D tujuan saat ekspor (atau ke **65³** dalam mode **“Sesuai Sumber (1:1)”**).
  * **Arsip dan folder:** pembacaan folder secara rekursif otomatis saat seret-lepas dan ekstraksi arsip **ZIP** dengan penyaringan duplikat.
  * **Alur pemrosesan streaming hemat memori:** tabel 1D disimpan dalam antrean sebagai kurva asli dan diperluas ke kisi 3D satu berkas demi satu berkas saat ekspor, sedangkan tabel 3D besar (di atas 65³) membebaskan RAM segera setelah pemeriksaan impor dan dimuat sesuai permintaan.
* **Kontrol Kualitas dan Diagnostik:**
  * Pemeriksaan header berkas, kedalaman warna, model warna (penolakan CMYK dan skala abu-abu), rasio persegi, dan resolusi yang valid pada tabel raster.
  * Analisis otomatis kubus 3D untuk mendeteksi tabel kosong (identity), derau dan butiran, penajaman (sharpening / mikrokontras), patahan kurva, dan ketidakseragaman spasial (vinyet, gradien, masker).
* **Konversi Batch dan Pengemasan:**
  * Pemuatan banyak berkas sekaligus melalui seret-lepas atau dialog pemilihan dengan pengelolaan antrean yang fleksibel (seleksi, inversi, pengurutan, penghapusan) dan pengabaian otomatis operasi kosong (konversi berkas ke format dan ukuran yang persis sama).
  * Interpolasi 3D tetrahedral pada titik referensi (jika kisi masukan dan keluaran berbeda) untuk presisi konversi tertinggi.
  * Pengemasan berkas yang dihasilkan ke dalam satu arsip **ZIP** dengan penataan subfolder otomatis saat beberapa format keluaran dipilih.
* **Ekspor:**
  * **.CUBE** — standar industri dengan presisi titik mengambang 32-bit (32-bit float).
  * **.3DL** — format bilangan bulat 12-bit (0–4095) dengan tabel shaper 10-bit (0–1023).
  * **.CSP** — format CineSpace dengan presisi titik mengambang 32-bit (semua kurva dipanggang langsung ke dalam kubus 3D).
  * **.VLT** — format 12-bit untuk kamera Panasonic VariCam dan Lumix (kisi tetap 17³ dan penyesuaian otomatis nama berkas ke standar 8.3).
  * **.XMP** — profil kreatif Adobe Lightroom dan Camera Raw dengan tabel 3D tertanam.
  * **.ICC** — profil warna perangkat dengan tabel konversi A2B0 (mft2).
  * **.COSTYLEPACK** — paket gaya siap pakai untuk Capture One dengan berkas **.ICC** dan **.COSTYLE**.
  * **OBS CLUT** — gambar raster **PNG** 16-bit tanpa kehilangan kualitas (512×512 px, kisi 64³ dalam tata letak 8×8 ubin).
* **Monitor Visual dan Kontrol:**
  * Pemilihan ruang warna pratinjau (**sRGB** / **Display P3**) dengan deteksi otomatis dukungan monitor.
  * Perbandingan sebelum / sesudah secara waktu nyata dengan tirai geser, pergantian mode cepat («Tirai», «LUT», «Asli»), dan pengaturan intensitas LUT (0–100%).
  * 9 bagan kalibrasi prosedural dengan penjelasan terintegrasi dan pemuatan hingga 15 foto kustom dengan penyimpanan opsional antar-sesi.
  * Penyimpanan cepat cuplikan perbandingan ke **JPG** atau **PNG** (dengan pengaturan kualitas dan format utama di Pengaturan serta penyimpanan ke kedua format melalui tombol <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> dan <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Lokalisasi penuh antarmuka dan dokumentasi bawaan ke dalam 20 bahasa dengan peralihan instan dan pintasan keyboard.

## Referensi Format Berkas

| Format | Jenis | Tempat Penggunaan | Karakteristik |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Teks (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, dll. | Standar industri titik mengambang universal. Mendukung ukuran kisi apa pun. |
| **.3DL** | Teks (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, kotak LUT profesional | Menggunakan nilai bilangan bulat (umumnya 10- atau 12-bit) dengan tabel shaper. |
| **.CSP** | Teks (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Format titik mengambang dengan dukungan kurva 1D pendahuluan (pre-LUT). |
| **.VLT** | Teks (1D / 3D) | Kamera Panasonic VariCam dan seri Lumix (S1H, S5, S5II, GH5, GH6, dll.) | Kisi tetap **17×17×17** dan nama berkas hingga **8 karakter** (konverter menyesuaikan nama secara otomatis). |
| **.XMP** | XML / Profil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Profil kreatif dengan 3D LUT tertanam. Preset dengan penggeser pengembangan tidak didukung secara langsung. |
| **.ICC / .ICM** | Profil biner (3D) | Manajemen warna sistem, Photoshop, Capture One, Affinity Photo | Profil warna perangkat dengan tabel konversi multidimensi (A2B0 / B2A0). |
| **.COSTYLEPACK** | Paket gaya (3D) | Capture One | Paket gaya Capture One dengan **.ICC** dan **.COSTYLE** tertanam. Saat impor, seluruh tabel diekstrak dari paket. |
| **Hald CLUT** | Raster (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, transfer preset dari editor foto | Kubus warna yang dibentangkan menjadi gambar persegi (**Level 4–16**). |
| **OBS CLUT** | Raster (**PNG**) | OBS Studio, XSplit Broadcaster | Tabel ubin **64³** berukuran **512×512 px** (8×8 ubin). Dimuat secara instan ke memori video. |

## Cara memilih ukuran kisi output (kepadatan kubus)

Ukuran kisi menentukan berapa banyak titik kontrol di&nbsp;sepanjang masing-masing dari tiga sumbu (Red, Green, Blue) yang disimpan oleh tabel 3D&nbsp;LUT. Semakin banyak titik, semakin presisi dan halus transisinya&nbsp;— tetapi ukuran file dan beban sistem saat penghitungan ulang warna juga meningkat.

| Kisi | Titik kontrol | Tujuan dan kompatibilitas |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Pilihan ringan dan cepat untuk kamera dan monitor kamera (satu-satunya ukuran untuk **.VLT**). Karena jumlah titiknya sedikit, akurasi reproduksi warnanya lebih rendah. |
| **25×25×25** | 15&nbsp;625 | Kompromi ringkas antara kecepatan pemrosesan dan kehalusan transisi tonal saat akurasi warna tertinggi tidak terlalu kritis. |
| **32×32×32** | 32&nbsp;768 | Ukuran kisi genap asli untuk program Adobe (meski mendukung ukuran lain tanpa masalah). Dihitung secara perangkat keras dengan sangat cepat. |
| **33×33×33** | 35&nbsp;937 | **Standar industri** untuk DaVinci Resolve, Final Cut Pro, kamera modern, dan monitor. Memberikan presisi tinggi tanpa penyimpangan warna yang terlihat serta pemrosesan cepat. |
| **64×64×64** | 262&nbsp;144 | Presisi tinggi dengan kisi genap untuk pemrosesan perangkat keras real-time (khas untuk **Hald CLUT Level&nbsp;8** dan **OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Presisi maksimal untuk produksi sinema (DaVinci Resolve, Autodesk Flame, Baselight) dan pengarsipan master LUT. Kurang cocok untuk real-time karena kepadatan tinggi dan sisi ganjil. |
| **Sama seperti sumber (1:1)** | Seperti pada file sumber | Mempertahankan kepadatan kubus asli tanpa menghitung ulang kisi (praktis saat konversi timbal balik antara **.CUBE** dan **.3DL**). |

> [!NOTE]
> **Kisi genap atau ganjil?** Di&nbsp;dalam program dan perangkat keras, tabel 3D&nbsp;LUT dengan sisi genap (**32³**, **64³**) diproses secara perangkat keras sedikit lebih cepat daripada padanannya yang ganjil karena ukurannya merupakan kelipatan pangkat dua. Namun, tabel dengan sisi ganjil (**17³**, **33³**, **65³**) mengonversi warna dengan lebih akurat karena memiliki titik kontrol yang tepat untuk abu-abu netral (50%).
>
> Oleh karena itu, untuk materi foto, video, dan sinema, tabel ganjil lebih disarankan, sedangkan untuk siaran langsung (livestream), tabel genap adalah pilihan ideal.

---

> [!TIP]
> **Level Hald CLUT mana yang harus dipilih untuk ekspor dari editor?** Untuk kisi output **33³**, bagan referensi **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** sudah lebih dari cukup. Jika Anda menyiapkan master LUT **65³**, gunakan **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** atau **Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
