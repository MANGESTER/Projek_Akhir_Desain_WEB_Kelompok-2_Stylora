// ===== DATA WEBSITE STYLORA =====
// Harga ditulis dalam RIBUAN rupiah (349 = Rp349.000).
// Nama file gambar produk = id produk (w1 -> img/w1.jpg).
// Seluruh harga, brand, ulasan, dan outfit pada file ini adalah DATA CONTOH untuk keperluan tugas.

const NAMA_KATEGORI = {
  "wanita": "Wanita",
  "pria": "Pria",
  "aksesori": "Aksesori"
};

const NAMA_LABEL = {
  "baru": "Baru",
  "terlaris": "Terlaris",
  "pilihan": "Pilihan Kami"
};

const WARNA = ["#f4e4ca","#6e7049","#8b4c2d","#2a2d32","#87908f"];
const NAMA_WARNA = ["Krem","Zaitun","Terakota","Arang","Abu Slate"];

// Link toko (placeholder: halaman pencarian marketplace)
const TOKO = {
  "Shopee": "https://shopee.co.id/search?keyword=",
  "Tokopedia": "https://www.tokopedia.com/search?q=",
  "WhatsApp": "https://wa.me/?text="
};

// Warna per produk (opsional).
// Kalau sebuah produk TIDAK ditulis di sini, dipakai daftar umum WARNA/NAMA_WARNA di atas
// sebanyak "jumlahWarna" (tanpa foto per warna).
// Kalau ditulis di sini, setiap warna punya: nama, hex (warna bulatan), dan gambar (opsional).
// "gambar" = nama file di folder img/ TANPA ".jpg" (kalau ".jpg" ikut tertulis, tetap terbaca). Bila diisi, foto utama akan berganti
// saat warna itu dipilih. Bila dikosongkan (''), foto tidak berganti dan pengunjung diberi
// keterangan bahwa warna itu bisa dilihat di toko. Bila "gambar" diisi tetapi file-nya belum
// ada di folder img/, hasilnya sama (foto tidak berganti + keterangan), jadi aman diisi lebih dulu.
// Contoh (hapus tanda // di depannya, lalu simpan fotonya sebagai img/w1-sage.jpg dst.):
// w1: [
//   { nama: "Natural Oat", hex: "#d6cbb4", gambar: "pdp-main" },
//   { nama: "Sage",        hex: "#8f957a", gambar: "w1-sage" },
//   { nama: "Gading",      hex: "#f1eee6", gambar: "" }
// ]
const WARNA_PRODUK = {
  // Kemeja Linen Relaxed
  w1: [
    { nama: "Krem Linen", hex: "#eee4d0", gambar: "pdp-main" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "w1-zaitun" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "w1-terakota" }
  ],
  // Kemeja Pita Putih
  w2: [
    { nama: "Gading", hex: "#f5efe4", gambar: "w2" },
    { nama: "Krem Pasir", hex: "#e6d2b0", gambar: "w2-krem-pasir" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "w2-terakota" },
    { nama: "Zaitun Gelap", hex: "#413d24", gambar: "w2-zaitun-gelap" }
  ],
  // Celana Wide Leg
  w3: [
    { nama: "Khaki Pasir", hex: "#b9a584", gambar: "w3" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "w3-zaitun" }
  ],
  // Kemeja Garis Halus
  w4: [
    { nama: "Abu Slate", hex: "#87908f", gambar: "w4" },
    { nama: "Krem Garis", hex: "#e3d3b5", gambar: "w4-krem-garis" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "w4-zaitun" }
  ],
  // Jas Jaket Panjang
  w5: [
    { nama: "Taupe", hex: "#b5a08c", gambar: "w5" },
    { nama: "Cokelat Kopi", hex: "#5b4030", gambar: "w5-cokelat-kopi" },
    { nama: "Zaitun Gelap", hex: "#413d24", gambar: "w5-zaitun-gelap" },
    { nama: "Arang", hex: "#2a2d32", gambar: "w5-arang" }
  ],
  // Rok Midi Satin
  w6: [
    { nama: "Champagne", hex: "#e6d3b8", gambar: "w6" },
    { nama: "Cokelat Mocha", hex: "#5e3a28", gambar: "w6-cokelat-mocha" }
  ],
  // Hijab Voal Polos
  w7: [
    { nama: "Nude Pasir", hex: "#dcc0a8", gambar: "w7" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "w7-terakota" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "w7-zaitun" }
  ],
  // Set Kemeja & Rok
  w8: [
    { nama: "Sage", hex: "#98a58a", gambar: "w8" },
    { nama: "Krem", hex: "#e8d6b5", gambar: "w8-krem" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "w8-terakota" },
    { nama: "Zaitun Gelap", hex: "#413d24", gambar: "w8-zaitun-gelap" }
  ],
  // Celana Pleats Wide Leg
  p1: [
    { nama: "Khaki", hex: "#b3a083", gambar: "p1" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "p1-zaitun" },
    { nama: "Cokelat Mocha", hex: "#5e3a28", gambar: "p1-cokelat-mocha" }
  ],
  // Rok Linen A-Line
  p2: [
    { nama: "Krem Linen", hex: "#e9dcc3", gambar: "p2" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "p2-terakota" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "p2-zaitun" },
    { nama: "Abu Slate", hex: "#87908f", gambar: "p2-abu-slate" }
  ],
  // Kaos Katun Everyday
  m1: [
    { nama: "Zaitun", hex: "#6e7049", gambar: "m1" },
    { nama: "Krem", hex: "#f4e4ca", gambar: "m1-krem" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "m1-terakota" }
  ],
  // Setelan Kemeja & Celana
  m2: [
    { nama: "Cokelat Tua", hex: "#5a3a2b", gambar: "m2" },
    { nama: "Zaitun Gelap", hex: "#413d24", gambar: "m2-zaitun-gelap" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "m2-terakota" },
    { nama: "Arang", hex: "#2a2d32", gambar: "m2-arang" }
  ],
  // Celana Pleats Krem
  m3: [
    { nama: "Krem", hex: "#eadcc0", gambar: "m3" },
    { nama: "Khaki Pasir", hex: "#b9a584", gambar: "m3-khaki-pasir" }
  ],
  // Celana Hitam Slim
  m4: [
    { nama: "Arang", hex: "#2a2d32", gambar: "m4" },
    { nama: "Zaitun Gelap", hex: "#413d24", gambar: "m4-zaitun-gelap" },
    { nama: "Cokelat Tua", hex: "#4a3426", gambar: "m4-cokelat-tua" }
  ],
  // Kemeja Resort Cokelat
  m5: [
    { nama: "Cokelat Tua", hex: "#4a3a32", gambar: "m5" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "m5-terakota" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "m5-zaitun" },
    { nama: "Krem", hex: "#f4e4ca", gambar: "m5-krem" }
  ],
  // Kemeja Tekstur Hitam
  m6: [
    { nama: "Arang", hex: "#23262a", gambar: "m6" },
    { nama: "Zaitun Gelap", hex: "#413d24", gambar: "m6-zaitun-gelap" }
  ],
  // Hoodie Black
  m7: [
    { nama: "Arang", hex: "#26282b", gambar: "m7" },
    { nama: "Zaitun Gelap", hex: "#413d24", gambar: "m7-zaitun-gelap" },
    { nama: "Cokelat Tua", hex: "#4a3426", gambar: "m7-cokelat-tua" }
  ],
  // Jaket Kemeja Suede
  m8: [
    { nama: "Cokelat Suede", hex: "#5b4332", gambar: "m8" },
    { nama: "Karamel", hex: "#a8683f", gambar: "m8-karamel" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "m8-zaitun" },
    { nama: "Arang", hex: "#2a2d32", gambar: "m8-arang" }
  ],
  // Tas Tote Kanvas
  a1: [
    { nama: "Krem & Karamel", hex: "#eadfc8", gambar: "a1" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "a1-zaitun" },
    { nama: "Arang", hex: "#2a2d32", gambar: "a1-arang" }
  ],
  // Sepatu Derby Kulit
  a2: [
    { nama: "Cokelat Tua", hex: "#5a2f1c", gambar: "a2" },
    { nama: "Cognac", hex: "#8b4c2d", gambar: "a2-cognac" },
    { nama: "Tan", hex: "#b07a4a", gambar: "a2-tan" },
    { nama: "Arang", hex: "#2a2d32", gambar: "a2-arang" }
  ],
  // Jam Tangan Klasik
  a3: [
    { nama: "Steel Arang", hex: "#4a4d52", gambar: "a3" },
    { nama: "Perunggu", hex: "#9a7549", gambar: "a3-perunggu" }
  ],
  // Tas Bahu Satin
  a4: [
    { nama: "Krem", hex: "#efe6d3", gambar: "a4" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "a4-terakota" },
    { nama: "Zaitun", hex: "#6e7049", gambar: "a4-zaitun" }
  ],
  // Sneakers Hitam Putih
  a5: [
    { nama: "Hitam-Putih", hex: "#2a2d32", gambar: "a5" },
    { nama: "Hitam-Krem", hex: "#e6d3b0", gambar: "a5-hitam-krem" },
    { nama: "Hitam-Zaitun", hex: "#6e7049", gambar: "a5-hitam-zaitun" },
    { nama: "Hitam-Abu Slate", hex: "#87908f", gambar: "a5-hitam-abu-slate" }
  ],
  // Kalung Bunga Rose Gold
  a6: [
    { nama: "Rose Gold", hex: "#c9917a", gambar: "a6" },
    { nama: "Emas", hex: "#bf9b4a", gambar: "a6-emas" }
  ],
  // Cincin Kepang Rose Gold
  a7: [
    { nama: "Rose Gold", hex: "#c9917a", gambar: "a7" },
    { nama: "Emas", hex: "#bf9b4a", gambar: "a7-emas" },
    { nama: "Perak Doff", hex: "#b8b8b4", gambar: "a7-perak-doff" }
  ],
  // Flat Shoes Putih
  a8: [
    { nama: "Gading", hex: "#f1ece0", gambar: "a8" },
    { nama: "Krem Pasir", hex: "#e0c9a6", gambar: "a8-krem-pasir" },
    { nama: "Terakota", hex: "#8b4c2d", gambar: "a8-terakota" },
    { nama: "Arang", hex: "#2a2d32", gambar: "a8-arang" }
  ],
  // Kalung Daun Perak
  a9: [
    { nama: "Perak", hex: "#c4c6c8", gambar: "a9" },
    { nama: "Emas Champagne", hex: "#c8a96a", gambar: "a9-emas-champagne" }
  ],
  // Tas Bahu Rotan Mini
  p3: [
    { nama: "Rotan Natural", hex: "#a8744a", gambar: "p3" },
    { nama: "Rotan Gelap", hex: "#5e3a28", gambar: "p3-rotan-gelap" }
  ],
  // Sandal Kulit Everyday
  p4: [
    { nama: "Cokelat Tua", hex: "#4a2e22", gambar: "p4" },
    { nama: "Tan", hex: "#b07a4a", gambar: "p4-tan" },
    { nama: "Arang", hex: "#2a2d32", gambar: "p4-arang" }
  ]
};

