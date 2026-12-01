/*
  Stylora — script.js
  Isi file ini (urut dari atas):
    1. Alat bantu                      5. Halaman-halaman
    2. Favorit, ulasan, koleksi        6. Router (pindah halaman)
    3. Toast & modal                   7. Event (klik, cari, formulir)
    4. Komponen HTML                   8. Jalankan aplikasi
  Data produk, brand, outfit, artikel, dan ulasan ada di data.js
*/

// ===== 1. ALAT BANTU =====
function ambil(selektor) {
  return document.querySelector(selektor);
}

function ambilSemua(selektor) {
  return document.querySelectorAll(selektor);
}

// 349 menjadi "Rp349.000"
function formatRupiah(harga) {
  return 'Rp' + harga.toLocaleString('id-ID') + '.000';
}

// Cari satu produk berdasarkan id. Hasil null jika tidak ada.
function cariProduk(id) {
  for (let i = 0; i < PRODUK.length; i++) {
    if (PRODUK[i].id === id) {
      return PRODUK[i];
    }
  }
  return null;
}

// Ubah daftar id (['w1', 'm1']) menjadi daftar produk
function produkDariId(daftarId) {
  const hasil = [];
  for (let i = 0; i < daftarId.length; i++) {
    const produk = cariProduk(daftarId[i]);
    if (produk) {
      hasil.push(produk);
    }
  }
  return hasil;
}

// Apakah harga (dalam ribuan rupiah) masuk rentang budget? Kunci kosong = semua budget
function sesuaiBudget(harga, kunci) {
  if (kunci === '') {
    return true;
  }
  for (let i = 0; i < RENTANG_BUDGET.length; i++) {
    if (RENTANG_BUDGET[i].kunci === kunci) {
      return harga >= RENTANG_BUDGET[i].min && harga <= RENTANG_BUDGET[i].maks;
    }
  }
  return true;
}

// Saring produk. String kosong pada suatu parameter berarti syarat itu tidak dipakai.
// Contoh: saringProduk('wanita', '', 'Atasan', 'b2') = atasan wanita seharga Rp100-250 ribu
function saringProduk(kategori, label, sub, budget) {
  const batas = budget || '';
  const hasil = [];
  for (let i = 0; i < PRODUK.length; i++) {
    const p = PRODUK[i];
    if (kategori !== '' && p.kategori !== kategori) {
      continue;
    }
    if (label !== '' && p.label !== label) {
      continue;
    }
    if (sub !== '' && p.sub !== sub) {
      continue;
    }
    if (!sesuaiBudget(p.harga, batas)) {
      continue;
    }
    hasil.push(p);
  }
  return hasil;
}

// Urutkan daftar produk: 'asc' | 'desc' | 'az' | 'rating' ('' = urutan bawaan)
function urutkanProduk(daftar, urut) {
  if (urut === 'asc') {
    daftar.sort(function (a, b) { return a.harga - b.harga; });
  } else if (urut === 'desc') {
    daftar.sort(function (a, b) { return b.harga - a.harga; });
  } else if (urut === 'az') {
    daftar.sort(function (a, b) { return a.nama.localeCompare(b.nama); });
  } else if (urut === 'rating') {
    daftar.sort(function (a, b) {
      const ra = ringkasanUlasan(a.id);
      const rb = ringkasanUlasan(b.id);
      if (rb.rata !== ra.rata) {
        return rb.rata - ra.rata;
      }
      return rb.jumlah - ra.jumlah;
    });
  }
  return daftar;
}

// Rating dibulatkan ke bilangan bulat untuk bintang: 4.4 -> ★★★★☆
function bintangHTML(rata) {
  const penuh = Math.max(0, Math.min(5, Math.round(rata)));
  let teks = '';
  for (let i = 0; i < 5; i++) {
    teks += (i < penuh) ? '<i class="ik ik-bintang" aria-hidden="true"></i>' : '<i class="ik ik-bintang-kosong" aria-hidden="true"></i>';
  }
  return teks;
}

// 4.666 -> "4,7"
function formatRata(angka) {
  return angka.toFixed(1).replace('.', ',');
}

// Tanggal hari ini dalam bentuk "20 Nov 2026"
function tanggalHariIni() {
  const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const d = new Date();
  return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear();
}

// "Rp89.000 – Rp499.000" dari daftar produk
function kisaranHarga(daftar) {
  if (daftar.length === 0) {
    return '';
  }
  let min = daftar[0].harga;
  let maks = daftar[0].harga;
  for (let i = 1; i < daftar.length; i++) {
    if (daftar[i].harga < min) {
      min = daftar[i].harga;
    }
    if (daftar[i].harga > maks) {
      maks = daftar[i].harga;
    }
  }
  if (min === maks) {
    return formatRupiah(min);
  }
  return formatRupiah(min) + ' – ' + formatRupiah(maks);
}

// ----- Brand, acara, outfit, artikel -----

function slugBrand(nama) {
  return nama.toLowerCase();
}

function cariBrand(slug) {
  for (let i = 0; i < BRAND.length; i++) {
    if (BRAND[i].id === slug) {
      return BRAND[i];
    }
  }
  return null;
}

function produkBrand(nama) {
  const hasil = [];
  for (let i = 0; i < PRODUK.length; i++) {
    if (PRODUK[i].brand === nama) {
      hasil.push(PRODUK[i]);
    }
  }
  return hasil;
}

function cariAcara(kunci) {
  for (let i = 0; i < ACARA.length; i++) {
    if (ACARA[i].kunci === kunci) {
      return ACARA[i];
    }
  }
  return null;
}

function cariOutfit(id) {
  for (let i = 0; i < OUTFIT.length; i++) {
    if (OUTFIT[i].id === id) {
      return OUTFIT[i];
    }
  }
  return null;
}

function cariArtikel(id) {
  for (let i = 0; i < ARTIKEL.length; i++) {
    if (ARTIKEL[i].id === id) {
      return ARTIKEL[i];
    }
  }
  return null;
}

// Outfit yang memuat suatu produk
function outfitDenganProduk(id) {
  const hasil = [];
  for (let i = 0; i < OUTFIT.length; i++) {
    if (OUTFIT[i].item.indexOf(id) !== -1) {
      hasil.push(OUTFIT[i]);
    }
  }
  return hasil;
}

function totalHargaOutfit(outfit) {
  let total = 0;
  for (let i = 0; i < outfit.item.length; i++) {
    const p = cariProduk(outfit.item[i]);
    if (p) {
      total += p.harga;
    }
  }
  return total;
}

// Jenis sebuah id: 'produk' | 'outfit' | 'artikel' | '' (tidak dikenal)
function jenisItem(id) {
  if (cariProduk(id)) {
    return 'produk';
  }
  if (cariOutfit(id)) {
    return 'outfit';
  }
  if (cariArtikel(id)) {
    return 'artikel';
  }
  return '';
}

function namaItem(id) {
  const jenis = jenisItem(id);
  if (jenis === 'produk') {
    return cariProduk(id).nama;
  }
  if (jenis === 'outfit') {
    return cariOutfit(id).judul;
  }
  if (jenis === 'artikel') {
    return cariArtikel(id).judul;
  }
  return '';
}

function gambarItem(id) {
  const jenis = jenisItem(id);
  if (jenis === 'artikel') {
    return 'img/' + cariArtikel(id).gambar + '.jpg';
  }
  return 'img/' + id + '.jpg';
}

// ----- Ukuran, spesifikasi, perawatan -----

// Nama panduan ukuran untuk sebuah produk ('' bila produk tidak memakai pilihan ukuran)
function jenisPanduan(p) {
  if (p.sub === 'Atasan') {
    return p.kategori === 'pria' ? 'atasan-pria' : 'atasan-wanita';
  }
  if (p.sub === 'Bawahan') {
    if (p.nama.indexOf('Rok') !== -1) {
      return 'rok';
    }
    return p.kategori === 'pria' ? 'celana-pria' : 'celana-wanita';
  }
  if (p.sub === 'Setelan') {
    return p.kategori === 'pria' ? 'setelan-pria' : 'setelan-wanita';
  }
  if (p.sub === 'Sepatu') {
    return PANDUAN_SEPATU[p.id] || 'sepatu-unisex';
  }
  return '';
}

// Daftar ukuran yang bisa dipilih (kolom pertama tabel panduan)
function ukuranUntuk(p) {
  const jenis = jenisPanduan(p);
  const hasil = [];
  if (jenis === '') {
    return hasil;
  }
  const baris = PANDUAN_UKURAN[jenis].baris;
  for (let i = 0; i < baris.length; i++) {
    hasil.push(String(baris[i][0]));
  }
  return hasil;
}

// Ukuran yang terpilih di awal: M bila ada, jika tidak ukuran yang di tengah
function ukuranAwal(daftar) {
  if (daftar.indexOf('M') !== -1) {
    return 'M';
  }
  return daftar[Math.floor(daftar.length / 2)];
}

// Langkah perawatan sesuai bahan produk
function perawatanUntuk(p) {
  const bahan = p.bahan.toLowerCase();
  for (let i = 0; i < PERAWATAN.length; i++) {
    const aturan = PERAWATAN[i];
    if (bahan.indexOf(aturan.cocok) === -1) {
      continue;
    }
    if (aturan.sub && aturan.sub !== p.sub) {
      continue;
    }
    return aturan.langkah;
  }
  return PERAWATAN_UMUM;
}

// ----- Produk yang cocok dipadukan -----

// Jenis produk yang melengkapi suatu produk (dipakai bila outfit belum cukup)
const SUB_PELENGKAP = {
  Atasan: ['Bawahan', 'Sepatu', 'Tas'],
  Bawahan: ['Atasan', 'Sepatu', 'Tas'],
  Setelan: ['Sepatu', 'Tas', 'Perhiasan'],
  Hijab: ['Atasan', 'Bawahan', 'Tas'],
  Sepatu: ['Atasan', 'Bawahan', 'Tas'],
  Tas: ['Atasan', 'Bawahan', 'Sepatu'],
  Jam: ['Atasan', 'Bawahan', 'Sepatu'],
  Perhiasan: ['Atasan', 'Setelan', 'Tas']
};

// Maksimal 4 produk. Prioritas: yang paling sering dipadukan pada outfit yang memuat produk ini,
// lalu produk pelengkap yang sesuai kategori dan gayanya.
function padukanDengan(p) {
  const hitung = {};
  const urutan = [];
  const outfit = outfitDenganProduk(p.id);
  for (let i = 0; i < outfit.length; i++) {
    for (let j = 0; j < outfit[i].item.length; j++) {
      const id = outfit[i].item[j];
      if (id === p.id) {
        continue;
      }
      if (hitung[id] === undefined) {
        hitung[id] = 0;
        urutan.push(id);
      }
      hitung[id]++;
    }
  }
  // urutkan menurut jumlah kemunculan (yang sama jumlahnya tetap berurutan)
  urutan.sort(function (a, b) { return hitung[b] - hitung[a]; });

  const hasil = [];
  for (let i = 0; i < urutan.length && hasil.length < 4; i++) {
    hasil.push(cariProduk(urutan[i]));
  }

  // isi sisanya dengan produk pelengkap
  const pelengkap = SUB_PELENGKAP[p.sub] || [];
  for (let s = 0; s < pelengkap.length && hasil.length < 4; s++) {
    for (let i = 0; i < PRODUK.length && hasil.length < 4; i++) {
      const c = PRODUK[i];
      if (c.id === p.id || c.sub !== pelengkap[s]) {
        continue;
      }
      const cocokGaya = (c.kategori === 'aksesori' || p.kategori === 'aksesori' || c.kategori === p.kategori);
      let sudahAda = false;
      for (let k = 0; k < hasil.length; k++) {
        if (hasil[k].id === c.id) {
          sudahAda = true;
        }
      }
      if (cocokGaya && !sudahAda) {
        hasil.push(c);
        break;
      }
    }
  }
  return hasil;
}

// Cek email sederhana: tanpa spasi, satu "@", dan ada titik setelah "@"
function emailValid(email) {
  const posisiAt = email.indexOf('@');
  const posisiTitik = email.lastIndexOf('.');

  if (email.indexOf(' ') !== -1) {
    return false;
  }
  if (posisiAt < 1 || posisiAt !== email.lastIndexOf('@')) {
    return false;
  }
  // titik harus ada setelah "@", tidak menempel di "@", dan bukan karakter terakhir
  if (posisiTitik < posisiAt + 2 || posisiTitik === email.length - 1) {
    return false;
  }
  return true;
}

// Hindari karakter HTML berbahaya pada teks yang diketik pengguna
function bersihkanTeks(teks) {
  return teks.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}


// ===== 2. FAVORIT (disimpan di localStorage) =====

const KUNCI_FAVORIT = 'stylora:fav';

function ambilFavorit() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_FAVORIT));
    if (!data) {
      return [];
    }
    // Buang id yang produknya sudah tidak ada
    const bersih = [];
    for (let i = 0; i < data.length; i++) {
      if (cariProduk(data[i])) {
        bersih.push(data[i]);
      }
    }
    return bersih;
  } catch (error) {
    return [];
  }
}

function simpanFavorit(daftar) {
  try {
    localStorage.setItem(KUNCI_FAVORIT, JSON.stringify(daftar));
  } catch (error) {
    // localStorage tidak tersedia (mis. mode privat): abaikan
  }
}

function apakahFavorit(id) {
  return ambilFavorit().indexOf(id) !== -1;
}

// Tambah/hapus produk dari favorit
function ubahFavorit(id) {
  const daftar = ambilFavorit();
  const posisi = daftar.indexOf(id);

  if (posisi === -1) {
    daftar.push(id);
    tampilToast('Disimpan ke favorit');
  } else {
    daftar.splice(posisi, 1);
    tampilToast('Dihapus dari favorit');
  }

  simpanFavorit(daftar);
  perbaruiFavorit();
  efekPop(id);

  // Di halaman Favorit, daftar harus digambar ulang
  if (location.hash === '#/favorit') {
    tampilkanHalaman();
  }
}

