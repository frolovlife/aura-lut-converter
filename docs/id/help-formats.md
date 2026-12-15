# Panduan Referensi Format dan Ukuran Kisi LUT

Program, kamera, dan mesin streaming yang berbeda menggunakan format tabel warna dan kepadatan kisi yang berbeda pula. Berikut adalah ringkasan singkat tentang format dan ukuran mana yang harus dipilih untuk kebutuhan Anda.

## Format file

| Format | Jenis | Tempat penerapan | Karakteristik |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Teks (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi, dan banyak lagi. | Standar industri universal floating-point. Mendukung semua ukuran kisi. |
| **.3DL** | Teks (3D) | Versi lama Autodesk Flame / Lustre, Nuke, dan Photoshop, kotak LUT profesional | Menggunakan nilai bilangan bulat (biasanya 10 atau 12-bit). |
| **.VLT** | Teks (1D&nbsp;/&nbsp;3D) | Kamera Panasonic VariCam dan seri Lumix (S1H, S5, S5II, GH5, GH6, dll.) | Kisi tetap **17×17×17** dan nama file maksimal **8&nbsp;karakter** (konverter otomatis menyesuaikan nama). |
| **Hald CLUT** | Raster (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, transfer preset dari editor foto | Kubus warna yang dibentangkan menjadi gambar persegi (Level&nbsp;4–16). |
| **OBS CLUT** | Raster (PNG) | OBS Studio, XSplit Broadcaster | Tabel ubin **64³** berukuran **512×512&nbsp;px** (8×8 ubin). Dimuat langsung ke memori video secara instan. |

## Cara memilih ukuran kisi output (kepadatan kubus)

Ukuran kisi menentukan berapa banyak titik kontrol di&nbsp;sepanjang masing-masing dari tiga sumbu (Red, Green, Blue) yang disimpan oleh tabel 3D&nbsp;LUT. Semakin banyak titik, semakin presisi dan halus transisinya&nbsp;— tetapi ukuran file dan beban sistem saat penghitungan ulang warna juga meningkat.

| Kisi | Titik kontrol | Tujuan dan kompatibilitas |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Pilihan ringan dan cepat untuk kamera dan monitor kamera (satu-satunya ukuran untuk **.VLT**). Karena jumlah titiknya sedikit, akurasi reproduksi warnanya lebih rendah. |
| **25×25×25** | 15&nbsp;625 | Kompromi ringkas antara kecepatan pemrosesan dan kehalusan transisi tonal saat akurasi warna tertinggi tidak terlalu kritis. |
| **32×32×32** | 32&nbsp;768 | Ukuran kisi genap asli untuk program Adobe (meski mendukung ukuran lain tanpa masalah). Dihitung secara perangkat keras dengan sangat cepat. |
| **33×33×33** | 35&nbsp;937 | **Standar industri** untuk DaVinci Resolve, Final Cut Pro, kamera modern, dan monitor. Memberikan presisi tinggi tanpa penyimpangan warna yang terlihat serta pemrosesan cepat. |
| **64×64×64** | 262&nbsp;144 | Presisi tinggi dengan kisi genap untuk pemrosesan perangkat keras real-time (khas untuk **Hald CLUT Level&nbsp;8** dan **OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Presisi maksimal untuk produksi sinema (DaVinci Resolve, Autodesk Flame, Baselight) dan pengarsipan master LUT. Kurang cocok untuk real-time karena kepadatan tinggi dan sisi ganjil. |
| **Sama seperti sumber (1:1)** | Seperti pada file sumber | Mempertahankan kepadatan kubus asli tanpa menghitung ulang kisi (praktis saat konversi timbal balik antara **.CUBE** dan **.3DL**). |

> [!NOTE]
> **Kisi genap atau ganjil?** Di&nbsp;dalam program dan perangkat keras, tabel 3D&nbsp;LUT dengan sisi genap (**32³**, **64³**) diproses secara perangkat keras sedikit lebih cepat daripada padanannya yang ganjil karena ukurannya merupakan kelipatan pangkat dua. Namun, tabel dengan sisi ganjil (**17³**, **33³**, **65³**) mengonversi warna dengan lebih akurat karena memiliki titik kontrol yang tepat untuk abu-abu netral (50%).
>
> Oleh karena itu, untuk materi foto, video, dan sinema, tabel ganjil lebih disarankan, sedangkan untuk siaran langsung (livestream), tabel genap adalah pilihan ideal.

---

> [!TIP]
> **Level Hald CLUT mana yang harus dipilih untuk ekspor dari editor?** Untuk kisi output **33³**, bagan referensi **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** sudah lebih dari cukup. Jika Anda menyiapkan master LUT **65³**, gunakan **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** atau **Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
