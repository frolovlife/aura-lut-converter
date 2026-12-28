# Pemeriksaan Visual dan Pemilihan LUT

Modul bawaan **Monitor Visual** memungkinkan Anda menilai hasil kerja LUT mana pun yang ditambahkan secara waktu nyata sebelum konversi — baik pada bagan kalibrasi profesional maupun pada foto milik Anda sendiri.

## Bagan kalibrasi dan foto sendiri

* **9 bagan kalibrasi bawaan.** Pilih di galeri panel kanan tabel khusus untuk mendiagnosis pencahayaan, kontras, keseimbangan putih, warna kulit, kehalusan gradasi, dan ruang warna secara cepat. Arahkan kursor ke ikon <span data-icon="tipInfo"></span> di samping gambar mini untuk melihat petunjuk bagian mana yang perlu diperhatikan.
* **Menambahkan foto sendiri.** Klik tombol **«+ Foto»** di subbagian **«Foto Saya»** pada panel kanan atau seret hingga **15 gambar** langsung ke galeri. Foto Anda tidak pernah dikirim ke internet dan diproses di **GPU (WebGL2)** secara waktu nyata. Jika diinginkan, foto dapat disimpan antarsesi di [pengaturan](help-settings.md). Foto beresolusi di atas **4K (3840 px)** akan diperkecil otomatis ke batas ini saat dimuat.
* **Pemilihan gamut warna pratinjau.** Di pengaturan, Anda dapat beralih antara **sRGB** dan **Display P3** (jika monitor dan peramban Anda mendukung gamut warna luas). Pelajari lebih lanjut karakteristik kedua gamut tersebut di halaman [pengaturan program](help-settings.md).

## Mode perbandingan

* **Mengaktifkan pratinjau dan memilih mode.** Secara bawaan monitor visual dalam keadaan nonaktif — aktifkan melalui sakelar di kiri bawah area pratinjau lalu pilih salah satu dari tiga mode: **«Tirai»** (tampilan terpisah dengan tirai yang dapat digeser), **«LUT»** (LUT di seluruh area pratinjau), atau **«Asli»** (gambar sumber di seluruh area pratinjau).
* **Intensitas LUT (0–100%).** Penggeser di bawah jendela pratinjau mengatur kekuatan penerapan LUT secara halus. Klik ganda pada label atau nilai persentase akan mengembalikan kekuatan ke 100%.
* **Cuplikan perbandingan cepat.** Klik tombol **«Simpan cuplikan»** di bawah jendela pratinjau untuk menyimpan bingkai perbandingan saat ini ke **JPG** atau **PNG**.
* **Pintasan keyboard.** Tersedia kombinasi tombol untuk menelusuri LUT secara cepat, mengganti bagan dan foto, mengubah mode tampilan, serta menyimpan cuplikan. Panduan lengkapnya dapat dilihat pada menu utama di bagian **Pintasan Keyboard**.

> [!TIP]
> **Menghemat sumber daya pada PC spesifikasi rendah:** jika Anda bekerja di komputer yang lambat atau sekadar menelusuri dan menyortir antrean berkas yang besar tanpa perlu melihat setiap berkasnya, nonaktifkan pratinjau dan aktifkan hanya saat Anda ingin melihat cara kerja LUT tertentu di daftar. Ini menghilangkan beban akibat penggambaran ulang foto 4K yang sering dan pemuatan tabel besar dari disk (**Hald CLUT Level 12/16**, **.CUBE 256³**), yang saat dibuka akan meredupkan jendela pratinjau selama 1–2 detik dengan ikon tunggu di tengah.