// Perbarui angka di navbar dan warna semua ikon hati
function perbaruiFavorit() {
  const daftar = ambilFavorit();
  ambil('#favN').textContent = daftar.length;

  const tombolHati = ambilSemua('[data-fav]');
  for (let i = 0; i < tombolHati.length; i++) {
    const aktif = daftar.indexOf(tombolHati[i].dataset.fav) !== -1;
    tombolHati[i].classList.toggle('on', aktif);
  }
}


// ===== 2a. ULASAN DAN RATING =====
// Ulasan bawaan ada di data.js (ULASAN). Ulasan yang ditulis pengunjung disimpan di localStorage
// dan digabung di depan ulasan bawaan.

const KUNCI_ULASAN = 'stylora:ulasan';

function ambilUlasanPengguna() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_ULASAN));
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      return data;
    }
    return {};
  } catch (error) {
    return {};
  }
}

function simpanUlasanPengguna(data) {
  try {
    localStorage.setItem(KUNCI_ULASAN, JSON.stringify(data));
  } catch (error) {
    // localStorage tidak tersedia: abaikan
  }
}

// Semua ulasan satu produk: milik pengunjung lebih dulu, lalu ulasan bawaan
function daftarUlasan(id) {
  const hasil = [];
  const milikPengguna = ambilUlasanPengguna()[id];
  if (Array.isArray(milikPengguna)) {
    for (let i = 0; i < milikPengguna.length; i++) {
      const u = milikPengguna[i];
      // buang data yang rusak atau sudah diubah secara manual
      if (u && typeof u.teks === 'string' && typeof u.nama === 'string' && u.bintang >= 1 && u.bintang <= 5) {
        hasil.push({
          nama: u.nama,
          bintang: Math.round(u.bintang),
          tanggal: String(u.tanggal || ''),
          varian: 'Ulasanmu',
          sesuaiUkuran: (u.sesuaiUkuran === true || u.sesuaiUkuran === false) ? u.sesuaiUkuran : null,
          teks: u.teks,
          foto: '',
          pengguna: true
        });
      }
    }
  }
  const bawaan = ULASAN[id] || [];
  for (let i = 0; i < bawaan.length; i++) {
    hasil.push(bawaan[i]);
  }
  return hasil;
}

// Ringkasan ulasan satu produk: { jumlah, rata, persenSesuai, jumlahFoto }
function ringkasanUlasan(id) {
  const daftar = daftarUlasan(id);
  let total = 0;
  let adaUkuran = 0;
  let sesuai = 0;
  let foto = 0;
  for (let i = 0; i < daftar.length; i++) {
    total += daftar[i].bintang;
    if (daftar[i].sesuaiUkuran === true || daftar[i].sesuaiUkuran === false) {
      adaUkuran++;
      if (daftar[i].sesuaiUkuran) {
        sesuai++;
      }
    }
    if (daftar[i].foto) {
      foto++;
    }
  }
  return {
    jumlah: daftar.length,
    rata: daftar.length ? total / daftar.length : 0,
    persenSesuai: adaUkuran ? Math.round(sesuai / adaUkuran * 100) : null,
    jumlahFoto: foto
  };
}

// Ringkasan gabungan dari beberapa produk (untuk brand dan outfit)
function ringkasanBanyak(daftarId) {
  let jumlah = 0;
  let total = 0;
  for (let i = 0; i < daftarId.length; i++) {
    const daftar = daftarUlasan(daftarId[i]);
    for (let j = 0; j < daftar.length; j++) {
      jumlah++;
      total += daftar[j].bintang;
    }
  }
  return { jumlah: jumlah, rata: jumlah ? total / jumlah : 0 };
}

function idProduk(daftarProduk) {
  const id = [];
  for (let i = 0; i < daftarProduk.length; i++) {
    id.push(daftarProduk[i].id);
  }
  return id;
}

// Foto ulasan dari beberapa produk. Diambil bergantian per produk agar bervariasi.
function fotoUlasanDari(daftarId, batas) {
  const hasil = [];
  const ulasanTiapProduk = [];
  for (let i = 0; i < daftarId.length; i++) {
    const berfoto = [];
    const daftar = daftarUlasan(daftarId[i]);
    for (let j = 0; j < daftar.length; j++) {
      if (daftar[j].foto) {
        berfoto.push({ ulasan: daftar[j], produk: cariProduk(daftarId[i]) });
      }
    }
    ulasanTiapProduk.push(berfoto);
  }
  for (let putaran = 0; hasil.length < batas && putaran < 3; putaran++) {
    for (let i = 0; i < ulasanTiapProduk.length && hasil.length < batas; i++) {
      if (ulasanTiapProduk[i][putaran]) {
        hasil.push(ulasanTiapProduk[i][putaran]);
      }
    }
  }
  return hasil;
}


// ===== 2b. KOLEKSI PRIBADI (disimpan di localStorage) =====
// Satu koleksi: { id: 'k1', nama: 'Outfit Kuliah', item: ['w1', 'o1', 'j1'] }
// Isi koleksi bisa produk, outfit, atau artikel.

const KUNCI_KOLEKSI = 'stylora:koleksi';

function ambilKoleksi() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_KOLEKSI));
    if (!Array.isArray(data)) {
      return [];
    }
    const bersih = [];
    for (let i = 0; i < data.length; i++) {
      const k = data[i];
      if (!k || typeof k.id !== 'string' || !/^k[0-9]+$/.test(k.id) || typeof k.nama !== 'string' || !Array.isArray(k.item)) {
        continue;
      }
      // buang id yang sudah tidak dikenal, dan buang duplikat
      const item = [];
      for (let j = 0; j < k.item.length; j++) {
        if (jenisItem(k.item[j]) !== '' && item.indexOf(k.item[j]) === -1) {
          item.push(k.item[j]);
        }
      }
      bersih.push({ id: k.id, nama: k.nama, item: item });
    }
    return bersih;
  } catch (error) {
    return [];
  }
}

function simpanKoleksi(daftar) {
  try {
    localStorage.setItem(KUNCI_KOLEKSI, JSON.stringify(daftar));
  } catch (error) {
    // localStorage tidak tersedia: abaikan
  }
}

function cariKoleksi(id) {
  const daftar = ambilKoleksi();
  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].id === id) {
      return daftar[i];
    }
  }
  return null;
}

// Rapikan nama koleksi: buang spasi tepi dan batasi 40 karakter
function rapikanNama(nama) {
  return String(nama).replace(/\s+/g, ' ').trim().slice(0, 40);
}

// Buat koleksi baru. Mengembalikan koleksi yang dibuat, atau null bila nama kosong.
function buatKoleksiBaru(nama) {
  const bersih = rapikanNama(nama);
  if (bersih === '') {
    return null;
  }
  const daftar = ambilKoleksi();
  let angka = 0;
  for (let i = 0; i < daftar.length; i++) {
    const n = parseInt(daftar[i].id.slice(1), 10);
    if (n > angka) {
      angka = n;
    }
  }
  const baru = { id: 'k' + (angka + 1), nama: bersih, item: [] };
  daftar.push(baru);
  simpanKoleksi(daftar);
  return baru;
}

function ubahNamaKoleksi(id, nama) {
  const bersih = rapikanNama(nama);
  if (bersih === '') {
    return false;
  }
  const daftar = ambilKoleksi();
  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].id === id) {
      daftar[i].nama = bersih;
      simpanKoleksi(daftar);
      return true;
    }
  }
  return false;
}

function hapusKoleksi(id) {
  const daftar = ambilKoleksi();
  const sisa = [];
  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].id !== id) {
      sisa.push(daftar[i]);
    }
  }
  simpanKoleksi(sisa);
}

function itemAdaDiKoleksi(idKoleksi, idItem) {
  const k = cariKoleksi(idKoleksi);
  return k !== null && k.item.indexOf(idItem) !== -1;
}

// Tambahkan item ke koleksi bila belum ada, keluarkan bila sudah ada.
// Mengembalikan true bila item sekarang berada di dalam koleksi.
function ubahItemKoleksi(idKoleksi, idItem) {
  const daftar = ambilKoleksi();
  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].id === idKoleksi) {
      const posisi = daftar[i].item.indexOf(idItem);
      let sekarangAda;
      if (posisi === -1) {
        daftar[i].item.push(idItem);
        sekarangAda = true;
      } else {
        daftar[i].item.splice(posisi, 1);
        sekarangAda = false;
      }
      simpanKoleksi(daftar);
      return sekarangAda;
    }
  }
  return false;
}

function adaDiKoleksiManapun(idItem) {
  const daftar = ambilKoleksi();
  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].item.indexOf(idItem) !== -1) {
      return true;
    }
  }
  return false;
}

// Perbarui angka koleksi di navbar dan penanda pada semua tombol "simpan ke koleksi"
function perbaruiKoleksi() {
  const daftar = ambilKoleksi();
  ambil('#kolN').textContent = daftar.length;

  const tombol = ambilSemua('[data-kol-add]');
  for (let i = 0; i < tombol.length; i++) {
    tombol[i].classList.toggle('on', adaDiKoleksiManapun(tombol[i].dataset.kolAdd));
  }
}


// ===== 2c. EFEK TAMPILAN =====

// Ikon hati "membal" sebentar setelah diklik
function efekPop(id) {
  const tombol = ambilSemua('[data-fav="' + id + '"]');
  for (let i = 0; i < tombol.length; i++) {
    tombol[i].classList.add('pop');
  }
  setTimeout(function () {
    for (let i = 0; i < tombol.length; i++) {
      tombol[i].classList.remove('pop');
    }
  }, 400);
}

// Bagian halaman memudar naik saat mulai terlihat di layar
function aktifkanEfekMuncul() {
  // Browser lama tanpa IntersectionObserver: biarkan tampil biasa
  if (!('IntersectionObserver' in window)) {
    return;
  }

  const pengamat = new IntersectionObserver(function (daftar) {
    for (let i = 0; i < daftar.length; i++) {
      if (daftar[i].isIntersecting) {
        daftar[i].target.classList.add('tampil');
        pengamat.unobserve(daftar[i].target);
      }
    }
  }, { threshold: 0.05 });

  const bagian = ambilSemua('#app .hero, #app .sp, #app .pagehead, #app .about, #app .pdp, #app .details, #app .article');
  for (let i = 0; i < bagian.length; i++) {
    bagian[i].classList.add('reveal');
    pengamat.observe(bagian[i]);
  }
}


// ===== 3. TOAST & MODAL =====

let timerToast = null;

function tampilToast(pesan) {
  const toast = ambil('#toast');
  toast.textContent = pesan;
  toast.classList.add('on');
  clearTimeout(timerToast);
  timerToast = setTimeout(function () {
    toast.classList.remove('on');
  }, 2200);
}


// Bila true, halaman digambar ulang ketika modal ditutup (dipakai setelah isi koleksi berubah)
let perluGambarUlang = false;

function tutupModal() {
  ambil('#modal').hidden = true;
  if (perluGambarUlang) {
    perluGambarUlang = false;
    tampilkanHalaman();
  }
}

// Tampilkan kotak modal berisi HTML. namaAria = nama dialog untuk pembaca layar.
function bukaModal(namaAria, isi) {
  const modal = ambil('#modal');
  modal.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-label="' + bersihkanTeks(namaAria) + '">' +
    '<button class="x" data-close aria-label="Tutup">×</button>' + isi + '</div>';
  modal.hidden = false;

  const fokus = ambil('#modal [data-fokus]') || ambil('#modal .kopt') || ambil('#modal .btn');
  if (fokus) {
    fokus.focus();
  }
}

// Modal konfirmasi sebelum ke toko eksternal
function bukaModalBeli(id, namaToko) {
  const p = cariProduk(id);
  if (!p || !TOKO[namaToko]) {
    return;
  }

  // Warna dan ukuran yang dipilih di halaman produk (tidak ada bila dibuka dari halaman lain)
  const tombolWarna = ambil('[data-sw].on');
  const tombolUkuran = ambil('[data-sz].on');
  let info = 'Pilih warna dan ukuran langsung di toko';
  if (tombolWarna) {
    info = 'Warna ' + tombolWarna.dataset.sw;
    if (tombolUkuran) {
      info += ' · Ukuran ' + tombolUkuran.dataset.sz;
    }
  }

  const kataKunci = encodeURIComponent(p.brand + ' ' + p.nama);

  bukaModal('Beli di ' + namaToko, `
    <h3>Beli di ${namaToko}</h3>
    <div class="mini">
      <img src="img/${p.id}.jpg" alt="">
      <div>
        <b>${p.nama}</b>
        <span>${formatRupiah(p.harga)} · harga referensi</span>
        <span>${info}</span>
      </div>
    </div>
    <p class="small">Kamu akan diarahkan ke toko eksternal. Harga, stok, dan transaksi mengikuti ketentuan toko. Stylora tidak memproses pembayaran.</p>
    <a class="btn" href="${TOKO[namaToko]}${kataKunci}" target="_blank" rel="noopener">Lanjut ke ${namaToko} <i class="ik ik-panah" aria-hidden="true"></i></a>
    <button class="btn line" data-close>Batal</button>`);
}

// Modal "Simpan ke koleksi": pilih koleksi (bisa lebih dari satu) atau buat koleksi baru
function bukaModalKoleksi(idItem) {
  if (jenisItem(idItem) === '') {
    return;
  }
  const daftar = ambilKoleksi();
  let isi = '<h3>Simpan ke koleksi</h3><p class="small">' + bersihkanTeks(namaItem(idItem)) + '</p>';

  let fokusBaru = '';
  if (daftar.length === 0) {
    isi += '<p class="mut">Kamu belum punya koleksi. Buat koleksi pertamamu di bawah ini.</p>';
    fokusBaru = ' data-fokus';
  } else {
    isi += '<div class="klist">';
    for (let i = 0; i < daftar.length; i++) {
      const ada = daftar[i].item.indexOf(idItem) !== -1;
      isi += '<button type="button" class="kopt' + (ada ? ' on' : '') + '" data-kol-toggle="' + daftar[i].id + '|' + idItem +
        '" aria-pressed="' + (ada ? 'true' : 'false') + '"><span class="cb" aria-hidden="true">' + (ada ? '<i class="ik ik-centang" aria-hidden="true"></i>' : '') +
        '</span><span class="kn">' + bersihkanTeks(daftar[i].nama) + '</span><small>' + daftar[i].item.length + ' item</small></button>';
    }
    isi += '</div>';
  }

  isi += '<form class="kform" data-form="koleksi-cepat" data-item="' + idItem + '">' +
    '<label for="kn2">Koleksi baru</label>' +
    '<div class="nl-row"><input id="kn2" name="nama" maxlength="40" placeholder="Contoh: Outfit Kuliah" autocomplete="off"' + fokusBaru + '>' +
    '<button class="btn" type="submit">Buat dan simpan</button></div></form>' +
    '<button class="btn line" data-close>Selesai</button>';
  bukaModal('Simpan ke koleksi', isi);
}

