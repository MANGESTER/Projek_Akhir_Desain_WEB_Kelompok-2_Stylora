# Stylora — Direktori & Agregator Inspirasi Fashion Lokal
Proyek Kelompok 2 (Desain Web, PTIK UNS). Website statis (HTML, CSS, JavaScript) tanpa build tool, siap di-deploy ke **GitHub Pages**.

## Struktur Folder
```
index.html   Kerangka halaman (navbar, footer, modal)           -> Ken
style.css    Design system, layout responsif (Grid/Flexbox)      -> Ken
data.js      Data produk, brand, outfit, artikel, ulasan,
             panduan ukuran, perawatan (semuanya data contoh)    -> Adibah / Dika
script.js    Logika: routing, pencarian, filter (termasuk budget), sort, PDP,
             modal "Beli di...", favorit, ulasan, koleksi pribadi,
             direktori brand, lookbook & outfit (localStorage)   -> Dika
favicon.svg  Logo di tab browser (+ favicon-32.png, apple-touch-icon.png)
img/         Aset gambar (hasil potongan dari mockup)            -> Fatimah
README.md    Dokumentasi + catatan perubahan                     -> Keisha
```

Gaya kode sengaja dibuat sederhana: `function` biasa, `for` loop, `if/else`, nama variabel & komentar berbahasa Indonesia, dan CSS satu properti per baris (tanpa `clamp()`/`min()`; responsif lewat media query 1100px (menu hamburger), 1000px, dan 760px). `script.js` berurutan dari atas: alat bantu, favorit/ulasan/koleksi, toast & modal, komponen HTML, halaman, router, event, lalu jalankan aplikasi.

## Menjalankan
Buka `index.html` di browser, atau jalankan server lokal (`python3 -m http.server`) lalu buka `http://localhost:8000`.
Deploy: GitHub repo > Settings > Pages > Branch `main` / root. Navigasi memakai hash (`#/wanita`), jadi tidak perlu konfigurasi server.

## Halaman & Fitur
| Halaman | Rute | Sumber mockup |
|---|---|---|
| Beranda | `#/` | Mockup 2 (Beranda) |
| Koleksi Terbaru | `#/koleksi-terbaru` | Mockup 2 |
| Wanita / Pria / Aksesori | `#/wanita` `#/pria` `#/aksesori` | Mockup 2 |
| Detail Produk (PDP) | `#/produk/w1` | Mockup 3 (Stylora) |
| Inspirasi Gaya + artikel | `#/inspirasi`, `#/inspirasi/j1` | Mockup 1 & 2 |
| Tentang Kami | `#/tentang` | Mockup 2 |
| Favorit | `#/favorit` | Mockup 1 (Wishlist) |
| Direktori Brand + detail brand | `#/brand`, `#/brand/ruang` | Kebutuhan pengguna (Bab V riset) |
| Lookbook per acara | `#/lookbook`, `#/lookbook/kuliah` | Kebutuhan pengguna (Bab V riset) |
| Detail Outfit | `#/outfit/o1` | Kebutuhan pengguna (Bab V riset) |
| Koleksi pribadi + detail koleksi | `#/koleksi`, `#/koleksi/k1` | Kebutuhan pengguna (Bab V riset) |

Fitur sesuai dokumen: pencarian, penyaringan kategori, sorting, PDP, modal "Beli di...", favorit berbasis `localStorage` (kunci `stylora:fav`). Fitur dari kebutuhan pengguna dijelaskan pada bagian E.

## Efek & Transisi
- **CSS** (bagian paling bawah `style.css`): hover/klik tombol, kartu naik saat hover, fokus input, kartu muncul bertahap, modal/pencarian/menu HP muncul halus.
- **JavaScript** (`efekPop`, `aktifkanEfekMuncul` di `script.js`): ikon hati "membal" saat diklik, bagian halaman memudar naik saat di-scroll, foto produk memudar saat ganti thumbnail.
- Efek otomatis mati bagi pengguna yang mengaktifkan "kurangi gerakan" di perangkatnya (`prefers-reduced-motion`).

