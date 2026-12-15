# Konversi massal LUT yang sudah jadi

**Aura LUT Converter** memungkinkan Anda mengonversi puluhan bahkan ratusan tabel warna dari satu format ke format lain dalam sekali jalan serta mengubah kepadatan kisinya dengan akurasi tinggi.

## File apa saja yang dapat dimuat

* **Bagan raster:** **Hald CLUT** (Level&nbsp;4–16) dan **OBS CLUT** dalam format **PNG** dan **TIFF** (8 atau 16-bit).
* **3D&nbsp;LUT berbasis teks:** **.CUBE**, **.3DL**, dan **.VLT** (Panasonic VariCam&nbsp;/ Lumix) dengan ukuran kisi kubik apa pun.
* **1D&nbsp;LUT berbasis teks:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (otomatis diperluas menjadi kubus 3D&nbsp;65³ penuh).

## Cara melakukan konversi massal

1. **Tambahkan file ke antrean.**
   Seret file yang diinginkan (atau seluruh isi folder) ke area daftar **Konverter Massal** atau klik **«Tambah File»**. File duplikat akan disaring secara otomatis.
2. **Filter gambar Hald input secara opsional.**
   Jika Anda memuat folder berisi file campuran dan hanya ingin mengonversi bagan pada level tertentu (misalnya hanya **Level&nbsp;8**), pilih ukuran yang diinginkan pada **«Filter Hald Input»**. Filter ini tidak memengaruhi file **.CUBE**, **.3DL**, dan **.VLT** yang sudah jadi.
3. **Pilih satu atau beberapa format output.**
   Pada menu **«Format LUT Output»**, centang format yang diinginkan:
   * **.CUBE**&nbsp;— standar universal untuk pengeditan dan gradasi warna.
   * **.3DL**&nbsp;— untuk sistem grading klasik dan beberapa kotak LUT.
   * **.VLT**&nbsp;— untuk kamera Panasonic VariCam dan Lumix (kisi tetap 17³ dan nama file hingga 8&nbsp;karakter).
   * **OBS CLUT**&nbsp;— file siap pakai `*_OBS.png` untuk filter «Terapkan LUT» di&nbsp;OBS Studio.
4. **Atur ukuran kisi output.**
   Untuk sebagian besar kebutuhan, pilih **33×33×33**. Jika kepadatan kubus asli harus dipertahankan tanpa perubahan, pilih **Sama seperti sumber (1:1)**.
5. **Mulai konversi.**
   Klik **«Konversi &amp;&nbsp;Simpan»** (atau tekan <kbd>Enter</kbd>). Jika satu file dikonversi ke satu format, file akan langsung diunduh; jika ada beberapa file atau format, program akan membuat **arsip ZIP** yang rapi (dibagi ke dalam subfolder saat memilih beberapa format output).

> [!NOTE]
> **Kontrol kualitas dan pelewatan operasi yang tidak perlu:** saat dimuat, setiap LUT otomatis diperiksa dari cacat (tabel kosong, noise, penajaman, vinyet)&nbsp;— jika ditemukan masalah, peringatan akan muncul di&nbsp;daftar. Selain itu, program otomatis melewati konversi yang berlebihan jika file sumber sudah memiliki format dan ukuran kisi yang dipilih.