function bukaModalNama(idKoleksi) {
  const k = cariKoleksi(idKoleksi);
  if (!k) {
    return;
  }
  bukaModal('Ubah nama koleksi', `
    <h3>Ubah nama koleksi</h3>
    <form class="kform" data-form="ubah-nama" data-koleksi="${k.id}">
      <label for="kn3">Nama koleksi</label>
      <div class="nl-row"><input id="kn3" name="nama" maxlength="40" value="${bersihkanTeks(k.nama)}" autocomplete="off" data-fokus required>
      <button class="btn" type="submit">Simpan</button></div>
    </form>
    <button class="btn line" data-close>Batal</button>`);
}

function bukaModalHapus(idKoleksi) {
  const k = cariKoleksi(idKoleksi);
  if (!k) {
    return;
  }
  bukaModal('Hapus koleksi', `
    <h3>Hapus koleksi?</h3>
    <p class="mut">Koleksi “${bersihkanTeks(k.nama)}” akan dihapus. Produk, outfit, dan artikel di dalamnya tetap ada di website.</p>
    <button class="btn" data-kol-del-ok="${k.id}">Hapus koleksi</button>
    <button class="btn line" data-close>Batal</button>`);
}

// Modal "Tulis ulasan"
function bukaModalUlasan(id) {
  const p = cariProduk(id);
  if (!p) {
    return;
  }
  let pilihanUkuran = '';
  if (jenisPanduan(p) !== '') {
    pilihanUkuran = `
      <label for="us">Apakah ukurannya sesuai tabel ukuran?</label>
      <select id="us" name="ukuran">
        <option value="">Tidak tahu</option>
        <option value="ya">Sesuai tabel ukuran</option>
        <option value="tidak">Tidak sesuai tabel ukuran</option>
      </select>`;
  }

  let bintang = '';
  for (let i = 1; i <= 5; i++) {
    bintang += '<button type="button" class="st" data-star="' + i + '" aria-label="' + i + ' bintang"><i class="ik ik-bintang" aria-hidden="true"></i></button>';
  }

  bukaModal('Tulis ulasan', `
    <h3>Tulis ulasan</h3>
    <p class="small">${p.nama}</p>
    <form class="uform" data-form="ulasan" data-id="${p.id}">
      <label for="un">Namamu</label>
      <input id="un" name="nama" maxlength="24" placeholder="Contoh: Nadia P." autocomplete="off" data-fokus>
      <p class="lbl">Rating: <b id="usn">belum dipilih</b></p>
      <div class="stars" role="group" aria-label="Pilih rating">${bintang}</div>
      <input type="hidden" name="bintang" id="ubt" value="0">
      ${pilihanUkuran}
      <label for="ut">Ceritakan pengalamanmu</label>
      <textarea id="ut" name="teks" rows="4" maxlength="400" placeholder="Bagaimana bahan, ukuran, dan kenyamanannya?"></textarea>
      <p class="small err" id="uerr" role="alert"></p>
      <button class="btn" type="submit">Kirim ulasan</button>
    </form>
    <button class="btn line" data-close>Batal</button>`);
}


// ===== 4. KOMPONEN HTML (dipakai di banyak halaman) =====

// Daftar warna sebuah produk: memakai WARNA_PRODUK bila isinya benar, kalau tidak memakai daftar umum.
// Isian yang kurang lengkap dilengkapi otomatis supaya halaman tidak rusak.
function warnaProduk(p) {
  const isian = WARNA_PRODUK[p.id];

  // Hanya dipakai bila berupa daftar yang tidak kosong
  if (Array.isArray(isian) && isian.length > 0) {
    const hasil = [];
    for (let i = 0; i < isian.length; i++) {
      const w = isian[i] || {};
      // ".jpg" yang tidak sengaja ikut tertulis di nama file dibuang
      const gambar = String(w.gambar || '').replace(/\.jpe?g$/i, '');
      hasil.push({
        nama: w.nama || 'Warna ' + (i + 1),
        hex: w.hex || '#cccccc',
        gambar: gambar
      });
    }
    return hasil;
  }

  const daftar = [];
  for (let i = 0; i < p.jumlahWarna; i++) {
    daftar.push({ nama: NAMA_WARNA[i], hex: WARNA[i], gambar: '' });
  }
  return daftar;
}

// Foto yang terakhir diminta (agar klik beruntun tidak menampilkan foto yang salah)
let fotoTerakhir = '';

// Ganti foto utama di halaman produk dengan efek memudar.
// Fotonya dimuat dulu; kalau file-nya tidak ada, fungsiGagal (opsional) dijalankan
// dan foto yang tampil tidak diubah.
function gantiFotoUtama(alamat, fungsiGagal) {
  const foto = ambil('#main');
  fotoTerakhir = alamat;
  if (!foto || foto.getAttribute('src') === alamat) {
    return;
  }

  const uji = new Image();
  uji.onload = function () {
    if (alamat !== fotoTerakhir) {
      return;      // sudah ada permintaan foto yang lebih baru
    }
    foto.classList.add('pudar');
    setTimeout(function () {
      foto.src = alamat;
      foto.classList.remove('pudar');
    }, 200);
  };
  uji.onerror = function () {
    if (alamat === fotoTerakhir && fungsiGagal) {
      fungsiGagal();
    }
  };
  uji.src = alamat;
}


// Titik warna + teks "3 pilihan warna"
function buatTitikWarna(p) {
  const daftar = warnaProduk(p);
  let html = '';
  for (let i = 0; i < daftar.length; i++) {
    html += '<i style="background:' + daftar[i].hex + '"></i>';
  }
  return html + '<span>' + daftar.length + ' pilihan warna</span>';
}

// Gabungkan banyak kartu produk menjadi satu teks HTML
function buatDaftarKartu(daftarProduk) {
  let html = '';
  for (let i = 0; i < daftarProduk.length; i++) {
    html += buatKartu(daftarProduk[i]);
  }
  return html;
}

// Tab filter: Semua / Terbaru / Terlaris / Pilihan esensial
function buatTab() {
  const daftarTab = [
    { nilai: 'semua', teks: 'Semua' },
    { nilai: 'baru', teks: 'Terbaru' },
    { nilai: 'terlaris', teks: 'Terlaris' },
    { nilai: 'pilihan', teks: 'Pilihan esensial' }
  ];

  let html = '<div class="tabs">';
  for (let i = 0; i < daftarTab.length; i++) {
    let kelas = 'tab';
    if (i === 0) {
      kelas = 'tab on';
    }
    html += '<button class="' + kelas + '" data-tab="' + daftarTab[i].nilai + '">' + daftarTab[i].teks + '</button>';
  }
  return html + '</div>';
}

function buatHero(label, judul, deskripsi, gambar, tombol) {
  return `
    <section class="wrap hero">
      <div>
        <p class="eb">${label}</p>
        <h1>${judul}</h1>
        <p class="lead">${deskripsi}</p>
        ${tombol}
      </div>
      <figure>
        <img src="img/${gambar}.jpg" alt="${judul}">
        <figcaption>Esensial untuk setiap hari</figcaption>
      </figure>
    </section>`;
}

// Kartu kategori (gambar + judul), dipakai di Beranda dan Koleksi Terbaru
function buatDaftarKategori(daftar) {
  let html = '';
  for (let i = 0; i < daftar.length; i++) {
    const k = daftar[i];
    html += `
      <a class="cat" href="#/${k.tujuan}">
        <img src="img/${k.gambar}.jpg" alt="" loading="lazy">
        <h3>${k.judul} <i class="ik ik-panah" aria-hidden="true"></i></h3>
        <p>${k.teks}</p>
      </a>`;
  }
  return html;
}


// ----- Komponen baru: rating, opsi budget, tab umum -----

// Baris rating pada kartu: "★ 4,7 (3)" atau "Belum ada ulasan"
function buatRatingKartu(id) {
  const r = ringkasanUlasan(id);
  if (r.jumlah === 0) {
    return '<div class="rt small">Belum ada ulasan</div>';
  }
  return '<div class="rt"><span class="rate"><i class="ik ik-bintang" aria-hidden="true"></i></span> <b>' + formatRata(r.rata) + '</b> <span class="mut">(' + r.jumlah + ')</span></div>';
}

// Opsi dropdown filter budget
function buatOpsiBudget() {
  let html = '';
  for (let i = 0; i < RENTANG_BUDGET.length; i++) {
    html += '<option value="' + RENTANG_BUDGET[i].kunci + '">' + RENTANG_BUDGET[i].teks + '</option>';
  }
  return html;
}

// Deretan tab dari daftar { nilai, teks }. Tab yang cocok dengan "aktif" ditandai.
function buatTabUmum(daftarTab, aktif) {
  let html = '<div class="tabs">';
  for (let i = 0; i < daftarTab.length; i++) {
    let kelas = 'tab';
    if (daftarTab[i].nilai === aktif) {
      kelas = 'tab on';
    }
    html += '<button class="' + kelas + '" data-tab="' + daftarTab[i].nilai + '">' + daftarTab[i].teks + '</button>';
  }
  return html + '</div>';
}

// Tab acara untuk Lookbook: Semua + empat acara
function buatTabAcara(aktif) {
  const daftar = [{ nilai: 'semua', teks: 'Semua acara' }];
  for (let i = 0; i < ACARA.length; i++) {
    daftar.push({ nilai: ACARA[i].kunci, teks: ACARA[i].nama });
  }
  return buatTabUmum(daftar, aktif);
}

// Jenis artikel pada halaman Inspirasi Gaya
const JENIS_ARTIKEL = [
  { nilai: 'semua', teks: 'Semua' },
  { nilai: 'padu', teks: 'Padu padan' },
  { nilai: 'inspirasi', teks: 'Inspirasi' },
  { nilai: 'perawatan', teks: 'Perawatan' }
];


// ----- Kartu produk (dengan rating, bahan, dan tombol simpan ke koleksi) -----

function buatKartu(p) {
  let badge = '';
  if (p.label !== '') {
    badge = '<span class="badge">' + NAMA_LABEL[p.label] + '</span>';
  }

  let kelasHati = 'heart';
  if (apakahFavorit(p.id)) {
    kelasHati = 'heart on';
  }

  let kelasSimpan = 'kol';
  if (adaDiKoleksiManapun(p.id)) {
    kelasSimpan = 'kol on';
  }

  return `
    <article class="card">
      <a class="ph" href="#/produk/${p.id}">
        <img src="img/${p.id}.jpg" alt="${p.nama}" loading="lazy">${badge}
      </a>
      <button class="${kelasHati}" data-fav="${p.id}" aria-label="Simpan ${p.nama} ke favorit">${IKON_HATI}</button>
      <button class="${kelasSimpan}" data-kol-add="${p.id}" aria-label="Simpan ${p.nama} ke koleksi">${IKON_SIMPAN}</button>
      <div class="meta">${NAMA_KATEGORI[p.kategori]} · ${p.sub}</div>
      <a class="nm" href="#/produk/${p.id}">${p.nama}</a>
      <div class="bhn">${p.bahan}</div>
      <div class="pr">${formatRupiah(p.harga)}</div>
      ${buatRatingKartu(p.id)}
      <div class="dots">${buatTitikWarna(p)}</div>
    </article>`;
}

// ----- Kartu outfit -----

function buatKartuOutfit(o) {
  const acara = cariAcara(o.acara);
  const r = ringkasanBanyak(o.item);
  let rating = '<div class="rt small">Belum ada ulasan</div>';
  if (r.jumlah > 0) {
    rating = '<div class="rt"><span class="rate"><i class="ik ik-bintang" aria-hidden="true"></i></span> <b>' + formatRata(r.rata) + '</b> <span class="mut">(' + r.jumlah + ' ulasan item)</span></div>';
  }
  const untuk = (o.untuk === 'pria') ? 'Pria' : 'Wanita';

  let kelasSimpan = 'kol';
  if (adaDiKoleksiManapun(o.id)) {
    kelasSimpan = 'kol on';
  }

  return `
    <article class="card oc">
      <a class="ph" href="#/outfit/${o.id}">
        <img src="img/${o.id}.jpg" alt="${o.judul}" loading="lazy"><span class="badge">${acara.nama}</span>
      </a>
      <button class="${kelasSimpan}" data-kol-add="${o.id}" aria-label="Simpan outfit ${o.judul} ke koleksi">${IKON_SIMPAN}</button>
      <div class="meta">${untuk} · ${o.item.length} item</div>
      <a class="nm" href="#/outfit/${o.id}">${o.judul}</a>
      <div class="pr">Total item ${formatRupiah(totalHargaOutfit(o))}</div>
      ${rating}
    </article>`;
}

function buatDaftarOutfit(daftar) {
  let html = '';
  for (let i = 0; i < daftar.length; i++) {
    html += buatKartuOutfit(daftar[i]);
  }
  return html;
}

// ----- Kartu brand -----

