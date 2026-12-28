# Riwayat Versi

## v2.1

### Baru
* **Alur pemrosesan streaming dengan penggunaan memori minimal.** 1D LUT tidak lagi diperluas menjadi array 3D yang berat saat diimpor: hanya kurva 1D asli yang disimpan di memori, dirender langsung di GPU pada monitor, dan dikonversi ke kisi 3D satu per satu saat ekspor. Tabel 3D besar (di atas 65³, termasuk Hald CLUT Level 12/16 dan .CUBE 256³) membebaskan RAM segera setelah pemeriksaan impor dan dimuat sesuai permintaan (dengan cache untuk 2 file terakhir serta jeda mikro saat menggulir cepat dengan papan ketik). Mode streaming sedikit memperlambat konversi dan pembukaan frame besar di monitor, tetapi menghemat RAM secara drastis—memungkinkan ratusan tabel berat berada di antrean tanpa mengganggu DaVinci Resolve, Photoshop, atau aplikasi berat lain yang berjalan bersamaan.
* **Indikator pemuatan LUT berat di monitor.** Saat membuka tabel berukuran besar, area pratinjau (termasuk garis pemisah dan pegangan) meredup lembut dengan ikon tunggu di tengah, sementara tombol dan pintasan tangkapan layar dikunci sementara hingga gambar siap.

* **Peringatan saat mengimpor arsip ZIP besar.** Saat mencoba memuat arsip berukuran lebih dari 200&nbsp;MB, program memperingatkan terlebih dahulu tentang risiko kehabisan memori yang dialokasikan peramban saat ekstraksi dan meminta konfirmasi sebelum membuka.
### Perubahan
* **Perenderan GPU penuh pada monitor.** Akselerasi perangkat keras WebGL2 kini mencakup tidak hanya mesin pratinjau utama, tetapi juga seluruh generator bagan uji prosedural.
* **Dukungan adaptif untuk gambar 4K dan layar HiDPI.** Batas resolusi foto pengguna di monitor ditingkatkan menjadi 3840 px (4K), dan resolusi bagan uji secara otomatis menyesuaikan dengan kepadatan piksel layar.

### Perbaikan
* **Impor .CMS (FilmLight Nucoda).** Memperbaiki bug deteksi header yang menyebabkan file .cms yang valid ditolak sebagai tidak didukung.
* **Peringatan palsu pada 1D LUT.** Mengkalibrasi detektor diskontinuitas untuk kurva 1D logaritmik dan film dengan kemiringan awal yang curam.
* **Penyempurnaan antarmuka.** Baris file di antrean kini melebar secara simetris saat bilah gulir tidak ada dan menyesuaikan dengan rapi saat bilah gulir muncul.

## v2.0

Pembaruan arsitektur besar: **Aura LUT Converter** berevolusi dari utilitas sederhana menjadi perangkat studio lengkap untuk olah warna, analisis tabel, dan inspeksi visual.

* **Antarmuka studio tiga panel.** Ruang kerja ditata ulang mengikuti alur kerja sistem color grading profesional: generator tabel referensi dan konverter di kiri, monitor visual besar di tengah, serta galeri bagan uji dan foto di kanan.
* **Format baru, profil warna, dan arsip.** Menambahkan impor dan ekspor **.CSP** (dengan dukungan kurva input 1D Pre-LUT), **profil XMP** untuk Adobe Lightroom dan Camera Raw, profil warna **.ICC** / **.ICM** dan paket gaya **.COSTYLEPACK** untuk Capture One, serta ekstraksi otomatis **arsip ZIP** saat impor.
* **Dukungan 1D LUT yang diperluas.** Mendukung impor tabel 1D profesional kelas studio: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planar dan interleaved), **Truelight Cube**, **Digital Vision Nucoda**, serta **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT**, dan **.TXT**.
* **Kontrol rentang dinamis yang fleksibel.** Menambahkan penyimpanan rentang HDR yang diperluas tanpa pemotongan (untuk **.CUBE** dan **.CSP**), kompresi lembut di batas rentang (*Soft Knee*), serta opsi untuk mengecualikan kurva 1D input saat mengimpor **.CSP**.
* **Mesin GPU perangkat keras untuk monitor visual.** Rendering pratinjau sepenuhnya ditenagai **WebGL2** dengan tekstur 3D perangkat keras dan perhitungan floating-point, meningkatkan kecepatan secara signifikan pada resolusi tinggi dan kisi padat.
* **Kemampuan pratinjau baru.** Menambahkan bagan uji neon dan saturasi tinggi serta penyimpanan cuplikan pratinjau **JPG / PNG** yang dapat disesuaikan kualitasnya.
* **Akurasi diagnostik yang lebih tinggi.** Algoritma analisis LUT disempurnakan sehingga pemeriksaan cacat dan anomali bekerja lebih akurat.
* **Menu pengaturan terpadu.** Seluruh parameter kerja, gamut warna, cuplikan, pemrosesan matematis, dan log debug disatukan di satu tempat pada menu utama dengan penyimpanan opsi yang fleksibel.
* **Antrean file yang lebih fungsional.** Menambahkan seret-dan-lepas untuk mengatur ulang urutan pemrosesan, alat seleksi file yang fleksibel, serta telemetri status tugas yang diperbarui.
* **Kontrol keyboard yang lebih lengkap.** Pintasan keyboard ditingkatkan secara menyeluruh untuk navigasi antrean dan galeri, pengaturan mode monitor, penyimpanan cuplikan, dan pengguliran dokumentasi.
* **Dokumentasi yang ditulis ulang.** Bantuan bawaan disempurnakan, diperluas, dan diselaraskan sepenuhnya dengan arsitektur baru dalam ke-20 bahasa.
* **Identitas visual dan logo baru.** Logo dirancang ulang berdasarkan prinsip minimalisme dan fungsionalisme murni, di mana bentuk mengikuti fungsi secara ketat: kubus ringkas dengan panah terarah mencerminkan esensi konversi LUT dan transformasi warna.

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
