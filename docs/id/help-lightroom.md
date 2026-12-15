# Membuat LUT dari preset Lightroom Classic dan Camera Raw

Panduan lengkap mengenai alat di&nbsp;Lightroom Classic saat mengonversi preset menjadi 3D&nbsp;LUT melalui Hald CLUT. Semua pengaturan dibagi menjadi tiga kelompok berdasarkan seberapa akurat matematika tabel LUT dapat mereproduksinya.

> [!IMPORTANT]
> **RAW versus PNG/TIFF:** Lightroom Classic dan Adobe Camera Raw menggunakan matematika mesin warna yang berbeda untuk **file RAW** dan gambar raster (**JPEG, PNG, TIFF**). Saat mengimpor tabel referensi Hald CLUT (PNG), profil kamera (misalnya *Adobe Color*, *Camera Vivid*, atau profil DCP pihak ketiga) tidak tersedia dan keseimbangan putih dihitung ulang dari Kelvin ke skala relatif `-100…+100`. Karena karakteristik teknis Lightroom itu sendiri, banyak preset RAW tidak dapat ditransfer ke LUT secara otomatis dengan akurasi 100% dan memerlukan sedikit penyesuaian manual sebelum ekspor.

## 1. Ditransfer dengan sempurna (gunakan tanpa ragu)

