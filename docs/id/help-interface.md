# Ringkasan Antarmuka dan Modul Program

Jendela **Aura LUT Converter** dibagi menjadi bilah atas dengan menu utama serta tiga modul kerja yang mencakup seluruh alur: mulai dari membuat templat Hald CLUT hingga konversi batch dan pemeriksaan visual.

## 1. Menu Utama

* **Gamut warna (`sRGB` / `Display P3`)** — pengalih profil warna area pratinjau.
* **Pintasan** — lembar contekan pintasan keyboard.
* **Bantuan** — panduan langkah demi langkah, contekan editor foto, referensi format, dan FAQ.
* **Tentang** — kemampuan program, daftar fitur lengkap, dan informasi versi.
* **Bahasa** — pengalih bahasa untuk antarmuka dan dokumentasi.

## 2. Generator Identity Hald CLUT

Modul di pojok kiri atas membuat bagan referensi netral tanpa koreksi warna (PNG 16-bit lossless) untuk menangkap penyesuaian warna dari editor mana pun:

* **Level 4–16** — menghasilkan Hald CLUT persegi yang setara dengan kisi 3D dari **16³** hingga **256³**.
* **OBS CLUT (64³)** — membuat Hald CLUT dengan struktur ubin untuk OBS Studio dan XSplit.

## 3. Konverter LUT Batch

Modul kerja utama di kolom kiri untuk mendekode, memeriksa, dan mengonversi file menggunakan interpolasi tetrahedral:

* **Filter Hald input** — menyaring Hald CLUT raster dengan dimensi yang tidak diinginkan sebelum konversi (`Otomatis` memungkinkan konversi semua ukuran yang didukung).
* **Format LUT output** — format LUT saat ekspor. Dapat memilih beberapa opsi sekaligus.
* **Ukuran kisi output** — menentukan kepadatan kubus 3D tujuan (`Otomatis` mempertahankan dimensi asal, `.VLT` dikunci pada **17³**, `OBS CLUT` pada **64³**).
* **Antrean file yang diimpor** — mendukung seret & lepas, pemilihan ganda, dan penghapusan file dari antrean. Menandai file yang ditolak dan memperingatkan potensi masalah.

## 4. Pratinjau LUT

Modul interaktif di kolom kanan untuk memeriksa LUT yang dipilih di antrean secara instan:

* **Jendela pratinjau** — memiliki tiga mode: tirai pembanding (default), dengan LUT, dan tanpa LUT.
* **Intensitas LUT (0%–100%)** — mengatur kekuatan LUT yang diterapkan secara halus. Klik dua kali pada label atau nilai persentase akan mengatur ulang penggeser ke 100%.
* **Kontrol tampilan** — tombol untuk mengaktifkan dan menonaktifkan pratinjau serta pengalih mode.
* **Bagan uji dan foto** — bagan kalibrasi bawaan dan foto yang Anda unggah.

<br>

> [!NOTE]
> Arahkan kursor ke ikon <span data-icon="info"></span> dan <span data-icon="help"></span> di samping kontrol antarmuka untuk melihat tips terperinci tentang cara kerjanya.
