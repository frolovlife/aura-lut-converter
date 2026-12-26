# Pengaturan Program

Panduan terperinci untuk semua bagian menu **Pengaturan**, aturan pemilihan ruang warna pratinjau (**sRGB** / **Display P3**), serta parameter lanjutan pemrosesan rentang tonal saat mengonversi LUT.

## 1. Penyimpanan Parameter

Bagian ini mengatur pengaturan dan data kerja apa saja yang diingat **Aura LUT Converter** di penyimpanan lokal peramban Anda antar-sesi:

* **Ukuran kisi (di pembuat)** — mengingat level **Hald CLUT** yang dipilih (Level 4–16 atau OBS CLUT) di pembuat referensi.
* **Format LUT keluaran** — menyimpan format ekspor yang Anda centang (**.CUBE**, **.3DL**, **.XMP**, dll.).
* **Ukuran kisi keluaran** — mengingat kepadatan kubus akhir yang dipilih (17³–65³ atau «1:1»).
* **Status pratinjau** — mengingat apakah monitor visual dalam keadaan aktif atau nonaktif, serta mode tampilan yang dipilih («Tampilan terpisah», «Hanya LUT», atau «Asli»).
* **Foto yang diunggah** — menyimpan foto kustom yang Anda tambahkan (hingga 15 bidikan) ke dalam basis data peramban agar tidak perlu memuatnya ulang setiap kali program dibuka.
* **Bagan dan foto aktif** — menyimpan status semua sakelar individual maupun sakelar utama di galeri bagan kalibrasi dan foto pengguna.
* **Bagan uji atau foto saat ini** — mengingat bagan atau foto tertentu yang sedang terbuka di monitor visual saat tab ditutup.

> [!NOTE]
> Semua pengaturan dan foto yang disimpan hanya tersimpan secara lokal di peramban Anda dan tidak pernah dikirim ke jaringan. Dalam mode penyamaran (jendela privat), peramban akan menghapus data ini segera setelah jendela ditutup.

## 2. Opsi

Pengaturan umum tampilan antarmuka, reproduksi warna monitor visual, dan penyimpanan cuplikan perbandingan:

* **Tampilkan pembuat Hald CLUT** — menampilkan atau menyembunyikan modul pembuat referensi di panel kiri. Praktis dinonaktifkan jika Anda hanya bekerja dengan LUT yang sudah ada dan ingin memberi ruang lebih luas untuk antrean berkas.
* **Display P3 alih-alih sRGB** — mengalihkan gamut warna monitor visual dari **sRGB** standar ke **Display P3** yang diperluas (opsi ini hanya aktif jika layar dan peramban Anda mendukung gamut warna lebar P3).
* **Cuplikan dalam PNG alih-alih JPG** — menetapkan format utama penyimpanan cuplikan (untuk tombol di bawah monitor visual dan tombol <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Secara bawaan cuplikan disimpan sebagai **JPG** yang ringan. Jika opsi ini diaktifkan, **PNG** tanpa kehilangan kualitas menjadi format utama, sedangkan kombinasi <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> selalu menyimpan dalam format alternatif.
* **Kualitas JPG** — tingkat kompresi saat menyimpan cuplikan perbandingan dalam format **JPG** (bawaan: 92 — keseimbangan optimal antara kualitas dan ukuran berkas).

### sRGB atau Display P3: mengapa sebaiknya tidak mengaktifkan Display P3 tanpa keperluan

Sekilas mode **Display P3** tampak selalu lebih baik selama monitor mendukungnya. Pada praktiknya tidak demikian — dalam sebagian besar skenario kerja, mempertahankan **sRGB** standar adalah pilihan yang lebih tepat:

1. **Sebagian besar LUT dibuat untuk Rec.709 / sRGB.** LUT kreatif klasik untuk video, siaran langsung, media sosial, dan publikasi web dirancang untuk gamut warna **sRGB** (dan **Rec.709** yang sangat dekat dengannya). Jika koordinatnya dipaksa direntangkan ke segitiga **Display P3** yang lebih lebar, rona merah, hijau, dan jingga jenuh akan tampak terlalu jenuh secara buatan dan neon — penonton di layar biasa akan melihat gambar yang sangat berbeda dari tampilan di layar Anda.
2. **Bagan kalibrasi bawaan dan sebagian besar foto memiliki profil sRGB.** Jika Anda menampilkan gambar sRGB biasa dalam mode **Display P3**, saturasi warna di layar akan tampak «menggelembung» secara visual dan Anda tidak akan melihat efek sebenarnya dari LUT yang sedang ditinjau.
3. **Kapan Display P3 benar-benar diperlukan:** aktifkan mode ini hanya ketika Anda secara sengaja memeriksa LUT untuk alur kerja gamut lebar (misalnya penyuntingan dalam **Display P3** / **DCI-P3** untuk perangkat Apple atau proyeksi bioskop) dan menggunakan gambar uji gamut lebar yang sesuai.

## 3. Pengaturan Lanjutan

Parameter di blok ini ditujukan bagi pengguna tingkat lanjut yang bekerja dengan tabel transformasi logaritmik (Log), HDR, atau non-standar. Secara bawaan ketiga sakelar dalam keadaan nonaktif — ini merupakan mode yang paling optimal dan dapat diprediksi untuk sebagian besar tugas.

### Pertahankan rentang yang diperluas

Sebagian besar 3D LUT standar bekerja pada rentang nilai sinyal ternormalisasi dari 0.0 (hitam pekat) hingga 1.0 (putih puncak). Namun, beberapa tabel dalam format **.CUBE** dan **.CSP** menggunakan rentang masukan dan keluaran yang diperluas (DOMAIN_MIN / DOMAIN_MAX) melampaui batas 0.0–1.0 (misalnya dari -0.1 hingga 1.5 untuk cadangan di area bayangan dan sorotan saat bekerja dengan materi Log atau HDR).

* **Saat nonaktif (bawaan):** LUT keluaran disesuaikan ke rentang standar 0.0–1.0, yang menjamin kompatibilitas penuh dengan semua editor video, kamera, monitor kamera, dan format yang tidak mendukung batas sinyal non-standar (seperti **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT**, dan **OBS CLUT**).
* **Saat aktif:** saat mengekspor ke format titik mengambang (**.CUBE** dan **.CSP**), konverter mempertahankan batas diperluas asli DOMAIN_MIN / DOMAIN_MAX serta nilai di luar 0.0–1.0 tanpa memotong cadangan di sorotan maupun bayangan.

> [!WARNING]
> Aktifkan penyimpanan rentang yang diperluas hanya jika Anda yakin perangkat lunak penyuntingan atau alur kerja Anda membaca DOMAIN_MIN / DOMAIN_MAX serta nilai negatif / super-cerah dengan benar. Beberapa program dan pemutar mengabaikan header domain non-standar atau menyebabkan pergeseran kontras dan warna.

### Lutut lembut di batas rentang

Jika LUT sumber berisi nilai yang melampaui rentang standar 0.0–1.0, tetapi Anda mengonversinya ke rentang standar (saat opsi **Pertahankan rentang yang diperluas** nonaktif atau format tujuan hanya mendukung 0.0–1.0), muncul pertanyaan: apa yang harus dilakukan terhadap puncak yang tidak muat dalam 0.0–1.0?

* **Saat nonaktif (pemotongan keras / Hard Clip, bawaan):** semua nilai di bawah 0.0 dan di atas 1.0 dipotong secara ketat pada batas rentang. Di dalam rentang kerja 0.0–1.0 sendiri, matematika kurva tetap 100% tidak tersentuh.
* **Saat aktif (lutut lembut / Soft Knee):** di dekat batas bawah dan atas rentang diterapkan pembulatan kompresi halus (roll-off) yang menempatkan puncak berlebih secara lembut ke dalam 0.0–1.0 tanpa pemotongan mendadak maupun tangga tajam di bayangan dalam dan sorotan terang.

> [!TIP]
> Jika Anda mengonversi LUT artistik Log-to-Rec.709 dengan pantulan sangat terang ke **.CUBE** atau **.VLT** biasa untuk kamera dan melihat «tangga» pemotongan tajam di sorotan, cobalah mengaktifkan **Lutut lembut di batas rentang**. Untuk LUT teknis dan pengukuran, biarkan sakelar ini nonaktif agar tidak memengaruhi linearitas di tepi rentang.

### Kecualikan 1D Pre-LUT dari .CSP

Format CineSpace (**.CSP**) memungkinkan penyimpanan di dalam satu berkas tidak hanya kubus 3D itu sendiri, tetapi juga kurva satu dimensi pendahuluan (1D Pre-LUT) yang diterapkan pada sinyal *sebelum* masuk ke tabel 3D (sering digunakan untuk konversi dari Log ke tampilan linear atau berkode gamma).

* **Saat nonaktif (bawaan):** saat mengimpor **.CSP**, konverter memperhitungkan kurva 1D pendahuluan dan memanggangnya dengan rapi bersama kubus 3D utama agar LUT akhir menghasilkan gambar yang persis sama seperti di CineSpace.
* **Saat aktif:** kurva 1D pendahuluan diabaikan saat mengimpor **.CSP**, dan hanya kubus 3D murni yang diekstrak dari berkas. Ini berguna ketika 1D Pre-LUT masukan dalam **.CSP** melakukan konversi ruang warna (misalnya Log-to-Lin) yang sudah Anda lakukan melalui simpul terpisah atau pengaturan Color Management di editor Anda.

## 4. Debugging

Bagian layanan di kolom kanan menu Pengaturan untuk mendiagnosis kerja parser dan perakitan berkas:

* **Pencatatan log parser impor** — mencatat ke dalam log internal informasi teknis terperinci mengenai pengenalan header, kisi, kedalaman bit, dan pemeriksaan kualitas berkas yang dimuat.
* **Pencatatan log ekspor dan perakitan** — merekam tahapan interpolasi, transformasi rentang, pengemasan berkas, dan pembuatan arsip akhir.
* **Simpan log (.log)** — mengunduh log debug teks yang terkumpul ke disk. Berguna saat mencari penyebab perilaku tidak biasa pada berkas langka atau saat membuat laporan bug (Issue) program di GitHub.
