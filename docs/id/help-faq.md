# Pertanyaan yang Sering Diajukan (FAQ)

<details>
<summary>Apakah foto dan LUT saya diunggah ke server mana pun?</summary>

Tidak. Semua pemrosesan, pembuatan tabel, rendering pratinjau, dan pengarsipan ZIP berlangsung secara eksklusif di&nbsp;dalam memori kerja browser Anda. File dan preset pribadi Anda tidak pernah meninggalkan komputer Anda.
</details>

<details>
<summary>Level Hald CLUT dan ukuran LUT output mana yang harus dipilih?</summary>

Untuk sebagian besar tugas pemrosesan foto dan video, pilihan optimal adalah membuat bagan referensi **Level&nbsp;8 (512×512&nbsp;px)** dan memilih kisi **33×33×33** saat konversi. Jika Anda bekerja dengan gradasi langit yang halus atau materi logaritmik (Log) dalam proyek sinema, gunakan **Level&nbsp;12** atau **Level&nbsp;16** serta kisi output **65×65×65**.
</details>

<details>
<summary>Mengapa harus menggunakan PNG 16-bit alih-alih PNG 8-bit biasa atau JPEG untuk Hald CLUT?</summary>

Gambar 8-bit hanya menyimpan 256&nbsp;tingkat kecerahan per saluran&nbsp;— saat membuat LUT yang rapat (**Level&nbsp;8** ke atas), jumlah ini tidak mencukupi sehingga memunculkan tangga warna yang terlihat jelas (banding) pada transisi halus langit dan kulit. Menyimpan Hald CLUT dalam format **JPEG** juga sangat dilarang karena kompresi lossy merusak nilai piksel yang presisi dan menghancurkan kubus warna. Gunakan hanya **format PNG atau TIFF 16-bit lossless**.
</details>

<details>
<summary>Mengapa muncul peringatan vinyet, noise, atau penajaman saat memuat Hald CLUT?</summary>

3D&nbsp;LUT hanya menyimpan transformasi warna global («warna apa yang masuk&nbsp;→ warna apa yang keluar») dan secara fisik tidak dapat mereproduksi efek lokal&nbsp;— vinyet, butiran film, penajaman, Texture, Clarity, maupun Dehaze. Jika penggeser tersebut belum dinonaktifkan di&nbsp;Lightroom, Camera Raw, atau Capture One sebelum mengekspor tabel Hald, efeknya akan berubah menjadi bercak warna acak dan artefak. Konverter akan memperingatkan Anda sebelumnya mengenai hal ini.
</details>

<details>
<summary>Mengapa pemeriksaan cacat terkadang keliru?</summary>

Saat menyimpan ulang file **.CUBE** atau **.3DL** yang sudah ada dengan perubahan kepadatan kisi yang drastis (misalnya dari **17³** ke **65³**) atau dengan kurva artistik berkontras ekstrem, interpolasi matematis dapat terlihat seperti mikrokontras atau butiran bagi algoritma. Meskipun demikian, dalam sebagian besar kasus fitur ini bekerja sangat andal dan algoritmanya terus disempurnakan.
</details>

<details>
<summary>Mengapa file .VLT saya diubah namanya menjadi nama pendek 8&nbsp;karakter dan diberi kisi 17³?</summary>

Ukuran kubus ringkas **17³** dan nama pendek berstandar **8.3** (maksimal 8&nbsp;karakter Latin tanpa spasi) merupakan persyaratan teknis dari kamera seri **Panasonic VariCam dan Lumix** generasi lama yang masih banyak digunakan dalam produksi. Agar firmware kamera tersebut dapat mengenali file dari kartu memori dengan andal, konverter otomatis menyesuaikan nama dan kepadatan kisi sesuai standar ini.
</details>

<details>
<summary>Mengapa beberapa file dilewati dengan status «Sudah .CUBE 33³»?</summary>

Jika file input sudah memiliki format dan ukuran kisi yang persis sama dengan yang dipilih pada output (misalnya Anda mengonversi **.CUBE 33³** ke **.CUBE 33³**), konverter akan melewatinya agar tidak menulis ulang file yang identik secara sia-sia. Jika Anda ingin menyimpan tabel dalam format lain atau mengubah kepadatan kubus, pilih format atau ukuran kisi yang sesuai.
</details>

