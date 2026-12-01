# Panduan Foto per Warna (halaman produk)

> **Update:** foto untuk semua pilihan warna sudah dibuat dan tersimpan di `img/` (nama `kodeProduk-namawarna.jpg`, mis. `w1-zaitun.jpg`). Foto ini dihasilkan dengan mewarnai ulang foto produk utama (simulasi warna), jadi detailnya bisa sedikit berbeda dari produk asli. Bila punya foto asli per warna, cukup timpa file dengan nama yang sama.

Tujuan: saat pengunjung mengklik bulatan warna di halaman produk, **foto utama berganti** sesuai warna itu.
Kodenya sudah siap. Yang dibutuhkan hanya **foto produk yang sama dalam warna lain**.

## 1. Cara kerja singkat
1. Simpan foto warna di folder `img/` dengan nama `kodeProduk-namawarna.jpg` (contoh: `w1-sage.jpg`).
2. Salin entri produknya dari `template-warna-produk.js` ke `WARNA_PRODUK` di `data.js`, lalu sesuaikan nama dan hex warnanya.
3. Buka halaman produk (`index.html#/produk/w1`) dan klik warnanya. Tidak ada kode lain yang perlu diubah.

Warna yang fotonya belum ada tetap aman: foto tidak berganti dan muncul keterangan "Foto warna ... belum tersedia".
Jadi boleh mengisi sebagian dulu dan melengkapi bertahap.

## 2. Spesifikasi foto
- Foto harus **produk yang sama** dengan foto utamanya, hanya beda warna (sudut, latar, dan posisi sebaiknya serupa).
- Format JPG, **lebar minimal 900 px** (idealnya 1200 px), ukuran file sebaiknya di bawah 250 KB.
- Foto tampil di kotak persegi (rasio 1:1, tepi dipotong otomatis), jadi taruh produk di tengah dengan ruang kosong di sekelilingnya.
- Nama file huruf kecil, tanpa spasi (pakai tanda hubung): `w1-sage.jpg`, `m1-hitam.jpg`.
- **Catatan kualitas:** foto utama saat ini (`w1.jpg` dst.) hanya sekitar 306x352 px karena dipotong dari mockup, sehingga tampak agak buram di halaman produk. Sebaiknya foto utama juga diganti ke versi lebih besar (900 px ke atas) dengan nama file yang sama.

## 3. Dari mana mengambil foto (tanpa AI)
- **Foto dari toko atau brand asli** (halaman produk di Shopee, Tokopedia, atau Instagram brand). Ini paling sesuai karena produk dan warnanya benar-benar ada. Minta izin ke brand atau cantumkan sumbernya.
- **Foto sendiri** (memotret produk atau pakaian yang ada).
- **Stok foto gratis berlisensi:** Unsplash, Pexels, Pixabay. Cek lisensi tiap foto. Kekurangannya: biasanya bukan produk yang persis sama.
- **Pinterest:** boleh dipakai untuk mencari inspirasi, tetapi gambarnya milik pembuat aslinya. Telusuri ke sumber aslinya (toko, fotografer, atau situs asal pin), lalu minta izin atau cek lisensinya sebelum dipakai. Jangan langsung mengunduh dari pin.
- Untuk tugas kuliah, sebaiknya tambahkan daftar sumber/kredit foto di halaman Tentang Kami atau di README.

## 4. Daftar file yang dibutuhkan
Warna di bawah sudah disesuaikan per produk (earth tone). Warna pertama = warna foto utama yang sudah ada.

