# Cara menerapkan LUT di&nbsp;berbagai program

Berikut adalah petunjuk singkat cara memuat tabel LUT yang sudah jadi di&nbsp;editor video, editor foto, perangkat lunak streaming, dan aplikasi seluler paling populer.

<details>
<summary>Adobe Premiere Pro</summary>

1. Buka ruang kerja **Color** (Warna) atau panel **Lumetri Color**.
2. Untuk koreksi teknis dasar (misalnya konversi dari Log ke Rec.709), buka tab **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** lalu pilih file **.CUBE**.
3. Untuk gradasi kreatif, buka tab **Creative&nbsp;→ Look&nbsp;→ Browse...**, pilih file **.CUBE**, dan jika perlu sesuaikan kekuatannya dengan penggeser **Intensity**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Buka pengaturan proyek (**File&nbsp;→ Project Settings** atau ikon roda gigi di&nbsp;pojok kanan bawah) lalu masuk ke bagian **Color Management**.
2. Pada blok **Lookup Tables**, klik **Open LUT Folder**, salin file **.CUBE** atau **.3DL** Anda ke folder yang terbuka, lalu klik **Update Lists** dan **Save**.
3. Beralih ke halaman **Color**, klik kanan pada node yang diinginkan, pilih **LUT**, lalu pilih file yang telah ditambahkan (atau seret LUT langsung dari panel **LUTs** di&nbsp;kiri atas ke atas node).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Buka panel **Adjustments** (Penyesuaian) dan buat lapisan penyesuaian **Color Lookup** (Pencarian Warna).
2. Di&nbsp;panel **Properties** (Properti), klik daftar tarik-turun **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...**.
3. Pilih file **.CUBE** atau **.3DL**. Intensitas efek dapat diatur secara halus melalui opasitas lapisan (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. Di&nbsp;bagian bawah panel **Layers** (Lapisan), klik ikon lapisan penyesuaian (**Adjustments**) lalu pilih **LUT**.
2. Pada jendela yang terbuka, klik **Load LUT...** dan pilih file **.CUBE** atau **.3DL**.
3. Jika perlu, sesuaikan opasitas lapisan (*Opacity*) atau mode pencampuran.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Buka browser efek (**Effects**, pintasan <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) dan temukan efek **Custom LUT** di&nbsp;kategori **Color**.
2. Seret **Custom LUT** ke klip yang diinginkan atau lapisan penyesuaian di&nbsp;timeline.
3. Di&nbsp;inspektur sebelah kanan, buka daftar **LUT&nbsp;→ Choose Custom LUT...**, pilih file **.CUBE**, dan atur intensitasnya dengan penggeser **Mix**.
</details>

<details>
<summary>OBS Studio</summary>

1. Pada blok **Sources** (Sumber), klik kanan kamera, tangkapan game, atau adegan lalu pilih **Filters** (Filter).
2. Di&nbsp;bagian **Effect Filters** (Filter Efek), klik **+** dan tambahkan filter **Apply LUT** (Terapkan LUT).
3. Klik **Browse** (Telusuri) dan pilih file **.CUBE** atau **OBS CLUT** (`*_OBS.png`), lalu atur intensitasnya dengan penggeser **Amount** (Jumlah).
</details>

<details>
<summary>Concat</summary>

Antarmuka **Concat** tersusun serupa di&nbsp;semua platform (Windows, macOS, Linux, Android, iOS):
1. Buka proyek, pilih klip video yang diinginkan di&nbsp;timeline, lalu buka panel **Adjust** (Sesuaikan) atau **Filters** (Filter).
2. Buka kategori **LUT**, ketuk tombol impor (**+&nbsp;/ Import**), dan pilih file **.CUBE**.
3. Atur intensitas penerapan LUT menggunakan penggeser.

*Catatan:* di&nbsp;beberapa versi seluler terbaru Concat, pengembang menyembunyikan sementara tombol impor LUT kustom selama pembaruan mesin&nbsp;— segera setelah fitur kembali, proses impor akan bekerja dengan cara yang sama.
</details>

<details>
<summary>Movavi</summary>

1. Buka tab **Filter** (ikon tongkat sihir di&nbsp;panel kiri) dan buka kategori **LUT**.
2. Klik **Tambah LUT** (atau ikon **+**) dan pilih file **.CUBE** atau **.3DL** di&nbsp;komputer Anda.
3. Seret LUT yang telah ditambahkan ke potongan video yang diinginkan di&nbsp;timeline dan atur kekuatannya dengan mengeklik ikon bintang pada klip.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Buka tab **Adjustment** (Penyesuaian) di&nbsp;menu kiri atas lalu masuk ke bagian **LUT**.
2. Klik **Import** (Impor) dan muat file **.CUBE** atau **.3DL**.
3. Seret LUT yang dimuat ke trek di&nbsp;atas video dan atur kekuatannya dengan penggeser **Strength**.
</details>

<details>
<summary>VN Video Editor</summary>

1. Pilih video di&nbsp;timeline, ketuk **Filter** di&nbsp;menu bawah, lalu ketuk tombol **+** (Tambah) di&nbsp;sebelah kiri daftar filter.
2. Ketuk **Import from File App** (Impor dari Aplikasi File) atau kirim file **.CUBE** ke VN melalui menu sistem «Bagikan».
3. Buat atau pilih folder preset, terapkan LUT yang diimpor ke klip, dan sesuaikan intensitasnya.
</details>