---
## Catatan Perubahan & Tambahan terhadap Mockup / Pembagian Tugas

### A. Perubahan karena mockup tidak konsisten dengan konsep Stylora
1. **Branding RUANG -> Stylora.** Mockup 1 & 2 masih memuat sisa template toko "RUANG" (footer, "Cerita RUANG", email halo@ruang.id). Semua diganti Stylora; email menjadi `halo@stylora.id` (placeholder, mohon dikonfirmasi).
2. **Konsep toko online dihapus.** Mockup 1 & 2 memuat keranjang, Ringkasan Pesanan, "Tambah ke keranjang", dan "Gratis ongkir". Dokumen mendefinisikan Stylora sebagai direktori/agregator (transaksi di toko eksternal), sehingga ikon keranjang -> **Favorit** (dengan penghitung), banner ongkir -> "Direktori inspirasi fashion lokal...", dan footer "Pengiriman & pengembalian" dihapus. Halaman Keranjang tidak dibuat.
3. **Tombol beli mengikuti Mockup 3 (versi terbaru):** Shopee, Tokopedia, WhatsApp. Ketiganya membuka **modal "Beli di..."** (sesuai dokumen) berisi ringkasan warna/ukuran dan disclaimer sebelum menuju toko.
4. **Navigasi digabung.** Mockup 2: Beranda, Koleksi terbaru, Wanita, Pria, Aksesori, Cerita kami. Mockup 3: Wanita, Pria, Aksesoris, Inspirasi Gaya. Hasil: Beranda, Koleksi Terbaru, Wanita, Pria, Aksesori, **Inspirasi Gaya**; "Tentang Kami" dipindah ke footer. Ejaan memakai "Aksesori".
5. **PDP berupa halaman penuh, bukan modal.** Dokumen menyebut "modal detail produk (PDP)", tetapi Mockup 3 berupa halaman. Mengikuti mockup; modal hanya dipakai untuk "Beli di...".
6. **Tipografi.** Dokumen: Plus Jakarta Sans. Mockup: judul berserif. Dipakai Plus Jakarta Sans (teks/UI) + Lora (judul/logo). Warna earth-tone diambil langsung dari mockup (olive `#62674f`, krem `#faf8f4`, sage `#e5e5d9`).
7. **Perbaikan salin teks mockup:** deskripsi Aksesori yang tertulis "Koleksi esensial wanita" diperbaiki; judul "Koleksi terbaru minggu ini !!!" dirapikan; "Cerita RUANG" -> "Cerita Stylora".
8. **Nama & harga produk.** Mockup hanya menampilkan nama generik ("Kemeja", "Sepatu") dengan harga berulang. Dibuat **data dummy** bernama dan berharga berbeda di `data.js`. **Perlu diganti data asli.**

### B. Tambahan di luar mockup (diminta dokumen / agar fungsional)
1. **Pencarian** (ikon Cari di navbar) dengan hasil langsung. Dokumen: Dika.
2. **Sorting** (harga, nama) dan **filter sub-kategori** pada halaman kategori; tab Semua/Terbaru/Terlaris/Pilihan tetap dari mockup.
3. **Halaman Favorit** dengan data tersimpan di `localStorage` + "Hapus semua"; ikon hati di kartu/PDP tersinkron.
4. **Newsletter**: validasi email dan simpan ke `localStorage` (`stylora:news`); belum terhubung ke layanan email.
5. **4 produk tambahan** dari bagian "Cocok Dipadukan Dengan" Mockup 3 dimasukkan ke katalog; **halaman artikel** (3 buah) dibuat dari kartu Jurnal Gaya. Teks artikel adalah draf.
6. **Menu mobile (hamburger)**, status "tidak ditemukan", toast notifikasi.
7. Aset foto **dipotong dari mockup** (resolusi terbatas); Fatimah perlu mengganti dengan hasil ekspor Figma ke folder `img/` (nama file = id produk, mis. `w1.jpg`).

