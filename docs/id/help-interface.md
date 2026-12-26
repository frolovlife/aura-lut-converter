# Mulai Cepat & Ringkasan Antarmuka

## Mulai Cepat

Jika Anda hanya ingin mengonversi satu atau beberapa LUT tanpa pengaturan tambahan:

1. **Tambahkan berkas** — seret LUT yang diinginkan (atau seluruh folder / arsip ZIP) langsung ke area impor di panel kiri atau klik area tersebut untuk memilih berkas secara manual.
2. **Pilih format keluaran** — centang format yang diinginkan pada daftar (misalnya, **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK**, atau **OBS CLUT**).
3. **Klik «Konversi»** — program akan memeriksa LUT dari kesalahan, melakukan penghitungan sesuai kisi yang dipilih, dan menawarkan untuk menyimpan berkas jadi atau arsip ZIP terstruktur.

Jika Anda ingin membuat LUT sendiri dari awal, mengatur parameter konversi secara mendetail, atau memilih LUT terbaik secara visual pada bagan kalibrasi dan foto Anda sendiri, simak ringkasan seluruh modul program di bawah ini.

---

## Ringkasan Modul Program

Jendela **Aura LUT Converter** terbagi menjadi bilah atas berisi menu utama dan tiga panel dengan empat modul kerja yang mencakup seluruh siklus pengolahan warna.

### 1. Menu Utama

* **Pintasan Keyboard** — daftar lengkap kombinasi tombol untuk sistem operasi Anda.
* **Pengaturan** — pemilihan ruang warna pratinjau (**sRGB** / **Display P3**), pengaturan tampilan modul, perilaku antrean dan notifikasi, format dan kualitas tangkapan layar, penyimpanan pengaturan dan foto unggahan antar-sesi, serta parameter diagnostik LUT.
* **Bantuan** — panduan langkah demi langkah, contekan editor foto, spesifikasi teknis, serta tanya jawab.
* **Tentang** — ringkasan fitur, riwayat versi, dan informasi pembuat.
* **Bahasa** — peralihan instan bahasa antarmuka dan dokumentasi (20 bahasa).

### 2. Generator Identity Hald CLUT

Modul di bagian atas panel kiri (dapat dinonaktifkan di [pengaturan](help-settings.md)) membuat tabel referensi netral tanpa koreksi warna (**PNG** 16-bit tanpa kehilangan kualitas) untuk merekam olahan warna dari editor mana pun:

* **Level 4–16** — menghasilkan **Hald CLUT** persegi yang setara dengan kisi 3D dari **16³** hingga **256³**.
* **OBS CLUT (64³)** — membuat **Hald CLUT** berstruktur ubin (8×8 ubin, 512×512 px) untuk OBS Studio dan XSplit.

### 3. Konverter

Modul kerja utama di panel kiri untuk mendekode, memeriksa, dan menghitung ulang berkas melalui interpolasi 3D tetrahedral:

* **Area Impor & Antrean Berkas** — menerima berkas satuan, seluruh folder, dan arsip ZIP melalui Drag & Drop atau penjelajah berkas, serta otomatis menyaring duplikat. Dilengkapi alat seleksi massal, inversi, pengurutan, dan pembersihan; memeriksa setiap LUT dan memberi peringatan atas berkas kosong (identity), derau, penajaman, patahan kurva, atau vinyet.
* **Format LUT Keluaran** — format ekspor. Anda dapat memilih beberapa format sekaligus — program akan menyusun hasilnya ke dalam subfolder di dalam satu arsip ZIP.
* **Ukuran kisi keluaran** — menentukan kepadatan kubus 3D akhir («1:1» mempertahankan kepadatan asal, **.VLT** dikunci pada **17³**, dan **OBS CLUT** pada **64³**).

### 4. Monitor Visual

Modul interaktif di panel tengah untuk pemeriksaan visual instan terhadap LUT yang dipilih di antrean:

* **Jendela pratinjau** — secara bawaan pratinjau dalam keadaan nonaktif; setelah diaktifkan bekerja dalam tiga mode: **«Tirai»** (tampilan terpisah dengan tirai), **«LUT»**, dan **«Asli»**.
* **Kontrol Tampilan** — mengaktifkan dan menonaktifkan tampilan serta tombol pengalih mode tampilan.
* **Intensitas LUT (0–100%)** — mengatur kekuatan penerapan LUT secara halus. Klik ganda pada label atau nilai persentase akan mengembalikan penggeser ke 100%.
* **Navigasi Galeri & Cuplikan** — tombol «Sebelumnya» dan «Berikutnya» untuk menelusuri bagan kalibrasi dan foto di galeri, serta tombol simpan cepat untuk tangkapan perbandingan.

### 5. Galeri Bagan Kalibrasi & Foto

Modul di panel kanan untuk memilih gambar tempat pengujian kerja LUT:

* **Bagan Kalibrasi** — 9 bagan kalibrasi bawaan untuk menilai warna kulit, kehalusan gradasi, serta pemotongan di area terang dan bayangan beserta catatan penjelasan terperinci untuk setiap bagan.
* **Foto Kustom** — kemampuan mengunggah hingga 15 foto milik sendiri untuk menguji LUT pada bidikan nyata dan menyimpannya antar-sesi bila diperlukan.

Setiap gambar mini di galeri memiliki sakelarnya sendiri yang mengatur keikutsertaannya dalam penelusuran berurutan. Saat sakelar aktif, bagan atau foto ikut ditampilkan ketika berpindah menggunakan tombol panah <kbd>←</kbd> / <kbd>→</kbd> di keyboard dan tombol «Sebelumnya» / «Berikutnya» di bawah jendela pratinjau.

Jika gambar mini yang tidak diperlukan dinonaktifkan, gambar tersebut tidak dihapus dari galeri, melainkan dilewati saat penelusuran — sehingga Anda dapat menyusun set kerja ringkas berisi dua atau tiga bidikan maupun bagan yang sesuai dan beralih cepat hanya di antaranya.

Selain itu, pada judul subbagian «Bagan» dan «Foto Saya» terdapat sakelar utama yang memungkinkan Anda mematikan sekaligus semua bagan atau seluruh foto yang diunggah dalam satu klik (dengan syarat setidaknya satu item aktif tersisa di subbagian sebelahnya) dan mengaktifkan kembali sekaligus semua bagan atau foto yang sebelumnya aktif sebelum dimatikan bersama.
<br>

> [!NOTE]
> Arahkan kursor ke ikon <span data-icon="tipInfo"></span> dan <span data-icon="tipHelp"></span> di samping elemen antarmuka untuk melihat petunjuk terperinci mengenai cara kerjanya.