<details>
<summary>Mengapa warna di&nbsp;pratinjau bisa sedikit berbeda dengan editor video atau pemutar media saya?</summary>

Tampilan dipengaruhi oleh gamut warna monitor Anda (**sRGB** atau **Display P3**&nbsp;— dapat dialihkan di&nbsp;bagian atas konverter) dan ruang warna materi sumber (**Rec.709** dibandingkan **Log / HLG / PQ**). Konverter menerapkan LUT langsung di&nbsp;dalam ruang gamut yang dipilih tanpa pergeseran gamma sistem yang tersembunyi maupun pengaturan warna tambahan dari editor.
</details>

<details>
<summary>Untuk apa OBS Studio memerlukan format OBS CLUT jika sudah mendukung .CUBE?</summary>

Format **OBS CLUT** adalah tekstur asli untuk OBS Studio berukuran **512×512&nbsp;px** (kisi 64³) yang dimuat langsung ke memori video tanpa penguraian koordinat teks maupun penghitungan ulang kisi. Dalam praktiknya, hal ini memberikan tiga keuntungan:
1. **Peluncuran dan perpindahan adegan secara instan** tanpa tersendat, bahkan ketika beberapa LUT berat aktif pada sumber.
2. **Kepadatan tabel lebih tinggi (64³)** dibandingkan **.CUBE** standar (33³), sehingga menghilangkan tangga gradasi pada latar belakang halus atau pencahayaan streamer.
3. **Beban GPU lebih rendah secara real-time:** tekstur 2D&nbsp;asli dalam format PNG/RGBA dibaca langsung oleh shader OBS dengan pemfilteran bilinear perangkat keras, yang sangat terasa pada PC berspesifikasi rendah dan laptop dengan grafis terintegrasi.
</details>

<details>
<summary>Bisakah preset dari Lightroom atau Photoshop ditransfer ke format untuk OBS Studio?</summary>

Bisa, dan tanpa konversi ganda: di&nbsp;generator langsung pilih bagan referensi **OBS CLUT (512×512&nbsp;px)**, terapkan preset Anda padanya di&nbsp;Lightroom atau Photoshop, lalu ekspor sebagai PNG 16-bit&nbsp;— file yang dihasilkan siap digunakan pada filter «Terapkan LUT» di&nbsp;OBS Studio. Pelajari lebih lanjut cara transfer preset yang benar pada artikel tentang [Lightroom](help-lightroom.md) dan [Photoshop](help-photoshop.md).
</details>

<details>
<summary>Mengapa 1D&nbsp;LUT saya dikonversi menjadi kubus 3D&nbsp;65³?</summary>

Format **.3DL**, **.VLT**, **Hald CLUT**, dan **OBS CLUT** pada dasarnya bersifat tiga dimensi (3D). Agar Anda dapat menggunakan kurva 1D&nbsp;Anda di&nbsp;program, kamera, dan pemutar streaming mana pun tanpa kehilangan sedikit pun kehalusan transisi tonal, konverter otomatis membentangkan tabel 1D&nbsp;menjadi kubus 3D&nbsp;berkepadatan tinggi berukuran **65×65×65**.
</details>

<details>
<summary>Mengapa beberapa 1D&nbsp;LUT saya tidak dikenali dengan benar?</summary>

Program dan kalibrator yang berbeda dapat menggunakan ekstensi file yang sama (misalnya **.lut**, **.1dl**, atau **.1dlut**) untuk format yang secara struktural berbeda&nbsp;— mulai dari tabel teks Iridas hingga file biner hak milik, kurva dengan header nonstandar, atau tabel dengan shaper bawaan. Karena tidak ada standar tunggal untuk ekstensi tersebut, pengurai universal tidak selalu dapat mengenali dialek yang langka secara pasti. Dalam kasus seperti ini, disarankan untuk mengekspor tabel terlebih dahulu dari program asalnya ke format standar **.CUBE**.
</details>
