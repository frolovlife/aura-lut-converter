# Membuat LUT dari lapisan penyesuaian Adobe Photoshop

Banyak spesialis menyusun gradasi warna di&nbsp;Adobe Photoshop untuk mempercepat pengerjaan foto atau video dan mengekspor hasilnya ke **.CUBE** menggunakan alat bawaan (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Namun, Photoshop sering bermasalah dengan alatnya sendiri: ekspor bawaan kerap mengabaikan mode pencampuran yang rumit, grup bertingkat, atau duplikat lapisan, sehingga LUT tersimpan dengan kesalahan atau kosong sama sekali.

> [!TIP]
> **Mengapa metode melalui Hald CLUT lebih andal daripada ekspor bawaan Photoshop:** ekspor bawaan mencoba «menghitung ulang» secara matematis hanya lapisan penyesuaian dasar di&nbsp;atas lapisan latar *Background*. Metode melalui **Hald CLUT** bekerja dengan cara berbeda: Photoshop merender seluruh tumpukan lapisan, mode pencampuran, dan opasitas dalam warna 16-bit secara langsung ke piksel tabel, sehingga LUT akhir mereproduksi gradasi gambar satu banding satu.

## 1. Apa yang ditransfer dengan sempurna (gunakan tanpa ragu)

Semua lapisan penyesuaian dan lapisan isi yang mengubah warna dan kecerahan piksel demi piksel tercatat ke dalam Hald CLUT tanpa kehilangan kualitas:
* **Curves (Kurva) dan Levels (Level)**&nbsp;— kurva luminansi umum dan penyesuaian per saluran (Red, Green, Blue).
* **Selective Color (Warna Selektif)**&nbsp;— penyetelan halus rentang warna tertentu dan nada netral.
* **Color Balance (Keseimbangan Warna)**&nbsp;— penyeimbangan terpisah untuk bayangan, nada tengah, dan sorotan.
* **Hue/Saturation (Rona/Saturasi) dan Vibrance (Getaran Warna)**&nbsp;— berbeda dengan Lightroom, di&nbsp;sini *Vibrance* dirender langsung ke piksel dan ditransfer tanpa kejutan.
* **Channel Mixer (Pencampur Saluran) dan Black&nbsp;&amp;&nbsp;White (Hitam Putih)**&nbsp;— pencampuran silang saluran dan monokrom.
* **Gradient Map (Peta Gradasi), Photo Filter (Filter Foto), Color Lookup (Pencarian Warna)**&nbsp;— termasuk menggabungkan beberapa LUT yang sudah jadi menjadi satu.
* **Solid Color (Warna Solid) dan lapisan dengan mode pencampuran**&nbsp;— lapisan isi dan lapisan nada dalam mode *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* dengan opasitas berapa pun (*Opacity* dan *Fill*).

## 2. Apa yang harus dinonaktifkan sebelum ekspor

Seperti halnya pada 3D&nbsp;LUT mana pun, efek spasial yang bergantung pada koordinat atau piksel di&nbsp;sekitarnya akan berubah menjadi artefak pada tabel:
* **Masker lapisan (Layer Masks)**&nbsp;— masker gradasi, radial, atau yang dilukis dengan kuas pada lapisan penyesuaian (hapus atau nonaktifkan sementara dengan <kbd>Shift</kbd>&nbsp;+ klik pada gambar mini masker).
* **Filter pintar, keburaman, penajaman, dan noise**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* dengan tekstur, butiran film, atau vinyet.
* **Vinyet dan kilau cahaya**&nbsp;— gradasi radial di&nbsp;tepi bingkai dan lingkaran cahaya.

## Algoritma langkah demi langkah pembuatan LUT melalui Hald CLUT

1. Hasilkan di&nbsp;**Aura LUT Converter** sebuah bagan referensi (**Identity Hald CLUT**&nbsp;— untuk sebagian besar tugas, **Level&nbsp;8&nbsp;— 512×512&nbsp;px** adalah yang paling optimal).
2. Buka file PNG yang dihasilkan di&nbsp;**Adobe Photoshop** dan pastikan dokumen bekerja dalam mode **16-bit** serta profil sRGB:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (tanda centang harus berada di&nbsp;samping **16&nbsp;Bits/Channel**).
   * Profil warna dokumen&nbsp;— **sRGB IEC61966-2.1**.
3. Seret folder atau grup berisi lapisan penyesuaian dari proyek kerja Anda ke atas lapisan Hald CLUT (atau terapkan **Camera Raw Filter** pada salinan lapisan Hald setelah menonaktifkan *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting*, dan *Grain*).
4. Pastikan tidak ada masker maupun efek spasial pada lapisan serta gambar tidak memiliki bingkai dan tidak diubah ukurannya (ukuran kanvas tetap persis 512×512&nbsp;px).
5. Simpan hasil secara lossless melalui **File&nbsp;→ Save a&nbsp;Copy** (atau **File&nbsp;→ Export&nbsp;→ Export As**):
   * Format: **PNG (16-bit)** atau **TIFF (16-bit, tanpa kompresi atau LZW&nbsp;/ ZIP)**.
   * Jika menggunakan *Export As*: hapus centang **Convert to&nbsp;sRGB** jika profilnya sudah sRGB, dan biarkan skala tetap pada **100%**.
6. Tambahkan file yang disimpan ke dalam **Aura LUT Converter** dan konversi ke **.CUBE** (disarankan kisi **33×33×33**) atau format lain yang diinginkan.

> [!WARNING]
> **Jangan gunakan Save for Web (Legacy):** ekspor lama *Save for Web* secara paksa menurunkan kedalaman warna menjadi **8-bit**, yang dapat memunculkan tangga warna pada gradasi halus LUT akhir. Selalu simpan Hald CLUT melalui **File&nbsp;→ Save a&nbsp;Copy** dalam format **PNG** atau **TIFF 16-bit**.