function buatKartuBrand(b, budget) {
  const semua = produkBrand(b.nama);
  const r = ringkasanBanyak(idProduk(semua));
  const dalamBudget = [];
  for (let i = 0; i < semua.length; i++) {
    if (sesuaiBudget(semua[i].harga, budget || '')) {
      dalamBudget.push(semua[i]);
    }
  }

  // foto kecil: prioritaskan produk yang sesuai budget
  const sumber = dalamBudget.length ? dalamBudget : semua;
  let foto = '';
  for (let i = 0; i < sumber.length && i < 3; i++) {
    foto += '<img src="img/' + sumber[i].id + '.jpg" alt="" loading="lazy">';
  }

  let infoBudget = '';
  if (budget) {
    infoBudget = '<p class="small bc-bd">' + dalamBudget.length + ' dari ' + semua.length + ' produk sesuai budget ini</p>';
  }

  let rating = 'Belum ada ulasan';
  if (r.jumlah > 0) {
    rating = '<i class="ik ik-bintang" aria-hidden="true"></i> ' + formatRata(r.rata) + ' (' + r.jumlah + ')';
  }

  return `
    <a class="bc" href="#/brand/${b.id}">
      <div class="bc-th">${foto}</div>
      <h3>${b.nama}</h3>
      <p class="mut">${b.deskripsi}</p>
      <dl class="bc-st">
        <div><dt>Kisaran harga</dt><dd>${kisaranHarga(semua)}</dd></div>
        <div><dt>Rating</dt><dd>${rating}</dd></div>
        <div><dt>Produk</dt><dd>${semua.length}</dd></div>
      </dl>
      ${infoBudget}
      <span class="ul">Lihat produk <i class="ik ik-panah" aria-hidden="true"></i></span>
    </a>`;
}

// ----- Kartu artikel -----

function buatKartuArtikel(a) {
  return `
    <a class="art" href="#/inspirasi/${a.id}">
      <img src="img/${a.gambar}.jpg" alt="" loading="lazy">
      <p class="eb">${a.topik}</p>
      <h3>${a.judul}</h3>
      <p>${a.deskripsi}</p>
      <span class="ul">Baca cerita <i class="ik ik-panah" aria-hidden="true"></i></span>
    </a>`;
}

// jenis kosong atau 'semua' = semua artikel. batas = jumlah maksimal (0 = tanpa batas)
function buatDaftarArtikel(jenis, batas) {
  let html = '';
  let jumlah = 0;
  for (let i = 0; i < ARTIKEL.length; i++) {
    if (jenis && jenis !== 'semua' && ARTIKEL[i].jenis !== jenis) {
      continue;
    }
    if (batas && jumlah >= batas) {
      break;
    }
    html += buatKartuArtikel(ARTIKEL[i]);
    jumlah++;
  }
  return html;
}

// ----- Foto ulasan (strip kecil) -----

// Mengembalikan string kosong bila tidak ada foto ulasan
function buatFotoUlasan(daftarId, batas) {
  const daftar = fotoUlasanDari(daftarId, batas);
  if (daftar.length === 0) {
    return '';
  }
  let html = '<div class="fu">';
  for (let i = 0; i < daftar.length; i++) {
    const u = daftar[i].ulasan;
    const p = daftar[i].produk;
    html += `
      <a class="fu-i" href="#/produk/${p.id}">
        <img src="img/${u.foto}.jpg" alt="Foto ulasan ${p.nama} dari ${bersihkanTeks(u.nama)}" loading="lazy">
        <span><b class="rate">${bintangHTML(u.bintang)}</b>${p.nama}</span>
      </a>`;
  }
  return html + '</div>';
}

// ----- Kartu koleksi -----

function buatKartuKoleksi(k) {
  let foto = '';
  for (let i = 0; i < k.item.length && i < 4; i++) {
    foto += '<img src="' + gambarItem(k.item[i]) + '" alt="" loading="lazy">';
  }
  if (foto === '') {
    foto = '<span class="kc-kosong">Belum ada isi</span>';
  }
  return `
    <article class="kc">
      <a class="kc-link" href="#/koleksi/${k.id}">
        <div class="kc-th">${foto}</div>
        <h3>${bersihkanTeks(k.nama)}</h3>
        <p class="small">${k.item.length} item</p>
      </a>
      <div class="kc-act">
        <button class="ul" data-kol-rename="${k.id}">Ubah nama</button>
        <button class="ul" data-kol-del="${k.id}">Hapus</button>
      </div>
    </article>`;
}

// ----- Tabel panduan ukuran / spesifikasi / perawatan (halaman produk) -----

function buatPanduanUkuran(p) {
  const jenis = jenisPanduan(p);
  if (jenis !== '') {
    const g = PANDUAN_UKURAN[jenis];
    const awal = ukuranAwal(ukuranUntuk(p));
    let html = '<table class="uk"><tr>';
    for (let i = 0; i < g.kolom.length; i++) {
      html += '<th>' + g.kolom[i] + '</th>';
    }
    html += '</tr>';
    for (let i = 0; i < g.baris.length; i++) {
      const kelas = (String(g.baris[i][0]) === awal) ? ' class="on"' : '';
      html += '<tr data-uk="' + g.baris[i][0] + '"' + kelas + '>';
      for (let j = 0; j < g.baris[i].length; j++) {
        html += '<td>' + g.baris[i][j] + '</td>';
      }
      html += '</tr>';
    }
    html += '</table>';
    html += '<p class="small">Panduan ' + g.judul.toLowerCase() + ', semua ukuran dalam cm. Toleransi 1 sampai 2 cm. Ukuran akhir mengikuti ketentuan toko brand.</p>';
    return html;
  }

  const spek = SPEK_PRODUK[p.id];
  if (spek) {
    let html = '<table class="uk"><tr><th>Keterangan</th><th>Nilai</th></tr>';
    for (let i = 0; i < spek.length; i++) {
      html += '<tr><td>' + spek[i][0] + '</td><td>' + spek[i][1] + '</td></tr>';
    }
    html += '</table>';
    return html + '<p class="small">Ukuran produk ini tidak memakai pilihan ukuran. Detail lengkap mengikuti ketentuan toko brand.</p>';
  }
  return '<p class="mut">Panduan ukuran lengkap mengikuti ketentuan toko brand.</p>';
}

function buatDaftarPerawatan(p) {
  const langkah = perawatanUntuk(p);
  let html = '<ul>';
  for (let i = 0; i < langkah.length; i++) {
    html += '<li>' + langkah[i] + '</li>';
  }
  return html + '</ul>';
}


// ===== 5. HALAMAN-HALAMAN =====
// Setiap fungsi halaman mengembalikan { judul, html, setelah }
//   judul   : teks untuk tab browser
//   html    : isi halaman
//   setelah : fungsi yang dijalankan setelah html tampil (boleh null)

// Penanda: grid di halaman saat ini diisi dengan cara apa
//   'beranda' | 'kategori' | 'terbaru' | 'favorit' | 'brand'   -> grid produk (#grid)
//   'lookbook' -> grid outfit (#ogrid)   'daftarbrand' -> grid brand (#bgrid)   'inspirasi' -> grid artikel (#agrid)
let modeGrid = '';
let kategoriAktif = '';     // dipakai saat modeGrid = 'kategori'
let brandAktif = '';        // nama brand pada halaman detail brand
let produkAktif = '';       // id produk pada halaman detail produk (dipakai bagian ulasan)
const filter = { tab: 'semua', sub: '', urut: '', budget: '', untuk: '' };

function kosongkanFilter() {
  filter.tab = 'semua';
  filter.sub = '';
  filter.urut = '';
  filter.budget = '';
  filter.untuk = '';
}

// Isi ulang #grid (grid produk) sesuai modeGrid dan filter yang aktif
function perbaruiGrid() {
  let hasil = [];
  let pesanKosong = 'Belum ada produk yang cocok.';

  if (modeGrid === 'beranda') {
    if (filter.tab === 'semua') {
      hasil = produkDariId(['w1', 'm1', 'w3', 'a1']);
    } else {
      hasil = saringProduk('', filter.tab, '').slice(0, 4);
    }
  } else if (modeGrid === 'kategori') {
    let label = filter.tab;
    if (label === 'semua') {
      label = '';
    }
    hasil = saringProduk(kategoriAktif, label, filter.sub, filter.budget);
    urutkanProduk(hasil, filter.urut);
  } else if (modeGrid === 'brand') {
    const sesuai = saringProduk('', '', '', filter.budget);
    for (let i = 0; i < sesuai.length; i++) {
      if (sesuai[i].brand === brandAktif) {
        hasil.push(sesuai[i]);
      }
    }
    urutkanProduk(hasil, filter.urut);
  } else if (modeGrid === 'terbaru') {
    hasil = saringProduk('', 'baru', '');
  } else if (modeGrid === 'favorit') {
    hasil = produkDariId(ambilFavorit());
    pesanKosong = 'Tekan ikon hati pada produk untuk menyimpannya di sini.';
  }

  if (filter.budget !== '' && hasil.length === 0 && (modeGrid === 'kategori' || modeGrid === 'brand')) {
    pesanKosong = 'Belum ada produk pada rentang budget ini. Coba pilih rentang lain.';
  }

  const grid = ambil('#grid');
  if (!grid) {
    return;
  }
  if (hasil.length === 0) {
    grid.innerHTML = '<p class="empty">' + pesanKosong + '</p>';
  } else {
    grid.innerHTML = buatDaftarKartu(hasil);
  }
}

// Isi ulang daftar outfit pada halaman Lookbook
function perbaruiLookbook() {
  const hasil = [];
  for (let i = 0; i < OUTFIT.length; i++) {
    if (filter.tab !== 'semua' && OUTFIT[i].acara !== filter.tab) {
      continue;
    }
    if (filter.untuk !== '' && OUTFIT[i].untuk !== filter.untuk) {
      continue;
    }
    hasil.push(OUTFIT[i]);
  }

  const acara = cariAcara(filter.tab);
  ambil('#acara-info').textContent = acara ? acara.teks : 'Pilih acara, lalu ikuti padu padan langkah demi langkah dan beli itemnya di toko pilihanmu.';

  const grid = ambil('#ogrid');
  if (hasil.length === 0) {
    grid.innerHTML = '<p class="empty">Belum ada outfit untuk pilihan ini.</p>';
  } else {
    grid.innerHTML = buatDaftarOutfit(hasil);
  }
}

// Isi ulang daftar brand pada halaman Direktori Brand
function perbaruiDaftarBrand() {
  const hasil = [];
  for (let i = 0; i < BRAND.length; i++) {
    const produk = produkBrand(BRAND[i].nama);
    let adaDiBudget = false;
    for (let j = 0; j < produk.length; j++) {
      if (sesuaiBudget(produk[j].harga, filter.budget)) {
        adaDiBudget = true;
      }
    }
    if (adaDiBudget) {
      hasil.push(BRAND[i]);
    }
  }

  const termurah = function (b) {
    const produk = produkBrand(b.nama);
    let min = produk[0].harga;
    for (let i = 1; i < produk.length; i++) {
      if (produk[i].harga < min) {
        min = produk[i].harga;
      }
    }
    return min;
  };

  if (filter.urut === 'rating') {
    hasil.sort(function (a, b) {
      return ringkasanBanyak(idProduk(produkBrand(b.nama))).rata - ringkasanBanyak(idProduk(produkBrand(a.nama))).rata;
    });
  } else if (filter.urut === 'harga') {
    hasil.sort(function (a, b) { return termurah(a) - termurah(b); });
  } else if (filter.urut === 'produk') {
    hasil.sort(function (a, b) { return produkBrand(b.nama).length - produkBrand(a.nama).length; });
  } else {
    hasil.sort(function (a, b) { return a.nama.localeCompare(b.nama); });
  }

  const grid = ambil('#bgrid');
  if (hasil.length === 0) {
    grid.innerHTML = '<p class="empty">Belum ada brand pada rentang budget ini. Coba pilih rentang lain.</p>';
  } else {
    let html = '';
    for (let i = 0; i < hasil.length; i++) {
      html += buatKartuBrand(hasil[i], filter.budget);
    }
    grid.innerHTML = html;
  }
}

// Isi ulang daftar artikel pada halaman Inspirasi Gaya
function perbaruiArtikel() {
  const html = buatDaftarArtikel(filter.tab, 0);
  const grid = ambil('#agrid');
  if (html === '') {
    grid.innerHTML = '<p class="empty">Belum ada artikel untuk pilihan ini.</p>';
  } else {
    grid.innerHTML = html;
  }
}

// Panggil fungsi isi-ulang yang sesuai dengan halaman saat ini
function segarkan() {
  if (modeGrid === 'lookbook') {
    perbaruiLookbook();
  } else if (modeGrid === 'daftarbrand') {
    perbaruiDaftarBrand();
  } else if (modeGrid === 'inspirasi') {
    perbaruiArtikel();
  } else {
    perbaruiGrid();
  }
}