const IKON_HATI = "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"/></svg>";
const IKON_SIMPAN = "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z\"/></svg>";

const HEADER_KATEGORI = {
  "wanita": {
    "judul": "Fashion Wanita",
    "deskripsi": "Koleksi esensial wanita dengan warna-warna hangat yang mudah dipadupadankan untuk berbagai suasana."
  },
  "pria": {
    "judul": "Fashion Pria",
    "deskripsi": "Koleksi pakaian kasual pria bernuansa alami yang fleksibel untuk dipadupadankan di berbagai suasana."
  },
  "aksesori": {
    "judul": "Aksesori",
    "deskripsi": "Detail kecil yang melengkapi penampilan sehari-harimu, dari tas dan sepatu hingga perhiasan."
  }
};

// Rentang budget untuk filter harga (nilai min dan maks dalam ribuan rupiah)
const RENTANG_BUDGET = [
  {"kunci":"","teks":"Semua budget","min":0,"maks":999999},
  {"kunci":"b1","teks":"Di bawah Rp100 ribu","min":0,"maks":99},
  {"kunci":"b2","teks":"Rp100 – 250 ribu","min":100,"maks":250},
  {"kunci":"b3","teks":"Rp251 – 500 ribu","min":251,"maks":500},
  {"kunci":"b4","teks":"Di atas Rp500 ribu","min":501,"maks":999999}
];

// --- Produk ---
const PRODUK = [
  { id: "w1", nama: "Kemeja Linen Relaxed", kategori: "wanita", sub: "Atasan", harga: 229, label: "baru", brand: "RUANG", bahan: "100% Linen – Adem & Ringan", jumlahWarna: 3 },
  { id: "w2", nama: "Kemeja Pita Putih", kategori: "wanita", sub: "Atasan", harga: 199, label: "terlaris", brand: "Sejenak", bahan: "Satin ringan, jatuh lembut", jumlahWarna: 4 },
  { id: "w3", nama: "Celana Wide Leg", kategori: "wanita", sub: "Bawahan", harga: 249, label: "baru", brand: "RUANG", bahan: "Katun twill", jumlahWarna: 2 },
  { id: "w4", nama: "Kemeja Garis Halus", kategori: "wanita", sub: "Atasan", harga: 189, label: "pilihan", brand: "Anyam", bahan: "Katun poplin", jumlahWarna: 3 },
  { id: "w5", nama: "Jas Jaket Panjang", kategori: "wanita", sub: "Atasan", harga: 399, label: "", brand: "Sejenak", bahan: "Wol campur", jumlahWarna: 4 },
  { id: "w6", nama: "Rok Midi Satin", kategori: "wanita", sub: "Bawahan", harga: 219, label: "", brand: "Sejenak", bahan: "Satin", jumlahWarna: 2 },
  { id: "w7", nama: "Hijab Voal Polos", kategori: "wanita", sub: "Hijab", harga: 89, label: "terlaris", brand: "Anyam", bahan: "Voal premium", jumlahWarna: 3 },
  { id: "w8", nama: "Set Kemeja & Rok", kategori: "wanita", sub: "Setelan", harga: 359, label: "pilihan", brand: "RUANG", bahan: "Linen campur", jumlahWarna: 4 },
  { id: "p1", nama: "Celana Pleats Wide Leg", kategori: "wanita", sub: "Bawahan", harga: 239, label: "", brand: "RUANG", bahan: "Katun twill", jumlahWarna: 3 },
  { id: "p2", nama: "Rok Linen A-Line", kategori: "wanita", sub: "Bawahan", harga: 199, label: "", brand: "Sejenak", bahan: "Linen campur", jumlahWarna: 4 },
  { id: "m1", nama: "Kaos Katun Everyday", kategori: "pria", sub: "Atasan", harga: 149, label: "terlaris", brand: "RUANG", bahan: "Katun combed 30s", jumlahWarna: 3 },
  { id: "m2", nama: "Setelan Kemeja & Celana", kategori: "pria", sub: "Setelan", harga: 399, label: "baru", brand: "Kolektif", bahan: "Katun twill", jumlahWarna: 4 },
  { id: "m3", nama: "Celana Pleats Krem", kategori: "pria", sub: "Bawahan", harga: 239, label: "baru", brand: "RUANG", bahan: "Katun twill", jumlahWarna: 2 },
  { id: "m4", nama: "Celana Hitam Slim", kategori: "pria", sub: "Bawahan", harga: 229, label: "pilihan", brand: "Kolektif", bahan: "Katun stretch", jumlahWarna: 3 },
  { id: "m5", nama: "Kemeja Resort Cokelat", kategori: "pria", sub: "Atasan", harga: 199, label: "", brand: "Kolektif", bahan: "Rayon", jumlahWarna: 4 },
  { id: "m6", nama: "Kemeja Tekstur Hitam", kategori: "pria", sub: "Atasan", harga: 219, label: "terlaris", brand: "Kolektif", bahan: "Katun tekstur", jumlahWarna: 2 },
  { id: "m7", nama: "Hoodie Black", kategori: "pria", sub: "Atasan", harga: 249, label: "", brand: "Kolektif", bahan: "Fleece katun", jumlahWarna: 3 },
  { id: "m8", nama: "Jaket Kemeja Suede", kategori: "pria", sub: "Atasan", harga: 349, label: "pilihan", brand: "Kolektif", bahan: "Suede sintetis", jumlahWarna: 4 },
  { id: "a1", nama: "Tas Tote Kanvas", kategori: "aksesori", sub: "Tas", harga: 169, label: "pilihan", brand: "Anyam", bahan: "Kanvas tebal, kulit sintetis", jumlahWarna: 3 },
  { id: "a2", nama: "Sepatu Derby Kulit", kategori: "aksesori", sub: "Sepatu", harga: 499, label: "baru", brand: "Tapak", bahan: "Kulit asli", jumlahWarna: 4 },
  { id: "a3", nama: "Jam Tangan Klasik", kategori: "aksesori", sub: "Jam", harga: 549, label: "terlaris", brand: "Waktu", bahan: "Stainless steel", jumlahWarna: 2 },
  { id: "a4", nama: "Tas Bahu Satin", kategori: "aksesori", sub: "Tas", harga: 229, label: "baru", brand: "Anyam", bahan: "Satin & rantai", jumlahWarna: 3 },
  { id: "a5", nama: "Sneakers Hitam Putih", kategori: "aksesori", sub: "Sepatu", harga: 349, label: "pilihan", brand: "Tapak", bahan: "Kanvas & karet", jumlahWarna: 4 },
  { id: "a6", nama: "Kalung Bunga Rose Gold", kategori: "aksesori", sub: "Perhiasan", harga: 149, label: "", brand: "Kilau", bahan: "Stainless plating", jumlahWarna: 2 },
  { id: "a7", nama: "Cincin Kepang Rose Gold", kategori: "aksesori", sub: "Perhiasan", harga: 99, label: "", brand: "Kilau", bahan: "Stainless plating", jumlahWarna: 3 },
  { id: "a8", nama: "Flat Shoes Putih", kategori: "aksesori", sub: "Sepatu", harga: 239, label: "", brand: "Tapak", bahan: "Kulit sintetis", jumlahWarna: 4 },
  { id: "a9", nama: "Kalung Daun Perak", kategori: "aksesori", sub: "Perhiasan", harga: 219, label: "", brand: "Kilau", bahan: "Perak 925", jumlahWarna: 2 },
  { id: "p3", nama: "Tas Bahu Rotan Mini", kategori: "aksesori", sub: "Tas", harga: 239, label: "", brand: "Anyam", bahan: "Rotan anyaman tangan", jumlahWarna: 2 },
  { id: "p4", nama: "Sandal Kulit Everyday", kategori: "aksesori", sub: "Sepatu", harga: 249, label: "", brand: "Tapak", bahan: "Kulit asli", jumlahWarna: 3 }
];

// --- Direktori brand (kisaran harga, jumlah produk, dan rating dihitung dari PRODUK dan ULASAN) ---
const BRAND = [
  {"id":"ruang","nama":"RUANG","deskripsi":"Pakaian esensial berpotongan longgar yang rapi dan nyaman untuk keseharian."},
  {"id":"sejenak","nama":"Sejenak","deskripsi":"Satin dan wol campur dengan jatuh kain yang lembut untuk tampilan yang tenang."},
  {"id":"anyam","nama":"Anyam","deskripsi":"Aksesori dan pakaian dasar berbahan alami seperti kanvas, rotan, dan voal."},
  {"id":"kolektif","nama":"Kolektif","deskripsi":"Busana pria minimalis dari katun, rayon, dan bahan bertekstur."},
  {"id":"tapak","nama":"Tapak","deskripsi":"Alas kaki dari kulit dan kanvas yang nyaman untuk berjalan seharian."},
  {"id":"waktu","nama":"Waktu","deskripsi":"Jam tangan klasik berbahan stainless steel untuk berbagai suasana."},
  {"id":"kilau","nama":"Kilau","deskripsi":"Perhiasan ringan berbahan stainless plating dan perak 925."}
];