Alat-alat ini bekerja secara ketat piksel demi piksel&nbsp;— mengubah warna dan kecerahan titik tertentu tanpa bergantung pada piksel di&nbsp;sekitarnya. Semuanya tercatat ke dalam LUT dengan akurasi maksimal:
* **White Balance (Suhu dan Rona&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— pergeseran linear keseimbangan warna (dengan mempertimbangkan konversi Kelvin, lihat di&nbsp;bawah).
* **Exposure (Pencahayaan)**&nbsp;— perubahan linear kecerahan keseluruhan.
* **Saturation (Saturasi)**&nbsp;— perubahan merata saturasi semua warna.
* **Tone Curve (Kurva Nada)**&nbsp;— baik kurva parametrik/titik keseluruhan (RGB) maupun kurva masing-masing saluran (Red, Green, Blue). *Alat terbaik untuk menggantikan penggeser Bayangan dan Sorotan.*
* **HSL&nbsp;/ Color Mixer (Pencampur Warna)**&nbsp;— semua tab: Hue (Rona), Saturation (Saturasi), Luminance (Luminansi).
* **Color Grading (Gradasi Warna&nbsp;/ Pembagian Nada)**&nbsp;— roda warna untuk Shadows, Midtones, Highlights, serta penggeser Blending dan Balance.
* **Calibration (Kalibrasi)**&nbsp;— semua penggeser di&nbsp;bagian paling bawah (Shadows Tint, Red/Green/Blue Primary Hue dan Saturation). Ditransfer dengan sangat baik dan sangat penting bagi sebagian besar preset kreator (pastikan versi pemrosesan terbaru **Process Version&nbsp;5/6** telah dipilih).
* **Black&nbsp;&amp;&nbsp;White (Pencampur Hitam Putih)**&nbsp;— konversi ke monokrom dan pengaturan kecerahan masing-masing warna dalam hitam putih.

## 2. Ditransfer dengan distorsi (sebaiknya ganti dan nolkan)

Alat-alat ini menggunakan algoritma adaptif atau non-linear. Saat direkam ke dalam kisi LUT, fleksibilitasnya hilang dan hasilnya menjadi tidak akurat pada foto nyata:
* **Contrast (Kontras)**&nbsp;— menggunakan kurva adaptif yang melampaui rentang dinamis yang terlihat.
  *Diganti dengan apa:* lengkungkan sedikit bagian bawah dan atas di&nbsp;**Tone Curve**.
* **Vibrance (Getaran Warna)**&nbsp;— melindungi warna kulit, tetapi di&nbsp;dalam LUT perlindungan ini disederhanakan sehingga wajah bisa tampak terlalu oranye.
  *Diganti dengan apa:* atur ke 0&nbsp;dan tingkatkan saturasi masing-masing warna di&nbsp;**HSL**.
* **Highlights dan Shadows (Sorotan dan Bayangan)**&nbsp;— di&nbsp;Lightroom bekerja secara lokal (mempertimbangkan kecerahan area sekitar untuk menjaga detail). Di&nbsp;dalam LUT berperilaku seperti kurva tajam dan membuat gambar tampak datar.
  *Diganti dengan apa:* bentuk perlahan bagian bawah dan atas di&nbsp;**Tone Curve**.
* **Whites dan Blacks (Putih dan Hitam)**&nbsp;— bekerja dengan pemotongan kecerahan yang saat dikonversi ke LUT sering kali melebih-lebihkan atau menenggelamkan kontras di&nbsp;bagian ujung.
  *Diganti dengan apa:* geser titik ujung di&nbsp;**Tone Curve**.
* **Profile (Profil kamera di&nbsp;bagian paling atas)**&nbsp;— profil kustom atau profil kamera (*Camera Standard*, *Vivid*, dll.) berisi LUT dan kurva tersembunyi yang tidak diterapkan pada tabel PNG Hald CLUT. Jika preset menggunakan profil dasar netral (**Adobe Standard**&nbsp;/ **Color**)&nbsp;— semuanya aman; jika menggunakan profil kamera&nbsp;— saat ditransfer ke PNG, kontras dan rona warna dapat berubah.
* **Temp dan Tint dalam Kelvin (Keseimbangan putih RAW)**&nbsp;— jika preset menyimpan keseimbangan putih dalam nilai Kelvin absolut (misalnya *As&nbsp;Shot* atau 5500&nbsp;K), saat diterapkan pada PNG penggeser **Temp** pada skala `-100…+100` dapat bergeser berbeda dibandingkan pada RAW. Selalu periksa secara visual apakah kehangatan rona pada tabel Hald sesuai dengan foto referensi.

## 3. Tidak ditransfer atau merusak LUT (wajib dinonaktifkan)

Alat-alat ini menganalisis piksel di&nbsp;sekitarnya, geometri bingkai, atau melapisi tekstur. Pada gradasi halus tabel Hald, alat ini menimbulkan artefak digital dan bercak warna liar:
* **Texture (Tekstur)**&nbsp;— mikrokontras lokal (nolkan ke **0**).
* **Clarity (Kejernihan)**&nbsp;— kontras lokal nada tengah (nolkan ke **0**).
* **Dehaze (Hapus Kabut)**&nbsp;— analisis spasial kedalaman dan kontras (nolkan ke **0**).
* **Sharpening (Penajaman) dan Noise Reduction (Pengurangan Noise)**&nbsp;— di&nbsp;tab Detail (nolkan semua ke **0**).
* **Vignetting (Vinyet)**&nbsp;— di&nbsp;tab Lens Corrections dan Effects (nolkan ke **0**).
* **Grain (Butiran Film)**&nbsp;— menambahkan noise acak pada tabel Hald yang berubah menjadi piksel cacat di&nbsp;dalam LUT (nolkan ke **0**).
* **Lens Corrections** (Koreksi distorsi dan aberasi kromatik)&nbsp;— hapus centang pada semua kotak.
* **Masker (Masks)**&nbsp;— gradasi, kuas, filter radial, dan terutama **masker AI** (pemilihan langit, subjek, orang)&nbsp;— hapus seluruhnya sebelum menyalin penyesuaian ke Hald.

## Algoritma cepat ekspor Hald dari Lightroom Classic

1. Impor ke **Lightroom Classic** bagan referensi **Hald CLUT** (atau **OBS CLUT**) dengan ukuran yang diperlukan yang dihasilkan di&nbsp;**Aura LUT Converter**.
2. Di&nbsp;modul **Develop**, pastikan pada bagian **Basic&nbsp;→ Profile** profil dasar **Adobe Standard** (atau **Color**) telah dipilih.
3. Terapkan preset yang diinginkan, lalu nolkan koreksi spasial dan adaptif: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, serta hapus semua masker lokal dan AI.
4. Untuk penyetelan halus warna dan kontras, gunakan hanya **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration**, dan **Black&nbsp;&amp;&nbsp;White**.
5. Buka jendela ekspor (**File&nbsp;→ Export**) dan periksa 4&nbsp;parameter wajib:
   * **File Settings&nbsp;→ Image Format:** wajib **PNG** atau **TIFF** (tanpa kompresi atau kompresi **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** wajib **sRGB** dan **16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **nonaktifkan** (kotak centang harus kosong agar resolusi persis tabel tetap terjaga, misalnya 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **nonaktifkan** (kotak penajaman output tidak dicentang).
6. Konversi file yang dihasilkan ke **.CUBE** (atau format lain yang diinginkan) di&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Tips praktis untuk penyetelan warna yang presisi:** mata manusia tidak melihat warna pada kotak-kotak warna-warni Hald CLUT sebagaimana matematika membacanya. Karena itu, jauh lebih nyaman mencocokkan dan menyetel preset pada foto kontrol biasa yang diimpor ke Lightroom sebagai **gambar raster (PNG atau TIFF 16-bit dalam sRGB)**, bukan RAW. Gambar seperti ini melewati mesin warna yang persis sama dengan tabel Hald CLUT: aktifkan mode perbandingan dengan referensi (**Reference View**, tombol <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), sesuaikan kurva dan rona pada PNG/TIFF kontrol hingga sepenuhnya cocok dengan preset RAW asli, lalu cukup salin pengaturan yang sudah jadi (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> di&nbsp;Windows atau <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> di&nbsp;macOS) ke bagan referensi Hald CLUT.