function halamanBeranda() {
  modeGrid = 'beranda';
  kosongkanFilter();

  const kategori = [
    { tujuan: 'wanita', judul: 'Wanita', teks: 'Potongan ringan, gaya personal', gambar: 'k1' },
    { tujuan: 'pria', judul: 'Pria', teks: 'Esensial untuk berbagai aktivitas', gambar: 'k3' },
    { tujuan: 'aksesori', judul: 'Aksesori', teks: 'Detail kecil yang melengkapi', gambar: 'k4' },
    { tujuan: 'koleksi-terbaru', judul: 'Pilihan esensial', teks: 'Favorit yang selalu relevan', gambar: 'k2' }
  ];

  // Kartu acara untuk bagian Lookbook (memakai gambar outfit pertama tiap acara)
  const acara = [];
  for (let i = 0; i < ACARA.length; i++) {
    acara.push({ tujuan: 'lookbook/' + ACARA[i].kunci, judul: ACARA[i].nama, teks: ACARA[i].teks, gambar: ACARA[i].gambar });
  }

  // Tiga brand pertama untuk bagian Direktori Brand
  let kartuBrand = '';
  for (let i = 0; i < BRAND.length && i < 3; i++) {
    kartuBrand += buatKartuBrand(BRAND[i], '');
  }

  const tombolHero = '<a class="btn" href="#/koleksi-terbaru">Jelajahi koleksi <i class="ik ik-panah" aria-hidden="true"></i></a>' +
    '<a class="ul" href="#/inspirasi">Temukan inspirasi gayamu</a>';

  const html = buatHero('Koleksi baru / Edisi esensial', 'Pilih Stylemu',
    'Temukan potongan esensial yang nyaman dipakai, mudah dipadupadankan, dan selalu terasa seperti dirimu.',
    'hero-home', tombolHero) + `

    <section class="wrap sp">
      <p class="eb">Temukan pilihanmu</p>
      <h2>Mulai dari yang kamu suka</h2><br>
      <div class="g4">${buatDaftarKategori(kategori)}</div>
    </section>

    <section class="band">
      <div class="wrap sp">
        <p class="eb">Dikurasi untukmu</p>
        <div class="row">
          <h2>Pilihan yang layak jadi favorit</h2>
          <a class="ul" href="#/koleksi-terbaru">Lihat semua koleksi <i class="ik ik-panah" aria-hidden="true"></i></a>
        </div>
        <div class="tools">${buatTab()}</div>
        <div class="g4" id="grid"></div>
      </div>
    </section>

    <section class="wrap sp">
      <p class="eb">Lookbook per acara</p>
      <div class="row">
        <h2>Padu padan untuk setiap acara</h2>
        <a class="ul" href="#/lookbook">Semua lookbook <i class="ik ik-panah" aria-hidden="true"></i></a>
      </div><br>
      <div class="g4">${buatDaftarKategori(acara)}</div>
    </section>

    <section class="band">
      <div class="wrap sp">
        <p class="eb">Direktori brand lokal</p>
        <div class="row">
          <h2>Kenali brand di balik pilihanmu</h2>
          <a class="ul" href="#/brand">Semua brand <i class="ik ik-panah" aria-hidden="true"></i></a>
        </div><br>
        <div class="g3">${kartuBrand}</div>
      </div>
    </section>

    <section class="wrap sp">
      <p class="eb">Jurnal gaya</p>
      <div class="row">
        <h2>Cara baru memakai favoritmu</h2>
        <a class="ul" href="#/inspirasi">Semua inspirasi <i class="ik ik-panah" aria-hidden="true"></i></a>
      </div><br>
      <div class="g3">${buatDaftarArtikel('', 3)}</div>
    </section>

    <section class="wrap sp">
      <div class="split">
        <img src="img/about-home.jpg" alt="Pengrajin menjahit pakaian" loading="lazy">
        <div>
          <p class="eb">Tentang Stylora</p>
          <h2>Satu tempat untuk menemukan gayamu.</h2>
          <p class="lead" style="max-width:none">Stylora mengumpulkan inspirasi dan pilihan fashion lokal. Kami tidak menjual langsung: kamu cukup temukan yang cocok, lalu belanja di toko pilihanmu.</p>
          <div class="tags"><span>Kurasi lokal</span><span>Harga referensi</span><span>Belanja di toko resmi</span></div>
          <a class="btn line" href="#/tentang">Kenali cerita kami <i class="ik ik-panah" aria-hidden="true"></i></a>
        </div>
      </div>
    </section>`;

  return { judul: 'Beranda', html: html, setelah: perbaruiGrid };
}

// Halaman Wanita / Pria / Aksesori (satu template untuk ketiganya)
function halamanKategori(kategori) {
  modeGrid = 'kategori';
  kategoriAktif = kategori;
  kosongkanFilter();

  const header = HEADER_KATEGORI[kategori];

  // Kumpulkan sub-kategori unik (Atasan, Bawahan, dst.) untuk dropdown
  const daftarSub = [];
  const produkKategori = saringProduk(kategori, '', '');
  for (let i = 0; i < produkKategori.length; i++) {
    if (daftarSub.indexOf(produkKategori[i].sub) === -1) {
      daftarSub.push(produkKategori[i].sub);
    }
  }
  let opsiSub = '<option value="">Semua kategori</option>';
  for (let i = 0; i < daftarSub.length; i++) {
    opsiSub += '<option>' + daftarSub[i] + '</option>';
  }

  const tombolHero = '<button class="btn" data-scroll>Lihat semua koleksi ' + NAMA_KATEGORI[kategori] + ' <i class="ik ik-panah" aria-hidden="true"></i></button>' +
    '<a class="ul" href="#/inspirasi">Temukan inspirasi gayamu</a>';

  const html = buatHero('Koleksi baru / Edisi esensial', header.judul, header.deskripsi, 'hero-' + kategori, tombolHero) + `
    <section class="band">
      <div class="wrap sp">
        <h2>Pilihan Koleksi ${header.judul}</h2>
        <div class="tools">
          ${buatTab()}
          <div class="sel">
            <select id="sub" aria-label="Filter kategori">${opsiSub}</select>
            <select id="budget" aria-label="Filter budget">${buatOpsiBudget()}</select>
            <select id="sort" aria-label="Urutkan">
              <option value="">Urutkan: Rekomendasi</option>
              <option value="asc">Harga terendah</option>
              <option value="desc">Harga tertinggi</option>
              <option value="rating">Rating tertinggi</option>
              <option value="az">Nama A–Z</option>
            </select>
          </div>
        </div>
        <div class="g4" id="grid"></div>
      </div>
    </section>`;

  return { judul: header.judul, html: html, setelah: perbaruiGrid };
}

// ===== Direktori brand =====

function halamanBrand() {
  modeGrid = 'daftarbrand';
  kosongkanFilter();

  const html = `
    <section class="wrap pagehead">
      <p class="eb">Direktori brand lokal</p>
      <h1>Kenali brand pilihanmu</h1>
      <p class="mut">Lihat kisaran harga, jumlah produk, dan rating tiap brand, lalu sesuaikan dengan budgetmu.</p>
    </section>
    <section class="band">
      <div class="wrap sp">
        <div class="tools">
          <p class="small">${BRAND.length} brand lokal</p>
          <div class="sel">
            <select id="budget" aria-label="Filter budget">${buatOpsiBudget()}</select>
            <select id="sort" aria-label="Urutkan">
              <option value="">Urutkan: Nama A–Z</option>
              <option value="rating">Rating tertinggi</option>
              <option value="harga">Harga termurah</option>
              <option value="produk">Produk terbanyak</option>
            </select>
          </div>
        </div>
        <div class="g3" id="bgrid"></div>
      </div>
    </section>`;

  return { judul: 'Direktori Brand', html: html, setelah: perbaruiDaftarBrand };
}

function halamanDetailBrand(slug) {
  const b = cariBrand(slug);
  if (b === null) {
    return halamanTidakAda();
  }
  modeGrid = 'brand';
  brandAktif = b.nama;
  kosongkanFilter();

  const produk = produkBrand(b.nama);
  const r = ringkasanBanyak(idProduk(produk));
  let rating = 'Belum ada ulasan';
  if (r.jumlah > 0) {
    rating = '<span class="rate"><i class="ik ik-bintang" aria-hidden="true"></i></span> ' + formatRata(r.rata) + ' dari ' + r.jumlah + ' ulasan';
  }

  // jenis produk yang ada pada brand ini
  const jenis = [];
  for (let i = 0; i < produk.length; i++) {
    if (jenis.indexOf(produk[i].sub) === -1) {
      jenis.push(produk[i].sub);
    }
  }

  let ulasanFoto = buatFotoUlasan(idProduk(produk), 6);
  if (ulasanFoto !== '') {
    ulasanFoto = `
    <section class="wrap sp" style="border-top:1px solid var(--line)">
      <p class="eb">Foto ulasan</p>
      <h2>Dipakai langsung oleh pembeli</h2><br>
      ${ulasanFoto}
    </section>`;
  }

  const html = `
    <div class="wrap">
      <nav class="crumb" aria-label="Jejak halaman"><a href="#/">Beranda</a> › <a href="#/brand">Brand</a> › ${b.nama}</nav>
    </div>
    <section class="wrap pagehead" style="padding-top:12px">
      <p class="eb">Brand lokal</p>
      <h1>${b.nama}</h1>
      <p class="mut">${b.deskripsi}</p>
      <dl class="bc-st bc-lg">
        <div><dt>Kisaran harga</dt><dd>${kisaranHarga(produk)}</dd></div>
        <div><dt>Rating</dt><dd>${rating}</dd></div>
        <div><dt>Produk</dt><dd>${produk.length} (${jenis.join(', ')})</dd></div>
      </dl>
    </section>
    <section class="band">
      <div class="wrap sp">
        <div class="tools">
          <h2>Produk ${b.nama}</h2>
          <div class="sel">
            <select id="budget" aria-label="Filter budget">${buatOpsiBudget()}</select>
            <select id="sort" aria-label="Urutkan">
              <option value="">Urutkan: Rekomendasi</option>
              <option value="asc">Harga terendah</option>
              <option value="desc">Harga tertinggi</option>
              <option value="rating">Rating tertinggi</option>
              <option value="az">Nama A–Z</option>
            </select>
          </div>
        </div>
        <div class="g4" id="grid"></div>
      </div>
    </section>
    ${ulasanFoto}`;

  return { judul: b.nama, html: html, setelah: perbaruiGrid };
}

// ===== Lookbook per acara =====

function halamanLookbook(acaraParam) {
  modeGrid = 'lookbook';
  kosongkanFilter();
  if (acaraParam && cariAcara(acaraParam)) {
    filter.tab = acaraParam;
  }

  const html = `
    <section class="wrap pagehead">
      <p class="eb">Lookbook per acara</p>
      <h1>Pilih acaranya, kami siapkan padu padannya</h1>
      <p class="mut" id="acara-info"></p>
    </section>
    <section class="band">
      <div class="wrap sp">
        <div class="tools">
          ${buatTabAcara(filter.tab)}
          <div class="sel">
            <select id="untuk" aria-label="Gaya untuk">
              <option value="">Semua gaya</option>
              <option value="wanita">Wanita</option>
              <option value="pria">Pria</option>
            </select>
          </div>
        </div>
        <div class="g3" id="ogrid"></div>
      </div>
    </section>`;

  return { judul: 'Lookbook', html: html, setelah: perbaruiLookbook };
}

// Halaman satu outfit: langkah padu padan, daftar item dengan harga dan tombol beli, foto ulasan
function halamanOutfit(id) {
  const o = cariOutfit(id);
  if (o === null) {
    return halamanTidakAda();
  }
  modeGrid = '';
  const acara = cariAcara(o.acara);
  const untuk = (o.untuk === 'pria') ? 'Pria' : 'Wanita';
  const r = ringkasanBanyak(o.item);
  let rating = '<div class="small">Belum ada ulasan</div>';
  if (r.jumlah > 0) {
    rating = '<div class="rate">' + bintangHTML(r.rata) + ' <b>' + formatRata(r.rata) + '</b> <span>rata-rata dari ' + r.jumlah + ' ulasan item</span></div>';
  }

  // Langkah padu padan
  let langkah = '<ol class="steps">';
  for (let i = 0; i < o.langkah.length; i++) {
    langkah += '<li><b>' + o.langkah[i].judul + '</b><p class="mut">' + o.langkah[i].teks + '</p></li>';
  }
  langkah += '</ol>';

  // Daftar item
  let daftarItem = '<div class="itl">';
  for (let i = 0; i < o.item.length; i++) {
    const p = cariProduk(o.item[i]);
    const rp = ringkasanUlasan(p.id);
    let ratingItem = 'Belum ada ulasan';
    if (rp.jumlah > 0) {
      ratingItem = '<span class="rate"><i class="ik ik-bintang" aria-hidden="true"></i></span> ' + formatRata(rp.rata) + ' (' + rp.jumlah + ')';
    }
    daftarItem += `
      <div class="it">
        <a href="#/produk/${p.id}"><img src="img/${p.id}.jpg" alt="${p.nama}" loading="lazy"></a>
        <div class="it-i">
          <a class="nm" href="#/produk/${p.id}">${p.nama}</a>
          <span class="small"><a href="#/brand/${slugBrand(p.brand)}">${p.brand}</a> · ${p.bahan}</span>
          <span class="small">${ratingItem}</span>
        </div>
        <div class="it-h">
          <b>${formatRupiah(p.harga)}</b>
          <div class="it-b">
            <button class="btn" data-buy="${p.id}|Shopee">Shopee <i class="ik ik-panah" aria-hidden="true"></i></button>
            <button class="btn line" data-buy="${p.id}|Tokopedia">Tokopedia <i class="ik ik-panah" aria-hidden="true"></i></button>
            <button class="btn line" data-buy="${p.id}|WhatsApp">WhatsApp <i class="ik ik-panah" aria-hidden="true"></i></button>
          </div>
        </div>
      </div>`;
  }
  daftarItem += `
      <div class="it it-total"><div class="it-i"><b>Total ${o.item.length} item</b><span class="small">Harga referensi dari toko brand</span></div><div class="it-h"><b>${formatRupiah(totalHargaOutfit(o))}</b></div></div>
    </div>`;

  // Foto ulasan dari item pada outfit ini
  let ulasanFoto = buatFotoUlasan(o.item, 4);
  if (ulasanFoto !== '') {
    ulasanFoto = `
    <section class="wrap sp" style="border-top:1px solid var(--line)">
      <p class="eb">Foto ulasan</p>
      <h2>Item outfit ini dipakai pembeli</h2><br>
      ${ulasanFoto}
    </section>`;
  }

  // Outfit lain untuk acara yang sama
  const lain = [];
  for (let i = 0; i < OUTFIT.length; i++) {
    if (OUTFIT[i].acara === o.acara && OUTFIT[i].id !== o.id) {
      lain.push(OUTFIT[i]);
    }
  }
  let bagianLain = '';
  if (lain.length > 0) {
    bagianLain = `
    <section class="band">
      <div class="wrap sp">
        <p class="eb">Lookbook ${acara.nama}</p>
        <div class="row"><h2>Outfit lain untuk acara ini</h2><a class="ul" href="#/lookbook/${acara.kunci}">Lihat semua <i class="ik ik-panah" aria-hidden="true"></i></a></div><br>
        <div class="g3">${buatDaftarOutfit(lain)}</div>
      </div>
    </section>`;
  }

  let kelasSimpan = 'btn line';
  if (adaDiKoleksiManapun(o.id)) {
    kelasSimpan = 'btn line on';
  }

  const html = `
    <div class="wrap">
      <nav class="crumb" aria-label="Jejak halaman"><a href="#/">Beranda</a> › <a href="#/lookbook">Lookbook</a> › <a href="#/lookbook/${acara.kunci}">${acara.nama}</a> › ${o.judul}</nav>

      <div class="pdp">
        <div class="gal"><img class="og" src="img/${o.id}.jpg" alt="${o.judul}"></div>
        <div class="info">
          <p class="eb"><span>${acara.nama}</span><span>${untuk}</span></p>
          <h1>${o.judul}</h1>
          ${rating}
          <p class="mut">${o.deskripsi}</p>
          <div class="price">${formatRupiah(totalHargaOutfit(o))} <span class="small">total ${o.item.length} item</span></div>
          <p class="small">Harga referensi dari toko brand. Tiap item bisa dibeli di toko pilihanmu.</p>
          <hr>
          <p class="lbl">Tips</p>
          <p class="mut">${o.tips}</p>
          <div class="buy">
            <button class="${kelasSimpan}" data-kol-add="${o.id}">Simpan ke koleksi</button>
          </div>
        </div>
      </div>
    </div>

    <section class="wrap sp">
      <p class="eb">Padu padan langkah demi langkah</p>
      <h2>Cara memakainya</h2><br>
      ${langkah}
    </section>

    <section class="wrap sp" style="border-top:1px solid var(--line)">
      <p class="eb">Daftar item</p>
      <h2>Item dalam outfit ini</h2><br>
      ${daftarItem}
    </section>
    ${ulasanFoto}
    ${bagianLain}`;

  return { judul: o.judul, html: html, setelah: null };
}