// --- Acara untuk lookbook ---
const ACARA = [
  {"kunci":"kuliah","nama":"Kuliah","teks":"Nyaman untuk kelas, perpustakaan, dan kegiatan kampus.","gambar":"o1"},
  {"kunci":"hangout","nama":"Hangout","teks":"Santai untuk kafe dan jalan bersama teman.","gambar":"o4"},
  {"kunci":"kerja","nama":"Kerja / Magang","teks":"Rapi untuk rapat, wawancara, dan hari pertama kerja.","gambar":"o7"},
  {"kunci":"spesial","nama":"Acara Spesial","teks":"Elegan untuk makan malam dan acara keluarga.","gambar":"o10"}
];

// --- Outfit: tiap outfit berisi daftar id produk (item), langkah padu padan, dan tips ---
const OUTFIT = [
  {
    "id": "o1", "acara": "kuliah", "untuk": "wanita",
    "judul": "Kemeja linen dan sneakers untuk kelas pagi",
    "deskripsi": "Kemeja linen yang adem dipadukan celana wide leg dan sneakers, nyaman dari kelas pagi sampai sore.",
    "item": ["w1","p1","a5","a1"],
    "langkah": [
      {"judul":"Mulai dari kemejanya","teks":"Pakai Kemeja Linen Relaxed dan biarkan kancing paling atas terbuka agar tampilan terasa santai."},
      {"judul":"Pilih bawahan yang longgar","teks":"Padukan dengan Celana Pleats Wide Leg supaya siluet terlihat panjang dan tetap rapi."},
      {"judul":"Tutup dengan sneakers","teks":"Sneakers Hitam Putih membuatmu nyaman berjalan dari satu gedung kampus ke gedung lain."},
      {"judul":"Lengkapi dengan tas","teks":"Tas Tote Kanvas muat laptop dan buku, dan warnanya netral sehingga cocok dengan semua item."}
    ],
    "tips": "Gulung lengan kemeja dua kali untuk tampilan yang lebih ringan."
  },
  {
    "id": "o2", "acara": "kuliah", "untuk": "pria",
    "judul": "Hoodie dan celana slim untuk hari panjang di kampus",
    "deskripsi": "Hoodie yang hangat diseimbangkan dengan celana slim, santai tetapi tetap terlihat rapi.",
    "item": ["m7","m4","a5","a1"],
    "langkah": [
      {"judul":"Atasan yang hangat","teks":"Hoodie Black cocok untuk ruang kelas ber-AC dan perjalanan pagi hari."},
      {"judul":"Bawahan yang merapikan","teks":"Celana Hitam Slim menyeimbangkan hoodie yang longgar sehingga tampilan tidak terlihat berantakan."},
      {"judul":"Sneakers yang netral","teks":"Sneakers Hitam Putih menyatu dengan palet hitam dan nyaman dipakai berjalan."},
      {"judul":"Tas untuk semua keperluan","teks":"Tas Tote Kanvas memuat buku dan laptop tanpa membuat tampilan terlalu formal."}
    ],
    "tips": "Pilih hoodie dan celana dengan warna senada agar terlihat lebih rapi."
  },
  {
    "id": "o3", "acara": "kuliah", "untuk": "wanita",
    "judul": "Hijab voal dan rok A-line untuk presentasi",
    "deskripsi": "Padu padan ringan dan sopan yang membuatmu percaya diri saat presentasi di depan kelas.",
    "item": ["w7","w4","p2","a8"],
    "langkah": [
      {"judul":"Mulai dari hijab","teks":"Hijab Voal Polos ringan dan mudah dibentuk, jadi nyaman dipakai seharian."},
      {"judul":"Atasan bergaris halus","teks":"Kemeja Garis Halus memberi kesan rapi tanpa terlihat terlalu kaku."},
      {"judul":"Rok yang jatuh lembut","teks":"Rok Linen A-Line menambah gerak dan membuat tampilan terasa lebih santai."},
      {"judul":"Alas kaki yang ringan","teks":"Flat Shoes Putih nyaman dipakai berdiri lama saat presentasi."}
    ],
    "tips": "Pilih hijab dengan warna yang senada dengan rok agar tampilan terlihat menyatu."
  },
  {
    "id": "o4", "acara": "hangout", "untuk": "wanita",
    "judul": "Kemeja pita dan wide leg untuk hangout sore",
    "deskripsi": "Kombinasi manis dan santai untuk duduk lama di kafe atau berjalan sore bersama teman.",
    "item": ["w2","w3","p4","p3"],
    "langkah": [
      {"judul":"Kemeja satin yang ringan","teks":"Kemeja Pita Putih memberi sentuhan manis dan jatuh dengan lembut."},
      {"judul":"Wide leg untuk keleluasaan","teks":"Celana Wide Leg nyaman dipakai duduk lama di kafe."},
      {"judul":"Sandal kulit","teks":"Sandal Kulit Everyday menjaga tampilan tetap santai."},
      {"judul":"Tas mini","teks":"Tas Bahu Rotan Mini cukup untuk HP dan kartu, serta memberi tekstur alami."}
    ],
    "tips": "Ikat pita di bagian depan atau biarkan menjuntai, sesuaikan dengan suasananya."
  },
  {
    "id": "o5", "acara": "hangout", "untuk": "pria",
    "judul": "Kaos dan celana krem untuk nongkrong",
    "deskripsi": "Padu padan sederhana yang terlihat lebih rapi daripada kaos dan jeans biasa.",
    "item": ["m1","m3","a5","a3"],
    "langkah": [
      {"judul":"Kaos dasar","teks":"Kaos Katun Everyday terasa adem dan mudah dipadukan dengan apa pun."},
      {"judul":"Celana krem","teks":"Celana Pleats Krem membuat tampilan lebih rapi daripada jeans."},
      {"judul":"Sneakers","teks":"Sneakers Hitam Putih menyeimbangkan warna krem yang lembut."},
      {"judul":"Jam tangan","teks":"Jam Tangan Klasik menambah kesan dewasa tanpa berlebihan."}
    ],
    "tips": "Masukkan sedikit bagian depan kaos ke dalam celana agar siluet lebih rapi."
  },
  {
    "id": "o6", "acara": "hangout", "untuk": "pria",
    "judul": "Kemeja resort dan sandal kulit untuk akhir pekan",
    "deskripsi": "Tampilan santai khas akhir pekan dengan warna cokelat yang hangat.",
    "item": ["m5","m4","p4","a7"],
    "langkah": [
      {"judul":"Kemeja resort","teks":"Kemeja Resort Cokelat berbahan rayon jatuh nyaman dan terlihat santai."},
      {"judul":"Celana slim hitam","teks":"Celana Hitam Slim menyeimbangkan warna cokelat yang hangat."},
      {"judul":"Sandal kulit","teks":"Sandal Kulit Everyday membuat tampilan akhir pekan terasa ringan."},
      {"judul":"Cincin sebagai aksen","teks":"Cincin Kepang Rose Gold memberi detail kecil yang menarik perhatian."}
    ],
    "tips": "Biarkan dua kancing atas terbuka dan gulung lengan sampai siku."
  },
  {
    "id": "o7", "acara": "kerja", "untuk": "wanita",
    "judul": "Setelan kemeja dan rok untuk hari pertama magang",
    "deskripsi": "Satu set yang sudah serasi sehingga kamu tidak perlu repot memadukan di pagi hari.",
    "item": ["w8","a8","a4","a6"],
    "langkah": [
      {"judul":"Pakai satu set","teks":"Set Kemeja & Rok sudah serasi sehingga kamu tidak perlu repot memadukannya."},
      {"judul":"Flat shoes","teks":"Flat Shoes Putih nyaman dipakai berjalan dari satu ruangan ke ruangan lain."},
      {"judul":"Tas bahu","teks":"Tas Bahu Satin memberi kesan rapi dan cukup untuk keperluan harian."},
      {"judul":"Kalung tipis","teks":"Kalung Bunga Rose Gold menambah detail halus yang tidak mencolok."}
    ],
    "tips": "Setrika setelan pada malam sebelumnya agar tampil rapi di pagi hari."
  },
  {
    "id": "o8", "acara": "kerja", "untuk": "wanita",
    "judul": "Kemeja garis halus dan celana pleats untuk rapat",
    "deskripsi": "Tampilan profesional yang tetap nyaman dipakai duduk berjam-jam.",
    "item": ["w4","p1","a2","a4"],
    "langkah": [
      {"judul":"Kemeja bergaris","teks":"Kemeja Garis Halus memberi kesan profesional tanpa terlihat kaku."},
      {"judul":"Celana pleats","teks":"Celana Pleats Wide Leg memanjangkan siluet dan nyaman dipakai duduk."},
      {"judul":"Sepatu derby","teks":"Sepatu Derby Kulit membuat tampilan lebih formal dan awet dipakai lama."},
      {"judul":"Tas bahu satin","teks":"Tas Bahu Satin cocok untuk membawa HP dan dokumen kecil."}
    ],
    "tips": "Masukkan kemeja ke dalam celana dan tambahkan ikat pinggang tipis."
  },
  {
    "id": "o9", "acara": "kerja", "untuk": "pria",
    "judul": "Setelan kemeja dan celana untuk wawancara",
    "deskripsi": "Setelan serasi dengan aksesori sederhana, cocok untuk wawancara dan pertemuan penting.",
    "item": ["m2","a2","a3"],
    "langkah": [
      {"judul":"Pakai setelan","teks":"Setelan Kemeja & Celana membuat tampilan serasi dan profesional."},
      {"judul":"Sepatu derby","teks":"Sepatu Derby Kulit melengkapi kesan formal."},
      {"judul":"Jam tangan","teks":"Jam Tangan Klasik menambah kesan tepat waktu dan rapi."}
    ],
    "tips": "Pastikan sepatu bersih dan ikat pinggang senada dengan warna sepatu."
  },
  {
    "id": "o10", "acara": "spesial", "untuk": "wanita",
    "judul": "Kemeja pita dan rok satin untuk makan malam",
    "deskripsi": "Dua bahan satin dengan kilau yang lembut, pas untuk makan malam bersama keluarga atau teman.",
    "item": ["w2","w6","a8","a9"],
    "langkah": [
      {"judul":"Kemeja pita","teks":"Kemeja Pita Putih memberi kesan lembut dan feminin."},
      {"judul":"Rok midi satin","teks":"Rok Midi Satin jatuh lembut dan memantulkan cahaya dengan cantik."},
      {"judul":"Flat shoes","teks":"Flat Shoes Putih menjaga kenyamanan sepanjang malam."},
      {"judul":"Kalung daun perak","teks":"Kalung Daun Perak memberi kilau yang halus tanpa berlebihan."}
    ],
    "tips": "Padukan dua bahan satin dengan tingkat warna yang berbeda agar tidak terlihat sama rata."
  },
  {
    "id": "o11", "acara": "spesial", "untuk": "wanita",
    "judul": "Jas jaket panjang untuk acara keluarga",
    "deskripsi": "Potongan panjang yang elegan, hangat, dan tetap nyaman untuk acara yang berlangsung lama.",
    "item": ["w5","w3","a2","a6"],
    "langkah": [
      {"judul":"Jas jaket panjang","teks":"Jas Jaket Panjang memberi kesan elegan dan hangat."},
      {"judul":"Wide leg yang seimbang","teks":"Celana Wide Leg menyeimbangkan potongan jas yang panjang."},
      {"judul":"Sepatu derby","teks":"Sepatu Derby Kulit membuat tampilan terasa formal dan rapi."},
      {"judul":"Kalung bunga","teks":"Kalung Bunga Rose Gold memberi detail kecil yang manis."}
    ],
    "tips": "Biarkan jas terbuka agar siluet terlihat lebih panjang."
  },
  {
    "id": "o12", "acara": "spesial", "untuk": "pria",
    "judul": "Jaket suede dan kemeja hitam untuk malam spesial",
    "deskripsi": "Serba gelap dengan satu elemen bertekstur agar tampilan tidak terasa datar.",
    "item": ["m8","m6","m4","a2"],
    "langkah": [
      {"judul":"Kemeja hitam","teks":"Kemeja Tekstur Hitam menjadi dasar yang rapi untuk seluruh tampilan."},
      {"judul":"Jaket suede","teks":"Jaket Kemeja Suede menambah kedalaman warna dan tekstur."},
      {"judul":"Celana slim","teks":"Celana Hitam Slim membuat tampilan serba gelap yang elegan."},
      {"judul":"Sepatu derby","teks":"Sepatu Derby Kulit melengkapinya dengan kesan formal."}
    ],
    "tips": "Padukan warna gelap dengan satu elemen bertekstur agar tampilan tidak datar."
  }
];

