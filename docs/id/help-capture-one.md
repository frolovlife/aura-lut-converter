# Membuat LUT dari gaya dan penyesuaian Capture One

**Capture&nbsp;One** dikenal karena mesin warnanya dan editor warna yang fleksibel (*Color Editor*), tetapi tidak memiliki fitur ekspor bawaan ke **.CUBE**. Dengan **Hald CLUT**, Anda dapat mentransfer gaya (Styles) dan gradasi warna Anda dari Capture&nbsp;One ke dalam file 3D&nbsp;LUT lengkap.

> [!NOTE]
> **Aura LUT Converter** mendukung impor langsung paket gaya **.COSTYLEPACK** serta profil warna **.ICC** / **.ICM**. Jika Anda sudah memiliki berkas gaya atau profil yang siap pakai, cukup seret berkas tersebut ke konverter. Panduan di bawah ini berguna apabila Anda ingin mengubah koreksi warna manual atau kombinasi pengaturan langsung dari proyek aktif Capture One menjadi LUT.

> [!IMPORTANT]
> **Karakteristik mesin warna Capture&nbsp;One:** seperti di&nbsp;Lightroom, file RAW di&nbsp;Capture&nbsp;One menggunakan **profil ICC input kamera** dan kurva nada dasar (*Film Standard*, *Film Extra Shadow*, dll.), sedangkan file PNG yang diimpor berisi tabel Hald CLUT diproses sebagai gambar sRGB yang sudah jadi. Selain itu, Capture&nbsp;One membangun pratinjau berdasarkan resep pemrosesan yang aktif (**Proof Profile**)&nbsp;— oleh karena itu, sebelum memulai, wajib aktifkan pratinjau profil **sRGB**.

## 1. Ditransfer dengan sempurna (gunakan tanpa ragu)

Alat-alat ini bekerja secara ketat piksel demi piksel tanpa menganalisis area di&nbsp;sekitarnya dan tercatat ke dalam Hald CLUT dengan akurasi maksimal:
* **White Balance (Keseimbangan Putih)**&nbsp;— penggeser *Kelvin* dan *Tint* (pada file PNG berfungsi sebagai pergeseran linear keseimbangan warna).
* **Exposure, Brightness, Saturation (Pencahayaan, Kecerahan, Saturasi)**&nbsp;— perubahan global kecerahan dan saturasi.
* **Levels (Level)**&nbsp;— baik saluran umum *RGB* maupun level per saluran (*Red*, *Green*, *Blue*).
* **Curve (Kurva: RGB dan Luma)**&nbsp;— mentransfer baik *kurva RGB* klasik (yang sekaligus meningkatkan saturasi) maupun **kurva Luma** yang unik (hanya mengubah kecerahan tanpa mendistorsi rona).
* **Color Editor (Editor Warna: Basic, Advanced, Skin Tone)**&nbsp;— alat utama Capture&nbsp;One: pergeseran *Hue*, *Saturation*, *Lightness*, dan penyeragaman warna kulit (*Uniformity*) ditransfer ke LUT hampir tanpa kehilangan kualitas.
* **Color Balance (Keseimbangan Warna)**&nbsp;— roda warna dan penggeser kecerahan untuk *Shadow*, *Midtone*, *Highlight*, serta *Master* umum.
* **Black&nbsp;&amp;&nbsp;White (Hitam Putih)**&nbsp;— konversi ke monokrom dan pencampur saluran warna.

## 2. Ditransfer dengan distorsi (sebaiknya ganti dan nolkan)

