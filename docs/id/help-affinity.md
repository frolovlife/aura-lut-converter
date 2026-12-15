# Membuat LUT dari lapisan penyesuaian Affinity Photo

Di&nbsp;**Affinity Photo**, tersedia rangkaian lapisan penyesuaian (*Adjustment Layers*) yang praktis, tetapi tidak ada ekspor bawaan untuk tumpukan koreksi Anda ke **.CUBE** atau **.3DL** (fungsi *Infer LUT* hanya memperkirakan warna dari dua foto tanpa kontrol atas ukuran kisi). Dengan **Hald CLUT**, Anda dapat menyimpan gradasi warna apa pun dari Affinity Photo ke dalam file 3D&nbsp;LUT lengkap tanpa penurunan kualitas.

## 1. Apa yang ditransfer dengan sempurna (gunakan tanpa ragu)

Semua lapisan penyesuaian (**Adjustment Layers**) dan lapisan isi yang mengubah warna dan kecerahan piksel demi piksel tercatat ke dalam Hald CLUT tanpa distorsi:
* **Curves (Kurva) dan Levels (Level)**&nbsp;— kurva luminansi umum (*Master*) dan penyesuaian per saluran (*Red*, *Green*, *Blue*).
* **Selective Color (Warna Selektif)**&nbsp;— penyetelan halus rentang warna tertentu dan nada netral.
* **Color Balance (Keseimbangan Warna)**&nbsp;— penyeimbangan terpisah untuk bayangan, nada tengah, dan sorotan.
* **HSL (Rona&nbsp;/ Saturasi&nbsp;/ Luminansi) dan Vibrance (Getaran Warna)**&nbsp;— koreksi saturasi global dan selektif.
* **Channel Mixer (Pencampur Saluran) dan Black&nbsp;&amp;&nbsp;White (Hitam Putih)**&nbsp;— pencampuran silang saluran dan monokrom.
* **Gradient Map (Peta Gradasi), Photo Filter (Filter Foto), Recolour, dan LUT**&nbsp;— termasuk menggabungkan beberapa LUT yang sudah jadi menjadi satu.
* **Fill Layer (Lapisan Isi) dan mode pencampuran**&nbsp;— lapisan nada dalam mode *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* dengan opasitas berapa pun (*Opacity*).

## 2. Apa yang harus dinonaktifkan sebelum ekspor

Seperti di&nbsp;editor lainnya, efek spasial dan masker yang bergantung pada koordinat piksel menyebabkan artefak pada tabel:
* **Masker lapisan (Masks)**&nbsp;— masker bawaan pada lapisan penyesuaian dan lapisan masker terpisah (hapus atau nonaktifkan visibilitasnya di&nbsp;panel *Layers*).
* **Filter langsung (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (nonaktifkan sepenuhnya atau hapus).
* **Efek lapisan (Layer Effects / FX)**&nbsp;— kilau cahaya, hamparan gradasi (*Gradient Overlay*), dan garis tepi.

## Algoritma langkah demi langkah pembuatan LUT melalui Hald CLUT

1. Hasilkan di&nbsp;**Aura LUT Converter** sebuah bagan referensi (**Identity Hald CLUT**&nbsp;— idealnya **Level&nbsp;8&nbsp;— 512×512&nbsp;px** atau **OBS CLUT**).
2. Buka file PNG yang diunduh di&nbsp;**Affinity Photo** dan periksa kedalaman warna serta profil dokumen melalui **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bit per saluran).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Salin grup lapisan penyesuaian Anda dari dokumen kerja ke atas lapisan berisi Hald CLUT (atau terapkan penyesuaian di&nbsp;modul **Develop Persona** setelah menonaktifkan *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction*, dan *Post-Crop Vignette*).
4. Pastikan semua masker dan filter langsung telah dinonaktifkan serta ukuran kanvas tetap tidak berubah (512×512&nbsp;px).
5. Buka jendela ekspor (**File&nbsp;→ Export**) dan atur parameter:
   * **Format:** **PNG** atau **TIFF**.
   * **Pixel Format:** **Use document format** atau secara eksplisit **RGB 16-bit** (16&nbsp;bit).
   * **Size:** pertahankan ukuran asli (512×512&nbsp;px) tanpa pengubahan skala.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Muat file yang disimpan ke dalam modul **«Konverter Massal»** di&nbsp;**Aura LUT Converter** dan konversi ke **.CUBE** (disarankan kisi **33×33×33**) atau format yang Anda butuhkan.

> [!TIP]
> Jika Anda membuat gradasi warna di&nbsp;**Affinity Photo** dari awal khusus untuk LUT mendatang, sangat praktis untuk menempatkan dua lapisan bawah di&nbsp;dokumen: satu foto uji dan tabel **Hald CLUT**, lalu menambahkan grup lapisan penyesuaian bersama di&nbsp;atasnya. Sesuaikan warna sambil melihat foto tersebut, dan sebelum ekspor cukup sembunyikan lapisan foto sehingga hanya tersisa bagan **Hald CLUT** yang telah diproses.