### C. Belum dikerjakan
- Slider hero (indikator 01/03), dropdown mega-menu, halaman Keranjang/Checkout.
- Unggah foto pada ulasan (ulasan pengunjung saat ini hanya teks dan rating), serta login atau penyimpanan koleksi di server (koleksi dan ulasan pengunjung tersimpan di browser perangkat itu saja).
- Link toko memakai pencarian marketplace sebagai placeholder; ganti dengan tautan produk asli per toko.

### D. Pembagian tugas (tetap, hanya penambahan)
Struktur peran pada dokumen tidak diubah. Tambahan kecil: Adibah memvalidasi data ulasan/label bahan pada data dummy, dan Keisha memakai daftar di atas sebagai checklist QA (filter, sort, favorit, modal, responsif HP/tablet/desktop).

### E. Pembaruan: pemenuhan kebutuhan pengguna (Bab V, 5.1 riset)
Pembaruan ini menutup enam kebutuhan pada tabel *Kebutuhan Desain Website dan Prioritas*.

| No | Kebutuhan (prioritas) | Yang ditambahkan |
|---|---|---|
| 1 | Rating, ulasan, foto ulasan (Tinggi) | Ulasan untuk **semua 29 produk** (87 ulasan, 53 di antaranya berfoto). Rating **dihitung otomatis** dari ulasan dan tampil di kartu, halaman produk, brand, dan outfit. Tab ulasan: Semua, Dengan foto, Sesuai ukuran. Tombol **Tulis ulasan** berfungsi (nama, bintang, teks) dan tersimpan di `localStorage` (`stylora:ulasan`). Foto ulasan juga tampil pada halaman brand dan outfit. |
| 2 | Daftar item per outfit dan "Beli di..." (Tinggi) | Halaman **Detail Outfit** berisi daftar item beserta harga, total, dan tombol Shopee/Tokopedia/WhatsApp per item. Tautan mengarah ke pencarian di situs resmi masing-masing toko (tidak ke akun toko tertentu); WhatsApp hanya membuka WhatsApp. |
| 3 | Direktori brand, kisaran harga, filter budget (Sedang) | Halaman **Direktori Brand** (kisaran harga, jumlah produk, rating per brand) dan **detail brand**. **Filter budget** (di bawah Rp100 ribu, Rp100-250 ribu, Rp251-500 ribu, di atas Rp500 ribu) pada halaman kategori, detail brand, dan direktori brand. Pengurutan ditambah "Rating tertinggi". Harga data contoh disesuaikan: 22 dari 29 produk berharga Rp250 ribu atau kurang, selaras dengan budget responden. |
| 4 | Panduan padu padan dan lookbook per acara (Sedang) | Halaman **Lookbook** dengan 4 acara (Kuliah, Hangout, Kerja/Magang, Acara Spesial), 12 outfit, tiap outfit berisi **langkah padu padan** dan tips. "Cocok Dipadukan Dengan" kini dihitung dari outfit dan jenis produk (bukan daftar tetap), dan halaman produk menampilkan outfit yang memuat produk itu. |
| 5 | Label bahan, panduan ukuran, artikel perawatan (Sedang) | Bahan tampil di kartu. **Panduan ukuran** lengkap per jenis (atasan wanita/pria, rok, celana wanita/pria, setelan, sepatu) dan spesifikasi ukuran untuk tas, jam, perhiasan, dan hijab. Pilihan ukuran juga untuk sepatu. **Perawatan disesuaikan bahan** (linen, katun, satin, wol, kulit, perak, dan lainnya). **4 artikel perawatan** baru dengan tab jenis artikel di Inspirasi Gaya. |
| 6 | Favorit dan koleksi pribadi (Rendah) | **Koleksi pribadi**: buat, ubah nama, dan hapus koleksi; simpan produk, outfit, atau artikel ke satu atau beberapa koleksi (`stylora:koleksi`). Favorit tetap ada sebagai koleksi bawaan. |

