# Konversi LUT

**Aura LUT Converter** memungkinkan Anda mengonversi puluhan bahkan ratusan tabel warna dari satu format ke format lain serta mengubah kepadatan kisinya dengan presisi tinggi dalam sekali jalan.

## Berkas yang didukung

* **Tabel raster:** **Hald CLUT** (Level 4–16) dan **OBS CLUT** dalam format **PNG** dan **TIFF** (8 atau 16 bit).
* **3D LUT teks dan XML:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK**, serta 3D LUT tertanam dari profil **.XMP** (Adobe Lightroom / Camera Raw).
* **Profil warna dan paket gaya:** **.ICC** / **.ICM** dan paket gaya Capture One **.COSTYLEPACK**.
* **1D LUT Teks:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (diperluas langsung ke ukuran kisi 3D keluaran yang dipilih saat ekspor, atau ke **65³** dalam mode **“Sesuai Sumber (1:1)”**).
* **Folder dan arsip:** seluruh folder saat seret-lepas serta arsip **ZIP** dengan ekstraksi otomatis semua tabel yang didukung.

## Cara melakukan konversi

1. **Tambahkan berkas ke antrean.**
   Seret berkas yang diinginkan, seluruh folder, atau arsip **ZIP** ke area impor modul **Konverter** atau klik area tersebut untuk memilih berkas secara manual. Berkas duplikat akan disaring secara otomatis.
2. **Pilih satu atau beberapa format keluaran.**
   Pada menu **Format LUT Keluaran**, centang format yang Anda perlukan:
   * **.CUBE** — standar universal untuk penyuntingan dan koreksi warna.
   * **.3DL** — untuk sistem grading klasik dan kotak LUT profesional.
   * **.CSP** — format CineSpace dengan presisi titik mengambang 32-bit.
   * **.VLT** — untuk kamera Panasonic VariCam dan Lumix (kisi tetap 17³ dan nama hingga 8 karakter).
   * **.XMP** — profil kreatif untuk Adobe Lightroom dan Camera Raw.
   * **.ICC** — profil warna perangkat.
   * **.COSTYLEPACK** — paket gaya siap pakai untuk Capture One.
   * **OBS CLUT** — berkas *_OBS.png siap pakai untuk filter «Terapkan LUT» di OBS Studio.
3. **Atur ukuran kisi keluaran.**
   Untuk sebagian besar kebutuhan, pilih **33×33×33**. Jika ingin mempertahankan kepadatan kubus asal tanpa perubahan, pilih **Sama seperti sumber (1:1)**.
4. **Mulai konversi.**
   Klik **«Konversi»** (atau tekan tombol <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Jika satu berkas dikonversi ke satu format, program akan menawarkan untuk menyimpannya secara langsung; jika berkas atau formatnya lebih dari satu — program akan membuat **arsip ZIP** terstruktur (tertata dalam subfolder saat beberapa format keluaran dipilih).

> [!NOTE]
> **Pemeriksaan kualitas dan pengabaian operasi yang tidak perlu:** saat dimuat, setiap LUT otomatis diperiksa dari cacat (tabel kosong, derau, penajaman, patahan kurva, vinyet) — jika ditemukan masalah, peringatan akan muncul di daftar. Selain itu, program otomatis melewati konversi «kosong» apabila berkas sumber sudah memiliki format dan ukuran kisi yang dipilih.