// Panduan ukuran per jenis produk. "pilih: true" berarti kolom pertama dipakai sebagai tombol pilihan ukuran.
const PANDUAN_UKURAN = {
  "atasan-wanita": { judul: "Atasan wanita", kolom: ["Ukuran", "Lingkar dada", "Panjang", "Bahu"], baris: [["XS", 100, 66, 50], ["S", 104, 68, 51], ["M", 108, 70, 52], ["L", 112, 72, 53], ["XL", 116, 74, 54]], pilih: true },
  "atasan-pria": { judul: "Atasan pria", kolom: ["Ukuran", "Lingkar dada", "Panjang", "Bahu"], baris: [["XS", 102, 66, 43], ["S", 106, 68, 44], ["M", 110, 70, 46], ["L", 114, 72, 47], ["XL", 118, 74, 49]], pilih: true },
  "rok": { judul: "Rok", kolom: ["Ukuran", "Lingkar pinggang", "Lingkar pinggul", "Panjang rok"], baris: [["XS", 62, 88, 78], ["S", 66, 92, 79], ["M", 70, 96, 80], ["L", 74, 100, 81], ["XL", 78, 104, 82]], pilih: true },
  "celana-wanita": { judul: "Celana wanita", kolom: ["Ukuran", "Lingkar pinggang", "Lingkar pinggul", "Panjang celana"], baris: [["XS", 62, 92, 96], ["S", 66, 96, 97], ["M", 70, 100, 98], ["L", 74, 104, 99], ["XL", 78, 108, 100]], pilih: true },
  "celana-pria": { judul: "Celana pria", kolom: ["Ukuran", "Lingkar pinggang", "Lingkar pinggul", "Panjang celana"], baris: [["XS", 72, 96, 98], ["S", 76, 100, 99], ["M", 80, 104, 100], ["L", 84, 108, 101], ["XL", 88, 112, 102]], pilih: true },
  "setelan-wanita": { judul: "Setelan wanita", kolom: ["Ukuran", "Lingkar dada", "Lingkar pinggang", "Lingkar pinggul"], baris: [["XS", 98, 66, 94], ["S", 102, 70, 98], ["M", 106, 74, 102], ["L", 110, 78, 106], ["XL", 114, 82, 110]], pilih: true },
  "setelan-pria": { judul: "Setelan pria", kolom: ["Ukuran", "Lingkar dada", "Lingkar pinggang", "Lingkar pinggul"], baris: [["XS", 100, 76, 98], ["S", 104, 80, 102], ["M", 108, 84, 106], ["L", 112, 88, 110], ["XL", 116, 92, 114]], pilih: true },
  "sepatu-wanita": { judul: "Sepatu wanita", kolom: ["Ukuran (EU)", "Panjang telapak"], baris: [["36", 22.8], ["37", 23.5], ["38", 24.1], ["39", 24.8], ["40", 25.4], ["41", 26.1]], pilih: true },
  "sepatu-unisex": { judul: "Sepatu unisex", kolom: ["Ukuran (EU)", "Panjang telapak"], baris: [["37", 23.5], ["38", 24.1], ["39", 24.8], ["40", 25.4], ["41", 26.1], ["42", 26.7], ["43", 27.4], ["44", 28.0]], pilih: true }
};

// Produk sepatu memakai panduan tertentu. Jenis pakaian dipilih otomatis dari sub-kategori.
const PANDUAN_SEPATU = { a8: "sepatu-wanita", a2: "sepatu-unisex", a5: "sepatu-unisex", p4: "sepatu-unisex" };

// Spesifikasi ukuran untuk produk yang tidak memakai pilihan ukuran (tas, jam, perhiasan, hijab)
const SPEK_PRODUK = {
  w7: [["Bentuk", "Segi empat"], ["Ukuran", "110 x 110 cm"], ["Bahan", "Voal premium"]],
  a1: [["Dimensi", "40 x 36 x 12 cm"], ["Panjang tali", "60 cm"], ["Muatan", "Laptop hingga 14 inci"]],
  a4: [["Dimensi", "24 x 16 x 7 cm"], ["Tali", "Rantai, panjang 100 cm"], ["Muatan", "HP, dompet kecil, lipstik"]],
  p3: [["Dimensi", "18 x 14 x 8 cm"], ["Panjang tali", "110 cm, dapat disesuaikan"], ["Muatan", "HP dan kartu"]],
  a3: [["Diameter case", "38 mm"], ["Lebar tali", "20 mm"], ["Lingkar pergelangan", "15 – 20 cm"]],
  a6: [["Panjang rantai", "40 cm + 5 cm penyambung"], ["Liontin", "Bunga, diameter 1,5 cm"]],
  a7: [["Ukuran cincin", "Dapat disesuaikan (6 – 9)"], ["Lebar", "4 mm"]],
  a9: [["Panjang rantai", "42 cm + 5 cm penyambung"], ["Liontin", "Daun, panjang 2 cm"]]
};