function halamanTidakAda() {
  return {
    judul: 'Tidak ditemukan',
    html: `<section class="wrap pagehead" style="text-align:center;padding-bottom:80px">
             <h1>Halaman tidak ditemukan</h1>
             <p><a class="ul" href="#/">Kembali ke beranda</a></p>
           </section>`,
    setelah: null
  };
}

function halamanTerbaru() {
  modeGrid = 'terbaru';

  const kategori = [
    { tujuan: 'wanita', judul: 'Wanita', teks: '', gambar: 'k1' },
    { tujuan: 'pria', judul: 'Pria', teks: '', gambar: 'k3' },
    { tujuan: 'aksesori', judul: 'Aksesori', teks: '', gambar: 'k4' },
    { tujuan: 'wanita', judul: 'Pilihan esensial', teks: '', gambar: 'k2' }
  ];

  const html = `
    <section class="wrap pagehead">
      <p class="eb">Temukan pilihanmu</p>
      <h1>Koleksi terbaru minggu ini</h1>
    </section>
    <section class="wrap sp"><div class="g4">${buatDaftarKategori(kategori)}</div></section>
    <section class="band">
      <div class="wrap sp"><h2>Baru masuk</h2><br><div class="g4" id="grid"></div></div>
    </section>`;

  return { judul: 'Koleksi Terbaru', html: html, setelah: perbaruiGrid };
}


// ===== Ulasan pada halaman produk =====

// Baris rating di panel info produk
function buatRatingInfo(p) {
  const r = ringkasanUlasan(p.id);
  if (r.jumlah === 0) {
    return '<div class="small" id="rating-info">Belum ada ulasan</div>';
  }
  return '<div class="rate" id="rating-info">' + bintangHTML(r.rata) + ' <b>' + formatRata(r.rata) + '</b> | ' + r.jumlah + ' Ulasan <span>dari komunitas Stylora</span></div>';
}

// Isi bagian "Ulasan Pengguna": ringkasan, tab, dan wadah daftar ulasan (#rvs)
function buatBagianUlasan(p) {
  const r = ringkasanUlasan(p.id);
  const tombol = '<button class="btn line" data-ulasan-baru="' + p.id + '">Tulis ulasan</button>';

  if (r.jumlah === 0) {
    return '<p class="mut" style="margin-top:12px">Belum ada ulasan untuk produk ini. Jadilah yang pertama menulis ulasan.</p><br>' + tombol;
  }

  let sesuai = '';
  if (r.persenSesuai !== null) {
    sesuai = '<div><b>' + r.persenSesuai + '% merasa sesuai ukuran</b><br><span class="small">Berdasarkan ulasan pengguna</span></div>';
  }
  let tabUkuran = '';
  if (r.persenSesuai !== null) {
    tabUkuran = '<button class="tab" data-rv="uk">Sesuai ukuran</button>';
  }

  return `
    <div class="rv-h">
      <div class="big">${formatRata(r.rata)}</div>
      <div><div class="rate">${bintangHTML(r.rata)}</div><span class="small">dari ${r.jumlah} ulasan pengguna</span></div>
      ${sesuai}
      ${tombol}
    </div>
    <div class="tabs">
      <button class="tab on" data-rv="">Semua ulasan</button>
      <button class="tab" data-rv="foto">Dengan foto (${r.jumlahFoto})</button>
      ${tabUkuran}
    </div>
    <div class="rvs" id="rvs"></div>`;
}

// Isi daftar ulasan di #rvs. jenis: '' (semua) | 'foto' (dengan foto) | 'uk' (sesuai ukuran)
function isiUlasan(jenis) {
  const wadah = ambil('#rvs');
  if (!wadah) {
    return;
  }
  const daftar = daftarUlasan(produkAktif);
  let html = '';
  let jumlah = 0;
  for (let i = 0; i < daftar.length; i++) {
    const u = daftar[i];
    if (jenis === 'uk' && u.sesuaiUkuran !== true) {
      continue;
    }
    if (jenis === 'foto' && !u.foto) {
      continue;
    }
    let foto = '';
    if (u.foto) {
      foto = '<img src="img/' + u.foto + '.jpg" alt="Foto ulasan dari ' + bersihkanTeks(u.nama) + '" loading="lazy">';
    }
    let tandaku = '';
    if (u.pengguna) {
      tandaku = ' <span class="tagku">Ulasanmu</span>';
    }
    let ukuran = '';
    if (u.sesuaiUkuran === true) {
      ukuran = '<p class="small"><i class="ik ik-centang" aria-hidden="true"></i> Ukuran sesuai tabel</p>';
    } else if (u.sesuaiUkuran === false) {
      ukuran = '<p class="small">Ukuran tidak sesuai tabel</p>';
    }
    html += `
      <div class="rv">
        <div class="rv-top"><b>${bersihkanTeks(u.nama)}${tandaku}</b><span class="rate">${bintangHTML(u.bintang)}</span></div>
        <p class="small">${bersihkanTeks(u.tanggal)} · ${bersihkanTeks(u.varian)}</p>
        <p>${bersihkanTeks(u.teks)}</p>
        ${ukuran}
        ${foto}
      </div>`;
    jumlah++;
  }
  if (jumlah === 0) {
    html = '<p class="empty">Belum ada ulasan pada kategori ini.</p>';
  }
  wadah.innerHTML = html;
}

// Gambar ulang bagian ulasan dan rating setelah ada ulasan baru
function perbaruiUlasanHalaman(id) {
  const p = cariProduk(id);
  const wadah = ambil('#ulasan-isi');
  if (!p || !wadah) {
    return;
  }
  wadah.innerHTML = buatBagianUlasan(p);
  const info = ambil('#rating-info');
  if (info) {
    info.outerHTML = buatRatingInfo(p);
  }
  isiUlasan('');
}

// Artikel perawatan yang paling sesuai dengan sebuah produk
function artikelPerawatan(p) {
  const bahan = p.bahan.toLowerCase();
  if (p.sub === 'Sepatu' || p.sub === 'Tas') {
    return 'j6';
  }
  if (p.sub === 'Jam' || p.sub === 'Perhiasan') {
    return 'j7';
  }
  if (bahan.indexOf('satin') !== -1 || bahan.indexOf('voal') !== -1 || bahan.indexOf('rayon') !== -1) {
    return 'j5';
  }
  return 'j4';
}

// ===== Halaman detail produk =====

function halamanProduk(id) {
  const p = cariProduk(id);
  if (p === null) {
    return halamanTidakAda();
  }

  modeGrid = '';
  produkAktif = id;
  const daftarUkuran = ukuranUntuk(p);
  const berukuran = daftarUkuran.length > 0;

  const daftarWarna = warnaProduk(p);

  // --- Galeri foto (galeri lengkap hanya dimiliki produk w1) ---
  let gambarUtama = id;
  if (daftarWarna[0].gambar !== '') {
    gambarUtama = daftarWarna[0].gambar;
  }
  let thumbnail = '';
  if (id === 'w1') {
    gambarUtama = 'pdp-main';
    const foto = [
      { file: 'pdp-t1', teks: 'Detail tekstur' },
      { file: 'pdp-t2', teks: 'Tampak belakang' },
      { file: 'pdp-t3', teks: 'Detail potongan' }
    ];
    thumbnail = '<div class="thumbs">';
    for (let i = 0; i < foto.length; i++) {
      let kelas = '';
      if (i === 0) {
        kelas = 'on';
      }
      thumbnail += '<button data-thumb="' + foto[i].file + '" class="' + kelas + '">' +
        '<img src="img/' + foto[i].file + '.jpg" alt="' + foto[i].teks + '">' + foto[i].teks + '</button>';
    }
    thumbnail += '</div>';
  }

  // --- Label ---
  let labelProduk = '';
  if (p.label !== '') {
    labelProduk = NAMA_LABEL[p.label];
  }

  // --- Pilihan warna ---
  let pilihanWarna = '';
  for (let i = 0; i < daftarWarna.length; i++) {
    let kelas = 'sw';
    if (i === 0) {
      kelas = 'sw on';
    }
    pilihanWarna += '<button class="' + kelas + '" data-sw="' + daftarWarna[i].nama + '" data-gambar="' + daftarWarna[i].gambar +
      '" style="background:' + daftarWarna[i].hex + '" aria-label="' + daftarWarna[i].nama + '" title="' + daftarWarna[i].nama + '"></button>';
  }

  // --- Pilihan ukuran (pakaian dan sepatu) ---
  let pilihanUkuran = '';
  if (berukuran) {
    const awal = ukuranAwal(daftarUkuran);
    let tombolUkuran = '';
    for (let i = 0; i < daftarUkuran.length; i++) {
      let kelas = 'sz';
      if (daftarUkuran[i] === awal) {
        kelas = 'sz on';
      }
      tombolUkuran += '<button class="' + kelas + '" data-sz="' + daftarUkuran[i] + '">' + daftarUkuran[i] + '</button>';
    }
    pilihanUkuran = '<p class="lbl">Ukuran: <b id="szn">' + awal + '</b></p><div class="szs">' + tombolUkuran + '</div>' +
      '<p class="small">Warna &amp; ukuran hanya referensi gaya, bukan pemesanan di Stylora.</p>';
  }

  // --- Produk yang cocok dipadukan dan outfit yang memuat produk ini ---
  const produkPadu = padukanDengan(p);
  const outfitTerkait = outfitDenganProduk(id);
  let bagianOutfit = '';
  if (outfitTerkait.length > 0) {
    bagianOutfit = `
    <section class="band">
      <div class="wrap sp">
        <p class="eb">Lookbook</p>
        <div class="row"><h2>Dipakai dalam outfit ini</h2><a class="ul" href="#/lookbook">Semua lookbook <i class="ik ik-panah" aria-hidden="true"></i></a></div><br>
        <div class="g3">${buatDaftarOutfit(outfitTerkait)}</div>
      </div>
    </section>`;
  }

  let kelasFav = 'fv';
  if (apakahFavorit(id)) {
    kelasFav = 'fv on';
  }
  let kelasSimpan = 'btn line';
  if (adaDiKoleksiManapun(id)) {
    kelasSimpan = 'btn line on';
  }

  const html = `
    <div class="wrap">
      <nav class="crumb" aria-label="Jejak halaman"><a href="#/">Beranda</a> › <a href="#/${p.kategori}">${NAMA_KATEGORI[p.kategori]}</a> › ${p.sub} › ${p.nama}</nav>

      <div class="pdp">
        <div class="gal">
          <img id="main" src="img/${gambarUtama}.jpg" data-asal="img/${gambarUtama}.jpg" alt="${p.nama}" onerror="this.onerror=null;this.src='img/${id}.jpg'">
          ${thumbnail}
        </div>

        <div class="info">
          <p class="eb"><span><a href="#/brand/${slugBrand(p.brand)}">${p.brand}</a></span><span>${labelProduk}</span></p>
          <h1>${p.brand} - ${p.nama}</h1>
          ${buatRatingInfo(p)}
          <div class="price">${formatRupiah(p.harga)}</div>
          <p class="small">Harga referensi dari toko brand · Diperbarui 4 Nov 2026</p>
          <p class="small"><i class="ik ik-daun" aria-hidden="true"></i> ${p.bahan}</p>
          <hr>
          <p class="lbl">Warna: <b id="swn">${daftarWarna[0].nama}</b></p>
          <div class="sws">${pilihanWarna}</div>
          <p class="small" id="swcat" aria-live="polite"></p>
          ${pilihanUkuran}

          <p class="eb" style="margin-top:18px">Belanja di toko eksternal</p>
          <div class="buy">
            <button class="btn main" data-buy="${id}|Shopee">Beli di Shopee <i class="ik ik-panah" aria-hidden="true"></i></button>
            <button class="${kelasFav}" data-fav="${id}" aria-label="Simpan ke favorit">${IKON_HATI}</button>
            <div class="alt">
              <button class="btn" data-buy="${id}|Tokopedia">Tokopedia <i class="ik ik-panah" aria-hidden="true"></i></button>
              <button class="btn" data-buy="${id}|WhatsApp">WhatsApp (WA) <i class="ik ik-panah" aria-hidden="true"></i></button>
            </div>
            <div class="alt kolrow">
              <button class="${kelasSimpan}" data-kol-add="${id}">Simpan ke koleksi</button>
            </div>
          </div>
          <p class="small">Kamu akan diarahkan ke toko eksternal. Harga, stok, dan transaksi mengikuti ketentuan toko. Stylora tidak memproses pembayaran.</p>
        </div>
      </div>

      <div class="details">
        <div>
          <h3>Detail &amp; Bahan</h3>
          <p class="mut">${p.nama} dari <a class="ul" href="#/brand/${slugBrand(p.brand)}">${p.brand}</a>, dirancang untuk dipakai berulang dalam berbagai suasana.</p>
          <ul><li>${p.bahan}</li><li>Palet warna alami, mudah dipadupadankan</li><li>Dibuat oleh brand lokal Indonesia</li></ul>
        </div>
        <div><h3>Panduan Ukuran (Size Chart)</h3>${buatPanduanUkuran(p)}</div>
        <div>
          <h3>Cara Perawatan</h3>
          ${buatDaftarPerawatan(p)}
          <p class="small" style="margin-top:8px"><a class="ul" href="#/inspirasi/${artikelPerawatan(p)}">Baca artikel perawatan <i class="ik ik-panah" aria-hidden="true"></i></a></p>
        </div>
      </div>
    </div>

    <section class="wrap sp">
      <p class="eb">Inspirasi padu padan</p>
      <div class="row"><h2>Cocok Dipadukan Dengan</h2><a class="ul" href="#/lookbook">Lihat lookbook <i class="ik ik-panah-kanan" aria-hidden="true"></i></a></div><br>
      <div class="g4">${buatDaftarKartu(produkPadu)}</div>
    </section>
    ${bagianOutfit}

    <section class="wrap sp" style="border-top:1px solid var(--line)">
      <p class="eb">Cerita komunitas</p>
      <h2>Ulasan Pengguna</h2>
      <p class="small">Ulasan bawaan pada website ini adalah data contoh untuk keperluan tugas.</p>
      <div id="ulasan-isi">${buatBagianUlasan(p)}</div>
    </section>`;

  return { judul: p.nama, html: html, setelah: function () { isiUlasan(''); } };
}

