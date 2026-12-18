# Riwayat Versi

## v1.2

### Baru
* Menambahkan penggeser intensitas LUT yang halus (0%–100%) di panel pratinjau dengan akselerasi perangkat keras dan pengaturan ulang ke 100% melalui klik ganda pada label atau nilai persentase.
* Menambahkan tombol **Hapus yang bermasalah** di bagian atas antrean untuk membersihkan file yang bermasalah, dilewati, dan memiliki peringatan diagnostik dalam satu klik.
* Menambahkan pintasan keyboard baru untuk pemilihan dalam daftar file: pilih semua, batalkan pilihan, balikkan pilihan, alihkan pilihan baris saat ini, dan alihkan pilihan sambil berpindah ke atas/bawah (semua pintasan tercantum di panduan cepat).
* Menambahkan panduan singkat **Ringkasan Antarmuka dan Modul Program** di bagian **Bantuan** dalam seluruh 20 bahasa.
* Menambahkan notifikasi otomatis saat versi baru dirilis dengan akses cepat ke riwayat versi.

### Diubah
* Nomor versi saat ini kini ditampilkan di samping judul utama di bagian atas program.
* Nomor versi yang digunakan untuk membuat file disematkan ke dalam komentar tajuk file .CUBE dan .3DL yang diekspor. Ini membantu mendiagnosis kesalahan konversi lebih cepat jika ditemukan.
* Mendesain ulang panduan cepat **Pintasan** menjadi tata letak modular dua kolom dengan ikon tindakan mouse dan simbol tombol macOS.
* Memindahkan tombol aktif/nonaktif pratinjau ke tombol <kbd>0</kbd> dan menambahkan <kbd>\</kbd> sebagai pintasan alternatif untuk mode tampilan terpisah.
* Menyempurnakan tata letak dan latar belakang dialog konfirmasi penghapusan.
* Melakukan refaktorisasi manajemen antrean file, jendela konfirmasi, dan perenderan pratinjau menjadi modul terpisah yang bersih dengan pembaruan pilihan secara instan.

### Diperbaiki
* Pintasan mode tampilan pratinjau (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) kini berfungsi dengan andal pada keyboard utama di tata letak keyboard apa pun.
* Memperbaiki penguncian titik awal saat memilih rentang file menggunakan <kbd>Shift</kbd> + Klik di antrean file.
* Menyamakan ukuran ikon informasi dan bantuan di antarmuka dan dokumentasi.

## v1.1

### Baru
* Menambahkan kemampuan untuk memilih file yang tidak valid dan tidak didukung di antrean (dengan klik atau keyboard) untuk dihapus dengan cepat menggunakan <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Menambahkan pemilihan beberapa file di antrean menggunakan <kbd>Ins</kbd>, mouse, dan tombol pengubah dengan penghitung file terpilih serta dialog konfirmasi penghapusan (semua pintasan tercantum di panduan cepat).
* Menampilkan ikon kesalahan di tengah area pratinjau saat file yang tidak valid dipilih.
* Menambahkan tombol pergantian cepat mode tampilan (Tampilan terpisah, Dengan LUT, Tanpa LUT) di samping daftar bagan uji.

### Diubah
* Mengganti font MPLUSRounded1c dengan font variabel Noto Sans JP dan menyeragamkan penamaan font CJK dalam gaya dokumentasi.
* Mempersingkat pesan kesalahan validasi file dan format di seluruh 20 bahasa.
* Menetapkan ulang tombol <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd>, dan <kbd>End</kbd> untuk navigasi antrean file, serta memindahkan pergantian mode pratinjau ke <kbd>/</kbd>, <kbd>+</kbd>, dan <kbd>-</kbd>.
* Menggambar ulang ilustrasi maskot area pratinjau.
* Mengubah urutan lencana di bagian atas file README.

### Diperbaiki
* Mengatasi pesan kesalahan panjang yang terpotong menjadi dua baris dan menumpuk pada ikon di antrean file.
* Meratakan indentasi kiri untuk daftar bernomor, daftar berpoin, dan daftar tugas di dalam bagian lipat pada dokumentasi.
* Memastikan pengguliran antrean file yang mulus tanpa memotong bingkai item aktif saat bernavigasi dengan keyboard.

## v1.0

Rilis publik pertama **Aura LUT Converter** — aplikasi web mandiri tanpa dependensi eksternal untuk membuat, mengonversi, mendiagnosis, dan mempratinjau LUT 3D dan 1D secara lokal di browser.

### Fitur Utama
* **Generator Referensi:** templat PNG 16-bit lossless Hald CLUT (level 4–16) dan OBS CLUT (tata letak ubin 8×8).
* **Impor dan Ekspor Multi-Format:** dukungan penuh untuk .CUBE, .3DL (dengan tabel shaper 10-bit), .VLT (Panasonic VariCam / Lumix dengan penamaan file otomatis 8.3), 1D LUT (.1DLUT, .1DL, .ILUT, .LUT), serta gambar PNG / TIFF 8/16-bit Hald dan OBS CLUT.
* **Interpolasi 3D Presisi Tinggi:** interpolasi tetrahedral untuk ukuran kisi kustom (17³, 25³, 32³, 33³, 64³, 65³, atau 1:1).
* **Diagnostik LUT Cerdas:** deteksi otomatis tabel kosong (identity), butiran film dan derau, halo penajaman, serta ketidakrataan spasial (vignette dan gradien).
* **Pratinjau Sebelum / Sesudah Waktu Nyata:** tirai interaktif, dukungan ruang warna sRGB dan Display P3, 8 bagan uji prosedural, dan pemuatan foto pribadi.
* **20 Bahasa dan Dokumentasi Offline:** pelokalan penuh antarmuka, dokumentasi bawaan, dan file README.