Catatan teknis pembaruan ini:
- Menu bertambah (**Lookbook**, **Brand**) dan tautan **Koleksiku** di navbar; menu hamburger kini muncul mulai lebar 1100px.
- Semua data baru bersifat **data contoh** untuk tugas: brand, harga, ulasan, outfit, dan angka rating. Ulasan, nama pengulas, dan foto ulasan bukan dari pembeli sungguhan.
- Foto produk (`w1.jpg`, dst.) dibersihkan dari lencana dan ikon hati yang tertanam pada hasil potongan mockup, serta pita krem di bagian bawah sebagian foto, supaya tidak tampil dobel dengan lencana HTML. Foto turunan baru: kolase outfit (`o1.jpg` sampai `o12.jpg`), gambar artikel perawatan (`j4` sampai `j7`), dan foto ulasan (`rv-*.jpg`) dibuat dari foto produk.
- Perbaikan: padding samping `.pagehead` yang hilang (judul halaman menempel ke tepi kiri), tab ulasan "Dengan foto" kini benar-benar menyaring, dan petunjuk perawatan hijab tidak lagi memakai petunjuk aksesori.
- Aman terhadap input pengunjung: teks ulasan, nama koleksi, dan kata pencarian ditampilkan sebagai teks (HTML di dalamnya tidak dijalankan), dan data `localStorage` yang rusak diabaikan.

## Tipografi (gaya terinspirasi Adidas)
- Font: **Montserrat** (Google Fonts), dimuat lewat tag `<link>` di `index.html`. Font asli Adidas (AdiNeue) berlisensi milik Adidas dan tidak bisa dipakai bebas, jadi dipakai padanan geometris yang mirip.
- Gaya: judul besar (`h1`, `h2`) tebal, huruf kapital, jarak huruf rapat; tombol huruf kapital dengan jarak huruf lebar; logo huruf kecil tebal. Semua aturannya ada di blok "Gaya tipografi terinspirasi Adidas" di bagian bawah `style.css`.
- Mengganti font: ubah `--font-judul` dan `--font-teks` di bagian `:root` paling atas `style.css`, serta nama font di tag `<link>` Google Fonts pada `index.html`. Alternatif yang cocok: Inter, Archivo, atau Work Sans.
- `favicon.svg`, `favicon-32.png`, dan `apple-touch-icon.png` sudah dibuat ulang dengan Montserrat ExtraBold agar serasi dengan logo.

## Ikon, warna teks, dan logo (hasil audit konsistensi)
- **Ikon SVG menggantikan simbol teks.** Simbol seperti ★ ☆ ↗ → ✓ ☰ 🌿 tidak ada di font Montserrat (Google Fonts hanya mengirim subset latin), sehingga browser memakai font sistem yang bentuknya berbeda di tiap perangkat. Sekarang dipakai ikon SVG (`<i class="ik ik-panah" aria-hidden="true"></i>`) yang warnanya mengikuti teks sekitarnya. Daftar ikon: `bintang`, `bintang-kosong`, `panah`, `panah-kanan`, `centang`, `daun`, `menu`. Definisinya ada di bagian "Ikon" paling bawah `style.css`.
- **Kontras warna.** `--mut` (teks abu) diubah dari `#74756b` ke `#66675e`, dan `--gold` (bintang rating) dari `#9a7b4f` ke `#816742`, supaya lolos standar aksesibilitas WCAG AA (rasio kontras minimal 4,5:1) di semua latar. Untuk mengembalikan warna lama, ubah kedua variabel itu di bagian `:root`.
- **Logo.** Teks logo di header disamakan dengan footer: huruf kecil `stylora.` (sesuai mockup dan favicon).
- **CSS dirapikan.** Deklarasi lama yang sudah ditimpa blok tipografi (misalnya `h1 { font-size: 56px }` yang tertimpa 48px) dihapus, sehingga setiap properti hanya didefinisikan sekali.

