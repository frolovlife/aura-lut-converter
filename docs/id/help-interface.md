# Ringkasan Antarmuka dan Modul Program

Jendela **Aura LUT Converter** dibagi menjadi bilah atas dengan menu utama serta tiga modul kerja yang mencakup seluruh alur: mulai dari membuat templat Identity Hald CLUT hingga konversi batch dan pemeriksaan visual.

## 1. Menu Utama

* **Gamut warna (`sRGB` / `Display P3`)** — mengalihkan profil warna area pratinjau (`Display P3` aktif pada monitor dan browser yang mendukung gamut warna luas).
* **Pintasan** — membuka lembar contekan pintasan keyboard dan tindakan mouse untuk antrean, pratinjau, dan jendela dokumentasi.
* **Bantuan** — panduan langkah demi langkah, contekan editor foto, referensi format, dan FAQ.
* **Tentang** — kemampuan program, daftar fitur lengkap, dan informasi versi.
* **Bahasa** — peralihan instan antarmuka dan seluruh dokumentasi di antara 20 bahasa.

## 2. Generator Identity Hald CLUT

Modul di pojok kiri atas membuat bagan referensi netral tanpa koreksi warna (PNG 16-bit lossless) untuk menangkap penyesuaian warna dari editor mana pun:

* **Level 4–16** — menghasilkan Hald CLUT persegi yang setara dengan kisi 3D dari **16³** hingga **256³** (keseimbangan optimal antara kecepatan dan presisi adalah **Level 8**, **64³**).
* **OBS CLUT (64³)** — membuat bagan persegi **512×512 px** dengan struktur ubin yang siap digunakan untuk filter **Terapkan LUT** di OBS Studio.

## 3. Konverter LUT Batch

Modul kerja utama di kolom kiri untuk mendekode, memeriksa, dan mengonversi file menggunakan interpolasi tetrahedral:

* **Filter ukuran input** — menyaring Hald CLUT raster dengan dimensi yang tidak diinginkan sebelum konversi (`Otomatis` memungkinkan konversi semua ukuran yang didukung).
* **Format output** — pilihan ganda `.CUBE`, `.3DL`, `.VLT`, dan `OBS CLUT`. Jika beberapa format dipilih sekaligus, arsip ZIP hasilnya akan memisahkannya ke dalam folder tersendiri.
* **Ukuran kisi output** — menentukan kepadatan kubus 3D tujuan (`Otomatis` mempertahankan dimensi asal; `.VLT` dikunci pada **17³**, `OBS CLUT` pada **64³**).
* **Antrean file** — mendukung seret & lepas, pemilihan ganda, dan penghapusan file (semua pintasan keyboard dan mouse tersedia di lembar contekan pada menu utama).
* **Diagnostik dan pembersihan** — otomatis menandai file tidak valid dan memperingatkan potensi masalah (LUT kosong tanpa perubahan, pemotongan rentang, lonjakan warna tajam). Tombol **Hapus yang tidak valid** membersihkan file bermasalah dari antrean dalam satu klik.

## 4. Pratinjau LUT

Modul interaktif di kolom kanan untuk memeriksa LUT yang dipilih di antrean secara instan:

* **Jendela perbandingan** — menyeret tirai pembanding akan membandingkan gambar asli (kiri) dengan hasil LUT (kanan).
* **Intensitas LUT (0%–100%)** — mengatur kekuatan LUT yang diterapkan secara halus. Klik dua kali pada label atau nilai persentase akan mengatur ulang penggeser ke **100%**.
* **Bagan uji dan foto pribadi** — 8 bagan kalibrasi bawaan (campuran sinema, warna kulit, bagan 24-patch, gradasi, clipping, sistem zona, vectorscope, dan gamut warna) serta unggah gambar milik Anda sendiri.
* **Kontrol tampilan** — tombol mata mengaktifkan dan menonaktifkan pratinjau, sementara pengalih mode di samping daftar beralih cepat antara **Tirai**, **Dengan LUT**, dan **Tanpa LUT**.