// Cara perawatan menurut bahan. Dicocokkan berurutan dengan kata kunci pada bahan produk.
const PERAWATAN = [
  { cocok: "perak", langkah: ["Bersihkan dengan kain poles khusus perak", "Simpan di kantong anti-tarnish atau kotak tertutup", "Hindari parfum, air garam, dan klorin"] },
  { cocok: "stainless", sub: "Jam", langkah: ["Lap dengan kain kering yang lembut", "Hindari air panas dan parfum langsung", "Simpan di kotak jam, jauh dari benda keras"] },
  { cocok: "stainless", langkah: ["Lepas saat mandi, berenang, atau berolahraga", "Lap dengan kain kering setelah dipakai", "Simpan terpisah di kotak atau kantong tertutup"] },
  { cocok: "rotan", langkah: ["Lap dengan kain kering atau sedikit lembap", "Hindari air dan tempat lembap", "Simpan jauh dari sinar matahari langsung"] },
  { cocok: "suede", langkah: ["Sikat lembut searah serat dengan sikat suede", "Hindari air, lap noda dengan kain sedikit lembap", "Simpan digantung, jauh dari panas"] },
  { cocok: "kanvas & karet", langkah: ["Sikat lembut dengan sabun ringan, lalu bilas", "Jemur di tempat teduh, jangan memakai mesin cuci", "Bersihkan sol karet dengan kain lembap"] },
  { cocok: "kanvas", langkah: ["Sikat debu dan lap noda dengan sabun lembut", "Cuci tangan bila perlu, keringkan di tempat teduh", "Simpan dalam dust bag, jauh dari lembap"] },
  { cocok: "kulit asli", langkah: ["Lap dengan kain lembap, keringkan di tempat teduh", "Gunakan kondisioner kulit setiap 2 sampai 3 bulan", "Isi dengan kertas atau shoe tree saat disimpan"] },
  { cocok: "kulit sintetis", langkah: ["Lap dengan kain lembap, hindari pelarut dan alkohol", "Jangan dijemur di bawah sinar matahari langsung", "Simpan di tempat sejuk dan kering"] },
  { cocok: "satin & rantai", langkah: ["Lap dengan kain lembut dan kering", "Simpan dalam dust bag agar satin tidak tergores", "Lap rantai dengan kain kering agar tidak kusam"] },
  { cocok: "satin", langkah: ["Cuci tangan dengan air dingin dan deterjen lembut", "Jemur dengan digantung di tempat teduh, jangan diperas", "Setrika suhu rendah dari sisi dalam"] },
  { cocok: "rayon", langkah: ["Cuci tangan atau mesin mode lembut dengan air dingin", "Jangan direndam terlalu lama karena serat mudah menyusut", "Jemur di tempat teduh dan setrika suhu rendah"] },
  { cocok: "wol", langkah: ["Cuci kering atau cuci tangan dengan air dingin", "Keringkan mendatar, jangan digantung saat basah", "Simpan dilipat atau pada hanger yang lebar"] },
  { cocok: "voal", langkah: ["Cuci tangan dengan lembut, jangan disikat", "Jemur di tempat teduh", "Setrika suhu rendah saat sedikit lembap"] },
  { cocok: "linen", langkah: ["Cuci lembut dengan air dingin, maksimal 30°C", "Keringkan di tempat teduh, jangan diperas keras", "Setrika saat masih lembap dengan suhu sedang"] },
  { cocok: "fleece", langkah: ["Cuci dalam keadaan terbalik dengan air dingin", "Hindari pelembut pakaian agar serat tetap lembut", "Jemur di tempat teduh, jangan disetrika langsung"] },
  { cocok: "katun", langkah: ["Cuci dengan air dingin hingga hangat, maksimal 30°C", "Balik pakaian dan hindari pemutih", "Setrika dengan suhu sedang"] }
];
const PERAWATAN_UMUM = ["Bersihkan dengan kain lembut dan kering", "Simpan di tempat kering, hindari parfum langsung", "Hindari paparan air dan panas berlebih"];

// --- Artikel Inspirasi Gaya (jenis: padu | inspirasi | perawatan) ---
const ARTIKEL = [
  {
    "jenis": "padu",
    "id": "j1",
    "gambar": "j1",
    "topik": "Panduan padu padan",
    "judul": "Satu kemeja, tiga suasana",
    "deskripsi": "Dari agenda kerja hingga makan malam, ubah tampilan lewat detail sederhana.",
    "kutipan": "Bukan lebih banyak pakaian, tapi lebih banyak kemungkinan.",
    "isi": [
      {
        "judul": "Agenda kerja, lebih ringan",
        "teks": "Padukan kemeja linen dengan celana pleats berwarna senada. Siluet rapi, tetap adem dipakai seharian."
      },
      {
        "judul": "Waktu luang, tanpa terburu-buru",
        "teks": "Gulung lengan, biarkan kancing atas terbuka, dan tambahkan tas anyaman untuk nuansa santai."
      },
      {
        "judul": "Makan malam, detail yang berbeda",
        "teks": "Ganti dengan rok satin atau sepatu kulit; satu perubahan kecil sudah cukup mengubah suasana."
      }
    ],
    "produk": [
      "w1",
      "w3",
      "p2",
      "p3"
    ]
  },
  {
    "jenis": "inspirasi",
    "id": "j2",
    "gambar": "j2",
    "topik": "Inspirasi sehari-hari",
    "judul": "Akhir pekan tanpa terburu-buru",
    "deskripsi": "Siluet santai dan bahan nyaman untuk menikmati waktu luangmu.",
    "kutipan": "",
    "isi": [
      {
        "judul": "Warna tanah, bahan alami",
        "teks": "Palet krem, zaitun, dan cokelat mudah dipadukan tanpa banyak berpikir."
      },
      {
        "judul": "Potongan longgar yang tetap rapi",
        "teks": "Pilih bahan linen atau katun yang jatuh alami di badan."
      }
    ],
    "produk": [
      "w2",
      "w6",
      "a1",
      "p4"
    ]
  },
  {
    "jenis": "inspirasi",
    "id": "j3",
    "gambar": "j3",
    "topik": "Lemari esensial",
    "judul": "Lebih sedikit, lebih berarti",
    "deskripsi": "Bangun koleksi personal dengan pilihan yang mudah dipakai berulang.",
    "kutipan": "",
    "isi": [
      {
        "judul": "Mulai dari dasar",
        "teks": "Kaos, celana netral, dan satu jaket ringan membentuk fondasi lemari yang fleksibel."
      },
      {
        "judul": "Tambah detail kecil",
        "teks": "Jam tangan atau sepatu bersih bisa menaikkan tampilan paling sederhana."
      }
    ],
    "produk": [
      "m1",
      "m3",
      "a3",
      "a5"
    ]
  },
  {
    "id": "j4",
    "jenis": "perawatan",
    "gambar": "j4",
    "topik": "Perawatan pakaian",
    "judul": "Merawat linen dan katun agar awet",
    "deskripsi": "Langkah sederhana untuk mencuci, mengeringkan, dan menyetrika pakaian berbahan alami.",
    "kutipan": "Pakaian yang dirawat dengan baik bisa dipakai bertahun-tahun.",
    "isi": [
      {
        "judul": "Cuci dengan lembut",
        "teks": "Gunakan air dingin (maksimal 30°C) dan deterjen lembut. Balik pakaian sebelum dicuci agar warna tetap terjaga."
      },
      {
        "judul": "Keringkan di tempat teduh",
        "teks": "Jemur di tempat teduh dengan sirkulasi udara yang baik. Sinar matahari langsung dapat membuat warna memudar."
      },
      {
        "judul": "Setrika saat masih lembap",
        "teks": "Linen dan katun lebih mudah dirapikan saat masih sedikit lembap. Gunakan suhu sedang dan setrika dari sisi dalam."
      }
    ],
    "produk": [
      "w1",
      "w4",
      "m1",
      "p2"
    ]
  },
  {
    "id": "j5",
    "jenis": "perawatan",
    "gambar": "j5",
    "topik": "Perawatan bahan halus",
    "judul": "Merawat satin, voal, dan rayon",
    "deskripsi": "Bahan halus membutuhkan perlakuan lembut agar tetap jatuh dan mengilap.",
    "kutipan": "",
    "isi": [
      {
        "judul": "Cuci tangan dengan air dingin",
        "teks": "Rendam sebentar dengan deterjen lembut tanpa menggosok keras. Hindari memeras agar serat tidak rusak."
      },
      {
        "judul": "Jemur dengan digantung",
        "teks": "Gantung di hanger dan biarkan kering secara alami, tanpa mesin pengering."
      },
      {
        "judul": "Setrika dengan suhu rendah",
        "teks": "Setrika dari sisi dalam dengan suhu rendah, atau gunakan alas kain tipis agar bahan tidak mengilap berlebihan."
      }
    ],
    "produk": [
      "w2",
      "w6",
      "w7",
      "m5"
    ]
  },
  {
    "id": "j6",
    "jenis": "perawatan",
    "gambar": "j6",
    "topik": "Perawatan alas kaki dan tas",
    "judul": "Menjaga sepatu dan tas tetap rapi",
    "deskripsi": "Dari kulit hingga kanvas, setiap bahan punya cara perawatannya sendiri.",
    "kutipan": "Sepatu yang dirawat akan setia menemanimu lebih lama.",
    "isi": [
      {
        "judul": "Kulit asli dan kulit sintetis",
        "teks": "Lap dengan kain lembap, lalu keringkan di tempat teduh. Gunakan kondisioner kulit setiap dua sampai tiga bulan untuk kulit asli."
      },
      {
        "judul": "Kanvas dan sneakers",
        "teks": "Sikat lembut dengan sabun ringan, bilas, lalu jemur di tempat teduh. Hindari mesin cuci."
      },
      {
        "judul": "Simpan dengan benar",
        "teks": "Isi sepatu dengan kertas atau shoe tree agar bentuknya terjaga. Simpan tas dalam dust bag dan jauhkan dari tempat lembap."
      }
    ],
    "produk": [
      "a2",
      "a5",
      "a1",
      "a4"
    ]
  },
  {
    "id": "j7",
    "jenis": "perawatan",
    "gambar": "j7",
    "topik": "Perawatan perhiasan dan jam",
    "judul": "Membuat perhiasan dan jam tetap berkilau",
    "deskripsi": "Stainless, plating, dan perak membutuhkan perawatan yang berbeda.",
    "kutipan": "",
    "isi": [
      {
        "judul": "Hindari air dan parfum",
        "teks": "Lepaskan perhiasan saat mandi, berenang, atau menyemprot parfum. Zat kimia dapat mengikis lapisan plating."
      },
      {
        "judul": "Bersihkan secara berkala",
        "teks": "Lap dengan kain kering yang lembut. Untuk perak 925 gunakan kain poles khusus perak."
      },
      {
        "judul": "Simpan secara terpisah",
        "teks": "Simpan setiap perhiasan di kantong atau kotak terpisah agar tidak saling menggores dan tidak cepat kusam."
      }
    ],
    "produk": [
      "a3",
      "a6",
      "a7",
      "a9"
    ]
  }
];

