# Simulator Siaran Langsung

Simulator 3D untuk belajar menjalankan siaran langsung dari ruang kendali, Broadcasting dan Perfilman SMK Negeri 7 Surakarta.
Pengembang: Noves Hendiansa, S.Sn.

Siswa menjalankan berita sekolah "Kabar Tujuh": memberi aba-aba, memilih gambar, memutar video, menampilkan nama, membuka mikrofon, dan menjaga durasi.

## Cara memakai

- **Monitor dinding:** kiri Preview (gambar yang disiapkan), kanan Program (gambar yang dilihat penonton). Di bawahnya semua sumber gambar.
- **Baris Preview:** memilih gambar yang disiapkan. Lalu tekan **Cut** (langsung) atau **Mix** (halus) untuk menayangkan.
- **Baris Siap dan Masuk:** aba-aba pengarah acara. Siap memberi tahu orangnya, Masuk membuatnya mulai bicara. Untuk video, tombolnya **Putar**.
- **Baris Mikrofon:** membuka dan menutup suara. Mikrofon yang tertutup benar-benar tidak terdengar.
- **Daftar nama:** pilih tulisan yang benar, lalu **Tampilkan**. Ada tulisan yang sengaja salah eja.
- **Rundown di kiri:** urutan acara, sisa waktu, dan selisih durasi. Tombol **Lewati** muncul kalau siaran kepanjangan.
- **Papan ketik:** angka 1 sampai 6 untuk Preview, spasi untuk Cut.

Meja hanya menampilkan alat yang dipakai di misi itu. Misi 1 sampai 9 melatih satu bagian, misi 10 menggabungkan semuanya (sekitar 90 detik), dan misi 11, **Kreasi bebas**, dinilai guru: siswa menyusun rundown sendiri lalu menyiarkannya.

**Main bersama** (misi 10 dan 11): satu layar atau PID dipakai berenam. Isi nama setiap posisi sebelum mulai. Suara aba-aba bisa dimatikan dari Menu supaya siswa mengucapkannya sendiri.

**Tingkat:** Latihan (tombol yang perlu ditekan diberi bingkai, bisa dijeda, nilai paling tinggi 85), Siaran, dan Siaran sibuk.

**Laporan PDF:** nilai semua misi. Kalau kreasi bebas sudah disimpan, ditambah gambar tiap acara, garis waktu, catatan kesalahan, kotak nilai, dan catatan guru.

Penilaian: nilai awal 100, dikurangi setiap kesalahan yang tayang. Nilai terendah 40. Siaran yang dibiarkan kosong lebih dari 25 detik dihentikan dan tidak dinilai.

## Membuka tanpa internet

- **Komputer atau PID:** salin folder ini, lalu klik dua kali `index.html` (Chrome atau Edge).
- **HP:** buka alamat GitHub Pages sekali dengan internet dan tunggu pesan "Tersimpan". Setelah itu bisa dibuka tanpa internet. Pakai HP dalam posisi mendatar.

Unduhan pertama sekitar 9 MB.

## Memasang di GitHub Pages

1. Masuk ke github.com, tekan **New repository**. Isi nama, misalnya `simulator-siaran-langsung`, pilih **Public**, lalu **Create repository**.
2. Tekan **uploading an existing file**. Pilih **semua isi** folder ini (bukan foldernya), lalu seret ke halaman itu.
3. Tunggu semua berkas selesai diunggah, lalu tekan **Commit changes**.
4. Buka **Settings > Pages**. Di bagian **Branch** pilih `main` dan `/ (root)`, lalu **Save**.
5. Tunggu beberapa menit. Alamatnya: `https://NAMA-AKUN.github.io/simulator-siaran-langsung/`

## Mengubah isi

- Aturan siaran, pengurangan nilai, dan teks penyiar ada di `siaran.js`. Suara penyiar tidak ikut berubah kalau teksnya diganti.
- Isi misi, urutan rundown, dan gangguan ada di `misi.js`.
- Kalau berkas di `bahan`, `img`, `huruf`, atau `pustaka` diganti, naikkan angka `VERSI` di `sw.js`.

## Tentang penilaiannya

Batas waktu di sini dibuat untuk latihan, bukan standar resmi stasiun televisi. Istilah aba-aba dan pembagian tugas bisa berbeda di setiap studio. Penilaian hanya membaca ketepatan teknis, sehingga pilihan dan urutan berita tetap dinilai guru.

## Sumber

- Suara penyiar dan pengarah acara: suara buatan AI dari ElevenLabs. Periksa ketentuan paket ElevenLabs sebelum dipakai di luar kegiatan belajar.
- Musik pembuka, suara latar, dan bunyi alat: dibuat dengan komputer untuk simulator ini.
- Gambar liputan: diambil dari simulator lain buatan pengembang yang sama.
- Model manusia, baju, dan rambut: MakeHuman (makehumancommunity.org), lisensi CC0.
- Logo: milik SMK Negeri 7 Surakarta.
- three.js 0.160.0 (MIT), jsPDF 2.5.1 (MIT), huruf Barlow (SIL Open Font License 1.1).