// ===== Inspirasi Gaya (daftar dan artikel) =====

function halamanInspirasi() {
  modeGrid = 'inspirasi';
  kosongkanFilter();
  const html = `
    <section class="wrap pagehead">
      <p class="eb">Jurnal gaya</p>
      <h1>Cara baru memakai favoritmu</h1>
      <p>Ide padu padan, cerita, dan panduan perawatan untuk menemukan gaya yang terasa paling kamu.</p>
    </section>
    <section class="wrap sp">
      <div class="tools">${buatTabUmum(JENIS_ARTIKEL, 'semua')}</div>
      <div class="g3" id="agrid"></div>
    </section>`;
  return { judul: 'Inspirasi Gaya', html: html, setelah: perbaruiArtikel };
}

function halamanArtikel(id) {
  const artikel = cariArtikel(id);
  if (artikel === null) {
    return halamanTidakAda();
  }

  modeGrid = '';
  let isi = '';
  for (let i = 0; i < artikel.isi.length; i++) {
    isi += '<h3>' + artikel.isi[i].judul + '</h3><p>' + artikel.isi[i].teks + '</p>';
  }
  if (artikel.kutipan !== '') {
    isi += '<blockquote>“' + artikel.kutipan + '”</blockquote>';
  }

  let kelasSimpan = 'btn line';
  if (adaDiKoleksiManapun(artikel.id)) {
    kelasSimpan = 'btn line on';
  }

  const html = `
    <div class="wrap bare">
      <article class="article">
        <nav class="crumb" aria-label="Jejak halaman"><a href="#/inspirasi">Inspirasi Gaya</a> › ${artikel.judul}</nav>
        <p class="eb">${artikel.topik}</p>
        <h1>${artikel.judul}</h1>
        <p class="mut" style="margin-top:12px">${artikel.deskripsi}</p>
        <p style="margin-top:14px"><button class="${kelasSimpan}" data-kol-add="${artikel.id}">Simpan ke koleksi</button></p>
        <img src="img/${artikel.gambar}.jpg" alt="${artikel.judul}">
        <div class="txt">${isi}</div>
      </article>
    </div>
    <section class="band">
      <div class="wrap sp">
        <h2>Produk dalam cerita ini</h2><br>
        <div class="g4">${buatDaftarKartu(produkDariId(artikel.produk))}</div>
      </div>
    </section>`;

  return { judul: artikel.judul, html: html, setelah: null };
}

// ===== Favorit =====

function halamanFavorit() {
  modeGrid = 'favorit';
  const jumlah = ambilFavorit().length;

  let keterangan = 'Belum ada produk yang disimpan.';
  let tombolHapus = '';
  if (jumlah > 0) {
    keterangan = jumlah + ' produk disimpan di perangkat ini.';
    tombolHapus = '<button class="ul" data-clear>Hapus semua</button>';
  }

  const html = `
    <section class="wrap pagehead">
      <div class="row">
        <div>
          <p class="eb">Favorit</p>
          <h1>Favoritmu, tersimpan.</h1>
          <p>${keterangan}</p>
          <p class="small" style="margin-top:6px">Ingin mengelompokkan produk, outfit, dan artikel? <a class="ul" href="#/koleksi">Buat koleksi <i class="ik ik-panah" aria-hidden="true"></i></a></p>
        </div>
        ${tombolHapus}
      </div>
    </section>
    <section class="wrap sp"><div class="g4" id="grid"></div></section>`;
  return { judul: 'Favorit', html: html, setelah: perbaruiGrid };
}

// ===== Koleksi pribadi =====

function halamanKoleksi() {
  modeGrid = '';
  const daftar = ambilKoleksi();
  const favorit = ambilFavorit();

  // kartu Favorit (bawaan, tidak bisa dihapus)
  let fotoFav = '';
  for (let i = 0; i < favorit.length && i < 4; i++) {
    fotoFav += '<img src="img/' + favorit[i] + '.jpg" alt="" loading="lazy">';
  }
  if (fotoFav === '') {
    fotoFav = '<span class="kc-kosong">Belum ada isi</span>';
  }
  let html = `
    <article class="kc">
      <a class="kc-link" href="#/favorit">
        <div class="kc-th">${fotoFav}</div>
        <h3>Favorit</h3>
        <p class="small">${favorit.length} produk · koleksi bawaan</p>
      </a>
    </article>`;
  for (let i = 0; i < daftar.length; i++) {
    html += buatKartuKoleksi(daftar[i]);
  }

  let pesanKosong = '';
  if (daftar.length === 0) {
    pesanKosong = '<p class="mut" style="margin-top:8px">Belum ada koleksi buatanmu. Beri nama koleksi pertamamu, misalnya “Outfit Kuliah”.</p>';
  }

  const hasil = `
    <section class="wrap pagehead">
      <p class="eb">Koleksi pribadi</p>
      <h1>Koleksimu, tersusun rapi.</h1>
      <p>Kelompokkan produk, outfit, dan artikel yang kamu suka sesuai caramu. Koleksi tersimpan di perangkat ini.</p>
      <form class="kform kform-lebar" data-form="buat-koleksi">
        <label for="kn">Nama koleksi baru</label>
        <div class="nl-row"><input id="kn" name="nama" maxlength="40" placeholder="Contoh: Outfit Kuliah" autocomplete="off"><button class="btn" type="submit">Buat koleksi</button></div>
        ${pesanKosong}
      </form>
    </section>
    <section class="wrap sp"><div class="g3">${html}</div></section>`;

  return { judul: 'Koleksiku', html: hasil, setelah: null };
}

// Satu koleksi: produk, outfit, dan artikel di dalamnya
function halamanDetailKoleksi(id) {
  const k = cariKoleksi(id);
  if (k === null) {
    return halamanTidakAda();
  }
  modeGrid = '';

  let produk = '';
  let outfit = '';
  let artikel = '';
  for (let i = 0; i < k.item.length; i++) {
    const idItem = k.item[i];
    const jenis = jenisItem(idItem);
    const tombolKeluar = '<button class="rm" data-kol-rm="' + k.id + '|' + idItem + '">Keluarkan dari koleksi</button>';
    if (jenis === 'produk') {
      produk += '<div class="kw">' + buatKartu(cariProduk(idItem)) + tombolKeluar + '</div>';
    } else if (jenis === 'outfit') {
      outfit += '<div class="kw">' + buatKartuOutfit(cariOutfit(idItem)) + tombolKeluar + '</div>';
    } else if (jenis === 'artikel') {
      artikel += '<div class="kw">' + buatKartuArtikel(cariArtikel(idItem)) + tombolKeluar + '</div>';
    }
  }

  let isi = '';
  if (produk !== '') {
    isi += '<section class="wrap sp"><h2>Produk</h2><br><div class="g4">' + produk + '</div></section>';
  }
  if (outfit !== '') {
    isi += '<section class="band"><div class="wrap sp"><h2>Outfit</h2><br><div class="g3">' + outfit + '</div></div></section>';
  }
  if (artikel !== '') {
    isi += '<section class="wrap sp"><h2>Artikel</h2><br><div class="g3">' + artikel + '</div></section>';
  }
  if (isi === '') {
    isi = '<section class="wrap sp"><p class="empty">Koleksi ini masih kosong. Tekan ikon penanda pada produk, outfit, atau artikel untuk menambahkannya ke sini.</p></section>';
  }

  const html = `
    <div class="wrap">
      <nav class="crumb" aria-label="Jejak halaman"><a href="#/">Beranda</a> › <a href="#/koleksi">Koleksiku</a> › ${bersihkanTeks(k.nama)}</nav>
    </div>
    <section class="wrap pagehead" style="padding-top:12px">
      <div class="row">
        <div>
          <p class="eb">Koleksi pribadi</p>
          <h1>${bersihkanTeks(k.nama)}</h1>
          <p>${k.item.length} item di koleksi ini.</p>
        </div>
        <div class="kc-act">
          <button class="ul" data-kol-rename="${k.id}">Ubah nama</button>
          <button class="ul" data-kol-del="${k.id}">Hapus koleksi</button>
        </div>
      </div>
    </section>
    ${isi}`;

  return { judul: k.nama, html: html, setelah: null };
}

function halamanTentang() {
  modeGrid = '';
  const html = `
    <div class="wrap">
      <section class="pagehead" style="text-align:center"><h1>Tentang Kami</h1></section>

      <section class="about">
        <div class="split">
          <img src="img/about1.jpg" alt="Pasangan berjalan sore hari" style="max-width:360px">
          <div>
            <h2>Cerita Stylora</h2>
            <p>Stylora adalah direktori dan agregator inspirasi fashion lokal. Kami menjembatani kebingungan memilih gaya dengan kurasi produk, ide padu padan, dan ulasan komunitas, lalu mengarahkanmu ke toko resmi untuk membeli.</p>
            <div class="tags"><span>Kurasi lokal</span><span>Ulasan komunitas</span><span>Transparan</span></div>
          </div>
        </div>
      </section>

      <section class="about">
        <div class="split">
          <img src="img/about2.jpg" alt="Penata busana merapikan koleksi" style="max-width:360px">
          <div>
            <h2>Nilai &amp; komitmen</h2>
            <p>Kami berkomitmen menampilkan informasi yang jujur: bahan, ukuran, dan harga referensi ditampilkan apa adanya. Stylora tidak memproses pembayaran; setiap transaksi mengikuti ketentuan toko pilihanmu.</p>
            <a class="btn line" href="#/wanita">Mulai jelajahi <i class="ik ik-panah" aria-hidden="true"></i></a>
          </div>
        </div>
      </section>
    </div>`;
  return { judul: 'Tentang Kami', html: html, setelah: null };
}


// ===== 6. ROUTER (pindah halaman tanpa memuat ulang) =====
// Alamat berbentuk hash, contoh: #/produk/w1 -> bagian[1] = 'produk', bagian[2] = 'w1'

function tampilkanHalaman() {
  const alamat = location.hash.slice(1) || '/';
  const bagian = alamat.split('/');
  const menu = bagian[1];
  const parameter = bagian[2];

  modeGrid = '';
  let halaman;

  if (menu === '') {
    halaman = halamanBeranda();
  } else if (menu === 'koleksi-terbaru') {
    halaman = halamanTerbaru();
  } else if (menu === 'wanita' || menu === 'pria' || menu === 'aksesori') {
    halaman = halamanKategori(menu);
  } else if (menu === 'produk' && parameter) {
    halaman = halamanProduk(parameter);
  } else if (menu === 'brand' && parameter) {
    halaman = halamanDetailBrand(parameter);
  } else if (menu === 'brand') {
    halaman = halamanBrand();
  } else if (menu === 'lookbook') {
    halaman = halamanLookbook(parameter);
  } else if (menu === 'outfit' && parameter) {
    halaman = halamanOutfit(parameter);
  } else if (menu === 'inspirasi' && parameter) {
    halaman = halamanArtikel(parameter);
  } else if (menu === 'inspirasi') {
    halaman = halamanInspirasi();
  } else if (menu === 'tentang') {
    halaman = halamanTentang();
  } else if (menu === 'favorit') {
    halaman = halamanFavorit();
  } else if (menu === 'koleksi' && parameter) {
    halaman = halamanDetailKoleksi(parameter);
  } else if (menu === 'koleksi') {
    halaman = halamanKoleksi();
  } else {
    halaman = halamanTidakAda();
  }

  ambil('#app').innerHTML = halaman.html;
  document.title = halaman.judul + ' — Stylora';
  if (halaman.setelah) {
    halaman.setelah();
  }
  aktifkanEfekMuncul();
  perbaruiKoleksi();

  // Tandai menu yang aktif. Halaman outfit termasuk menu Lookbook.
  let menuAktif = menu;
  if (menu === 'outfit') {
    menuAktif = 'lookbook';
  }
  const linkMenu = ambilSemua('#menu a');
  for (let i = 0; i < linkMenu.length; i++) {
    if (linkMenu[i].dataset.r === menuAktif) {
      linkMenu[i].setAttribute('aria-current', 'page');
    } else {
      linkMenu[i].removeAttribute('aria-current');
    }
  }

  // Rapikan: tutup menu HP, kotak pencarian, dan modal; kembali ke atas halaman
  ambil('#menu').classList.remove('open');
  ambil('#search').hidden = true;
  ambil('#q').value = '';
  ambil('#sres').innerHTML = '';
  tutupModal();
  window.scrollTo({ top: 0, behavior: 'instant' });
}


// ===== 7. EVENT =====