// --- Ulasan per produk. bintang 1-5; sesuaiUkuran true/false/null; foto = nama file di img/ (kosong bila tanpa foto) ---
const ULASAN = {
  "w1": [
    {"nama":"Nadia P.","tanggal":"28 Okt 2026","varian":"Krem Linen · 163 cm / 54 kg","sesuaiUkuran":true,"teks":"Linen-nya adem, nggak kaku. Ukuran M jatuhnya pas relaxed di badan aku. Warna oat-nya gampang banget dipadukan dengan celana apa pun.","foto":"r1","bintang":5},
    {"nama":"Alya R.","tanggal":"22 Okt 2026","varian":"S · Krem Linen · 158 cm / 48 kg","sesuaiUkuran":false,"teks":"Biasanya pakai S, ini sedikit lebih loose tapi justru suka. Jahitannya rapi, tekstur linen terasa. Dipakai seharian tetap nyaman meski cuaca panas.","foto":"r2","bintang":4},
    {"nama":"Dinda K.","tanggal":"18 Okt 2026","varian":"L · Krem Linen · 168 cm / 62 kg","sesuaiUkuran":true,"teks":"Suka detail kancing dan bahannya. Sedikit berkerut setelah dipakai, tapi itu yang bikin linen kelihatan natural. L pas di bahu, tetap leluasa bergerak.","foto":"r3","bintang":5}
  ],
  "w2": [
    {"nama":"Fajar R.","bintang":4,"tanggal":"12 Okt 2026","varian":"Krem Pasir · S · 162 cm / 50 kg","sesuaiUkuran":false,"teks":"Satin-nya jatuh dengan lembut dan terlihat mewah. Bagian bahu terasa agak sempit, jadi saranku naik satu ukuran.","foto":"rv-w2-1"},
    {"nama":"Aulia N.","bintang":4,"tanggal":"27 Okt 2026","varian":"Terakota · L · 165 cm / 56 kg","sesuaiUkuran":true,"teks":"Ukurannya sesuai tabel, tinggal disesuaikan dengan selera longgar atau pas badan. Cocok untuk ke kampus maupun nongkrong.","foto":""},
    {"nama":"Intan C.","bintang":5,"tanggal":"11 Nov 2026","varian":"Zaitun Gelap · S · 163 cm / 46 kg","sesuaiUkuran":true,"teks":"Satin-nya jatuh dengan lembut dan terlihat mewah. Pasti beli lagi kalau ada warna lain.","foto":""}
  ],
  "w3": [
    {"nama":"Citra L.","bintang":4,"tanggal":"21 Okt 2026","varian":"Khaki Pasir · S · 160 cm / 46 kg","sesuaiUkuran":true,"teks":"Katun twill-nya tebal tetapi tetap nyaman dipakai seharian. Potongannya jatuh rapi dan nyaman dipakai duduk lama.","foto":""},
    {"nama":"Arga S.","bintang":5,"tanggal":"5 Nov 2026","varian":"Zaitun · L · 155 cm / 54 kg","sesuaiUkuran":true,"teks":"Ukuran sesuai tabel, nyaman di pinggang dan pinggul. Gampang dipadukan dengan atasan apa pun.","foto":"rv-w3-2"},
    {"nama":"Nadia P.","bintang":4,"tanggal":"3 Okt 2026","varian":"Khaki Pasir · M · 158 cm / 48 kg","sesuaiUkuran":true,"teks":"Katun twill-nya tebal tetapi tetap nyaman dipakai seharian. Dipakai ke kampus dan nongkrong, nyaman.","foto":"rv-w3-3"}
  ],
  "w4": [
    {"nama":"Kevin H.","bintang":5,"tanggal":"30 Okt 2026","varian":"Abu Slate · M · 165 cm / 48 kg","sesuaiUkuran":true,"teks":"Katun poplin-nya halus dan tidak menerawang. Pas di bahu dan tidak terasa sempit saat bergerak.","foto":"rv-w4-1"},
    {"nama":"Syifa R.","bintang":3,"tanggal":"14 Nov 2026","varian":"Krem Garis · M · 163 cm / 52 kg","sesuaiUkuran":false,"teks":"Bagian bahu terasa agak sempit, jadi saranku naik satu ukuran. Sudah dipakai beberapa kali dan masih awet.","foto":"rv-w4-2"},
    {"nama":"Fajar R.","bintang":5,"tanggal":"12 Okt 2026","varian":"Zaitun · M · 162 cm / 50 kg","sesuaiUkuran":true,"teks":"Katun poplin-nya halus dan tidak menerawang. Pengirimannya cepat dan produknya sesuai deskripsi.","foto":""}
  ],
  "w5": [
    {"nama":"Farhan M.","bintang":4,"tanggal":"8 Nov 2026","varian":"Taupe · M · 155 cm / 50 kg","sesuaiUkuran":true,"teks":"Wol campurnya hangat tetapi tidak membuat gerah. Ukuran sesuai harapan dan jatuhnya rapi di badan.","foto":""},
    {"nama":"Dimas W.","bintang":5,"tanggal":"6 Okt 2026","varian":"Cokelat Kopi · L · 158 cm / 56 kg","sesuaiUkuran":true,"teks":"Ukurannya pas, sesuai dengan tabel ukuran di halaman produk. Cocok untuk ke kampus maupun nongkrong.","foto":""},
    {"nama":"Citra L.","bintang":4,"tanggal":"21 Okt 2026","varian":"Zaitun Gelap · S · 160 cm / 46 kg","sesuaiUkuran":true,"teks":"Wol campurnya hangat tetapi tidak membuat gerah. Pasti beli lagi kalau ada warna lain.","foto":"rv-w5-3"}
  ],
  "w6": [
    {"nama":"Rizky A.","bintang":5,"tanggal":"17 Nov 2026","varian":"Cokelat Mocha · S · 163 cm / 46 kg","sesuaiUkuran":true,"teks":"Satin-nya jatuh dengan lembut dan terlihat mewah. Panjangnya pas untuk tinggi badanku.","foto":"rv-w6-1"},
    {"nama":"Maya K.","bintang":4,"tanggal":"15 Okt 2026","varian":"Champagne · L · 162 cm / 54 kg","sesuaiUkuran":true,"teks":"Potongannya jatuh rapi dan nyaman dipakai duduk lama. Dipakai ke kampus dan nongkrong, nyaman.","foto":"rv-w6-2"},
    {"nama":"Kevin H.","bintang":4,"tanggal":"30 Okt 2026","varian":"Cokelat Mocha · S · 165 cm / 48 kg","sesuaiUkuran":false,"teks":"Satin-nya jatuh dengan lembut dan terlihat mewah. Agak sempit di pinggul, saranku naik satu ukuran. Tidak mudah kusut setelah dicuci.","foto":"rv-w6-3"}
  ],
  "w7": [
    {"nama":"Anindya S.","bintang":5,"tanggal":"9 Okt 2026","varian":"Nude Pasir","sesuaiUkuran":null,"teks":"Voal-nya halus dan ringan, gampang dibentuk. Tidak menerawang dan nyaman dipakai seharian.","foto":"rv-w7-1"},
    {"nama":"Yoga P.","bintang":5,"tanggal":"24 Okt 2026","varian":"Terakota","sesuaiUkuran":null,"teks":"Warnanya persis seperti di foto. Jahitan tepinya rapi dan tidak mudah melar.","foto":""},
    {"nama":"Farhan M.","bintang":4,"tanggal":"8 Nov 2026","varian":"Zaitun","sesuaiUkuran":null,"teks":"Bahannya adem, hanya perlu disetrika dengan suhu rendah supaya rapi.","foto":""}
  ],
  "w8": [
    {"nama":"Hanif Z.","bintang":5,"tanggal":"18 Okt 2026","varian":"Zaitun Gelap · M · 162 cm / 50 kg","sesuaiUkuran":true,"teks":"Linen-nya adem dan tidak terasa kaku di badan. Ukurannya sesuai tabel dan tampilan jadi rapi dari atas sampai bawah.","foto":""},
    {"nama":"Dwi A.","bintang":5,"tanggal":"2 Nov 2026","varian":"Sage · L · 165 cm / 56 kg","sesuaiUkuran":true,"teks":"Atasan dan bawahannya sama-sama pas, tidak perlu dipermak. Praktis karena tinggal memakai satu set.","foto":"rv-w8-2"},
    {"nama":"Rizky A.","bintang":4,"tanggal":"17 Nov 2026","varian":"Krem · S · 163 cm / 46 kg","sesuaiUkuran":true,"teks":"Linen-nya adem dan tidak terasa kaku di badan. Bisa dipisah dan dipadukan dengan item lain.","foto":"rv-w8-3"}
  ],
  "p1": [
    {"nama":"Nabila F.","bintang":3,"tanggal":"27 Okt 2026","varian":"Cokelat Mocha · XS · 160 cm / 46 kg","sesuaiUkuran":false,"teks":"Katun twill-nya tebal tetapi tetap nyaman dipakai seharian. Bagian pinggang agak kecil, sebaiknya naik satu ukuran.","foto":"rv-p1-1"},
    {"nama":"Galih W.","bintang":4,"tanggal":"11 Nov 2026","varian":"Khaki · L · 155 cm / 54 kg","sesuaiUkuran":true,"teks":"Panjangnya pas untuk tinggi badanku. Tidak mudah kusut setelah dicuci.","foto":"rv-p1-2"},
    {"nama":"Anindya S.","bintang":5,"tanggal":"9 Okt 2026","varian":"Zaitun · M · 158 cm / 48 kg","sesuaiUkuran":true,"teks":"Katun twill-nya tebal tetapi tetap nyaman dipakai seharian. Pasti beli lagi kalau ada warna lain.","foto":""}
  ],
  "p2": [
    {"nama":"Lutfi A.","bintang":4,"tanggal":"5 Nov 2026","varian":"Terakota · M · 165 cm / 48 kg","sesuaiUkuran":true,"teks":"Linen-nya adem dan tidak terasa kaku di badan. Panjangnya pas untuk tinggi badanku.","foto":""},
    {"nama":"Putri A.","bintang":5,"tanggal":"3 Okt 2026","varian":"Zaitun · L · 163 cm / 52 kg","sesuaiUkuran":true,"teks":"Potongannya jatuh rapi dan nyaman dipakai duduk lama. Sesuai deskripsi dan harganya terjangkau.","foto":""},
    {"nama":"Hanif Z.","bintang":4,"tanggal":"18 Okt 2026","varian":"Abu Slate · M · 162 cm / 50 kg","sesuaiUkuran":true,"teks":"Linen-nya adem dan tidak terasa kaku di badan. Gampang dipadukan dengan atasan apa pun.","foto":"rv-p2-3"}
  ],
  "m1": [
    {"nama":"Salsa M.","bintang":5,"tanggal":"14 Nov 2026","varian":"Krem · L · 178 cm / 70 kg","sesuaiUkuran":true,"teks":"Katun combed-nya halus dan adem di kulit. Ukurannya pas, sesuai dengan tabel ukuran di halaman produk.","foto":"rv-m1-1"},
    {"nama":"Raka D.","bintang":4,"tanggal":"12 Okt 2026","varian":"Terakota · S · 168 cm / 62 kg","sesuaiUkuran":false,"teks":"Potongannya lebih ramping dari tabel ukuran, perlu naik satu ukuran. Cocok untuk ke kampus maupun nongkrong.","foto":"rv-m1-2"},
    {"nama":"Nabila F.","bintang":5,"tanggal":"27 Okt 2026","varian":"Zaitun · XL · 175 cm / 75 kg","sesuaiUkuran":true,"teks":"Katun combed-nya halus dan adem di kulit. Pasti beli lagi kalau ada warna lain.","foto":"rv-m1-3"}
  ],
  "m2": [
    {"nama":"Bagas T.","bintang":4,"tanggal":"6 Okt 2026","varian":"Arang · XL · 166 cm / 75 kg","sesuaiUkuran":true,"teks":"Katun twill-nya tebal tetapi tetap nyaman dipakai seharian. Ukurannya sesuai tabel dan tampilan jadi rapi dari atas sampai bawah.","foto":"rv-m2-1"},
    {"nama":"Tiara B.","bintang":5,"tanggal":"21 Okt 2026","varian":"Cokelat Tua · M · 172 cm / 60 kg","sesuaiUkuran":true,"teks":"Atasan dan bawahannya sama-sama pas, tidak perlu dipermak. Sesuai deskripsi dan terlihat rapi di foto maupun aslinya.","foto":""},
    {"nama":"Lutfi A.","bintang":4,"tanggal":"5 Nov 2026","varian":"Zaitun Gelap · S · 170 cm / 58 kg","sesuaiUkuran":true,"teks":"Katun twill-nya tebal tetapi tetap nyaman dipakai seharian. Praktis karena tinggal memakai satu set.","foto":""}
  ],
  "m3": [
    {"nama":"Aulia N.","bintang":5,"tanggal":"15 Okt 2026","varian":"Krem · S · 168 cm / 58 kg","sesuaiUkuran":true,"teks":"Katun twill-nya tebal tetapi tetap nyaman dipakai seharian. Pinggangnya pas dan tidak perlu dipermak.","foto":""},
    {"nama":"Intan C.","bintang":4,"tanggal":"30 Okt 2026","varian":"Khaki Pasir · M · 175 cm / 64 kg","sesuaiUkuran":true,"teks":"Panjangnya pas untuk tinggi badanku. Gampang dipadukan dengan atasan apa pun.","foto":"rv-m3-2"},
    {"nama":"Salsa M.","bintang":3,"tanggal":"14 Nov 2026","varian":"Krem · M · 178 cm / 70 kg","sesuaiUkuran":false,"teks":"Katun twill-nya tebal tetapi tetap nyaman dipakai seharian. Bagian pinggang agak kecil, sebaiknya naik satu ukuran. Dipakai ke kampus dan nongkrong, nyaman.","foto":"rv-m3-3"}
  ],
  "m4": [
    {"nama":"Arga S.","bintang":4,"tanggal":"24 Okt 2026","varian":"Zaitun Gelap · L · 172 cm / 70 kg","sesuaiUkuran":true,"teks":"Katun stretch-nya lentur dan nyaman dipakai bergerak. Panjangnya pas untuk tinggi badanku.","foto":"rv-m4-1"},
    {"nama":"Nadia P.","bintang":5,"tanggal":"8 Nov 2026","varian":"Cokelat Tua · M · 170 cm / 62 kg","sesuaiUkuran":true,"teks":"Potongannya jatuh rapi dan nyaman dipakai duduk lama. Tidak mudah kusut setelah dicuci.","foto":"rv-m4-2"},
    {"nama":"Bagas T.","bintang":5,"tanggal":"6 Okt 2026","varian":"Arang · XL · 166 cm / 75 kg","sesuaiUkuran":true,"teks":"Katun stretch-nya lentur dan nyaman dipakai bergerak. Pasti beli lagi kalau ada warna lain.","foto":""}
  ],
  "m5": [
    {"nama":"Syifa R.","bintang":5,"tanggal":"2 Nov 2026","varian":"Zaitun · XL · 175 cm / 75 kg","sesuaiUkuran":true,"teks":"Rayon-nya adem dan jatuhnya enak. Ukuran sesuai harapan dan jatuhnya rapi di badan.","foto":""},
    {"nama":"Fajar R.","bintang":5,"tanggal":"17 Nov 2026","varian":"Krem · M · 178 cm / 60 kg","sesuaiUkuran":true,"teks":"Ukurannya pas, sesuai dengan tabel ukuran di halaman produk. Sepadan dengan harganya.","foto":""},
    {"nama":"Aulia N.","bintang":4,"tanggal":"15 Okt 2026","varian":"Cokelat Tua · S · 168 cm / 58 kg","sesuaiUkuran":true,"teks":"Rayon-nya adem dan jatuhnya enak. Gampang dipadukan dengan celana atau rok apa pun.","foto":"rv-m5-3"}
  ],
  "m6": [
    {"nama":"Dimas W.","bintang":4,"tanggal":"11 Nov 2026","varian":"Zaitun Gelap · XS · 170 cm / 58 kg","sesuaiUkuran":false,"teks":"Tekstur kainnya menarik dan terlihat mahal. Ukurannya agak kecil dari perkiraanku, sebaiknya naik satu ukuran.","foto":"rv-m6-1"},
    {"nama":"Citra L.","bintang":4,"tanggal":"9 Okt 2026","varian":"Arang · M · 166 cm / 64 kg","sesuaiUkuran":true,"teks":"Aku pilih ukuran biasa dan ternyata pas, lengannya tidak kependekan. Sudah dipakai beberapa kali dan masih awet.","foto":"rv-m6-2"},
    {"nama":"Arga S.","bintang":5,"tanggal":"24 Okt 2026","varian":"Zaitun Gelap · L · 172 cm / 70 kg","sesuaiUkuran":true,"teks":"Tekstur kainnya menarik dan terlihat mahal. Pengirimannya cepat dan produknya sesuai deskripsi.","foto":"rv-m6-3"}
  ],
  "m7": [
    {"nama":"Maya K.","bintang":4,"tanggal":"3 Okt 2026","varian":"Zaitun Gelap · L · 178 cm / 70 kg","sesuaiUkuran":true,"teks":"Fleece katunnya tebal, hangat, dan lembut di bagian dalam. Aku pilih ukuran biasa dan ternyata pas, lengannya tidak kependekan.","foto":"rv-m7-1"},
    {"nama":"Kevin H.","bintang":5,"tanggal":"18 Okt 2026","varian":"Cokelat Tua · M · 168 cm / 62 kg","sesuaiUkuran":true,"teks":"Ukurannya sesuai tabel, tinggal disesuaikan dengan selera longgar atau pas badan. Cocok untuk ke kampus maupun nongkrong.","foto":""},
    {"nama":"Syifa R.","bintang":4,"tanggal":"2 Nov 2026","varian":"Arang · XL · 175 cm / 75 kg","sesuaiUkuran":true,"teks":"Fleece katunnya tebal, hangat, dan lembut di bagian dalam. Pasti beli lagi kalau ada warna lain.","foto":""}
  ],
  "m8": [
    {"nama":"Yoga P.","bintang":5,"tanggal":"12 Okt 2026","varian":"Karamel · XL · 166 cm / 75 kg","sesuaiUkuran":true,"teks":"Suede sintetisnya terlihat premium dan tidak kaku. Ukurannya sesuai tabel, tinggal disesuaikan dengan selera longgar atau pas badan.","foto":""},
    {"nama":"Farhan M.","bintang":3,"tanggal":"27 Okt 2026","varian":"Zaitun · S · 172 cm / 60 kg","sesuaiUkuran":false,"teks":"Ukurannya agak kecil dari perkiraanku, sebaiknya naik satu ukuran. Sepadan dengan harganya.","foto":"rv-m8-2"},
    {"nama":"Dimas W.","bintang":5,"tanggal":"11 Nov 2026","varian":"Arang · S · 170 cm / 58 kg","sesuaiUkuran":true,"teks":"Suede sintetisnya terlihat premium dan tidak kaku. Gampang dipadukan dengan celana atau rok apa pun.","foto":"rv-m8-3"}
  ],
  "a1": [
    {"nama":"Dwi A.","bintang":5,"tanggal":"21 Okt 2026","varian":"Krem & Karamel","sesuaiUkuran":null,"teks":"Kanvasnya tebal dan kokoh, muat laptop 14 inci beserta botol minum. Dipakai ke kampus setiap hari masih aman.","foto":"rv-a1-1"},
    {"nama":"Rizky A.","bintang":4,"tanggal":"5 Nov 2026","varian":"Zaitun","sesuaiUkuran":null,"teks":"Desainnya simpel dan gampang dipadukan. Tali kulit sintetisnya nyaman, hanya agak berat kalau isinya penuh.","foto":"rv-a1-2"},
    {"nama":"Maya K.","bintang":5,"tanggal":"3 Okt 2026","varian":"Arang","sesuaiUkuran":null,"teks":"Ukurannya pas untuk membawa buku dan alat tulis. Jahitannya rapi dan harganya masuk akal.","foto":""}
  ],
  "a2": [
    {"nama":"Galih W.","bintang":5,"tanggal":"30 Okt 2026","varian":"Arang · Ukuran 42","sesuaiUkuran":true,"teks":"Kulit aslinya terasa tebal dan wangi khas kulit. Ukuran 42 pas dan nyaman setelah beberapa kali dipakai.","foto":""},
    {"nama":"Anindya S.","bintang":4,"tanggal":"14 Nov 2026","varian":"Cokelat Tua · Ukuran 41","sesuaiUkuran":true,"teks":"Tampilannya rapi untuk ke kantor dan acara resmi. Awalnya agak keras, setelah seminggu mulai melunak.","foto":""},
    {"nama":"Yoga P.","bintang":4,"tanggal":"12 Okt 2026","varian":"Cognac · Ukuran 43","sesuaiUkuran":false,"teks":"Ukurannya sedikit kekecilan di bagian depan, saranku naik setengah ukuran. Selain itu kualitasnya bagus.","foto":"rv-a2-3"}
  ],
  "a3": [
    {"nama":"Putri A.","bintang":5,"tanggal":"8 Nov 2026","varian":"Steel Arang","sesuaiUkuran":null,"teks":"Tampilannya klasik dan elegan, stainless-nya terasa berat dan kokoh. Cocok untuk acara formal.","foto":"rv-a3-1"},
    {"nama":"Hanif Z.","bintang":4,"tanggal":"6 Okt 2026","varian":"Perunggu","sesuaiUkuran":null,"teks":"Tali dan casenya rapi. Ukuran casenya pas di pergelangan tangan yang kecil juga.","foto":"rv-a3-2"},
    {"nama":"Dwi A.","bintang":5,"tanggal":"21 Okt 2026","varian":"Steel Arang","sesuaiUkuran":null,"teks":"Sepadan dengan harganya. Gampang dipadukan dengan kemeja maupun kaos.","foto":"rv-a3-3"}
  ],
  "a4": [
    {"nama":"Raka D.","bintang":5,"tanggal":"17 Nov 2026","varian":"Krem","sesuaiUkuran":null,"teks":"Satinnya mengilap halus dan rantainya kokoh. Cukup untuk HP, dompet, dan lipstik, pas untuk acara malam.","foto":"rv-a4-1"},
    {"nama":"Nabila F.","bintang":4,"tanggal":"15 Okt 2026","varian":"Terakota","sesuaiUkuran":null,"teks":"Cantik dan elegan, tetapi ukurannya kecil sehingga harus pintar memilih barang bawaan.","foto":""},
    {"nama":"Galih W.","bintang":5,"tanggal":"30 Okt 2026","varian":"Zaitun","sesuaiUkuran":null,"teks":"Dipadukan dengan rok satin hasilnya terlihat mewah. Kualitas rantainya bagus untuk harganya.","foto":""}
  ],
  "a5": [
    {"nama":"Tiara B.","bintang":5,"tanggal":"9 Okt 2026","varian":"Hitam-Zaitun · Ukuran 41","sesuaiUkuran":true,"teks":"Kanvasnya kuat dan solnya empuk. Cocok untuk berjalan seharian di kampus.","foto":""},
    {"nama":"Lutfi A.","bintang":5,"tanggal":"24 Okt 2026","varian":"Hitam-Abu Slate · Ukuran 40","sesuaiUkuran":true,"teks":"Warnanya netral sehingga cocok dengan celana apa saja. Ukuran sesuai tabel.","foto":"rv-a5-2"},
    {"nama":"Putri A.","bintang":4,"tanggal":"8 Nov 2026","varian":"Hitam-Putih · Ukuran 42","sesuaiUkuran":false,"teks":"Agak sempit di bagian jari, naik satu ukuran terasa lebih nyaman. Tampilannya tetap bagus.","foto":"rv-a5-3"}
  ],
  "a6": [
    {"nama":"Intan C.","bintang":5,"tanggal":"18 Okt 2026","varian":"Emas","sesuaiUkuran":null,"teks":"Bentuk bunganya mungil dan manis. Ringan dipakai seharian dan tidak membuat kulit gatal.","foto":"rv-a6-1"},
    {"nama":"Salsa M.","bintang":4,"tanggal":"2 Nov 2026","varian":"Rose Gold","sesuaiUkuran":null,"teks":"Warna rose gold-nya cantik, cocok dipadukan dengan kemeja putih.","foto":"rv-a6-2"},
    {"nama":"Raka D.","bintang":5,"tanggal":"17 Nov 2026","varian":"Emas","sesuaiUkuran":null,"teks":"Pas untuk hadiah. Kemasannya rapi dan kalungnya tidak mudah kusut.","foto":""}
  ],
  "a7": [
    {"nama":"Nadia P.","bintang":5,"tanggal":"27 Okt 2026","varian":"Rose Gold","sesuaiUkuran":null,"teks":"Desain kepangnya unik dan ukurannya bisa disesuaikan. Nyaman di jari.","foto":""},
    {"nama":"Bagas T.","bintang":4,"tanggal":"11 Nov 2026","varian":"Emas","sesuaiUkuran":null,"teks":"Tampilannya mewah untuk harganya. Perlu dilepas saat cuci tangan supaya awet.","foto":""},
    {"nama":"Tiara B.","bintang":4,"tanggal":"9 Okt 2026","varian":"Perak Doff","sesuaiUkuran":null,"teks":"Cocok dipakai bertumpuk dengan cincin lain. Warnanya tidak berubah setelah dua minggu dipakai.","foto":"rv-a7-3"}
  ],
  "a8": [
    {"nama":"Fajar R.","bintang":5,"tanggal":"5 Nov 2026","varian":"Krem Pasir · Ukuran 38","sesuaiUkuran":true,"teks":"Ringan dan nyaman dipakai seharian. Ukuran 38 pas dan tidak lecet di tumit.","foto":"rv-a8-1"},
    {"nama":"Aulia N.","bintang":4,"tanggal":"3 Okt 2026","varian":"Terakota · Ukuran 37","sesuaiUkuran":true,"teks":"Putihnya bersih dan mudah dipadukan, tetapi perlu dirawat supaya tidak mudah kotor.","foto":"rv-a8-2"},
    {"nama":"Intan C.","bintang":4,"tanggal":"18 Okt 2026","varian":"Arang · Ukuran 39","sesuaiUkuran":true,"teks":"Cocok untuk ke kampus dan acara santai. Kulit sintetisnya halus dan solnya tidak licin.","foto":"rv-a8-3"}
  ],
  "a9": [
    {"nama":"Citra L.","bintang":5,"tanggal":"14 Nov 2026","varian":"Perak","sesuaiUkuran":null,"teks":"Perak 925-nya berkilau dan terasa berkualitas. Liontin daunnya halus dan elegan.","foto":"rv-a9-1"},
    {"nama":"Arga S.","bintang":5,"tanggal":"12 Okt 2026","varian":"Emas Champagne","sesuaiUkuran":null,"teks":"Kalung simpel yang gampang dipakai untuk kuliah maupun acara resmi.","foto":""},
    {"nama":"Nadia P.","bintang":4,"tanggal":"27 Okt 2026","varian":"Perak","sesuaiUkuran":null,"teks":"Rantainya agak tipis sehingga perlu hati-hati saat dipakai. Tampilannya tetap cantik.","foto":""}
  ],
  "p3": [
    {"nama":"Kevin H.","bintang":5,"tanggal":"6 Okt 2026","varian":"Rotan Gelap","sesuaiUkuran":null,"teks":"Anyaman rotannya rapi dan terlihat unik. Muat HP dan kartu, cocok untuk hangout sore.","foto":""},
    {"nama":"Syifa R.","bintang":4,"tanggal":"21 Okt 2026","varian":"Rotan Natural","sesuaiUkuran":null,"teks":"Cantik sekali untuk gaya santai, hanya saja talinya agak panjang sehingga perlu disesuaikan.","foto":"rv-p3-2"},
    {"nama":"Fajar R.","bintang":5,"tanggal":"5 Nov 2026","varian":"Rotan Gelap","sesuaiUkuran":null,"teks":"Banyak yang bertanya belinya di mana. Ringan dan kuat dipakai seharian.","foto":"rv-p3-3"}
  ],
  "p4": [
    {"nama":"Farhan M.","bintang":5,"tanggal":"15 Okt 2026","varian":"Tan · Ukuran 40","sesuaiUkuran":true,"teks":"Kulitnya lembut dan tali sandalnya tidak keras. Enak dipakai berjalan jauh.","foto":"rv-p4-1"},
    {"nama":"Dimas W.","bintang":5,"tanggal":"30 Okt 2026","varian":"Arang · Ukuran 39","sesuaiUkuran":true,"teks":"Simpel dan serbaguna, cocok untuk akhir pekan. Ukuran sesuai tabel.","foto":"rv-p4-2"},
    {"nama":"Citra L.","bintang":3,"tanggal":"14 Nov 2026","varian":"Cokelat Tua · Ukuran 41","sesuaiUkuran":false,"teks":"Ukurannya agak besar, saranku turun setengah ukuran. Kualitas kulitnya tetap bagus.","foto":""}
  ]
};
