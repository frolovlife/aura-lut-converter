# Membuat LUT Anda sendiri dari awal

Dengan **Aura LUT Converter**, Anda dapat mengubah gradasi warna dari editor foto atau program grafis menjadi file 3D&nbsp;LUT universal&nbsp;— meskipun program tersebut tidak mendukung ekspor LUT secara langsung. Cukup pastikan editor mendukung gambar 16-bit lossless dalam ruang warna sRGB (misalnya Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP, dll.).

## Cara kerjanya

Prinsip **Hald CLUT** sederhana: program menghasilkan gambar referensi berbentuk persegi yang berisi jutaan nuansa warna. Anda menerapkan gradasi warna Anda pada gambar tersebut di&nbsp;editor, lalu **Aura LUT Converter** membaca perubahan setiap warna dan menyimpan transformasi tersebut ke dalam file 3D&nbsp;LUT.

## Petunjuk langkah demi langkah

1. **Hasilkan bagan referensi Hald CLUT.**
   Di&nbsp;modul **Generator Identity Hald CLUT**, pilih tingkat akurasi yang diinginkan dan klik **«Hasilkan &amp;&nbsp;Simpan PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— standar optimal untuk sebagian besar tugas foto dan video.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— presisi lebih tinggi untuk gradasi halus dan materi sinema (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— bagan referensi ubin khusus jika Anda membuat LUT untuk OBS Studio atau XSplit.
2. **Terapkan gradasi warna Anda pada bagan referensi.**
   Buka file PNG yang telah diunduh di&nbsp;editor Anda dan terapkan penyesuaian warna serta kontras yang diinginkan.
   * Gunakan hanya alat global (kurva, keseimbangan warna, HSL, saturasi, kalibrasi).
   * Wajib menonaktifkan vinyet, butiran film, penajaman, pengurangan noise, dan masker lokal.
   * Panduan mendetail per program: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md), dan [Affinity&nbsp;Photo](help-affinity.md).
3. **Simpan file yang telah diproses secara lossless.**
   Ekspor gambar secara ketat sebagai **PNG (16-bit)** atau **TIFF (16-bit, tanpa kompresi atau LZW&nbsp;/ ZIP)** dalam ruang warna **sRGB**, tanpa mengubah resolusi.
4. **Konversi file ke format LUT yang diinginkan.**
   Seret file PNG/TIFF yang disimpan ke **Konverter Massal**, pilih format output (misalnya **.CUBE**) dan ukuran kisi (**33×33×33** untuk sebagian besar program dan kamera), lalu klik **«Konversi &amp;&nbsp;Simpan»**.

> [!TIP]
> Segera setelah memuat bagan Hald CLUT yang telah diproses ke dalam antrean konverter, klik item tersebut di&nbsp;daftar untuk memeriksa hasilnya di&nbsp;**Pratinjau LUT** pada bagan uji atau foto Anda sendiri sebelum menyimpan.