## Pilihan warna di halaman produk
- **Perilaku sekarang:** memilih warna mengganti teks "Warna: …", tanda warna terpilih, dan ikut terbawa ke modal "Beli di…". **Foto tidak berganti** karena setiap produk baru punya satu foto. Agar pengunjung tidak mengira fiturnya rusak, muncul keterangan "Foto menampilkan satu warna saja. Warna … bisa dilihat langsung di toko." (tidak muncul untuk warna pertama, yaitu warna yang ada di foto).
- **Agar foto ikut berganti:** siapkan foto produk untuk tiap warna di folder `img/`, lalu isi `WARNA_PRODUK` di `data.js`. Contoh:
  ```js
  const WARNA_PRODUK = {
    w1: [
      { nama: "Natural Oat", hex: "#d6cbb4", gambar: "pdp-main" },
      { nama: "Sage",        hex: "#8f957a", gambar: "w1-sage" },   // img/w1-sage.jpg
      { nama: "Gading",      hex: "#f1eee6", gambar: "" }           // tanpa foto -> tampil keterangan
    ]
  };
  ```
  `hex` adalah warna bulatan, `gambar` adalah nama file tanpa `.jpg`. Produk yang tidak ditulis di `WARNA_PRODUK` tetap memakai daftar umum (`NAMA_WARNA`) sebanyak `jumlahWarna`.
- **Panduan lengkap** (sumber foto, ukuran, daftar 60 nama file): lihat `PANDUAN-FOTO-WARNA.md`. **Templat siap salin** untuk 29 produk: `template-warna-produk.js` (tidak dimuat oleh `index.html`, hanya bahan salinan).
- Isian `WARNA_PRODUK` yang kurang lengkap dilengkapi otomatis supaya halaman tidak rusak: daftar kosong memakai daftar umum, `nama`/`hex` yang lupa diisi diberi nilai bawaan, dan `.jpg` yang tidak sengaja ikut tertulis di `gambar` dibuang. Yang tidak bisa dikoreksi otomatis adalah huruf besar/kecil nama file (`W1-Sage.jpg` ≠ `w1-sage.jpg`) dan tanda baca yang salah di `data.js` (koma, kurung).
- Jika `gambar` diisi tetapi file fotonya belum ada, foto tidak berganti dan muncul keterangan "Foto warna … belum tersedia". Di konsol browser (F12) akan tercatat pesan `Failed to load resource` untuk file itu; ini wajar dan hilang setelah file fotonya ditambahkan.
- Semua 29 produk sudah punya warna sendiri di `WARNA_PRODUK` (warna pertama = warna pada foto utama, sisanya varian earth tone dari palet: krem `#f4e4ca`, terakota `#8b4c2d`, abu slate `#87908f`, zaitun `#6e7049`, arang `#2a2d32`, zaitun gelap `#413d24`). Daftar umum `WARNA`/`NAMA_WARNA` hanya cadangan.

## Perbaikan aksesibilitas & struktur (audit terakhir)
- Heading footer diubah dari `<h4>` menjadi `<h3>` agar urutan level tidak melompat (h2 → h4). Tampilan tidak berubah.
- Nama dan rating di kartu ulasan memakai `<div class="rv-top">` (bukan `<header>`), supaya halaman hanya punya satu landmark `header`.
- Breadcrumb diberi `aria-label="Jejak halaman"` agar dibedakan dari menu utama oleh pembaca layar.
- Tombol "Cari", link "Favorit"/"Koleksiku", dan link bergaris bawah (`.ul`) diperluas area sentuhnya sekitar 10px ke atas dan bawah lewat elemen `::after` transparan (di bagian bawah `style.css`), tanpa mengubah tampilan.
- Catatan: beberapa halaman masih punya judul `h3` (kartu, bagian "Detail & Bahan") yang muncul sebelum ada `h2`. Ini tidak merusak fungsi dan hanya soal urutan heading untuk pembaca layar.


## Foto per warna
Setiap pilihan warna produk punya foto sendiri di `img/` (`kodeProduk-namawarna.jpg`). Foto dibuat dengan mewarnai ulang foto utama (simulasi), jadi sebaiknya diganti foto asli bila tersedia.