// Dari sekelompok tombol, hanya satu yang berkelas "on"
function aktifkanSatu(daftarTombol, tombolAktif) {
  for (let i = 0; i < daftarTombol.length; i++) {
    daftarTombol[i].classList.toggle('on', daftarTombol[i] === tombolAktif);
  }
}

// Satu pendengar klik untuk seluruh halaman (event delegation).
// Tombol dikenali dari atribut data-... miliknya.
document.addEventListener('click', function (e) {
  const target = e.target;
  let el;

  // Favorit (ikon hati)
  el = target.closest('[data-fav]');
  if (el) {
    ubahFavorit(el.dataset.fav);
    return;
  }

  // Simpan ke koleksi (ikon penanda atau tombol)
  el = target.closest('[data-kol-add]');
  if (el) {
    bukaModalKoleksi(el.dataset.kolAdd);
    return;
  }

  // Pilih atau lepas koleksi pada modal
  el = target.closest('[data-kol-toggle]');
  if (el) {
    const bagian = el.dataset.kolToggle.split('|');
    const k = cariKoleksi(bagian[0]);
    if (k && jenisItem(bagian[1]) !== '') {
      const sekarangAda = ubahItemKoleksi(bagian[0], bagian[1]);
      if (sekarangAda) {
        tampilToast('Ditambahkan ke “' + k.nama + '”');
      } else {
        tampilToast('Dikeluarkan dari “' + k.nama + '”');
      }
      perbaruiKoleksi();
      // di halaman koleksi, isi halaman harus digambar ulang setelah modal ditutup
      perluGambarUlang = (location.hash.indexOf('#/koleksi') === 0);
      bukaModalKoleksi(bagian[1]);
    }
    return;
  }

  el = target.closest('[data-kol-rename]');
  if (el) {
    bukaModalNama(el.dataset.kolRename);
    return;
  }

  el = target.closest('[data-kol-del]');
  if (el) {
    bukaModalHapus(el.dataset.kolDel);
    return;
  }

  el = target.closest('[data-kol-del-ok]');
  if (el) {
    hapusKoleksi(el.dataset.kolDelOk);
    tampilToast('Koleksi dihapus');
    perluGambarUlang = false;
    ambil('#modal').hidden = true;
    if (location.hash.indexOf('#/koleksi/') === 0) {
      location.hash = '#/koleksi';
    } else {
      tampilkanHalaman();
    }
    return;
  }

  // Keluarkan satu item dari koleksi (di halaman detail koleksi)
  el = target.closest('[data-kol-rm]');
  if (el) {
    const bagian = el.dataset.kolRm.split('|');
    if (itemAdaDiKoleksi(bagian[0], bagian[1])) {
      ubahItemKoleksi(bagian[0], bagian[1]);
      tampilToast('Dikeluarkan dari koleksi');
    }
    tampilkanHalaman();
    return;
  }

  // Tulis ulasan
  el = target.closest('[data-ulasan-baru]');
  if (el) {
    bukaModalUlasan(el.dataset.ulasanBaru);
    return;
  }

  // Pilih bintang pada formulir ulasan
  el = target.closest('[data-star]');
  if (el) {
    const nilai = parseInt(el.dataset.star, 10);
    ambil('#ubt').value = nilai;
    ambil('#usn').textContent = nilai + ' dari 5';
    const bintang = ambilSemua('.st');
    for (let i = 0; i < bintang.length; i++) {
      bintang[i].classList.toggle('on', parseInt(bintang[i].dataset.star, 10) <= nilai);
    }
    return;
  }

  // Tombol "Beli di ..." : nilai berbentuk "id|Toko", contoh "w1|Shopee"
  el = target.closest('[data-buy]');
  if (el) {
    const potongan = el.dataset.buy.split('|');
    bukaModalBeli(potongan[0], potongan[1]);
    return;
  }

  // Tutup modal: klik latar gelap, tombol × atau Batal
  if (target === ambil('#modal') || target.closest('[data-close]')) {
    tutupModal();
    return;
  }

  // Tab filter (produk, acara lookbook, jenis artikel)
  el = target.closest('[data-tab]');
  if (el) {
    filter.tab = el.dataset.tab;
    aktifkanSatu(el.parentNode.querySelectorAll('.tab'), el);
    segarkan();
    return;
  }

  // Tab ulasan
  el = target.closest('[data-rv]');
  if (el) {
    aktifkanSatu(el.parentNode.querySelectorAll('.tab'), el);
    isiUlasan(el.dataset.rv);
    return;
  }

  // Pilihan warna
  el = target.closest('[data-sw]');
  if (el) {
    aktifkanSatu(ambilSemua('[data-sw]'), el);
    ambil('#swn').textContent = el.dataset.sw;

    const catatan = ambil('#swcat');
    if (el.dataset.gambar !== '') {
      // Warna ini punya foto sendiri: ganti foto utama
      catatan.textContent = '';
      gantiFotoUtama('img/' + el.dataset.gambar + '.jpg', function () {
        // File fotonya belum ada: kembali ke foto awal dan beri keterangan
        if (!el.classList.contains('on')) {
          return;
        }
        gantiFotoUtama(ambil('#main').dataset.asal);
        catatan.textContent = 'Foto warna ' + el.dataset.sw + ' belum tersedia. Warna ini bisa dilihat langsung di toko.';
      });
    } else if (el === ambilSemua('[data-sw]')[0]) {
      // Warna pertama = warna pada foto awal: kembali ke foto awal tanpa keterangan
      gantiFotoUtama(ambil('#main').dataset.asal);
      catatan.textContent = '';
    } else {
      // Tidak ada foto untuk warna ini: kembali ke foto awal dan beri keterangan
      gantiFotoUtama(ambil('#main').dataset.asal);
      catatan.textContent = 'Foto menampilkan satu warna saja. Warna ' + el.dataset.sw + ' bisa dilihat langsung di toko.';
    }
    aktifkanSatu(ambilSemua('[data-thumb]'), null);
    return;
  }

  // Pilihan ukuran: baris yang sesuai pada tabel panduan ikut disorot
  el = target.closest('[data-sz]');
  if (el) {
    aktifkanSatu(ambilSemua('[data-sz]'), el);
    ambil('#szn').textContent = el.dataset.sz;
    const baris = ambilSemua('tr[data-uk]');
    for (let i = 0; i < baris.length; i++) {
      baris[i].classList.toggle('on', baris[i].dataset.uk === el.dataset.sz);
    }
    return;
  }

  // Ganti foto utama dengan efek pudar
  el = target.closest('[data-thumb]');
  if (el) {
    gantiFotoUtama('img/' + el.dataset.thumb + '.jpg');
    aktifkanSatu(ambilSemua('[data-thumb]'), el);
    return;
  }

  // Gulir halus ke grid produk
  el = target.closest('[data-scroll]');
  if (el) {
    ambil('#grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  // Hapus semua favorit
  el = target.closest('[data-clear]');
  if (el) {
    simpanFavorit([]);
    perbaruiFavorit();
    tampilkanHalaman();
    return;
  }

  // Tombol Cari
  if (target.closest('#sbtn')) {
    const kotak = ambil('#search');
    kotak.hidden = !kotak.hidden;
    if (!kotak.hidden) {
      ambil('#q').focus();
    }
    return;
  }

  // Menu hamburger (HP)
  if (target.closest('#burger')) {
    ambil('#menu').classList.toggle('open');
    return;
  }
});

// Dropdown filter dan pengurutan
document.addEventListener('change', function (e) {
  const id = e.target.id;
  if (id === 'sub') {
    filter.sub = e.target.value;
  } else if (id === 'sort') {
    filter.urut = e.target.value;
  } else if (id === 'budget') {
    filter.budget = e.target.value;
  } else if (id === 'untuk') {
    filter.untuk = e.target.value;
  } else {
    return;
  }
  segarkan();
});

// Tombol Escape menutup modal dan kotak pencarian
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    tutupModal();
    ambil('#search').hidden = true;
  }
});

// Pencarian: produk, brand, dan outfit
ambil('#q').addEventListener('input', function (e) {
  const kata = e.target.value.trim().toLowerCase();
  const hasil = ambil('#sres');

  if (kata === '') {
    hasil.innerHTML = '';
    return;
  }

  let html = '';
  let jumlah = 0;

  // Produk (maksimal 6)
  for (let i = 0; i < PRODUK.length && jumlah < 6; i++) {
    const p = PRODUK[i];
    const teks = (p.nama + ' ' + p.brand + ' ' + p.sub + ' ' + NAMA_KATEGORI[p.kategori]).toLowerCase();
    if (teks.indexOf(kata) !== -1) {
      html += `
        <a href="#/produk/${p.id}">
          <img src="img/${p.id}.jpg" alt="">
          <div><b>${p.nama}</b><small>${NAMA_KATEGORI[p.kategori]} · ${formatRupiah(p.harga)}</small></div>
        </a>`;
      jumlah++;
    }
  }

  // Brand (maksimal 2)
  let jumlahBrand = 0;
  for (let i = 0; i < BRAND.length && jumlahBrand < 2; i++) {
    const b = BRAND[i];
    if (b.nama.toLowerCase().indexOf(kata) !== -1) {
      const produk = produkBrand(b.nama);
      html += `
        <a href="#/brand/${b.id}">
          <img src="img/${produk[0].id}.jpg" alt="">
          <div><b>Brand ${b.nama}</b><small>${produk.length} produk · ${kisaranHarga(produk)}</small></div>
        </a>`;
      jumlahBrand++;
      jumlah++;
    }
  }

  // Outfit (maksimal 3), dicari dari judul dan nama acara
  let jumlahOutfit = 0;
  for (let i = 0; i < OUTFIT.length && jumlahOutfit < 3; i++) {
    const o = OUTFIT[i];
    const teks = (o.judul + ' ' + cariAcara(o.acara).nama).toLowerCase();
    if (teks.indexOf(kata) !== -1) {
      html += `
        <a href="#/outfit/${o.id}">
          <img src="img/${o.id}.jpg" alt="">
          <div><b>${o.judul}</b><small>Lookbook ${cariAcara(o.acara).nama} · ${o.item.length} item</small></div>
        </a>`;
      jumlahOutfit++;
      jumlah++;
    }
  }

  if (jumlah === 0) {
    html = '<p class="mut" style="padding:12px 0">Tidak ada hasil untuk “' + bersihkanTeks(kata) + '”.</p>';
  }
  hasil.innerHTML = html;
});

// Newsletter
ambil('#nl').addEventListener('submit', function (e) {
  e.preventDefault();
  const email = ambil('#em').value.trim();

  if (!emailValid(email)) {
    ambil('#nlmsg').textContent = 'Masukkan alamat email yang valid.';
    return;
  }

  try {
    localStorage.setItem('stylora:news', email);
  } catch (error) {
    // localStorage tidak tersedia: abaikan
  }
  ambil('#nlmsg').textContent = 'Terima kasih, kamu sudah terdaftar.';
  ambil('#em').value = '';
});

// Formulir buatan JavaScript (koleksi dan ulasan), dikenali dari atribut data-form
document.addEventListener('submit', function (e) {
  const form = e.target;
  const jenis = form.dataset ? form.dataset.form : undefined;
  if (!jenis) {
    return;
  }
  e.preventDefault();

  if (jenis === 'buat-koleksi') {
    const baru = buatKoleksiBaru(form.elements['nama'].value);
    if (baru === null) {
      tampilToast('Tulis nama koleksi terlebih dahulu');
      return;
    }
    tampilToast('Koleksi “' + baru.nama + '” dibuat');
    tampilkanHalaman();
  } else if (jenis === 'koleksi-cepat') {
    const baru = buatKoleksiBaru(form.elements['nama'].value);
    if (baru === null) {
      tampilToast('Tulis nama koleksi terlebih dahulu');
      return;
    }
    ubahItemKoleksi(baru.id, form.dataset.item);
    tampilToast('Ditambahkan ke “' + baru.nama + '”');
    perbaruiKoleksi();
    perluGambarUlang = (location.hash.indexOf('#/koleksi') === 0);
    bukaModalKoleksi(form.dataset.item);
  } else if (jenis === 'ubah-nama') {
    if (!ubahNamaKoleksi(form.dataset.koleksi, form.elements['nama'].value)) {
      tampilToast('Nama koleksi tidak boleh kosong');
      return;
    }
    perluGambarUlang = false;
    ambil('#modal').hidden = true;
    tampilToast('Nama koleksi diperbarui');
    tampilkanHalaman();
  } else if (jenis === 'ulasan') {
    const id = form.dataset.id;
    const pesan = ambil('#uerr');
    const bintang = parseInt(form.elements['bintang'].value, 10);
    const teks = form.elements['teks'].value.replace(/\s+/g, ' ').trim();
    let nama = form.elements['nama'].value.replace(/\s+/g, ' ').trim().slice(0, 24);
    if (nama === '') {
      nama = 'Pengunjung';
    }

    if (!(bintang >= 1 && bintang <= 5)) {
      pesan.textContent = 'Pilih rating bintang terlebih dahulu.';
      return;
    }
    if (teks.length < 10) {
      pesan.textContent = 'Tulis ulasan minimal 10 karakter.';
      return;
    }

    let sesuai = null;
    const pilihanUkuran = form.elements['ukuran'];
    if (pilihanUkuran) {
      if (pilihanUkuran.value === 'ya') {
        sesuai = true;
      } else if (pilihanUkuran.value === 'tidak') {
        sesuai = false;
      }
    }

    const semua = ambilUlasanPengguna();
    if (!Array.isArray(semua[id])) {
      semua[id] = [];
    }
    semua[id].unshift({ nama: nama, bintang: bintang, tanggal: tanggalHariIni(), sesuaiUkuran: sesuai, teks: teks.slice(0, 400) });
    simpanUlasanPengguna(semua);

    ambil('#modal').hidden = true;
    tampilToast('Terima kasih, ulasanmu sudah tersimpan');
    perbaruiUlasanHalaman(id);
  }
});


// ===== 8. JALANKAN APLIKASI =====

window.addEventListener('hashchange', tampilkanHalaman);
perbaruiFavorit();
tampilkanHalaman();