| Kode | Produk | Foto utama (sudah ada) | Foto warna lain yang perlu disiapkan |
|---|---|---|---|
| w1 | Kemeja Linen Relaxed | `pdp-main.jpg` (Krem Linen) | `w1-zaitun.jpg` (Zaitun), `w1-terakota.jpg` (Terakota) |
| w2 | Kemeja Pita Putih | `w2.jpg` (Gading) | `w2-krem-pasir.jpg` (Krem Pasir), `w2-terakota.jpg` (Terakota), `w2-zaitun-gelap.jpg` (Zaitun Gelap) |
| w3 | Celana Wide Leg | `w3.jpg` (Khaki Pasir) | `w3-zaitun.jpg` (Zaitun) |
| w4 | Kemeja Garis Halus | `w4.jpg` (Krem Garis) | `w4-abu-slate.jpg` (Abu Slate), `w4-zaitun.jpg` (Zaitun) |
| w5 | Jas Jaket Panjang | `w5.jpg` (Taupe) | `w5-cokelat-kopi.jpg` (Cokelat Kopi), `w5-zaitun-gelap.jpg` (Zaitun Gelap), `w5-arang.jpg` (Arang) |
| w6 | Rok Midi Satin | `w6.jpg` (Champagne) | `w6-cokelat-mocha.jpg` (Cokelat Mocha) |
| w7 | Hijab Voal Polos | `w7.jpg` (Nude Pasir) | `w7-terakota.jpg` (Terakota), `w7-zaitun.jpg` (Zaitun) |
| w8 | Set Kemeja & Rok | `w8.jpg` (Sage) | `w8-krem.jpg` (Krem), `w8-terakota.jpg` (Terakota), `w8-zaitun-gelap.jpg` (Zaitun Gelap) |
| p1 | Celana Pleats Wide Leg | `p1.jpg` (Khaki) | `p1-zaitun.jpg` (Zaitun), `p1-cokelat-mocha.jpg` (Cokelat Mocha) |
| p2 | Rok Linen A-Line | `p2.jpg` (Krem Linen) | `p2-terakota.jpg` (Terakota), `p2-zaitun.jpg` (Zaitun), `p2-abu-slate.jpg` (Abu Slate) |
| m1 | Kaos Katun Everyday | `m1.jpg` (Zaitun) | `m1-krem.jpg` (Krem), `m1-terakota.jpg` (Terakota) |
| m2 | Setelan Kemeja & Celana | `m2.jpg` (Cokelat Tua) | `m2-zaitun-gelap.jpg` (Zaitun Gelap), `m2-terakota.jpg` (Terakota), `m2-arang.jpg` (Arang) |
| m3 | Celana Pleats Krem | `m3.jpg` (Krem) | `m3-khaki-pasir.jpg` (Khaki Pasir) |
| m4 | Celana Hitam Slim | `m4.jpg` (Arang) | `m4-zaitun-gelap.jpg` (Zaitun Gelap), `m4-cokelat-tua.jpg` (Cokelat Tua) |
| m5 | Kemeja Resort Cokelat | `m5.jpg` (Cokelat Tua) | `m5-terakota.jpg` (Terakota), `m5-zaitun.jpg` (Zaitun), `m5-krem.jpg` (Krem) |
| m6 | Kemeja Tekstur Hitam | `m6.jpg` (Arang) | `m6-zaitun-gelap.jpg` (Zaitun Gelap) |
| m7 | Hoodie Black | `m7.jpg` (Arang) | `m7-zaitun-gelap.jpg` (Zaitun Gelap), `m7-cokelat-tua.jpg` (Cokelat Tua) |
| m8 | Jaket Kemeja Suede | `m8.jpg` (Cokelat Suede) | `m8-karamel.jpg` (Karamel), `m8-zaitun.jpg` (Zaitun), `m8-arang.jpg` (Arang) |
| a1 | Tas Tote Kanvas | `a1.jpg` (Krem & Karamel) | `a1-zaitun.jpg` (Zaitun), `a1-arang.jpg` (Arang) |
| a2 | Sepatu Derby Kulit | `a2.jpg` (Cokelat Tua) | `a2-cognac.jpg` (Cognac), `a2-tan.jpg` (Tan), `a2-arang.jpg` (Arang) |
| a3 | Jam Tangan Klasik | `a3.jpg` (Steel Arang) | `a3-perunggu.jpg` (Perunggu) |
| a4 | Tas Bahu Satin | `a4.jpg` (Krem) | `a4-terakota.jpg` (Terakota), `a4-zaitun.jpg` (Zaitun) |
| a5 | Sneakers Hitam Putih | `a5.jpg` (Hitam-Putih) | `a5-krem-terakota.jpg` (Krem-Terakota), `a5-zaitun-krem.jpg` (Zaitun-Krem), `a5-abu-slate-krem.jpg` (Abu Slate-Krem) |
| a6 | Kalung Bunga Rose Gold | `a6.jpg` (Rose Gold) | `a6-emas.jpg` (Emas) |
| a7 | Cincin Kepang Rose Gold | `a7.jpg` (Rose Gold) | `a7-emas.jpg` (Emas), `a7-perak-doff.jpg` (Perak Doff) |
| a8 | Flat Shoes Putih | `a8.jpg` (Gading) | `a8-krem-pasir.jpg` (Krem Pasir), `a8-terakota.jpg` (Terakota), `a8-arang.jpg` (Arang) |
| a9 | Kalung Daun Perak | `a9.jpg` (Perak) | `a9-emas-champagne.jpg` (Emas Champagne) |
| p3 | Tas Bahu Rotan Mini | `p3.jpg` (Rotan Natural) | `p3-rotan-gelap.jpg` (Rotan Gelap) |
| p4 | Sandal Kulit Everyday | `p4.jpg` (Cokelat Tua) | `p4-tan.jpg` (Tan), `p4-arang.jpg` (Arang) |

Total: **60 foto warna** untuk 29 produk. Tidak harus semua: mulai dari produk yang paling sering tampil (w1, m1, w3, a1).