Alat-alat ini menggunakan algoritma adaptif dan bergantung pada profil input:
* **Contrast (Kontras)**&nbsp;— menggunakan kurva S non-linear yang bergantung pada profil dasar.
  *Diganti dengan apa:* nolkan ke 0&nbsp;dan bangun kontras di&nbsp;**Curve** (*RGB* atau *Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— di&nbsp;Capture&nbsp;One bekerja secara lokal dengan memperhitungkan piksel di&nbsp;sekitarnya. Di&nbsp;dalam LUT berubah menjadi kurva tajam dan membuat gambar tampak datar.
  *Diganti dengan apa:* nolkan keempat penggeser dan lengkungkan bagian ujung secara perlahan di&nbsp;**Curve** atau **Levels**.
* **Base Characteristics (Karakteristik Dasar: ICC Profile dan Curve)**&nbsp;— pada bingkai RAW, kurva *Film Standard* sudah menambahkan kontras dasar yang nyata, sedangkan pada tabel PNG digunakan profil sRGB linear. Jika gaya Anda dibuat untuk *Film Standard*, setelah menerapkan gaya pada Hald CLUT, tambahkan sedikit kurva S di&nbsp;**Curve**.

## 3. Tidak ditransfer atau merusak LUT (wajib dinonaktifkan)

Filter spasial dan efek tekstur menghasilkan artefak warna dan noise saat diterapkan pada tabel Hald CLUT:
* **Clarity dan Structure (Kejernihan dan Struktur)**&nbsp;— dengan metode apa pun (*Natural*, *Punch*, *Neutral*, *Classic*) matikan ke **0**.
* **Dehaze (Hapus Kabut)**&nbsp;— matikan ke **0**.
* **Sharpening dan Noise Reduction (Penajaman dan Pengurangan Noise)**&nbsp;— di&nbsp;alat *Details* atur ke **0**.
* **Film Grain (Butiran Film)**&nbsp;— matikan (*Impact* ke **0**).
* **Vignetting dan Lens Correction (Vinyet dan Koreksi Lensa)**&nbsp;— matikan vinyet, distorsi, dan aberasi kromatik.
* **Layers (Lapisan dengan Masker)**&nbsp;— hapus semua lapisan penyesuaian dengan masker, gradasi, dan masker luminansi.
* **Masker pilihan di&nbsp;Color Editor**&nbsp;— sebelum ekspor pastikan opsi **View Selected Color Range** tidak dicentang (jika tidak, tabel akan diekspor hitam putih dengan warna yang disorot saja!).

## Algoritma langkah demi langkah ekspor Hald dari Capture One

1. Hasilkan di&nbsp;**Aura LUT Converter** sebuah bagan referensi (**Identity Hald CLUT**&nbsp;— idealnya **Level&nbsp;8&nbsp;— 512×512&nbsp;px** atau **OBS CLUT**, jika Anda membuat LUT untuk siaran langsung).
2. Impor file ke katalog atau sesi **Capture&nbsp;One** dan aktifkan pratinjau profil sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Terapkan gaya atau penyesuaian yang diinginkan, lalu nolkan alat-alat terlarang: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting**, dan hapus semua lapisan dengan masker.
4. Untuk penyetelan halus warna dan kontras, gunakan hanya **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor**, dan **Color Balance**.
5. Konfigurasikan resep ekspor (**Export / Process Recipe**) dengan parameter ketat:
   * **Format:** **PNG** atau **TIFF** (tanpa kompresi atau **ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bit** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%** (ukuran file output harus tetap persis 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (penajaman output dinonaktifkan sepenuhnya).
6. Tambahkan file yang diekspor ke dalam modul **Konverter** di&nbsp;**Aura LUT Converter** dan konversi ke **.CUBE** (disarankan kisi **33×33×33**) atau format lain yang diinginkan.

> [!TIP]
> **Penyetelan gaya yang nyaman sebelum ekspor:** seperti di&nbsp;Lightroom, menyetel gaya pada kotak-kotak warna-warni Hald CLUT tidak praktis. Impor ke Capture&nbsp;One foto kontrol dalam format **PNG atau TIFF 16-bit dalam sRGB**, aktifkan mode perbandingan (**Before / After**, tombol <kbd>Y</kbd>), sesuaikan kurva dan *Color Editor* pada bingkai tersebut hingga cocok dengan gaya RAW asli, lalu transfer penyesuaian ke bagan referensi Hald CLUT melalui **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) dan **Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
