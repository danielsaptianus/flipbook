/**
 * ============================================================
 * SISTEM TATA LETAK KOORDINAT CANVA (CANVA POSITIONING SYSTEM)
 * ============================================================
 * Anda bisa mengatur posisi, ukuran, dan rotasi setiap elemen
 * secara LANGSUNG menggunakan angka dari panel posisi di Canva!
 *
 * Di panel Canva:
 * - Lebar  -> w
 * - Tinggi -> h
 * - X      -> x
 * - Y      -> y
 * - Putar  -> rotate (dalam derajat, contoh: 0, 5, -10)
 * - Balik Horizontal -> flipH: true / false
 * - Urutan Lapisan   -> zIndex (angka lebih besar = lebih di depan)
 *
 * Simpan file ini (Ctrl + S), website akan langsung otomatis terupdate!
 */

export const canvaCanvasConfig = {
  // Ukuran kanvas keseluruhan di Canva (8 x 8 inci)
  width: 8.0,  // Total lebar kanvas Canva (inci)
  height: 8.0, // Total tinggi kanvas Canva (inci)
};

export const canvaLayouts = {
  // ==========================================================
  // HALAMAN 1 (COVER)
  // ==========================================================
  page01: {
    // Judul Utama "BERAGAM BUDAYA INDONESIA"
    title: { x: 1.18, y: 1.09, w: 5.87, h: 1.47, rotate: 2, zIndex: 10 },

    // Pita Emas (Background Subjudul)
    ribbon: { x: 2.07, y: 2.44, w: 4.11, h: 1.13, rotate: 0, zIndex: 9 },

    // Teks Subjudul "Cerita Nilai untuk Literasi Sosial" (di atas pita emas)
    subtitle: { x: 2.91, y: 2.48, w: 2.60, h: 0.65, rotate: 0, zIndex: 10 },

    // Burung Cenderawasih Kiri & Kanan
    birdLeft:  { x: 0.43, y: 0.6, w: 1.21, h: 1.71, rotate: 0, zIndex: 5 },
    birdRight: { x: 6.38, y: 0.55, w: 1.24, h: 1.76, rotate: 0, flipH: true, zIndex: 5 },

    // Gunung di sebelah kanan (di depan bukit / z-index 6)
    mountain: { x: 4.19, y: 2.44, w: 6.07, h: 1.88, rotate: 0, zIndex: 5 },

    // Hamparan Bukit Hijau
    hills: { x: -1.62, y: 3.86, w: 13.9, h: 4.92, rotate: 0, zIndex: 6 },

    // Pohon Besar Kiri
    tree: { x: -0.33, y: 3.41, w: 2.2, h: 2.31, rotate: 0, zIndex: 8 },

    // Rumah Adat Nusantara (di atas bukit)
    joglo:  { x: 5.28, y: 3.27, w: 1.38, h: 1.2, rotate: 0, zIndex: 10 }, // Jawa Tengah
    honai:  { x: 2.38, y: 3.72, w: 1.43, h: 1.13, rotate: 0, zIndex: 5 }, // Papua
    julang: { x: 0.77, y: 3.88, w: 2.54, h: 1.27, rotate: 0, zIndex: 7 }, // Jawa Barat
    gadang: { x: 6.49, y: 3.24, w: 2.1, h: 1.23, rotate: 0, zIndex: 7 }, // Sumatra

    // 4 Karakter Anak Nusantara
    charSinta: { x: 0.95, y: 4.76, w: 1.87, h: 3.9, rotate: 0, zIndex: 20 },
    charNaya:  { x: 2.2, y: 4.52, w: 2.09, h: 4.22, rotate: 0, zIndex: 20 },
    charDanu:  { x: 3.49, y: 4.44, w: 2.09, h: 4.22, rotate: 0, zIndex: 20 },
    charRafi:  { x: 5.17, y: 4.56, w: 2.06, h: 4.25, rotate: 0, zIndex: 19 },

    // Dedaunan & Semak Depan Bawah
    foliage: { x: -0.53, y: 4.51, w: 9.25, h: 3.48, rotate: 0, zIndex: 18 },

    // Bunga Rafflesia Kiri Bawah (Di depan semak / z-index 19)
    flower: { x: -0.16, y: 5.44, w: 2.04, h: 1.2, rotate: 0, zIndex: 19 },
  },

  // ==========================================================
  // HALAMAN 2 (KATA PENGANTAR)
  // ==========================================================
  page02: {
    // Template Bingkai Catatan (Persis dari panel Canva Anda: Lebar: 5.57, Tinggi: 7.05, X: 1.31, Y: 0.52)
    noteFrame: { x: 1.31, y: 0.52, w: 5.57, h: 7.05, rotate: 0, zIndex: 10 },

    // Gunung Kanan Latar
    mountain: { x: 4.19, y: 2.44, w: 6.07, h: 1.88, rotate: 0, zIndex: 7 },

    // Hamparan Bukit
    hills: { x: -1.62, y: 3.86, w: 13.9, h: 4.92, rotate: 0, zIndex: 6 },

    // Rumah Adat Kiri (terselip di belakang pohon)
    houseLeft: { x: 0.7, y: 4.05, w: 2.24, h: 1.12, rotate: 0, zIndex: 7 },

    // Pohon Besar Kiri
    tree: { x: -0.32, y: 3.47, w: 2.15, h: 2.25, rotate: 0, zIndex: 9 },

    // Rumah Gadang Kanan
    houseRight: { x: 5.97, y: 3.38, w: 2.1, h: 1.23, rotate: 0, zIndex: 7 },

    // Batu & Bunga Kanan Bawah
    rocks: { x: 6.69, y: 4.68, w: 1.47, h: 1.5, rotate: 0, zIndex: 10 },

    // Dedaunan Depan Bawah
    foliage: { x: -0.64, y: 4.88, w: 9.10, h: 3.43, rotate: 0, zIndex: 9 },
  },

  // ==========================================================
  // HALAMAN 3 (DAFTAR ISI)
  // ==========================================================
  page03: {
    // Template Bingkai Catatan (5.57 x 7.05, X: 1.31, Y: 0.52)
    noteFrame: { x: 1.31, y: 0.52, w: 5.57, h: 7.05, rotate: 0, zIndex: 10 },

    // Kupu-kupu Biru di pojok bingkai
    butterfly: { x: 6.74, y: 0.5, w: 1.12, h: 1.12, rotate: 0, zIndex: 15 },

    // Buket Bunga Kiri & Kanan
    flowerLeft:  { x: -0.20, y: 4.16, w: 1.76, h: 1.73, rotate: 0, zIndex: 19 },
    flowerRight: { x: 6.40, y: 4.16, w: 1.76, h: 1.73, rotate: 0, flipH: true, zIndex: 19 },

    // Gunung Kanan Latar
    mountain: { x: 4.61, y: 2.345, w: 4.58, h: 1.33, rotate: 0, zIndex: 7 },

    // Hamparan Bukit
    hills: { x: -1.05, y: 2.83, w: 12.83, h: 5.32, rotate: 0, zIndex: 6 },

    // Dedaunan Depan Bawah
    foliage: { x: -0.26, y: 4.69, w: 8.93, h: 3.4, rotate: 0, zIndex: 9 },
  },

  // ==========================================================
  // HALAMAN 4 (KENALI TOMBOL)
  // ==========================================================
  page04: {
    // Template Bingkai Tombol (Card)
    cardFrame: { x: 1.62, y: 0.52, w: 4.76, h: 6.45, rotate: 0, zIndex: 10 },

    // Mahkota Ornamen Bali di atas kartu
    crown: { x: 3.22, y: 0.04, w: 1.51, h: 0.85, rotate: 0, zIndex: 12 },

    // Gunung Kanan Latar
    mountain: { x: 4.58, y: 2.31, w: 4.58, h: 1.33, rotate: 0, zIndex: 6 },

    // Hamparan Bukit
    hills: { x: -1.05, y: 2.83, w: 12.83, h: 5.32, rotate: 0, zIndex: 5 },

    // Rumah Honai Kiri
    houseLeft: { x: 0.17, y: 3.59, w: 1.27, h: 0.92, rotate: 0, zIndex: 6 },

    // Rumah Gadang Kanan
    houseRight: { x: 5.57, y: 2.63, w: 3.26, h: 1.87, rotate: 0, zIndex: 6 },

    // Rumput Bunga Kiri & Kanan
    flowersLeft:  { x: -0.73, y: 4.49, w: 2.44, h: 0.7, rotate: 0, zIndex: 8 },
    flowersRight: { x: 6.22, y: 4.63, w: 2.44, h: 0.72, rotate: 0, flipH: true, zIndex: 8 },

    // Dedaunan Depan Bawah
    foliage: { x: -0.05, y: 5.41, w: 8.19, h: 3.48, rotate: 0, zIndex: 9 },
  },

  // ==========================================================
  // HALAMAN 5 (PETUNJUK PENGGUNAAN)
  // ==========================================================
  page05: {
    // Template Banner Judul "PETUNJUK PENGGUNAAN" (Atas)
    titleBanner: { x: 1.58, y: 0.89, w: 4.94, h: 0.91, rotate: 0, zIndex: 15 },

    // Template Bingkai Catatan Kuning dengan Toa / Megaphone
    noteCard: { x: 1.63, y: 2.14, w: 4.75, h: 5.46, rotate: 0, zIndex: 10 },

    // Rumah Adat Kiri (Julang Ngapak)
    houseLeft: { x: -0.09, y: 2.49, w: 2.42, h: 2.15, rotate: 0, zIndex: 6 },

    // Pohon Besar Kiri
    tree: { x: -0.71, y: 2.31, w: 2.37, h: 2.99, rotate: 0, zIndex: 7 },

    // Rumah Joglo Kanan
    houseRight: { x: 5.99, y: 2.7, w: 2.43, h: 1.3, rotate: 0, zIndex: 6 },

    // Karakter Anak Perempuan Kanan
    character: { x: 7.53, y: 3.01, w: 0.42, h: 1.26, rotate: 0, zIndex: 7 },

    // Gunung Kanan Latar (Sama persis seperti halaman sebelumnya)
    mountain: { x: 4.44, y: 2.17, w: 5.76, h: 1.67, rotate: 0, zIndex: 6 },

    // Hamparan Bukit (Sama persis seperti halaman sebelumnya)
    hills: { x: -1.05, y: 2.83, w: 12.83, h: 5.32, rotate: 0, zIndex: 5 },

    // Rumput Bunga Kiri & Kanan (Sama persis seperti halaman sebelumnya)
    flowersLeft:  { x: -0.49, y: 4.85, w: 2.51, h: 0.72, rotate: 15, zIndex: 8 },
    flowersRight: { x: 6.23, y: 4.95, w: 2.53, h: 0.72, rotate: 13, flipH: true, zIndex: 8 },

    // Dedaunan Depan Bawah (Sama persis seperti halaman sebelumnya)
    foliage: { x: -0.05, y: 5.41, w: 8.19, h: 3.48, rotate: 0, zIndex: 9 },
  },

  // ==========================================================
  // HALAMAN 6 (YUK, KITA MULAI! PETUALANG CERITANYA!)
  // ==========================================================
  page06: {
    // Judul Utama "Yuk, Kita Mulai! Petualang Ceritanya!"
    title: { x: 1.32, y: 0.80, w: 5.53, h: 1.61, rotate: 0, zIndex: 12 },

    // Dahan Pohon Rindang Kiri Atas
    tree: { x: -0.15, y: -0.10, w: 3.75, h: 2.81, rotate: 0, zIndex: 10 },

    // Matahari & Awan Kanan Atas
    sun: { x: 6.45, y: 0.15, w: 1.40, h: 0.98, rotate: 0, zIndex: 5 },

    // Kawanan Kupu-kupu Biru
    butterflies: { x: 1.00, y: 0.65, w: 2.70, h: 2.15, rotate: 0, zIndex: 11 },

    // Hamparan Perbukitan Hijau
    hills: { x: -0.68, y: 2.82, w: 12.83, h: 5.32, rotate: 0, zIndex: 5 },

    // Rumah Adat di Atas Bukit (Kiri ke Kanan)
    houseGadang: { x: 0.00, y: 3.50, w: 2.10, h: 1.24, rotate: 0, zIndex: 5 },
    houseHonai:  { x: 2.30, y: 3.65, w: 1.30, h: 1.03, rotate: 0, zIndex: 4 },
    houseJulang: { x: 4.90, y: 2.75, w: 1.55, h: 1.35, rotate: 0, zIndex: 5 },
    houseJateng: { x: 6.21, y: 2.82, w: 2.32, h: 1.12, rotate: 0, zIndex: 5 },

    // Kolam Air & Batu Kiri
    pond:  { x: 0.85, y: 5.30, w: 2.20, h: 0.55, rotate: 0, zIndex: 6 },
    rocks: { x: 0.88, y: 4.88, w: 0.70, h: 0.59, rotate: 0, zIndex: 6 },

    // Alat Musik Tradisional Kanan (Angklung & Kolintang)
    angklung: { x: 6.85, y: 4.15, w: 0.95, h: 1.05, rotate: 0, zIndex: 6 },
    gamelan:  { x: 5.75, y: 4.70, w: 1.65, h: 0.47, rotate: 0, zIndex: 6 },

    // 4 Karakter Sahabat Nusantara
    charNaya:  { x: 0.85, y: 3.50, w: 1.80, h: 3.55, rotate: 0, zIndex: 15 },
    charRafi:  { x: 2.40, y: 3.40, w: 1.80, h: 3.60, rotate: 0, zIndex: 15 },
    charSinta: { x: 4.10, y: 3.60, w: 1.80, h: 3.65, rotate: 0, zIndex: 15 },
    charDanu:  { x: 5.70, y: 3.40, w: 1.5, h: 3.50, rotate: 0, zIndex: 15 },

    // Kartu Nama 4 Karakter
    nameNaya:  { x: 0.78, y: 6.54, w: 1.50, h: 0.68, rotate: 0, zIndex: 18 },
    nameRafi:  { x: 2.45, y: 6.54, w: 1.50, h: 0.68, rotate: 0, zIndex: 18 },
    nameSinta: { x: 4.12, y: 6.54, w: 1.50, h: 0.68, rotate: 0, zIndex: 18 },
    nameDanu:  { x: 5.75, y: 6.54, w: 1.50, h: 0.68, rotate: 0, zIndex: 18 },

    // Rumput & Dedaunan Depan Bawah
    grass:   { x: -0.10, y: 4.90, w: 9.00, h: 3.10, rotate: 0, zIndex: 14 },
    flowers: { x: 0, y: 6.7, w: 8.00, h: 1.65, rotate: 0, zIndex: 17 },
  },

  // ==========================================================
  // HALAMAN 7 (CERITA 1: TIGA WARNA DI FESTIVAL SEKOLAH - TOLERANSI)
  // Spesifikasi Tipografi Canva:
  // - Font: Archivo Black
  // - Efek lengkungan: Lengkungan 33
  // - Cerita 1: ukuran 32
  // - Tiga Warna di Festival Sekolah: ukuran 34
  // - Toleransi: ukuran 18,5
  // ==========================================================
  page07: {
    // Judul Utama (Cerita 1: Tiga Warna di Festival Sekolah - Toleransi)
    title: { x: 1.7, y: 0.37, w: 4.99, h: 2.57, rotate: 0, zIndex: 16 },

    // Awan-awan Atas
    cloudsLeft: { x: 0, y: -0.01, w: 5.21, h: 1.98, rotate: 0, zIndex: 3 },
    cloudsRight: { x: 2.78, y: -0.09, w: 5.33, h: 2.02, rotate: 0, flipH: true, zIndex: 3 },

    // Burung-burung Terbang Kiri
    birds: { x: 0.53, y: 0.89, w: 1.71, h: 1.49, rotate: 0, zIndex: 4 },

    // Rumah Gadang Kiri (Latar Belakang Pohon)
    houseGadang: { x: -0.36, y: 3.38, w: 2.8, h: 1.68, rotate: 0, zIndex: 7 },

    // Pohon Besar Rindang Kiri
    tree: { x: -0.18, y: 2.83, w: 3.77, h: 3.22, rotate: 0, zIndex: 8 },

    // Rumah Julang Ngapak (Tengah Kiri)
    houseJulang: { x: 2.30, y: 4.07, w: 1.53, h: 1.33, rotate: 0, zIndex: 7 },

    // Gedung Sekolah Kanan
    school: { x: 3.82, y: 3.80, w: 4.29, h: 1.71, rotate: 0, zIndex: 7 },

    // Dahan Pohon & Ayunan Gantung Kanan
    swing: { x: 5.96, y: 2.90, w: 2.04, h: 2.73, rotate: 0, zIndex: 9 },

    // Hamparan Rumput Taman
    garden: { x: -0.66, y: 4.79, w: 8.66, h: 3.38, rotate: 0, zIndex: 7 },

    // Bebatuan Kiri Bawah
    rocks: { x: -0.19, y: 5.22, w: 1.02, h: 1.04, rotate: 0, zIndex: 10 },

    // Papan Kayu Kiri (Di samping bebatuan)
    signpost: { x: 1.39, y: 5.46, w: 1.09, h: 1.40, rotate: 0, zIndex: 10 },

    // 3 Karakter Anak Nusantara (Ukuran dan posisi persis Canva)
    charRafi: { x: 1.45, y: 4.25, w: 1.60, h: 3.50, rotate: 0, zIndex: 15 },
    charNaya: { x: 2.95, y: 4.30, w: 2.10, h: 3.70, rotate: 0, zIndex: 15 },
    charDanu: { x: 4.95, y: 3.50, w: 1.55, h: 4.40, rotate: 0, zIndex: 15 },

    // 3 Kartu Nama Karakter (Persis di bawah masing-masing karakter)
    nameRafi: { x: 1.50, y: 6.45, w: 1.50, h: 0.58, rotate: 0, zIndex: 18 },
    nameNaya: { x: 3.20, y: 6.45, w: 1.50, h: 0.58, rotate: 0, zIndex: 18 },
    nameDanu: { x: 4.90, y: 6.45, w: 1.50, h: 0.58, rotate: 0, zIndex: 18 },
  },

  // ==========================================================
  // HALAMAN 8 (CERITA 1: MENJELANG FESTIVAL DI SEKOLAH)
  // ==========================================================
  page08: {
    // Teks Narasi Cerita (Gambar kalimat.png dari Canva)
    kalimat: { x: 0.76, y: 1.23, w: 6.38, h: 2.77, rotate: 0, zIndex: 15 },
    storyBox: { x: 0.76, y: 1.23, w: 6.38, h: 2.77, rotate: 0, zIndex: 15 },

    // Awan Cerah Kiri & Kanan Atas
    cloudsRight: { x: 0, y: 1.57, w: 4.02, h: 2.33, rotate: 0, zIndex: 3 },
    cloudsLeft: { x: 3.77, y: 0.13, w: 4.29, h: 2.49, rotate: 0, flipH: true, zIndex: 3 },

    // Gedung Sekolah Dasar di Cakrawala
    school: { x: 0, y: 4.30, w: 5.34, h: 2.13, rotate: 0, zIndex: 8 },

    // Pohon Rindang Kanan
    tree: { x: -0.65, y: 4.18, w: 2.89, h: 2.59, rotate: 0, zIndex: 13 },

    // Jalan & Hamparan Rumput
    road: { x: -0.00, y: 5.28, w: 8., h: 3.84, rotate: 0, zIndex: 7 },

    // Semak & Bunga Kiri & Kanan Depan
    flowersLeft: { x: -0.07, y: 5.35, w: 3, h: 0.91, rotate: 0, zIndex: 9 },
    flowersRight: { x: 5.00, y: 5.36, w: 3, h: 0.91, rotate: 0, flipH: true, zIndex: 9 },

    // 3 Karakter Anak Berjalan Mengenakan Seragam Sekolah (Merah-Putih)
    charRafi: { x: 3.41, y: 5.28, w: 1.12, h: 2.72, rotate: 0, zIndex: 10 },
    charNaya: { x: 1.96, y: 5.18, w: 1.33, h: 2.94, rotate: 0, zIndex: 10 },
    charDanu: { x: 4.54, y: 4.67, w: 1.38, h: 3.48, rotate: 0, zIndex: 10 },
  },

  // ==========================================================
  // HALAMAN 9 (CERITA 1: BERBEDA KEINGINAN)
  // ==========================================================
  page09: {
    // Teks Narasi Cerita (teks-cerita.png dari Canva)
    storyText: { x: 0.73, y: 1.92, w: 6.55, h: 1.71, rotate: 0, zIndex: 15 },

    // Dedaunan Hias Atas Kiri & Kanan
    foliageLeft: { x: -0.28, y: -0.09, w: 2.88, h: 2.40, rotate: 0, zIndex: 14 },
    foliageRight: { x: 5.13, y: -0.03, w: 2.97, h: 2.48, rotate: 0, flipH: true, zIndex: 14 },

    // Gedung Sekolah di Belakang
    school: { x: -1.24, y: 4.36, w: 5.34, h: 2.13, rotate: 0, zIndex: 6 },

    // Pohon Rindang Kiri dengan Ayunan
    tree: { x: -0.86, y: 4.24, w: 2.70, h: 2.41, rotate: 0, zIndex: 7 },

    // Rumah Adat Kanan Belakang
    traditionalHouse: { x: 6.00, y: 3.84, w: 2.76, h: 2.28, rotate: 0, zIndex: 6 },

    // Orang Menumbuk di Depan Rumah Adat
    mortarActivity: { x: 6.67, y: 4.98, w: 1.43, h: 1.92, rotate: 0, zIndex: 7 },

    // Jalan Setapak Melengkung & Rumput
    road: { x: 0.00, y: 5.28, w: 8.00, h: 3.84, rotate: 0, zIndex: 5 },

    // 3 Karakter Anak (Naya Memohon, Rafi Bingung, Danu Berargumen)
    charNaya: { x: 0.42, y: 5.59, w: 1.11, h: 3.03, rotate: 0, zIndex: 10 },
    charRafi: { x: 1.56, y: 5.45, w: 1.56, h: 3.30, rotate: 0, zIndex: 10 },
    charDanu: { x: 2.64, y: 5.30, w: 1.73, h: 2.72, rotate: 0, zIndex: 10 },
  },

  // ==========================================================
  // HALAMAN 10 (CERITA 1: TAMPIL BERSAMA)
  // ==========================================================
  page10: {
    // Teks Narasi Cerita (teks-cerita.png dari Canva)
    storyText: { x: 0.81, y: 1.63, w: 6.65, h: 2.58, rotate: 0, zIndex: 15 },

    // Mentari Kanan Atas
    sun: { x: 3.45, y: -1.48, w: 4.55, h: 4.55, rotate: 0, zIndex: 3 },

    // Burung Terbang Kanan
    birds: { x: 1.23, y: 3.88, w: 1.91, h: 1.25, rotate: 0, zIndex: 4 },

    // Dedaunan Hias Pojok Kiri Atas
    foliageTop: { x: -0.0, y: -0, w: 2.46, h: 2.05, rotate: 0, zIndex: 14 },

    // Gedung Sekolah & Lapangan
    school: { x: -0.12, y: 3.94, w: 8.24, h: 4.06, rotate: 0, zIndex: 5 },

    // Pohon & Bangku Taman Depan Kiri
    tree: { x: 5.5, y: 4.45, w: 3.01, h: 3.17, rotate: 0, zIndex: 8 },

    // Karakter Guru
    charGuru: { x: 1.17, y: 5.13, w: 1.31, h: 3.33, rotate: 0, zIndex: 10 },

    // 3 Karakter Anak (Naya, Rafi, Danu)
    charNaya: { x: 2.31, y: 5.74, w: 1.03, h: 2.79, rotate: 0, zIndex: 10 },
    charRafi: { x: 3.18, y: 5.74, w: 1.03, h: 2.78, rotate: 0, zIndex: 10 },
    charDanu: { x: 4, y: 5.42, w: 1.14, h: 3.17, rotate: 0, zIndex: 10 },

    // Semak Dedaunan Kanan Bawah
    foliageBottom: { x: 6.60, y: 6.90, w: 1.41, h: 1.10, rotate: 0, zIndex: 12 },
  },

  // ==========================================================
  // HALAMAN 11 (CERITA 1: BERBAGI MAKANAN TRADISIONAL)
  // ==========================================================
  page11: {
    // Teks Narasi Cerita (teks-cerita.png dari Canva)
    storyText: { x: 0.66, y: 1.1, w: 6.74, h: 2.21, rotate: 0, zIndex: 15 },

    // Hamparan Rumput Hijau (hamparan.png)
    hamparan: { x: -0.34, y: 4.83, w: 8.34, h: 3.17, rotate: 0, zIndex: 2 },

    // Pohon Kiri (pohon-kiri.png)
    treeLeft: { x: -0.5, y: 3.44, w: 2.2, h: 2.2, rotate: 0, zIndex: 4 },

    // 3 Bendera Warna-warni Kiri (warna-warni.png)
    buntingLeft1: { x: -0.24, y: 3.59, w: 2.6, h: 0.56, rotate: 0, zIndex: 5 },
    buntingLeft2: { x: -0.34, y: 3.7, w: 2.6, h: 0.56, rotate: 0, zIndex: 5 },
    buntingLeft3: { x: -0.24, y: 4.27, w: 2.6, h: 0.56, rotate: 0, zIndex: 5 },

    // Rumah Honai Kiri (honai.png)
    honai: { x: -0.24, y: 4.8, w: 2.39, h: 1.90, rotate: 0, zIndex: 6 },

    // Rumah Gadang Tengah (rumah-gadang.png)
    rumahGadang: { x: 2.34, y: 3.84, w: 2.79, h: 1.91, rotate: 0, zIndex: 5 },

    // Rumah Julang Ngapak Kanan (julang-ngapak.png)
    julangNgapak: { x: 5.17, y: 3.28, w: 2.45, h: 1.96, rotate: 0, zIndex: 4 },

    // Pohon Kanan dengan Ayunan (pohon-kanan.png)
    treeRight: { x: 5.97, y: 3.53, w: 2.89, h: 2.59, rotate: 0, zIndex: 5 },

    // Ranting dengan Burung Berkicau (ranting.png)
    ranting: { x: 5.32, y: 4.09, w: 2.08, h: 1.32, rotate: 0, zIndex: 6 },

    // 2 Bendera Warna-warni Kanan (warna-warni.png)
    buntingRight1: { x: 6.19, y: 3.16, w: 2.6, h: 0.56, rotate: 0, zIndex: 7 },
    buntingRight2: { x: 5.09, y: 3.53, w: 2.62, h: 0.56, rotate: 0, zIndex: 7 },

    // 3 Karakter Anak (Naya, Rafi, Danu)
    charNaya: { x: 3.65, y: 5.32, w: 1.44, h: 2.87, rotate: 0, zIndex: 10 },
    charRafi: { x: 4.78, y: 5.32, w: 1.21, h: 2.83, rotate: 0, zIndex: 10 },
    charDanu: { x: 5.78, y: 5.04, w: 1.15, h: 3.15, rotate: 0, zIndex: 10 },

    // Semak & Bunga Bawah Kiri & Kananll
    rumputLeft:  { x: -0, y: 6.12, w: 3.83, h: 2.12, rotate: 0, zIndex: 12 },
    rumputRight: { x: 3.65, y: 5.75, w: 4.74, h: 2.63, rotate: 0, flipH: true, zIndex: 9 },
  },

  // ==========================================================
  // HALAMAN 12 (CERITA 1: FESTIVAL BUDAYA MERIAH)
  // ==========================================================
  page12: {
    // Teks Narasi Cerita (teks-cerita.png dari Canva)
    storyText: { x: 1.15, y: 1.9 , w: 5.59, h: 1.67, rotate: 0, zIndex: 15 },

    // Bendera Hias Atas (warna-warni.png)
    buntingTop: { x: 0.00, y: -0.12, w: 8.16, h: 2.2, rotate: 0, zIndex: 14 },

    // Hamparan Rumput Hijau (hamparan.png)
    hamparan: { x: -0.35, y: 5.13, w: 9.09, h: 3.05, rotate: 0, zIndex: 2 },

    // Pohon Latar (Kiri dan Kanan)
    treeLeft:  { x: -0.35, y: 4.08, w: 3.25, h: 2.58, rotate: 0, zIndex: 5 },
    treeRight: { x: 4.57, y: 3.87, w: 3.87, h: 2.23, rotate: 0, zIndex: 5 },

    // Gedung Sekolah & Bendera Merah Putih
    sekolah: { x: 2.09, y: 3.74, w: 4.20, h: 1.67, rotate: 0, zIndex: 4 },

    // Bendera Kecil di Depan Sekolah & Stand
    buntingSchoolLeft:   { x: 1.45, y: 4.81, w: 2.33, h: 0.5, rotate: 0, zIndex: 5 },
    buntingSchoolRight:  { x: 4.6, y: 4.78, w: 2.6, h: 0.56, rotate: 0, zIndex: 6 },

    // Booth Festival Makanan/Kerajinan
    stand: { x: 3.01, y: 5.06, w: 2.17, h: 1.09, rotate: 0, zIndex: 6 },

    // Anak-anak Sekolah Berjalan
    anakSekolahKiri2: { x: 2.13, y: 5.51, w: 0.78, h: 0.74, rotate: 0, zIndex: 7 },
    anakSekolahKanan: { x: 6.42, y: 5.31, w: 0.40, h: 0.42, rotate: 0, zIndex: 7 },
    anakSekolahKiri:  { x: 1.82, y: 6.44, w: 0.60, h: 0.66, rotate: 0, zIndex: 9 },

    // Rumah Adat (Gadang/Tongkonan Kiri, Julang Ngapak Tengah, Honai Kanan)
    gadang:       { x: -0.25, y: 4.38, w: 2.59, h: 2.58, rotate: 0, zIndex: 8 },
    julangNgapak: { x: 3.10, y: 5.20, w: 2.00, h: 1.01, rotate: 0, zIndex: 8 },
    honai:        { x: 6.43, y: 5.72, w: 1.56, h: 1.13, rotate: 0, zIndex: 8 },

    // Gerobak Jajanan Depan Kiri
    gerobak: { x: -0.48, y: 5.56, w: 1.80, h: 2.37, rotate: 0, zIndex: 10 },

    // Kelompok Karakter Festival Pakaian Adat Nusantara
    anakFestivalBudaya: { x: 3.27, y: 5.00, w: 3.49, h: 3.49, rotate: 0, zIndex: 11 },

    // Semak & Bunga Bawah Kanan
    rumputRight: { x: 5.75, y: 6.75, w: 2.26, h: 1.26, rotate: 0, zIndex: 12 },
  },

  // ==========================================================
  // HALAMAN 13 (KUIS CERITA 1)
  // ==========================================================
  page13: {
    // Hamparan Rumput Hijau Bawah (rumput-bawah.png)
    rumput: { x: -0.53, y: 4.88, w: 8.53, h: 3.27, rotate: 0, zIndex: 2 },

    // Kartu Soal Kuis (teks-kuis.png)
    teksKuis: { x: 1.17, y: 0.32, w: 6.38, h: 7.34, rotate: 0, zIndex: 5 },

    // Tanda Ikon Kuis Kanan Atas (tanda-kuis.png)
    tandaKuis: { x: 6.90, y: 0.32, w: 0.60, h: 0.60, rotate: 0, zIndex: 18 },

    // Pilihan Jawaban Gambar PNG (option-A.png, option-B.png, option-C.png — sudah di-crop pas tanpa padding kosong)
    optionA: { x: 1.93, y: 3.84, w: 4.10, h: 0.56, rotate: 0, zIndex: 10 },
    optionB: { x: 1.93, y: 4.56, w: 4.10, h: 0.56, rotate: 0, zIndex: 10 },
    optionC: { x: 1.93, y: 5.28, w: 4.10, h: 0.56, rotate: 0, zIndex: 10 },
  },

  // ==========================================================
  // FEEDBACK KUIS 1: JAWABAN BENAR (KOMPOSISI BERSIH TANPA NOMOR)
  // ==========================================================
  p13FeedbackRight: {
    rumput:        { x: -0.40, y: 4.90, w: 8.80, h: 3.27, rotate: 0, zIndex: 2 },
    bungaTopLeft:  { x:  0.00, y: 0.06, w: 2.73, h: 2.80, rotate: 0, zIndex: 3 },
    bungaTopRight: { x:  5.37, y: 0.06, w: 2.63, h: 2.69, rotate: 0, flipH: true, zIndex: 3 },
    hasilKuis:     { x:  2.06, y: 0.02, w: 3.71, h: 1.04, rotate: 0, zIndex: 4 },
    jawabanBenar:  { x:  2.56, y: 1.96, w: 3.21, h: 0.94, rotate: 0, zIndex: 5 },
    outputBenar:   { x:  0.97, y: 2.97, w: 6.24, h: 3.72, rotate: 0, zIndex: 6 },
  },

  // ==========================================================
  // FEEDBACK KUIS 1: JAWABAN SALAH (KOMPOSISI BERSIH TANPA NOMOR)
  // ==========================================================
  p13FeedbackWrong: {
    rumput:        { x: -0.40, y: 4.90, w: 8.80, h: 3.27, rotate: 0, zIndex: 2 },
    bungaTopLeft:  { x:  0.00, y: 0.06, w: 2.73, h: 2.80, rotate: 0, zIndex: 3 },
    bungaTopRight: { x:  5.37, y: 0.06, w: 2.63, h: 2.69, rotate: 0, flipH: true, zIndex: 3 },
    hasilKuis:     { x:  1.99, y: 0.02, w: 3.71, h: 1.04, rotate: 0, zIndex: 4 },
    jawabanSalah:  { x:  2.22, y: 1.53, w: 3.21, h: 0.94, rotate: 0, zIndex: 5 },
    outputSalah:   { x:  0.89, y: 2.60, w: 6.24, h: 3.69, rotate: 0, zIndex: 6 },
  },

  // ==========================================================
  // HALAMAN 14: KUIS CERITA 1 (SOAL 2)
  // ==========================================================
  page14: {
    // Hamparan Rumput Hijau Bawah (rumput-bawah.png)
    rumput: { x: -0.54, y: 4.98, w: 8.54, h: 3.17, rotate: 0, zIndex: 2 },

    // Kartu Soal Kuis (kartu-kuis.png)
    kartuKuis: { x: 1.17, y: 0.32, w: 6.38, h: 7.34, rotate: 0, zIndex: 5 },

    // Tanda Ikon Kuis Kanan Atas (tanda-kuis.png)
    tandaKuis: { x: 6.90, y: 0.32, w: 0.60, h: 0.60, rotate: 0, zIndex: 18 },

    // Pilihan Jawaban Gambar PNG (option-A.png, option-B.png, option-C.png)
    optionA: { x: 1.90, y: 3.59, w: 4.38, h: 0.79, rotate: 0, zIndex: 10 },
    optionB: { x: 1.90, y: 4.21, w: 4.24, h: 0.79, rotate: 0, zIndex: 10 },
    optionC: { x: 1.90, y: 4.91, w: 4.21, h: 0.79, rotate: 0, zIndex: 10 },
  },

  // ==========================================================
  // FEEDBACK KUIS 2: JAWABAN BENAR (KOMPOSISI BERSIH TANPA NOMOR)
  // ==========================================================
  p14FeedbackRight: {
    rumput:        { x: -0.40, y: 4.90, w: 8.80, h: 3.27, rotate: 0, zIndex: 2 },
    bungaTopLeft:  { x:  0.00, y: 0.06, w: 2.73, h: 2.80, rotate: 0, zIndex: 3 },
    bungaTopRight: { x:  5.37, y: 0.06, w: 2.63, h: 2.69, rotate: 0, flipH: true, zIndex: 3 },
    hasilKuis:     { x:  2.05, y: 0.02, w: 3.81, h: 1.05, rotate: 0, zIndex: 4 },
    jawabanBenar:  { x:  2.36, y: 1.92, w: 3.21, h: 0.94, rotate: 0, zIndex: 5 },
    outputBenar:   { x:  0.97, y: 2.96, w: 6.24, h: 3.73, rotate: 0, zIndex: 6 },
  },

  // ==========================================================
  // FEEDBACK KUIS 2: JAWABAN SALAH (KOMPOSISI BERSIH TANPA NOMOR)
  // ==========================================================
  p14FeedbackWrong: {
    rumput:        { x: -0.40, y: 4.90, w: 8.80, h: 3.27, rotate: 0, zIndex: 2 },
    bungaTopLeft:  { x:  0.00, y: 0.06, w: 2.73, h: 2.80, rotate: 0, zIndex: 3 },
    bungaTopRight: { x:  5.37, y: 0.06, w: 2.63, h: 2.69, rotate: 0, flipH: true, zIndex: 3 },
    hasilKuis:     { x:  2.06, y: 0.02, w: 3.81, h: 1.05, rotate: 0, zIndex: 4 },
    jawabanSalah:  { x:  2.22, y: 1.53, w: 3.21, h: 0.94, rotate: 0, zIndex: 5 },
    outputSalah:   { x:  0.89, y: 2.60, w: 6.24, h: 3.69, rotate: 0, zIndex: 6 },
  },

  // ==========================================================
  // HALAMAN 15 (TRANSISI: SAATNYA LANJUT KE CERITA 2)
  // ==========================================================
  page15: {
    // Background Langit Biru Lembayung (Canva export dimensions 11.78 x 9.11)
    background: { x: -0.44, y: -3.71, w: 11.78, h: 9.11, rotate: 0, zIndex: 1 },

    // Efek Cahaya / Sinar Mentari Lembut
    matahari: { x: 0.73, y: 0.98, w: 6.03, h: 6.03, rotate: 0, zIndex: 15 },

    // Awan-awan Kiri & Kanan
    cloudsLeft: { x: -0.19, y: 0.52, w: 4.47, h: 1.7, rotate: 0, zIndex: 3 },
    cloudsRight: { x: 3.56, y: 0.45, w: 4.47, h: 1.7, rotate: 0, flipH: true, zIndex: 3 },

    // Burung Terbang di Cakrawala Kiri
    burung: { x: 6.36, y: 2.13, w: 0.84, h: 0.83, rotate: 0, zIndex: 4 },

    // Dahan Pohon Rindang & Ayunan Kanan Atas
    rantingAyunan: { x: 6.08, y: 2.54, w: 2.25, h: 2.32, rotate: 0, zIndex: 5 },

    // Pohon Rindang Kiri
    pohon: { x: 0.00, y: 2.15, w: 2.72, h: 2.76, rotate: 0, zIndex: 8 },

    // Rumah Adat di Perbukitan
    rumahAdat: { x: 4.18, y: 2.54, w: 2.38, h: 2.08, rotate: 0, zIndex: 6 },

    // Hamparan Perbukitan Rumput Hijau
    hamparan: { x: -0.5, y: 2.34, w: 11.00, h: 5.67, rotate: 0, zIndex: 7 },

    // Bebatuan Kiri
    batu: { x: 0.26, y: 5.51, w: 0.91, h: 0.43, rotate: 0, zIndex: 8 },

    // Rangkaian Bunga & Dedaunan Bawah
    bungaDaun: { x: -0.69, y: 6.8, w: 3.80, h: 1.20, rotate: 0, zIndex: 9 },

    // Rerumputan Kecil Bawah
    rumputKecil: { x: -0.54, y: 4.67, w: 2.01, h: 0.38, rotate: 0, zIndex: 10 },

    // Buku Peta Nusantara (Pusat Perhatian Visual)
    bukuPeta: { x: 1.82, y: 4.00, w: 4.27, h: 3.33, rotate: 0, zIndex: 12 },

    // Judul Banner: Saatnya Lanjut
    saatnyaLanjut: { x: 1.68, y: 0.16, w: 4.84, h: 1.28, rotate: 0, zIndex: 15 },

    // Subtitle Banner: Yuk Lanjut
    yukLanjut: { x: 1.10, y: 1.11, w: 6.02, h: 1.12, rotate: 0, zIndex: 15 },
  },

  // ==========================================================
  // HALAMAN 16 (CERITA 2: SATU PANGGUNG, BANYAK BUDAYA - KERJA SAMA)
  // ==========================================================
  page16: {
    // Background Langit Cerah Lembut (Canva coords)
    background: { x: -0.38, y: -3.96, w: 11.78, h: 9.11, rotate: 0, zIndex: 1 },

    // Judul Utama (Cerita 2: Satu Panggung, Banyak Budaya)
    title: { x: 1.68, y: 0.07, w: 3.84, h: 2.49, rotate: 0, zIndex: 16 },

    // Awan-awan Atas
    clouds: { x: 1.92, y: -0.12, w: 6.4, h: 3.07, rotate: 0, zIndex: 3 },

    // Burung-burung Terbang
    birds: { x: 0.11, y: 0.91, w: 2.97, h: 1.95, rotate: 0, zIndex: 4 },

    // Pohon Rindang Kanan
    treeRight: { x: 6.37, y: 2.33, w: 3.32, h: 3.51, rotate: 0, zIndex: 8 },

    // Hamparan Perbukitan Belakang
    hamparan: { x: -0.19, y: 2.86, w: 8.37, h: 3.51, rotate: 0, zIndex: 6 },

    // Rumah Adat Tengah, Kanan, dan Honai
    houseCenter: { x: 2.16, y: 3.92, w: 2.09, h: 1.83, rotate: 0, zIndex: 10 },
    houseRight: { x: 5.68, y: 4.32, w: 2.56, h: 2.07, rotate: 0, zIndex: 10 },
    honai: { x: 0.88, y: 4.40, w: 1.45, h: 1.05, rotate: 0, zIndex: 7 },

    // Pohon Kiri
    treeLeft: { x: -0.38, y: 3.93, w: 2.23, h: 3.93, rotate: 0, zIndex: 14 },

    // Hamparan Bawah Depan
    hamparanBawah: { x: -0.81, y: 4.68, w: 8.8, h: 4.72, rotate: 0, zIndex: 9 },

    // Bebatuan Kiri Bawah
    batu: { x: 3.2, y: 5.76, w: 0.68, h: 0.37, rotate: 0, zIndex: 10 },

    // Rumput Bunga Tengah (horizon di atas hamparan bawah & di belakang karakter)
    rumputTengah: { x: 0, y: 5.52, w: 9.36, h: 0.85, rotate: 0, zIndex: 12 },

    // Seruling Kanan
    seruling: { x: 0.72, y: 6.22, w: 0.93, h: 0.93, rotate: 0, zIndex: 15 },

    // 3 Karakter Cerita 2 (Sinta, Naya, Danu)
    charSinta: { x: 1.76, y: 4.17, w: 1.64, h: 3.33, rotate: 0, zIndex: 19 },
    charNaya: { x: 3.61, y: 4.17, w: 1.26, h: 3.34, rotate: 0, zIndex: 19 },
    charDanu: { x: 4.94, y: 3.74, w: 1.32, h: 3.62, rotate: 0, zIndex: 19 },

    // Label Nama Karakter Terpisah (di atas karakter & rumput)
    namaSinta: { x: 1.64, y: 6.36, w: 1.50, h: 0.56, rotate: 0, zIndex: 21 },
    namaNaya: { x: 3.28, y: 6.36, w: 1.50, h: 0.56, rotate: 0, zIndex: 21 },
    namaDanu: { x: 5.02, y: 6.37, w: 1.47, h: 0.56, rotate: 0, zIndex: 21 },

    // Rumput Hamparan Depan Bawah
    rumputBawah: { x: 0.00, y: 6.30, w: 9.78, h: 3.03, rotate: 0, zIndex: 18 },

    // Rerumputan Kecil Kiri
    rumputKecil: { x: -0.90, y: 7.00, w: 3.21, h: 0.86, rotate: 0, zIndex: 19 },

    // Ilustrasi Alat Musik Tradisional Kiri Bawah
    alatMusik: { x: 0.49, y: 6.66, w: 1.68, h: 1.00, rotate: 0, zIndex: 20 },

    // Kupu-kupu Hias (Kiri, Kanan Atas, Kanan Bawah)
    butterflyLeft: { x: 0.11, y: 6.88, w: 0.31, h: 0.46, rotate: 0, zIndex: 21 },
    butterflyRightTop: { x: 7.36, y: 7.40, w: 0.36, h: 0.43, rotate: 0, zIndex: 21 },
    butterflyRightBottom: { x: 3.74, y: 7.16, w: 0.25, h: 0.41, rotate: 0, zIndex: 21 },
  },

  // ==========================================================
  // HALAMAN 17 (CERITA 2: MENYIAPKAN PERTUNJUKAN BUDAYA)
  // ==========================================================
  page17: {
    // Matahari Atas Kanan
    matahari: { x: 5.77, y: 0.00, w: 2.19, h: 1.58, rotate: 0, zIndex: 2 },

    // Awan Lembut Atas Kanan
    awan: { x: -0.53, y: -0.48, w: 4.71, h: 3.21, rotate: 0, zIndex: 3 },

    // Teks Cerita Utama (Gambar dari Canva)
    teksCerita: { x: 0.58, y: 1.42, w: 6.9, h: 2.11, rotate: 0, zIndex: 4 },

    // Gedung Sekolah Kanan
    sekolah: { x: 5.12, y: 3.40, w: 3.30, h: 2.12, rotate: 0, zIndex: 10 },

    // Rumah-rumah Adat Belakang
    rumahKanan: { x: 3.62, y: 4.25, w: 1.51, h: 1.23, rotate: 0, zIndex: 6 },
    rumahTengah: { x: 2.6, y: 4.57, w: 1.45, h: 1.05, rotate: 0, zIndex: 6 },
    rumahKiri: { x: 0.05, y: 5.36, w: 1.28, h: 1.12, rotate: 0, zIndex: 6 },

    // Bendera Warna-warni Gantung
    warnaWarni1: { x: 2.15, y: 4.61, w: 1.90, h: 0.67, rotate: 0, zIndex: 7 },
    warnaWarni2: { x: 3.96, y: 4.56, w: 1.52, h: 0.54, rotate: 0, zIndex: 7 },

    // Pohon Rindang Kiri
    pohon: { x: -0.32, y: 3.81, w: 3.02, h: 3.06, rotate: 2.5, zIndex: 8 },

    // Jalan Setapak Melengkung
    jalan: { x: -0.20, y: 4.57, w: 8.45, h: 3.64, rotate: 0, zIndex: 9 },

    // Hamparan Rerumputan Samping Jalan
    rumput: { x: -1.47 , y: 5.95, w: 2.97, h: 0.94, rotate: 0, zIndex: 10 },

    // Semak Hias Bunga & Kupu-kupu
    bungaKupu1: { x: 5.41, y: 5.34, w: 0.55, h: 0.41, rotate: 0, zIndex: 11 },
    bungaKupu2: { x: 6.43, y: 5.34, w: 0.55, h: 0.41, rotate: 0, zIndex: 11 },

    // Anak-anak (Sinta, Naya, Danu Menggambar Bersama)
    anakAnak: { x: 1.38, y: 4.76, w: 2.26, h: 2.26, rotate: 0, zIndex: 15 },

    // Rangkaian Bunga Sudut Kiri & Kanan Bawah
    bungaKiri: { x: -0.32, y: 6.54, w: 1.66, h: 1.66, rotate: 0, zIndex: 18 },
    bungaKanan: { x: 6.60, y: 6.54, w: 1.66, h: 1.66, rotate: 0, zIndex: 18 },
  },

  // ==========================================================
  // HALAMAN 18 (CERITA 2: CERITA BU GURU TENTANG BEBIE)
  // ==========================================================
  page18: {
    // Hiasan Bendera Segitiga Pastel Atas Kiri & Kanan
    warnaWarniLeft: { x: -0.71, y: -0.05, w: 4.96, h: 1.29, rotate: 0, zIndex: 2 },
    warnaWarniRight: { x: 4.11, y: -0.11, w: 4.96, h: 1.29, rotate: 0, zIndex: 2 },

    // Teks Cerita Utama (Gambar dari Canva)
    teksCerita: { x: 0.76, y: 1.24, w: 6.50, h: 2.50, rotate: 0, zIndex: 20 },

    // Panggung Teater Wayang Tengah
    teater: { x: 2.87, y: 3.79, w: 1.51, h: 2.00, rotate: 0, zIndex: 4 },

    // Anak Laki-laki Berdiri Kanan Panggung (Dibalik Bukit)
    anakCowo: { x: 4.35, y: 4.90, w: 0.50, h: 0.71, rotate: 0, zIndex: 5 },

    // Hamparan Jalan Setapak & Bukit Hijau
    jalan: { x: -0.17, y: 4.82, w: 8.18, h: 3.52, rotate: 0, zIndex: 6 },

    // Untaian Bendera di Panggung Teater & Gedung Sekolah Kanan
    tiangBendera: { x: 2.84, y: 4.66, w: 2.00, h: 1.59, rotate: 0, zIndex: 7 },
    sekolah: { x: 4.75, y: 3.47, w: 3.84, h: 2.47, rotate: 0, zIndex: 7 },

    // Pohon Rindang & Ayunan Bunga Kiri
    pohon: { x: -0.65, y: 3.69, w: 2.38, h: 2.93, rotate: 0, zIndex: 8 },

    // Bebatuan Kiri Bawah
    batu: { x: 0.00, y: 6.28, w: 0.86, h: 0.41, rotate: 0, zIndex: 9 },

    // Bu Guru Bercerita Tentang Bebie
    guru: { x: 1.58, y: 4.56, w: 0.88, h: 1.68, rotate: 0, zIndex: 10 },

    // Dua Anak Perempuan Menyimak & Bunga Lily Kecil di Rumput
    anakCewe2: { x: 2.21, y: 5.48, w: 0.63, h: 0.66, rotate: 0, zIndex: 11 },
    bunga1: { x: 3.83, y: 5.54, w: 0.34, h: 0.48, rotate: 0, zIndex: 11 },
    bunga2: { x: 6.80, y: 6.26, w: 0.37, h: 0.52, rotate: 0, zIndex: 11 },
    bunga3: { x: 7.59, y: 5.79, w: 0.42, h: 0.58, rotate: 0, zIndex: 11 },

    // Naya Menghias Panggung
    naya: { x: 3.10, y: 4.86, w: 0.76, h: 1.47, rotate: 0, zIndex: 13 },

    // Sinta & Danu di Meja Gambar
    danuShinta: { x: 1.07, y: 5.09, w: 2.59, h: 1.69, rotate: 0, zIndex: 15 },

    // Ikon Tanda Tanya (?)
    tandaTanyaDanu: { x: 2.46, y: 5.02, w: 0.23, h: 0.28, rotate: 0, zIndex: 16 },
    tandaTanyaCowo: { x: 4.65, y: 4.89, w: 0.23, h: 0.28, rotate: 0, zIndex: 16 },

    // Pagar Kayu Berbunga Sepanjang Bagian Bawah
    pagar1: { x: -0.09, y: 6.62, w: 2.81, h: 1.45, rotate: 0, zIndex: 18 },
    pagar2: { x: 2.29, y: 6.62, w: 2.81, h: 1.45, rotate: 0, zIndex: 18 },
    pagar3: { x: 4.67, y: 6.62, w: 2.81, h: 1.45, rotate: 0, zIndex: 18 },
    pagar4: { x: 7.04, y: 6.62, w: 2.81, h: 1.45, rotate: 0, zIndex: 18 },
  },

  // ==========================================================
  // HALAMAN 19 (CERITA 2: GOTONG ROYONG BEBIE)
  // ==========================================================
  page19: {
    // Awan Tipis Langit Kiri Atas
    awan: { x: -1.02, y: -0.85,  w: 4.71, h: 3.2, rotate:34.1, zIndex: 2 },

    // Hamparan Rumput & Semak Latar Belakang
    hamparanRumput: { x: -0.37, y: 4.30,  w: 8.40, h: 3.70, rotate: 0, zIndex: 4 },

    // Gedung Sekolah & Tiang Bendera Kiri
    sekolah: { x: -0.60, y: 3.93,  w: 3.98, h: 2.55, rotate: 0, zIndex: 5 },

    // Panggung Pertunjukan Mini & Karpet Merah Tengah
    operaMini: { x: 3.17,  y: 3.93,  w: 3.52, h: 2.72, rotate: 0, zIndex: 6 },

    // 3 Karakter Sahabat Bekerja Sama di Tikar Kuning (Naya, Sinta, Danu)
    tigaAnak: { x: 0.87,  y: 5.87,  w: 2.53, h: 1.16, rotate: 0, zIndex: 10 },

    // 2 Anak Menari / Bersorak Kanan & Kucing Oranye
    duaAnak: { x: 6.18,  y: 5.47,  w: 0.72, h: 0.92, rotate: 0, zIndex: 10 },
    kucing: { x: 6.88,  y: 5.51,  w: 0.72, h: 0.57, rotate: 0, zIndex: 10 },

    // Dedaunan & Bebatuan Bawah Kiri (flipH) dan Kanan
    daunPohonKiri: { x: 0.00,  y: 6.48,  w: 4.50, h: 1.53, rotate: 0, flipH: true, zIndex: 12 },
    daunPohonKanan: { x: 3.52,  y: 6.43,  w: 4.68, h: 1.59, rotate: 0, zIndex: 12 },

    // Untaian Bendera Warna-Warni Atas
    warnaWarni: { x: -0.60, y: -0.40, w: 9.16, h: 1.16, rotate: 0, zIndex: 15 },

    // Teks Cerita Narasi Utama (Gambar dari Canva)
    teksCerita: { x: 0.88,  y: 1.66,  w: 6.17, h: 2.24, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // HALAMAN 20 (CERITA 2: PERTUNJUKAN BUDAYA INDAH)
  // ==========================================================
  page20: {
    // Awan Tipis Langit Kanan Atas
    awan:                 { x: 2.35,  y: -0.55, w: 5.70, h: 5.29, rotate: 0, zIndex: 2 },

    // Hamparan Rumput & Semak Latar Belakang
    hamparanRumput:       { x: -0.37, y: 4.30,  w: 8.40, h: 3.70, rotate: 0, zIndex: 4 },

    // Gedung Sekolah & Bendera Kiri
    sekolah:              { x: -0.60, y: 3.93,  w: 3.98, h: 2.55, rotate: 0, zIndex: 5 },

    // Kupu-kupu Kecil di Atas Atap Sekolah
    kupuKupu:             { x: 1.31,  y: 3.72,  w: 1.36, h: 0.14, rotate: 0, zIndex: 7 },

    // Kucing Oranye di Belakang Batang Pohon Kanan
    kucing:               { x: 6.88,  y: 5.50,  w: 0.72, h: 0.57, rotate: 0, zIndex: 7 },

    // Pohon Buah Kuning Rindang Kanan
    pohon:                { x: 5.85,  y: 3.26,  w: 3.11, h: 3.36, rotate: 0, zIndex: 8 },

    // Untaian Bendera Panggung & Pohon
    warnaWarniOperaMini:  { x: 2.75,  y: 4.44,  w: 5.52, h: 0.90, rotate: 0, zIndex: 9 },

    // Panggung Budaya & 2 Penari Tradisional
    anak2OperaMini:       { x: 3.17,  y: 3.93,  w: 2.82, h: 2.72, rotate: 0, zIndex: 10 },

    // Ibu Guru Bertepuk Tangan & 2 Anak Kiri
    ibuGuru:              { x: 5.62,  y: 4.86,  w: 0.42, h: 1.32, rotate: 0, zIndex: 11 },
    anak2Kiri:            { x: 0.28,  y: 5.69,  w: 0.76, h: 0.86, rotate: 0, zIndex: 11 },

    // Mading "SATU PANGGUNG BANYAK BUDAYA" & 3 Sahabat
    mading:               { x: 1.16,  y: 5.28,  w: 2.37, h: 1.96, rotate: 0, zIndex: 12 },

    // 2 Anak Kanan di Dekat Pohon
    anak2Kanan:           { x: 6.12,  y: 5.71,  w: 0.84, h: 1.06, rotate: 0, zIndex: 12 },

    // Rerumputan Bunga Aster Putih Sepanjang Bawah
    rumputBawah:          { x: -0.20, y: 7.08,  w: 8.91, h: 0.94, rotate: 0, zIndex: 18 },

    // Teks Cerita Narasi Utama (Gambar dari Canva)
    teksCerita:           { x: 0.88,  y: 1.79,  w: 6.25, h: 2.22, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // HALAMAN 21 (CERITA 2: PERTUNJUKAN DIMULAI & GOTONG ROYONG)
  // ==========================================================
  page21: {
    // Awan Tipis Langit Kiri Atas
    awan:            { x: -0.35, y: 0.05, w: 5.70, h: 5.29, rotate: 0, zIndex: 2 },

    // Hamparan Rumput & Semak Latar Belakang
    hamparanRumput:  { x: -0.05, y: 4.50, w: 8.10, h: 3.55, rotate: 0, zIndex: 4 },

    // Gedung Sekolah & Bendera Kiri
    sekolah:         { x: -0.58, y: 3.80, w: 3.98, h: 2.55, rotate: 0, zIndex: 5 },

    // Pohon Buah Kuning Rindang Kanan
    pohon:           { x: 5.94,  y: 3.39, w: 3.40, h: 3.67, rotate: 0, zIndex: 8 },

    // Untaian Bendera Hias Panggung
    warnaWarni:      { x: 2.75,  y: 4.44, w: 5.52, h: 0.90, rotate: 0, zIndex: 9 },

    // Guru & Siswa Menonton di Dekat Mading Kiri
    mading:          { x: 0.21,  y: 4.83, w: 2.90, h: 2.26, rotate: 0, zIndex: 11 },

    // Panggung Tari Saman & 3 Sahabat di Depan Panggung
    operaMini:       { x: 2.84,  y: 3.93, w: 3.70, h: 3.96, rotate: 0, zIndex: 12 },

    // Dua Siswi Bertepuk Tangan di Kanan
    anak2Kanan:      { x: 6.18,  y: 5.76, w: 0.93, h: 1.23, rotate: 0, zIndex: 12 },

    // Rerumputan Bunga Aster Putih Sepanjang Bawah
    rumputBawah:     { x: -0.20, y: 7.08, w: 8.91, h: 0.94, rotate: 0, zIndex: 18 },

    // Teks Cerita Narasi Utama (Gambar dari Canva)
    teksCerita:      { x: 1.07,  y: 1.74, w: 5.88, h: 1.66, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // HALAMAN 22 (KUIS CERITA 2 - SOAL 1)
  // ==========================================================
  page22: {
    // Sekolah & Bendera Latar Kiri (dibelakang hamparan rumput)
    sekolah:        { x: -1.67, y: 3.78, w: 3.99, h: 2.55, rotate: 0, zIndex: 3 },

    // Hamparan Rumput & Semak Latar
    hamparanRumput: { x: -0.14, y: 4.68, w: 8.14, h: 3.49, rotate: 0, zIndex: 5 },

    // Pohon Buah Kuning Rindang Kanan
    pohon:          { x:  6.20, y: 3.12, w: 3.40, h: 3.67, rotate: 0, zIndex: 8 },

    // Kartu Kuis Cerita 2 - Soal 1 (Kucing Intip + Header + Pertanyaan + Awan)
    kuisCard:       { x:  1.47, y: 0.50, w: 5.17, h: 6.80, rotate: 0, zIndex: 10 },

    // Tanda Ikon Kuis Kanan Atas (tanda-kuis.png)
    tandaKuis:      { x:  6.90, y: 0.32, w: 0.60, h: 0.60, rotate: 0, zIndex: 18 },

    // Pilihan Jawaban Interaktif (PNG Canva)
    optionA:        { x:  2.01, y: 3.44, w: 4.04, h: 0.79, rotate: 0, zIndex: 12 },
    optionB:        { x:  2.03, y: 4.04, w: 4.03, h: 0.79, rotate: 0, zIndex: 12 },
    optionC:        { x:  2.03, y: 4.67, w: 4.05, h: 0.79, rotate: 0, zIndex: 12 },

    // Rumput Bunga Aster Bawah (memanfaatkan aset rumput-bawah dari folder feedback)
    rumputBawah:    { x: -0.20, y: 7.08, w: 8.91, h: 0.94, rotate: 0, zIndex: 14 },

    // Kucing Oranye di Pojok Kanan Bawah
    kucing:         { x:  7.24, y: 6.88, w: 0.72, h: 0.57, rotate: 0, zIndex: 15 },
  },

  // ==========================================================
  // FEEDBACK HALAMAN 22 (KUIS CERITA 2 - SOAL 1)
  // ==========================================================
  p22Feedback: {
    hamparanRumput: { x: -0.24, y: 4.95, w: 8.48, h: 3.20, rotate: 0, zIndex: 2 },
    pohon:          { x:  6.20, y: 3.25, w: 3.40, h: 3.67, rotate: 0, zIndex: 3 },
    rumputBawah:    { x: -0.20, y: 7.08, w: 8.91, h: 0.94, rotate: 0, zIndex: 4 },
    kucing:         { x:  7.24, y: 6.88, w: 0.72, h: 0.57, rotate: 0, zIndex: 5 },
    bungaTopLeft:   { x: -0.55, y: -0.48, w: 3.40, h: 3.40, rotate: 0, zIndex: 6 },
    bungaTopRight:  { x:  5.15, y: -0.48, w: 3.40, h: 3.40, rotate: 0, flipH: true, zIndex: 6 },
    hasilKuis:      { x:  2.06, y: 0.02, w: 3.81, h: 1.05, rotate: 0, zIndex: 8 },
    statusPill:     { x:  2.40, y: 1.98, w: 3.21, h: 0.94, rotate: 0, zIndex: 9 },
    cardPesanSalah: { x:  1.00, y: 3.22, w: 6.24, h: 3.67, rotate: 0, zIndex: 10 },
  },

  // ==========================================================
  // HALAMAN 23 (KUIS CERITA 2 - SOAL 2)
  // ==========================================================
  page23: {
    // Awan Tipis Langit Kiri Atas
    awan:           { x: -0.35, y: 0.05, w: 5.70, h: 5.29, rotate: 0, zIndex: 2 },

    // Sekolah & Bendera Latar Kiri (dibelakang hamparan rumput)
    sekolah:        { x: -1.67, y: 3.78, w: 3.99, h: 2.55, rotate: 0, zIndex: 3 },

    // Hamparan Rumput & Semak Latar
    hamparanRumput: { x: -0.14, y: 4.68, w: 8.14, h: 3.49, rotate: 0, zIndex: 5 },

    // Pohon Buah Kuning Rindang Kanan
    pohon:          { x:  6.23, y: 3.11, w: 3.11, h: 3.36, rotate: 0, zIndex: 8 },

    // Kartu Kuis Cerita 2 - Soal 2 (Kucing Intip + Header + Pertanyaan + Awan)
    teksKuis:       { x:  1.47, y: 0.50, w: 5.17, h: 6.80, rotate: 0, zIndex: 10 },

    // Tanda Ikon Kuis Kanan Atas (tanda-kuis.png)
    tandaKuis:      { x:  6.90, y: 0.32, w: 0.60, h: 0.60, rotate: 0, zIndex: 18 },

    // Pilihan Jawaban Interaktif (PNG Canva — sudah di-crop pas tanpa padding kosong)
    optionA:        { x:  2.17, y: 3.73, w: 3.73, h: 0.54, rotate: 0, zIndex: 12 },
    optionB:        { x:  2.17, y: 4.41, w: 3.73, h: 0.54, rotate: 0, zIndex: 12 },
    optionC:        { x:  2.17, y: 5.11, w: 3.73, h: 0.54, rotate: 0, zIndex: 12 },

    // Rumput Bunga Aster Kiri & Kanan Bawah
    rumputBawah:    { x: -0.21, y: 7.08, w: 8.93, h: 0.94, rotate: 0, zIndex: 14 },
  },

  // ==========================================================
  // HALAMAN 24 (TRANSISI: SAATNYA LANJUT KE CERITA 3)
  // ==========================================================
  page24: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x:  0.00, y: 0.29, w: 2.32, h: 1.59, rotate: 0, zIndex: 2 },
    awanRight:      { x:  5.68, y: 0.14, w: 2.32, h: 1.59, rotate: 0, flipH: true, zIndex: 2 },

    // Pohon Besar Kiri Belakang
    pohonBesar:     { x: -0.19, y: 2.37, w: 1.75, h: 3.14, rotate: 0, zIndex: 4 },

    // Jalan Setapak & Bukit Kuning
    jalan:          { x:  0.00, y: 5.00, w: 8.00, h: 2.64, rotate: 0, zIndex: 5 },

    // Pohon Kecil Kiri Depan
    pohonKecil:     { x:  0.00, y: 3.62, w: 2.00, h: 2.39, rotate: 0, zIndex: 6 },

    // Rumah Adat Bukit Kanan
    rumahKanan:     { x:  6.37, y: 3.50, w: 1.64, h: 2.00, rotate: 0, zIndex: 6 },

    // Genangan Air & Daun Teratai Kiri Bawah
    genanganAir:    { x:  0.40, y: 5.70, w: 2.33, h: 0.82, rotate: 0, zIndex: 7 },

    // Kawanan Burung Terbang di Atas Buku
    burung:         { x:  2.55, y: 2.50, w: 3.05, h: 1.02, rotate: 0, zIndex: 8 },

    // Buku Terbuka Bercahaya (Pusat Interaktif)
    buku:           { x:  2.13, y: 4.00, w: 3.75, h: 2.07, rotate: 0, zIndex: 12 },

    // Semak & Dedaunan Pojok Kiri & Kanan Bawah
    daunBawahLeft:  { x: -0.20, y: 5.50, w: 2.75, h: 2.50, rotate: 0, flipH: true, zIndex: 14 },
    daunBawahRight: { x:  5.13, y: 5.50, w: 2.89, h: 2.50, rotate: 0, zIndex: 14 },

    // Judul & Subjudul Banner
    saatnyaLanjut:  { x:  1.62, y: 0.61, w: 4.78, h: 1.25, rotate: 0, zIndex: 16 },
    yukLanjut:      { x:  1.23, y: 1.70, w: 5.68, h: 0.72, rotate: 0, zIndex: 16 },
  },

  // ==========================================================
  // HALAMAN 24 (TRANSISI: SAATNYA LANJUT KE CERITA 3)
  // ==========================================================
  page24: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x:  0.00, y: 0.29, w: 2.32, h: 1.59, rotate: 0, zIndex: 2 },
    awanRight:      { x:  5.68, y: 0.14, w: 2.32, h: 1.59, rotate: 0, flipH: true, zIndex: 2 },

    // Pohon Besar Kiri Belakang
    pohonBesar:     { x: -0.19, y: 2.37, w: 1.75, h: 3.14, rotate: 0, zIndex: 4 },

    // Jalan Setapak & Bukit Kuning
    jalan:          { x:  0.00, y: 5.00, w: 8.00, h: 2.64, rotate: 0, zIndex: 5 },

    // Pohon Kecil Kiri Depan
    pohonKecil:     { x:  0.00, y: 3.62, w: 2.00, h: 2.39, rotate: 0, zIndex: 6 },

    // Rumah Adat Bukit Kanan
    rumahKanan:     { x:  6.37, y: 3.50, w: 1.64, h: 2.00, rotate: 0, zIndex: 6 },

    // Genangan Air & Daun Teratai Kiri Bawah
    genanganAir:    { x:  0.40, y: 5.70, w: 2.33, h: 0.82, rotate: 0, zIndex: 7 },

    // Kawanan Burung Terbang di Atas Buku
    burung:         { x:  2.55, y: 2.50, w: 3.05, h: 1.02, rotate: 0, zIndex: 8 },

    // Buku Terbuka Bercahaya (Pusat Interaktif)
    buku:           { x:  2.13, y: 4.00, w: 3.75, h: 2.07, rotate: 0, zIndex: 12 },

    // Semak & Dedaunan Pojok Kiri & Kanan Bawah
    daunBawahLeft:  { x: -0.20, y: 5.50, w: 2.75, h: 2.50, rotate: 0, flipH: true, zIndex: 14 },
    daunBawahRight: { x:  5.13, y: 5.50, w: 2.89, h: 2.50, rotate: 0, zIndex: 14 },

    // Judul & Subjudul Banner
    saatnyaLanjut:  { x:  1.62, y: 0.61, w: 4.78, h: 1.25, rotate: 0, zIndex: 16 },
    yukLanjut:      { x:  1.23, y: 1.70, w: 5.68, h: 0.72, rotate: 0, zIndex: 16 },
  },

  // ==========================================================
  // HALAMAN 25 (CERITA 3: WARISAN YANG HARUS DIJAGA)
  // ==========================================================
  page25: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x: -0.33, y: 0.05, w: 4.14, h: 1.61, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:      { x:  4.34, y: 0.05, w: 4.14, h: 1.61, rotate: 0, zIndex: 2 },

    // Rumah Adat Belakang (Kiri, Gadang, Honai, Kanan)
    gadang:         { x:  1.02, y: 3.32, w: 2.34, h: 2.89, rotate: 0, zIndex: 4 },
    rumahKiri:      { x: -0.25, y: 4.02, w: 3.21, h: 1.72, rotate: 0, zIndex: 5 },
    pohon:          { x: -0.45, y: 2.82, w: 2.60, h: 3.08, rotate: 0, zIndex: 6 },
    honai:          { x:  4.35, y: 3.90, w: 2.58, h: 2.05, rotate: 0, zIndex: 5 },
    rumahKanan:     { x:  5.80, y: 3.55, w: 2.78, h: 2.44, rotate: 0, zIndex: 5 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput: { x: -0.29, y: 5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 9 },

    // 4 Segmen Pagar Kayu Bawah (tumpuk tiang ujung merata tanpa celah)
    pagar1:         { x: -0.09, y: 6.86, w: 2.71, h: 1.44, rotate: 0, zIndex: 14 },
    pagar2:         { x:  2.45, y: 6.86, w: 2.71, h: 1.44, rotate: 0, zIndex: 14 },
    pagar3:         { x:  4.99, y: 6.86, w: 2.71, h: 1.44, rotate: 0, zIndex: 14 },
    pagar4:         { x:  7.53, y: 6.86, w: 2.71, h: 1.44, rotate: 0, zIndex: 14 },

    // 4 Tokoh Sahabat Nusantara (Naya, Rafi, Sinta, Danu)
    charNaya:       { x:  0.69, y: 4.02, w: 1.60, h: 3.52, rotate: 0, zIndex: 15 },
    charRafi:       { x:  2.42, y: 3.80, w: 1.51, h: 3.84, rotate: 0, zIndex: 15 },
    charSinta:      { x:  4.06, y: 3.99, w: 1.57, h: 3.46, rotate: 0, zIndex: 15 },
    charDanu:       { x:  5.52, y: 3.60, w: 1.80, h: 3.84, rotate: 0, zIndex: 15 },

    // Kupu-kupu Kiri & Kanan Atas
    kupuLeft:       { x:  0.04, y: 1.01, w: 1.53, h: 1.56, rotate: 0, zIndex: 16 },
    kupuRight:      { x:  6.40, y: 1.01, w: 1.53, h: 1.56, rotate: 0, flipH: true, zIndex: 16 },

    // Judul Utama: WARISAN YANG HARUS DIJAGA
    warisanTitle:   { x:  1.44, y: 0.80, w: 5.20, h: 2.06, rotate: 0, zIndex: 18 },
  },

  // ==========================================================
  // HALAMAN 25 (CERITA 3: WARISAN YANG HARUS DIJAGA)
  // ==========================================================
  page25: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x: -0.10, y: 0.05, w: 4.14, h: 1.61, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:      { x:  3.96, y: 0.05, w: 4.14, h: 1.61, rotate: 0, zIndex: 2 },

    // Rumah Adat Belakang (Kiri, Gadang, Honai, Kanan)
    gadang:         { x:  1.02, y: 3.32, w: 2.34, h: 2.89, rotate: 0, zIndex: 4 },
    rumahKiri:      { x: -0.25, y: 4.02, w: 3.21, h: 1.72, rotate: 0, zIndex: 5 },
    pohon:          { x: -0.45, y: 2.82, w: 2.60, h: 3.08, rotate: 0, zIndex: 6 },
    honai:          { x:  4.35, y: 3.90, w: 2.58, h: 2.05, rotate: 0, zIndex: 5 },
    rumahKanan:     { x:  5.80, y: 3.55, w: 2.78, h: 2.44, rotate: 0, zIndex: 5 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput: { x: -0.29, y: 5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 9 },

    // 4 Segmen Pagar Kayu Bawah (tumpuk tiang ujung merata tanpa celah)
    pagar1:         { x: -0.09, y: 6.86, w: 2.71, h: 1.44, rotate: 0, zIndex: 14 },
    pagar2:         { x:  2.45, y: 6.86, w: 2.71, h: 1.44, rotate: 0, zIndex: 14 },
    pagar3:         { x:  4.99, y: 6.86, w: 2.71, h: 1.44, rotate: 0, zIndex: 14 },
    pagar4:         { x:  7.53, y: 6.86, w: 2.71, h: 1.44, rotate: 0, zIndex: 14 },

    // 4 Tokoh Sahabat Nusantara (Naya, Rafi, Sinta, Danu)
    charNaya:       { x:  0.69, y: 4.02, w: 1.60, h: 3.52, rotate: 0, zIndex: 15 },
    charRafi:       { x:  2.42, y: 3.80, w: 1.51, h: 3.84, rotate: 0, zIndex: 15 },
    charSinta:      { x:  4.06, y: 3.99, w: 1.57, h: 3.46, rotate: 0, zIndex: 15 },
    charDanu:       { x:  5.52, y: 3.60, w: 1.80, h: 3.84, rotate: 0, zIndex: 15 },

    // Kupu-kupu Kiri & Kanan Atas
    kupuLeft:       { x:  0.04, y: 1.01, w: 1.53, h: 1.56, rotate: 0, zIndex: 16 },
    kupuRight:      { x:  6.40, y: 1.01, w: 1.53, h: 1.56, rotate: 0, flipH: true, zIndex: 16 },

    // Judul Utama: WARISAN YANG HARUS DIJAGA
    warisanTitle:   { x:  1.44, y: 0.80, w: 5.20, h: 2.06, rotate: 0, zIndex: 18 },
  },

  // ==========================================================
  // HALAMAN 26 (CERITA 3: TUGAS KEBERAGAMAN BUDAYA)
  // ==========================================================
  page26: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x: -0.35, y: 0.00, w: 3.70, h: 1.44, rotate: 0, zIndex: 2 },
    awanRight:      { x:  4.40, y: 0.22, w: 4.14, h: 1.62, rotate: 0, flipH: true, zIndex: 2 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput: { x: -0.29, y: 5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },

    // Rumah Adat Nusantara & Pohon Latar
    gadang:         { x:  0.92, y: 3.68, w: 1.80, h: 2.21, rotate: 0, zIndex: 5 },
    rumahKiri:      { x: -1.04, y: 4.39, w: 3.20, h: 1.72, rotate: 0, zIndex: 6 },
    honai:          { x:  5.22, y: 3.66, w: 2.35, h: 1.87, rotate: 0, zIndex: 6 },
    pohon:          { x: -1.04, y: 3.40, w: 2.34, h: 2.77, rotate: 0, zIndex: 7 },
    rumahKanan:     { x:  6.28, y: 3.48, w: 2.78, h: 2.43, rotate: 0, zIndex: 7 },

    // Jalan Batu Setapak Kanan
    jalanBatu:      { x:  4.33, y: 5.54, w: 2.60, h: 3.01, rotate: 0, zIndex: 9 },

    // Pagar Kayu Kiri & Kanan
    pagarLeft:      { x:  0.00, y: 5.72, w: 1.65, h: 0.88, rotate: 0, zIndex: 10 },
    pagarRight:     { x:  6.35, y: 5.66, w: 1.65, h: 0.88, rotate: 0, zIndex: 10 },

    // Tikar Kotak Kuning & 4 Anak Sahabat Nusantara
    karpet:         { x:  1.52, y: 6.24, w: 3.82, h: 1.05, rotate: 0, zIndex: 11 },
    empatAnak:      { x:  1.66, y: 5.24, w: 3.56, h: 1.99, rotate: 0, zIndex: 12 },

    // Bunga Lili Bawah Kiri & Kanan
    bungaLeft:      { x: -0.20, y: 6.68, w: 2.02, h: 1.33, rotate: 0, zIndex: 15 },
    bungaRight:     { x:  6.41, y: 6.69, w: 1.98, h: 1.31, rotate: 0, zIndex: 15 },

    // Teks Narasi Cerita (Gambar Canva teks-cerita.png)
    teksCerita:     { x:  0.59, y: 1.44, w: 7.05, h: 2.75, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // HALAMAN 27 (CERITA 3: MULAI BERPIKIR MENJAGA BUDAYA)
  // ==========================================================
  page27: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x: -1.10, y: -0.02, w: 3.85, h: 1.50, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:      { x:  4.70, y:  0.14, w: 4.14, h: 1.62, rotate: 0, zIndex: 2 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput: { x: -0.29, y:  5.26, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },

    // Rumah Adat Kiri & Kanan + Pohon Kanan
    gadang:         { x:  0.18, y:  3.68, w: 1.63, h: 2.01, rotate: 0, zIndex: 5 },
    rumahKiri:      { x: -0.49, y:  4.30, w: 1.73, h: 1.51, rotate: 0, zIndex: 6 },
    honai:          { x:  5.01, y:  4.24, w: 1.54, h: 1.22, rotate: 0, zIndex: 5 },
    rumahKanan:     { x:  5.72, y:  4.00, w: 3.20, h: 1.72, rotate: 0, zIndex: 6 },
    pohon:          { x:  6.54, y:  3.22, w: 2.46, h: 2.92, rotate: 0, zIndex: 7 },
    rumputKanan:    { x:  4.55, y:  5.36, w: 3.55, h: 1.25, rotate: 0, zIndex: 8 },

    // Pagar Kayu Kiri (2 segmen sambung) & Kanan
    pagarLeft1:     { x: -0.08, y:  5.48, w: 1.43, h: 0.76, rotate: 0, zIndex: 10 },
    pagarLeft2:     { x:  1.16, y:  5.48, w: 1.43, h: 0.76, rotate: 0, zIndex: 10 },
    pagarRight:     { x:  6.46, y:  6.14, w: 1.60, h: 0.85, rotate: 0, zIndex: 10 },

    // Tikar Kotak Kuning & 4 Anak Berdiskusi
    karpet:         { x:  2.62, y:  5.78, w: 3.44, h: 1.08, rotate: 0, zIndex: 11 },
    empatAnak:      { x:  2.66, y:  5.05, w: 3.07, h: 1.72, rotate: 0, zIndex: 12 },

    // Bunga Lili Bawah Kiri & Kanan
    bungaLeft:      { x: -0.21, y:  6.68, w: 2.02, h: 1.33, rotate: 0, zIndex: 15 },
    bungaRight:     { x:  6.40, y:  6.68, w: 2.02, h: 1.33, rotate: 0, zIndex: 15 },

    // Teks Narasi Cerita (Gambar Canva teks-cerita.png)
    teksCerita:     { x:  0.88, y:  1.61, w: 6.80, h: 2.80, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // HALAMAN 28 (MISI CERITA 3: POJOK BUDAYA)
  // ==========================================================
  page28: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x: -0.44, y: 0.00, w: 2.63, h: 1.03, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:      { x:  5.79, y: 0.00, w: 2.63, h: 1.03, rotate: 0, zIndex: 2 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput: { x: -0.29, y: 5.28, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },

    // Rumah Adat Kiri & Pohon Latar
    joglo:          { x:  1.02, y: 3.58, w: 3.08, h: 1.65, rotate: 0, zIndex: 5 },
    gadang:         { x:  0.22, y: 3.80, w: 1.44, h: 1.78, rotate: 0, zIndex: 6 },
    pohon:          { x: -0.88, y: 3.12, w: 2.18, h: 2.58, rotate: 0, zIndex: 7 },
    julangNgapak:   { x: -0.36, y: 4.40, w: 1.53, h: 1.33, rotate: 0, zIndex: 8 },
    honai:          { x:  1.02, y: 4.62, w: 1.24, h: 0.98, rotate: 0, zIndex: 8 },

    // Pagar Kayu Kiri & Kanan
    pagarLeft1:     { x: -0.08, y: 5.48, w: 1.43, h: 0.76, rotate: 0, zIndex: 10 },
    pagarLeft2:     { x:  1.16, y: 5.48, w: 1.43, h: 0.76, rotate: 0, zIndex: 10 },
    pagarRight1:    { x:  5.70, y: 6.56, w: 1.18, h: 0.62, rotate: 0, zIndex: 10 },
    pagarRight2:    { x:  6.72, y: 6.56, w: 1.18, h: 0.62, rotate: 0, zIndex: 10 },

    // Bunga Lili Bawah Kiri & Kanan
    bungaLeft:      { x: -0.21, y: 6.68, w: 2.02, h: 1.33, rotate: 0, zIndex: 15 },
    bungaRight:     { x:  6.40, y: 6.68, w: 2.02, h: 1.33, rotate: 0, zIndex: 15 },

    // Kartu Misi, Cerita, Pertanyaan & Pilihan Jawaban
    kartuMisi:       { x: 2.37, y: 0.56, w: 3.27, h: 0.89, rotate: 0, zIndex: 18 },
    kartuCerita:     { x: 1.04, y: 1.41, w: 5.88, h: 1.38, rotate: 0, zIndex: 18 },
    kartuPertanyaan: { x: 2.26, y: 2.50, w: 3.43, h: 1.92, rotate: 0, zIndex: 19 },
    templateJawaban: { x: 1.51, y: 4.28, w: 5.34, h: 2.91, rotate: 0, zIndex: 18 },
    optionA:         { x: 1.80, y: 4.86, w: 4.83, h: 0.53, rotate: 0, zIndex: 20 },
    optionB:         { x: 1.80, y: 5.48, w: 4.85, h: 0.53, rotate: 0, zIndex: 20 },
    optionC:         { x: 1.80, y: 6.14, w: 4.83, h: 0.41, rotate: 0, zIndex: 20 },
  },

  p28Feedback: {
    awanLeft:       { x: -0.44, y: 0.00, w: 2.63, h: 1.03, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:      { x:  5.79, y: 0.00, w: 2.63, h: 1.03, rotate: 0, zIndex: 2 },
    hamparanRumput: { x: -0.29, y: 5.28, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },
    gadang:         { x:  0.36, y: 3.83, w: 1.27, h: 1.56, rotate: 0, zIndex: 5 },
    pohon:          { x: -0.87, y: 3.20, w: 1.99, h: 2.36, rotate: 0, zIndex: 6 },
    julangNgapak:   { x: -0.36, y: 4.40, w: 1.53, h: 1.33, rotate: 0, zIndex: 7 },
    honai:          { x:  1.02, y: 4.71, w: 1.07, h: 0.84, rotate: 0, zIndex: 7 },
    pagarLeft1:     { x: -0.08, y: 5.48, w: 1.43, h: 0.76, rotate: 0, zIndex: 10 },
    pagarLeft2:     { x:  1.16, y: 5.48, w: 1.43, h: 0.76, rotate: 0, zIndex: 10 },
    pagarRight1:    { x:  5.68, y: 6.59, w: 1.16, h: 0.61, rotate: 0, zIndex: 10 },
    pagarRight2:    { x:  6.68, y: 6.59, w: 1.16, h: 0.61, rotate: 0, zIndex: 10 },
    bungaLeft:      { x: -0.21, y: 6.68, w: 2.02, h: 1.33, rotate: 0, zIndex: 15 },
    bungaRight:     { x:  6.40, y: 6.68, w: 2.02, h: 1.33, rotate: 0, zIndex: 15 },

    // Benar
    jawabanBenar:   { x:  1.54, y: 1.51, w: 4.73, h: 1.24, rotate: 0, zIndex: 20 },
    misiBerhasil:   { x:  1.86, y: 2.39, w: 4.19, h: 3.00, rotate: 0, zIndex: 19 },

    // Salah
    jawabanSalah:   { x:  1.93, y: 1.70, w: 4.15, h: 1.08, rotate: 0, zIndex: 20 },
    belumTepat:     { x:  1.95, y: 2.44, w: 4.19, h: 3.00, rotate: 0, zIndex: 19 },

    // Tombol Aksi Bawah (Lanjut Cerita / Coba Lagi)
    actionBtn:      { x:  2.47, y: 5.73, w: 2.97, h: 1.11, rotate: 0, zIndex: 22 },
  },

  // ==========================================================
  // HALAMAN 29 (CERITA 3: POJOK BUDAYA INDONESIA DI DEPAN KELAS)
  // ==========================================================
  page29: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x: -1.35, y: 0.06, w: 3.57, h: 1.39, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:      { x:  5.78, y: 0.06, w: 3.57, h: 1.39, rotate: 0, zIndex: 2 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput: { x: -0.29, y: 5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },

    // Rumah Adat, Sekolah & Pohon Latar
    gadang:         { x: -0.27, y: 3.89, w: 1.55, h: 1.91, rotate: 0, zIndex: 5 },
    sekolah:        { x:  4.66, y: 3.50, w: 3.39, h: 2.17, rotate: 0, zIndex: 6 },
    pohon:          { x:  6.74, y: 3.20, w: 2.42, h: 2.87, rotate: 0, zIndex: 7 },

    // Pagar Kayu Kiri (di belakang Julang Ngapak)
    pagarLeft1:     { x: -0.49, y: 5.48, w: 1.41, h: 0.76, rotate: 0, zIndex: 7 },
    pagarLeft2:     { x:  0.72, y: 5.48, w: 1.41, h: 0.76, rotate: 0, zIndex: 7 },

    // Rumah Julang Ngapak
    julangNgapak:   { x:  0.95, y: 4.43, w: 1.73, h: 1.51, rotate: 0, zIndex: 8 },

    // Siswi & Siswa SD di Latar Tengah
    siswiSd:        { x:  2.63, y: 4.92, w: 0.33, h: 0.76, rotate: 0, zIndex: 10 },
    anakSd:         { x:  3.45, y: 4.90, w: 0.37, h: 0.74, rotate: 0, zIndex: 10 },

    // 3 Teman Kiri & Papan Mading Pojok Budaya + 4 Sahabat
    tigaOrangKiri:  { x:  0.98, y: 5.16, w: 1.74, h: 1.55, rotate: 0, zIndex: 12 },
    mading:         { x:  2.96, y: 4.72, w: 5.00, h: 2.80, rotate: 0, zIndex: 12 },

    // Bunga Lili Bawah Kiri & Kanan
    bungaLeft:      { x: -0.21, y: 6.68, w: 2.02, h: 1.33, rotate: 0, zIndex: 15 },
    bungaRight:     { x:  6.19, y: 6.69, w: 2.02, h: 1.33, rotate: 0, zIndex: 15 },

    // Teks Narasi Cerita (Gambar Canva teks-cerita.png)
    teksCerita:     { x:  0.60, y: 1.15, w: 7.05, h: 2.98, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // HALAMAN 30 (CERITA 3: ANTUSIASME TEMAN-TEMAN DI POJOK BUDAYA)
  // ==========================================================
  page30: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x: -0.46, y: -0.02, w: 3.70, h: 1.45, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:      { x:  4.66, y:  0.02, w: 3.70, h: 1.45, rotate: 0, zIndex: 2 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput: { x: -0.29, y:  5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },

    // Pohon Kanan, Rumah Adat Kanan & Sekolah Kiri
    pohonRight:     { x:  7.04, y:  2.78, w: 2.30, h: 2.72, rotate: 0, zIndex: 5 },
    joglo:          { x:  5.12, y:  3.62, w: 3.20, h: 1.71, rotate: 0, zIndex: 6 },
    sekolah:        { x: -0.48, y:  3.39, w: 3.70, h: 2.37, rotate: 0, zIndex: 6 },
    honai:          { x:  6.58, y:  4.29, w: 1.52, h: 1.20, rotate: 0, zIndex: 7 },
    julangNgapak:   { x:  7.06, y:  4.38, w: 1.68, h: 1.47, rotate: 0, zIndex: 8 },

    // Rumput & Bunga Kecil di Latar Tengah
    rumputMid:      { x:  2.65, y:  5.02, w: 0.65, h: 0.34, rotate: 0, zIndex: 7 },
    bungaMid:       { x:  5.20, y:  4.95, w: 1.00, h: 0.66, rotate: 0, zIndex: 8 },

    // Pagar Kayu Kiri (di belakang Pohon Kiri & Siswa)
    pagarLeft1:     { x: -0.08, y:  5.49, w: 1.43, h: 0.77, rotate: 0, zIndex: 8 },
    pagarLeft2:     { x:  1.24, y:  5.49, w: 1.43, h: 0.77, rotate: 0, zIndex: 8 },

    // Pohon Rindang Kiri (batang di depan pagar kiri)
    pohonLeft:      { x: -1.28, y:  3.14, w: 2.40, h: 2.84, rotate: 0, zIndex: 9 },

    // Bendera Merah Putih Kecil Membentang di Tengah-Kanan
    bendera1:       { x:  3.23, y:  4.51, w: 1.08, h: 0.31, rotate: 0, zIndex: 10 },
    bendera2:       { x:  4.34, y:  4.51, w: 1.08, h: 0.31, rotate: 0, zIndex: 10 },
    bendera3:       { x:  5.42, y:  4.51, w: 1.12, h: 0.33, rotate: 0, zIndex: 10 },
    bendera4:       { x:  6.54, y:  4.51, w: 1.20, h: 0.35, rotate: 0, zIndex: 10 },

    // Papan Pojok Budaya Indonesia + 4 Sahabat Nusantara (Naya, Rafi, Sinta, Danu)
    pojokBudaya:    { x:  1.91, y:  4.94, w: 4.30, h: 2.52, rotate: 0, zIndex: 12 },

    // Teman-teman Penonton Kiri (4 anak)
    siswaSdTas:     { x: -0.08, y:  5.76, w: 0.64, h: 1.56, rotate: 0, zIndex: 13 },
    siswiSdHijab:   { x:  0.54, y:  5.75, w: 0.49, h: 1.56, rotate: 0, zIndex: 13 },
    siswaSdKebaya:  { x:  1.06, y:  5.73, w: 0.49, h: 1.61, rotate: 0, zIndex: 13 },
    siswiSdTas:     { x:  1.58, y:  5.76, w: 0.60, h: 1.58, rotate: 0, zIndex: 13 },

    // Teman-teman Penonton Kanan
    siswiSdKebaya:  { x:  5.86, y:  5.56, w: 0.78, h: 1.64, rotate: 0, zIndex: 14 },
    siswiSdBuku:    { x:  6.64, y:  5.57, w: 0.58, h: 1.71, rotate: 0, zIndex: 14 },

    // Bunga Lili Bawah Kiri & Kanan
    bungaLeft:      { x: -0.21, y:  6.69, w: 2.00, h: 1.32, rotate: 0, zIndex: 16 },
    bungaRight:     { x:  6.42, y:  6.69, w: 2.00, h: 1.32, rotate: 0, zIndex: 16 },

    // Teks Narasi Cerita (Gambar Canva teks-cerita.png)
    teksCerita:     { x:  0.66, y:  1.45, w: 6.73, h: 2.17, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // HALAMAN 31 (CERITA 3: POJOK BUDAYA SELESAI & PENUTUP CERITA 3)
  // ==========================================================
  page31: {
    // Awan Kiri & Kanan Atas
    awanLeft:       { x: -0.54, y: -0.05, w: 3.40, h: 1.32, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:      { x:  4.21, y:  0.02, w: 4.20, h: 1.64, rotate: 0, zIndex: 2 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput: { x: -0.29, y:  5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },

    // Sekolah Kiri & Rumah Adat Kanan (Joglo, Honai, Gadang)
    sekolah:        { x: -0.13, y:  3.26, w: 3.90, h: 2.50, rotate: 0, zIndex: 5 },
    joglo:          { x:  5.12, y:  3.65, w: 3.30, h: 1.77, rotate: 0, zIndex: 5 },
    honai:          { x:  6.45, y:  4.44, w: 1.52, h: 1.20, rotate: 0, zIndex: 6 },
    gadang:         { x:  7.10, y:  4.30, w: 1.10, h: 1.35, rotate: 0, zIndex: 7 },

    // Pohon Rindang Kiri & Kanan
    pohonLeft:      { x: -1.25, y:  3.22, w: 2.50, h: 2.96, rotate: 0, zIndex: 8 },
    pohonRight:     { x:  6.78, y:  3.42, w: 2.20, h: 2.61, rotate: 0, zIndex: 8 },

    // Bunga & Rumput Latar Tengah/Kanan
    bungaMid:       { x:  2.94, y:  5.06, w: 0.72, h: 0.47, rotate: 0, zIndex: 9 },
    rumputMid:      { x:  3.40, y:  5.02, w: 0.78, h: 0.41, rotate: 0, zIndex: 9 },
    rumputRight:    { x:  7.30, y:  5.60, w: 0.90, h: 0.47, rotate: 0, zIndex: 9 },

    // Untaian Bendera Merah Putih Kecil Membentang
    bendera1:       { x:  3.45, y:  4.16, w: 1.10, h: 0.32, rotate: -5, zIndex: 10 },
    bendera2:       { x:  4.52, y:  4.24, w: 1.28, h: 0.37, rotate:  5, zIndex: 10 },
    bendera3:       { x:  5.82, y:  4.29, w: 1.24, h: 0.36, rotate: -4, zIndex: 10 },

    // Anak-anak Menari & Bermusik di Depan Sekolah (di belakang pagar kiri)
    orangRamaiKiri: { x:  0.26, y:  4.50, w: 2.86, h: 1.61, rotate: 0, zIndex: 10 },

    // Papan Penunjuk Arah (R. KELAS / POJOK BUDAYA)
    penunjukArah:   { x:  2.80, y:  4.29, w: 1.50, h: 1.46, rotate: 0, zIndex: 11 },

    // Pagar Kayu Kiri (di depan anak-anak kiri & pohon kiri)
    pagarLeft1:     { x: -0.08, y:  5.66, w: 1.45, h: 0.76, rotate: 0, zIndex: 12 },
    pagarLeft2:     { x:  1.34, y:  5.66, w: 1.45, h: 0.76, rotate: 0, zIndex: 12 },

    // Keramaian Guru, Teman-teman & 4 Sahabat Nusantara di Pojok Budaya
    orangRamai:     { x:  3.12, y:  4.72, w: 5.04, h: 2.84, rotate: 0, zIndex: 13 },

    // Pagar Kayu Bawah Kanan (di depan kaki keramaian kanan)
    pagarRight1:    { x:  4.62, y:  6.72, w: 1.15, h: 0.61, rotate: 0, zIndex: 14 },
    pagarRight2:    { x:  5.74, y:  6.72, w: 1.15, h: 0.61, rotate: 0, zIndex: 14 },
    pagarRight3:    { x:  6.86, y:  6.72, w: 1.15, h: 0.61, rotate: 0, zIndex: 14 },

    // Bunga Lili Bawah Kiri & Kanan
    bungaLeft:      { x: -0.21, y:  6.69, w: 2.00, h: 1.32, rotate: 0, zIndex: 16 },
    bungaRight:     { x:  6.32, y:  6.69, w: 2.00, h: 1.32, rotate: 0, zIndex: 16 },

    // Teks Narasi Cerita (Gambar Canva teks-cerita.png)
    teksCerita:     { x:  0.62, y:  1.30, w: 6.75, h: 2.44, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // HALAMAN 32 (KUIS CERITA 3 - SOAL 1)
  // ==========================================================
  page32: {
    // Awan Kiri & Kanan Atas
    awanLeft:        { x: -0.45, y:  0.00, w: 2.65, h: 1.04, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:       { x:  5.81, y:  0.02, w: 2.60, h: 1.02, rotate: 0, zIndex: 2 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput:  { x: -0.29, y:  5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },

    // Sekolah, Pohon & Rumah Adat Latar
    sekolah:         { x: -0.92, y:  3.30, w: 3.60, h: 2.31, rotate: 0, zIndex: 5 },
    pohonRight:      { x:  6.75, y:  2.11, w: 2.50, h: 2.96, rotate: 0, zIndex: 5 },
    honai:           { x:  6.50, y:  4.25, w: 1.50, h: 1.19, rotate: 0, zIndex: 6 },
    pohonLeft:       { x: -1.18, y:  2.78, w: 2.40, h: 2.85, rotate: 0, zIndex: 7 },
    julangNgapak:    { x:  7.02, y:  4.32, w: 1.80, h: 1.57, rotate: 0, zIndex: 7 },
    rumputRight:     { x:  7.39, y:  5.30, w: 1.08, h: 0.57, rotate: 0, zIndex: 8 },

    // Pagar Kayu & Batu Kiri & Kanan Bawah
    pagarLeft:       { x: -0.24, y:  6.29, w: 2.94, h: 1.73, rotate: 0, zIndex: 14 },
    pagarRight:      { x:  5.31, y:  6.29, w: 2.94, h: 1.73, rotate: 0, zIndex: 14 },

    // Banner Judul KUIS CERITA 3 SOAL 1 & Tanda Kuis Pojok Kanan Atas
    kartuKuis:       { x:  1.95, y:  0.00, w: 4.20, h: 0.92, rotate: 0, zIndex: 16 },
    tandaKuis:       { x:  6.90, y:  0.32, w: 0.60, h: 0.60, rotate: 0, zIndex: 18 },

    // Kartu Pertanyaan Putih + Ilustrasi Kucing
    kartuPertanyaan: { x: -0.08, y:  0.34, w: 8.05, h: 8.05, rotate: 0, zIndex: 12 },

    // Pilihan Jawaban Interaktif (PNG Canva A, B, C)
    optionA:         { x:  1.42, y:  3.76, w: 5.64, h: 0.76, rotate: 0, zIndex: 20 },
    optionB:         { x:  1.42, y:  4.62, w: 5.60, h: 0.52, rotate: 0, zIndex: 20 },
    optionC:         { x:  1.39, y:  5.30, w: 5.68, h: 0.52, rotate: 0, zIndex: 20 },
  },

  p32Feedback: {
    awanLeft:        { x: -0.45, y:  0.00, w: 2.65, h: 1.04, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:       { x:  5.81, y:  0.02, w: 2.60, h: 1.02, rotate: 0, zIndex: 2 },
    hamparanRumput:  { x: -0.29, y:  5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },
    sekolah:         { x: -0.92, y:  3.30, w: 3.60, h: 2.31, rotate: 0, zIndex: 5 },
    pohonRight:      { x:  6.75, y:  2.11, w: 2.50, h: 2.96, rotate: 0, zIndex: 5 },
    honai:           { x:  6.50, y:  4.25, w: 1.50, h: 1.19, rotate: 0, zIndex: 6 },
    pohonLeft:       { x: -1.18, y:  2.78, w: 2.40, h: 2.85, rotate: 0, zIndex: 7 },
    julangNgapak:    { x:  7.02, y:  4.32, w: 1.80, h: 1.57, rotate: 0, zIndex: 7 },
    rumputRight:     { x:  7.39, y:  5.30, w: 1.08, h: 0.57, rotate: 0, zIndex: 8 },
    kartuKuis:       { x:  1.95, y:  0.00, w: 4.20, h: 0.83, rotate: 0, zIndex: 16 },
    statusPill:      { x:  2.08, y:  0.96, w: 4.08, h: 1.96, rotate: 0, zIndex: 18 },
    cardPesan:       { x:  0.69, y:  1.73, w: 6.75, h: 6.75, rotate: 0, zIndex: 14 },
  },

  // ==========================================================
  // HALAMAN 33 (KUIS CERITA 3 - SOAL 2)
  // ==========================================================
  page33: {
    // Awan Kiri & Kanan Atas
    awanLeft:        { x: -0.45, y:  0.00, w: 2.65, h: 1.04, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:       { x:  5.81, y:  0.02, w: 2.60, h: 1.02, rotate: 0, zIndex: 2 },

    // Hamparan Padang Rumput Hijau
    hamparanRumput:  { x: -0.29, y:  5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },

    // Sekolah, Pohon, Rumah Adat, Jalan Batu & Papan Kayu Latar
    sekolah:         { x: -0.92, y:  3.30, w: 3.60, h: 2.31, rotate: 0, zIndex: 5 },
    pohonRight:      { x:  6.75, y:  2.11, w: 2.50, h: 2.96, rotate: 0, zIndex: 5 },
    honai:           { x:  6.50, y:  4.25, w: 1.50, h: 1.19, rotate: 0, zIndex: 6 },
    pohonLeft:       { x: -1.18, y:  2.78, w: 2.40, h: 2.85, rotate: 0, zIndex: 7 },
    julangNgapak:    { x:  7.02, y:  4.32, w: 1.80, h: 1.57, rotate: 0, zIndex: 7 },
    rumputRight:     { x:  7.39, y:  5.30, w: 1.08, h: 0.57, rotate: 0, zIndex: 8 },
    jalanBatu:       { x:  5.55, y:  5.58, w: 2.45, h: 2.83, rotate: 0, zIndex: 9 },
    sing:            { x:  5.72, y:  5.18, w: 1.25, h: 1.82, rotate: 0, zIndex: 10 },

    // Pagar Kayu & Batu Kiri & Kanan Bawah
    pagarLeft:       { x: -0.40, y:  6.22, w: 3.34, h: 1.96, rotate: 0, zIndex: 14 },
    pagarRight:      { x:  4.99, y:  6.16, w: 3.40, h: 1.99, rotate: 0, zIndex: 14 },

    // Banner Judul KUIS CERITA 3 SOAL 2 & Tanda Kuis Pojok Kanan Atas
    kartuKuis:       { x:  1.95, y:  0.00, w: 4.20, h: 0.92, rotate: 0, zIndex: 16 },
    tandaKuis:       { x:  6.90, y:  0.32, w: 0.60, h: 0.60, rotate: 0, zIndex: 18 },

    // Kartu Pertanyaan Putih + Ilustrasi Kucing
    kartuPertanyaan: { x: -0.08, y:  0.22, w: 8.24, h: 8.24, rotate: 0, zIndex: 12 },

    // Pilihan Jawaban Interaktif (PNG Canva A, B, C — A & B 1 baris, C 2 baris)
    optionA:         { x:  1.35, y:  3.90, w: 5.66, h: 0.52, rotate: 0, zIndex: 20 },
    optionB:         { x:  1.35, y:  4.57, w: 5.51, h: 0.58, rotate: 0, zIndex: 20 },
    optionC:         { x:  1.35, y:  5.14, w: 5.51, h: 0.79, rotate: 0, zIndex: 20 },
  },

  p33Feedback: {
    awanLeft:        { x: -0.45, y:  0.00, w: 2.65, h: 1.04, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:       { x:  5.81, y:  0.02, w: 2.60, h: 1.02, rotate: 0, zIndex: 2 },
    hamparanRumput:  { x: -0.29, y:  5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },
    sekolah:         { x: -0.92, y:  3.30, w: 3.60, h: 2.31, rotate: 0, zIndex: 5 },
    pohonRight:      { x:  6.75, y:  2.11, w: 2.50, h: 2.96, rotate: 0, zIndex: 5 },
    honai:           { x:  6.50, y:  4.25, w: 1.50, h: 1.19, rotate: 0, zIndex: 6 },
    pohonLeft:       { x: -1.18, y:  2.78, w: 2.40, h: 2.85, rotate: 0, zIndex: 7 },
    julangNgapak:    { x:  7.02, y:  4.32, w: 1.80, h: 1.57, rotate: 0, zIndex: 7 },
    rumputRight:     { x:  7.39, y:  5.30, w: 1.08, h: 0.57, rotate: 0, zIndex: 8 },
    jalanBatu:       { x:  5.35, y:  5.65, w: 2.45, h: 2.83, rotate: 0, zIndex: 9 },
    sing:            { x:  5.02, y:  5.15, w: 1.32, h: 1.92, rotate: 0, zIndex: 10 },
    pagarLeft:       { x: -0.21, y:  6.48, w: 2.98, h: 1.75, rotate: 0, zIndex: 15 },
    pagarRight:      { x:  5.15, y:  6.42, w: 2.92, h: 1.71, rotate: 0, zIndex: 15 },
    kartuKuis:       { x:  1.95, y:  0.00, w: 4.20, h: 0.89, rotate: 0, zIndex: 16 },
    statusPillRight: { x:  2.11, y:  0.80, w: 3.90, h: 2.00, rotate: 0, zIndex: 18 },
    statusPillWrong: { x:  2.08, y:  0.83, w: 3.72, h: 1.95, rotate: 0, zIndex: 18 },
    cardPesan:       { x:  0.66, y:  1.26, w: 6.70, h: 6.70, rotate: 0, zIndex: 14 },
  },

  // ==========================================================
  // HALAMAN 34 (REFLEKSI BERSAMA)
  // ==========================================================
  page34: {
    awanLeft:              { x: -0.05, y: -0.04, w: 4.10, h: 1.60, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:             { x:  4.00, y: -0.04, w: 4.10, h: 1.60, rotate: 0, zIndex: 2 },
    gadang:                { x:  0.20, y:  4.10, w: 1.48, h: 1.82, rotate: 0, zIndex: 3 },
    pohon:                 { x: -0.75, y:  2.95, w: 2.38, h: 2.82, rotate: 0, zIndex: 4 },
    julangNgapak:          { x:  6.50, y:  3.46, w: 2.40, h: 2.10, rotate: 0, zIndex: 4 },
    hamparanRumput:        { x: -0.18, y:  5.16, w: 8.36, h: 2.88, rotate: 0, zIndex: 5 },
    kartuRefleksiBersama:  { x:  0.88, y:  0.62, w: 7.40, h: 6.78, rotate: 0, zIndex: 12 },
    inputLine1:            { x:  1.86, y:  4.50, w: 4.38, h: 0.44, rotate: 0, zIndex: 18 },
    inputLine2:            { x:  1.86, y:  5.22, w: 4.38, h: 0.44, rotate: 0, zIndex: 18 },
    inputLine3:            { x:  1.86, y:  5.93, w: 4.38, h: 0.44, rotate: 0, zIndex: 18 },
  },

  // ==========================================================
  // HALAMAN 35 (PESAN UTAMA)
  // ==========================================================
  page35: {
    awanLeft:        { x: -0.05, y: -0.04, w: 4.10, h: 1.60, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:       { x:  4.00, y: -0.04, w: 4.10, h: 1.60, rotate: 0, zIndex: 2 },
    daunAtasLeft:    { x: -0.04, y: -0.04, w: 2.95, h: 3.03, rotate: 0, flipH: true, zIndex: 4 },
    daunAtasRight:   { x:  5.09, y: -0.04, w: 2.95, h: 3.03, rotate: 0, zIndex: 4 },
    gadang:          { x:  0.32, y:  3.30, w: 2.30, h: 2.83, rotate: 0, zIndex: 4 },
    pohonLeft:       { x: -0.68, y:  3.24, w: 2.40, h: 2.85, rotate: 0, zIndex: 5 },
    honai:           { x:  4.62, y:  4.26, w: 2.38, h: 1.89, rotate: 0, zIndex: 4 },
    julangNgapak:    { x:  6.18, y:  3.82, w: 2.65, h: 2.32, rotate: 0, zIndex: 5 },
    hamparanRumput:  { x: -0.18, y:  5.16, w: 8.36, h: 2.88, rotate: 0, zIndex: 6 },
    pesanUtama:      { x:  0.93, y:  0.37, w: 6.24, h: 3.33, rotate: 0, zIndex: 12 },
  },

  // ==========================================================
  // HALAMAN 36 (GLOSARIUM)
  // ==========================================================
  page36: {
    awanLeft:        { x: -0.05, y: -0.04, w: 4.10, h: 1.60, rotate: 0, flipH: true, zIndex: 2 },
    awanRight:       { x:  4.00, y: -0.04, w: 4.10, h: 1.60, rotate: 0, zIndex: 2 },
    burung1:         { x:  0.50, y:  0.06, w: 1.05, h: 1.05, rotate: 0, zIndex: 5 },
    burung2:         { x:  4.74, y:  0.94, w: 0.95, h: 0.95, rotate: 0, zIndex: 5 },
    burung3:         { x:  5.88, y:  0.06, w: 1.92, h: 1.92, rotate: 0, zIndex: 6 },
    gadang:          { x:  0.20, y:  4.10, w: 1.48, h: 1.82, rotate: 0, zIndex: 3 },
    pohon:           { x: -0.75, y:  2.95, w: 2.38, h: 2.82, rotate: 0, zIndex: 4 },
    julangNgapak:    { x:  6.50, y:  3.46, w: 2.40, h: 2.10, rotate: 0, zIndex: 4 },
    hamparanRumput:  { x: -0.18, y:  5.16, w: 8.36, h: 2.88, rotate: 0, zIndex: 5 },
    glosarium:       { x:  0.88, y:  1.81, w: 6.24, h: 4.51, rotate: 0, zIndex: 12 },
    bungaBawah:      { x: -0.25, y:  6.84, w: 8.50, h: 1.16, rotate: 0, zIndex: 14 },
  },

  // ==========================================================
  // HALAMAN 37 (PROFIL PENULIS)
  // ==========================================================
  page37: {
    hamparanRumput:   { x: -0.25, y:  5.10, w: 8.50, h: 2.94, rotate: 0, zIndex: 3 },
    burung:           { x:  1.03, y:  0.82, w: 1.16, h: 1.17, rotate: 0, zIndex: 5 },
    bungaTopLeft:     { x:  0.00, y:  0.00, w: 3.35, h: 2.96, rotate: 0, flipH: true, zIndex: 6 },
    bungaTopRight:    { x:  4.65, y:  0.00, w: 3.35, h: 2.96, rotate: 0, zIndex: 6 },
    bungaBottomLeft:  { x:  0.00, y:  5.04, w: 3.35, h: 2.96, rotate: 0, flipH: true, flipV: true, zIndex: 6 },
    bungaBottomRight: { x:  4.65, y:  5.04, w: 3.35, h: 2.96, rotate: 0, flipV: true, zIndex: 6 },
    profilPenulis:    { x:  2.38, y:  1.08, w: 3.24, h: 0.91, rotate: 0, zIndex: 12 },
    kartuPenulis:     { x:  0.12, y:  2.21, w: 7.68, h: 3.77, rotate: 0, zIndex: 12 },
  },

  // ==========================================================
  // HALAMAN 38 (PENUTUP - TERIMA KASIH & SAMPAI JUMPA)
  // ==========================================================
  page38: {
    // 8 Awan Mega Mendung (4 Kiri, 4 Kanan)
    awan1:            { x: -0.25, y:  0.00, w: 2.20, h: 0.86, rotate: 0, zIndex: 2 },
    awan2:            { x: -0.55, y:  0.85, w: 2.15, h: 0.84, rotate: 0, zIndex: 2 },
    awan3:            { x:  1.55, y:  0.42, w: 2.22, h: 0.87, rotate: 0, zIndex: 2 },
    awan4:            { x:  0.82, y:  1.48, w: 2.00, h: 0.78, rotate: 0, zIndex: 2 },
    awan5:            { x:  5.55, y:  0.00, w: 2.20, h: 0.86, rotate: 0, zIndex: 2 },
    awan6:            { x:  6.65, y:  0.86, w: 2.20, h: 0.86, rotate: 0, zIndex: 2 },
    awan7:            { x:  5.18, y:  1.30, w: 2.18, h: 0.85, rotate: 0, zIndex: 2 },
    awan8:            { x:  6.52, y:  1.86, w: 2.20, h: 0.86, rotate: 0, zIndex: 2 },

    // Bukit Kuning, Jalan Setapak & Kolam Air
    jalanSetapak:     { x:  0.00, y:  5.50, w: 8.00, h: 2.54, rotate: 0, zIndex: 5 },
    air:              { x:  1.48, y:  6.78, w: 2.33, h: 0.82, rotate: 0, zIndex: 7 },

    // Pohon Kiri, Rumah Julang Ngapak Kanan & Pohon Kanan
    pohonKiri:        { x: -0.02, y:  2.58, w: 2.24, h: 3.99, rotate: 0, zIndex: 8 },
    julangNgapak:     { x:  6.26, y:  4.54, w: 1.78, h: 2.18, rotate: 0, zIndex: 7 },
    pohonKanan:       { x:  5.32, y:  2.64, w: 3.57, h: 3.74, rotate: 0, zIndex: 8 },

    // Semak Bunga Bawah Kiri & Kanan
    bungaBawahLeft:   { x: -0.18, y:  5.74, w: 2.70, h: 2.34, rotate: 0, flipH: true, zIndex: 10 },
    bungaBawahRight:  { x:  5.30, y:  5.56, w: 2.86, h: 2.48, rotate: 0, zIndex: 10 },

    // Alat Musik Tradisional (Kiri) & Bunga Rafflesia (Kanan)
    alatMusikLainnya: { x:  1.88, y:  6.14, w: 1.19, h: 0.59, rotate: 0, zIndex: 11 },
    gendang:          { x:  0.78, y:  5.69, w: 1.52, h: 1.34, rotate: 0, zIndex: 12 },
    bungaAngrek:      { x:  5.96, y:  5.97, w: 1.66, h: 1.06, rotate: 0, zIndex: 12 },

    // Burung Cenderawasih & Teks Penutup 3D Kayu
    burung:           { x:  0.85, y:  0.43, w: 1.42, h: 1.23, rotate: 0, zIndex: 13 },
    terimaKasih:      { x:  1.10, y:  1.29, w: 5.97, h: 2.54, rotate: 0, zIndex: 14 },
    sampaiJumpa:      { x:  0.78, y:  3.60, w: 6.53, h: 1.88, rotate: 0, zIndex: 14 },
  },

  // ==========================================================
  // HALAMAN 39 (CATATAN: HAL MENARIK YANG AKU TEMUKAN)
  // ==========================================================
  page39: {
    cahaya:        { x: -0.10, y:  0.00, w: 8.20, h: 2.40, rotate: 0, zIndex: 2 },
    bungaLeft:     { x: -0.02, y: -0.02, w: 2.70, h: 2.76, rotate: 0, flipH: true, zIndex: 4 },
    bungaRight:    { x:  5.32, y: -0.02, w: 2.70, h: 2.76, rotate: 0, zIndex: 4 },
    burung:        { x:  0.25, y:  0.42, w: 1.10, h: 0.96, rotate: 0, zIndex: 6 },
    hamparanDaun:  { x: -0.12, y:  4.96, w: 8.24, h: 3.33, rotate: 0, zIndex: 5 },
    kertas:        { x:  1.66, y:  1.22, w: 4.60, h: 5.65, rotate: 0, zIndex: 10 },
    halMenarik:    { x:  1.82, y: -0.02, w: 4.35, h: 1.42, rotate: 0, zIndex: 12 },
    anggrek:       { x:  6.90, y:  6.86, w: 1.38, h: 1.08, rotate: 0, zIndex: 14 },
    notesArea:     { x:  2.34, y:  1.54, w: 3.44, h: 5.02, rotate: 0, zIndex: 15 },
  },

  // ==========================================================
  // GAMES 1 (MURNI GAME INTERAKTIF: PERTUNJUKAN TIGA STAN)
  // ==========================================================
  game1: {
    // Latar Langit Awan, Bukit Hijau Tengah & Hamparan Rumput
    backgroundAwan:        { x:  0.00, y:  0.00, w: 8.00, h: 4.50, rotate: 0, zIndex: 1 },
    backgroundHijauTengah: { x:  0.00, y:  4.18, w: 8.00, h: 1.77, rotate: 0, zIndex: 3 },
    hamparanRumput:        { x: -0.29, y:  5.20, w: 8.57, h: 2.96, rotate: 0, zIndex: 4 },

    // Header Bar Atas (GAMES 1, Pertunjukan Tiga Stan, 3 Bintang & Ikon Game)
    templateAtas:          { x:  0.00, y:  0.10, w: 8.00, h: 0.63, rotate: 0, zIndex: 6 },
    game1Badge:            { x:  0.10, y:  0.13, w: 1.90, h: 0.60, rotate: 0, zIndex: 8 },
    pertunjukanTiga:       { x:  2.16, y:  0.13, w: 3.00, h: 0.54, rotate: 0, zIndex: 8 },
    bintang1:              { x:  5.74, y:  0.17, w: 0.46, h: 0.35, rotate: 0, zIndex: 8 },
    bintang2:              { x:  6.26, y:  0.17, w: 0.46, h: 0.35, rotate: 0, zIndex: 8 },
    bintang3:              { x:  6.78, y:  0.17, w: 0.46, h: 0.35, rotate: 0, zIndex: 8 },
    gameIcon:              { x:  7.34, y:  0.08, w: 0.58, h: 0.58, rotate: 0, zIndex: 9 },

    // Instruksi "Tarik kartu ke stan yang tepat!"
    yangTepat:             { x:  1.92, y:  0.71, w: 4.10, h: 0.54, rotate: 0, zIndex: 8 },

    // 6 Kartu Budaya Interaktif (Grid 2 x 3)
    cardJulang:            { x:  0.08, y:  1.16, w: 2.52, h: 1.64, rotate: 0, zIndex: 16 },
    cardGadang:            { x:  2.74, y:  1.16, w: 2.52, h: 1.64, rotate: 0, zIndex: 16 },
    cardHonai:             { x:  5.36, y:  1.16, w: 2.52, h: 1.64, rotate: 0, zIndex: 16 },
    cardKlepon:            { x:  0.08, y:  2.72, w: 2.52, h: 1.64, rotate: 0, zIndex: 16 },
    cardOnde:              { x:  2.74, y:  2.72, w: 2.52, h: 1.64, rotate: 0, zIndex: 16 },
    cardPapua:             { x:  5.36, y:  2.72, w: 2.52, h: 1.64, rotate: 0, zIndex: 16 },

    // 3 Zona Stan Drop Target (NAYA, RAFI, DANU) — mencakup pill "Tarik kartu ke sini" + stan
    zoneNaya:              { x:  0.20, y:  4.44, w: 2.22, h: 2.66, rotate: 0, zIndex: 11 },
    zoneRafi:              { x:  2.86, y:  4.44, w: 2.22, h: 2.66, rotate: 0, zIndex: 11 },
    zoneDanu:              { x:  5.52, y:  4.44, w: 2.22, h: 2.66, rotate: 0, zIndex: 11 },

    // 3 Karakter Penjaga Stan (Naya, Rafi, Danu)
    charNaya:              { x: -0.08, y:  5.33, w: 1.02, h: 1.77, rotate: 0, zIndex: 13 },
    charRafi:              { x:  4.56, y:  5.30, w: 0.73, h: 1.60, rotate: 0, zIndex: 13 },
    charDanu:              { x:  7.23, y:  5.09, w: 0.73, h: 1.93, rotate: 0, zIndex: 13 },

    // Tombol PERIKSA JAWABAN (di atas dock navigasi tanpa bertabrakan)
    periksaJawaban:        { x:  2.43, y:  6.52, w: 3.15, h: 0.74, rotate: 0, zIndex: 22 },
  },

  game1Feedback: {
    awanKiri:      { x:  0.00, y:  0.00, w: 1.25, h: 1.25, rotate: 0, zIndex: 2 },
    awanKanan:     { x:  6.62, y:  0.10, w: 1.40, h: 2.16, rotate: 0, zIndex: 2 },
    kelapaKiri:    { x:  0.00, y:  5.12, w: 0.65, h: 1.29, rotate: 0, zIndex: 4 },
    kelapaKanan:   { x:  7.26, y:  5.12, w: 0.75, h: 1.24, rotate: 0, zIndex: 4 },
    gadang:        { x:  0.26, y:  5.49, w: 1.65, h: 1.15, rotate: 0, zIndex: 5 },
    julangNgapak:  { x:  2.40, y:  6.02, w: 1.45, h: 1.21, rotate: 0, zIndex: 6 },
    honai:         { x:  7.17, y:  5.89, w: 0.85, h: 0.97, rotate: 0, zIndex: 6 },
    angklung:      { x:  3.89, y:  6.78, w: 0.72, h: 0.84, rotate: 0, zIndex: 7 },
    bungaTengah:   { x:  2.26, y:  7.38, w: 1.25, h: 0.77, rotate: 0, zIndex: 8 },
    tigaWarna:     { x:  4.53, y:  5.50, w: 2.70, h: 1.48, rotate: 0, zIndex: 11 },
    pagarLeft:     { x: -0.19, y:  6.59, w: 2.65, h: 1.20, rotate: 0, zIndex: 10 },
    pagarRight:    { x:  5.50, y:  6.86, w: 2.55, h: 1.15, rotate: 0, zIndex: 10 },
    hasilGame:     { x:  1.92, y:  0.00, w: 4.20, h: 1.12, rotate: 0, zIndex: 15 },
    tandaLeft:     { x:  1.15, y:  0.53, w: 0.85, h: 0.85, rotate: 0, zIndex: 14 },
    tandaRight:    { x:  6.02, y:  0.53, w: 0.85, h: 0.85, rotate: 0, flipH: true, zIndex: 14 },
    cardBenar:     { x:  0.03, y:  1.02, w: 7.80, h: 4.59, rotate: 0, zIndex: 13 },
    cardSalah:     { x:  0.00, y:  1.38, w: 7.86, h: 4.24, rotate: 0, zIndex: 13 },
    cardSelamat:   { x:  0.00, y:  0.61, w: 7.86, h: 5.12, rotate: 0, zIndex: 14 },
  },

  // ==========================================================
  // GAMES 2 (MURNI GAME INTERAKTIF: PANGGUNG GOTONG ROYONG)
  // ==========================================================
  game2: {
    // Jendela Kelas Kiri & Kanan
    jendelaLeft:      { x: -0.06, y:  1.05, w: 0.56, h: 3.58, rotate: 0, zIndex: 2 },
    jendelaRight:     { x:  7.48, y:  1.02, w: 0.58, h: 3.71, rotate: 0, flipH: true, zIndex: 2 },

    // Header Bar Atas (GAMES 2, Panggung Gotong Royong, 3 Bintang & Ikon Game)
    templateAtas:     { x:  0.29, y:  0.22, w: 7.40, h: 0.61, rotate: 0, zIndex: 6 },
    game2Badge:       { x:  0.38, y:  0.26, w: 1.85, h: 0.49, rotate: 0, zIndex: 8 },
    panggungGotong:   { x:  2.43, y:  0.26, w: 3.30, h: 0.50, rotate: 0, zIndex: 8 },
    bintang1:         { x:  5.92, y:  0.26, w: 0.46, h: 0.46, rotate: 0, zIndex: 8 },
    bintang2:         { x:  6.40, y:  0.26, w: 0.46, h: 0.46, rotate: 0, zIndex: 8 },
    bintang3:         { x:  6.88, y:  0.26, w: 0.46, h: 0.46, rotate: 0, zIndex: 8 },
    gameIcon:         { x:  7.36, y:  0.21, w: 0.56, h: 0.56, rotate: 0, zIndex: 9 },

    // Subjudul "Seperti Bebie: kerja bersama, cepat selesai!"
    sepertiBebie:     { x:  1.49, y:  0.86, w: 5.26, h: 0.38, rotate: 0, zIndex: 8 },

    // Panggung & 4 Hiasan Budaya di Atas Panggung
    panggung:         { x:  0.50, y:  1.39, w: 4.46, h: 2.60, rotate: 0, zIndex: 5 },
    stageJoglo:       { x:  1.36, y:  1.88, w: 1.25, h: 0.88, rotate: 0, zIndex: 6 },
    stageJulang:      { x:  3.16, y:  1.86, w: 1.25, h: 0.88, rotate: 0, zIndex: 6 },
    stageHonai:       { x:  0.98, y:  2.62, w: 0.86, h: 0.74, rotate: 0, zIndex: 7 },
    stageTumpeng:     { x:  2.37, y:  2.50, w: 1.00, h: 0.88, rotate: 0, zIndex: 7 },

    // 3 Balon Ucapan Masalah
    bubbleSinta:      { x:  0.42, y:  3.98, w: 1.65, h: 0.71, rotate: 0, zIndex: 10 },
    bubbleNaya:       { x:  2.16, y:  3.98, w: 1.65, h: 0.82, rotate: 0, zIndex: 10 },
    bubbleDanu:       { x:  3.80, y:  3.98, w: 1.65, h: 0.82, rotate: 0, zIndex: 10 },

    // 3 Kotak Karakter Drop Target (Sinta, Naya, Danu)
    boxSinta:         { x:  0.40, y:  4.74, w: 1.68, h: 2.16, rotate: 0, zIndex: 11 },
    boxNaya:          { x:  2.16, y:  4.74, w: 1.56, h: 2.16, rotate: 0, zIndex: 11 },
    boxDanu:          { x:  3.78, y:  4.74, w: 1.68, h: 2.16, rotate: 0, zIndex: 11 },

    // 5 Slot Kartu Bantuan Interaktif (Kolom Kanan, Diacak Tiap Permainan)
    cardSlot1:        { x:  5.52, y:  1.44, w: 2.12, h: 0.86, rotate: 0, zIndex: 16 },
    cardSlot2:        { x:  5.52, y:  2.26, w: 2.12, h: 0.86, rotate: 0, zIndex: 16 },
    cardSlot3:        { x:  5.52, y:  3.10, w: 2.12, h: 0.76, rotate: 0, zIndex: 16 },
    cardSlot4:        { x:  5.52, y:  3.88, w: 2.12, h: 0.76, rotate: 0, zIndex: 16 },
    cardSlot5:        { x:  5.52, y:  4.65, w: 2.12, h: 0.90, rotate: 0, zIndex: 16 },

    // 2 Kursi Kelas Bawah Kiri
    kursi1:           { x: -0.06, y:  7.05, w: 1.45, h: 1.60, rotate: 0, zIndex: 14 },
    kursi2:           { x:  1.40, y:  7.05, w: 1.55, h: 1.71, rotate: 0, zIndex: 14 },

    // Tombol PERIKSA JAWABAN (Bawah Kanan)
    periksaJawaban:   { x:  5.72, y:  7.12, w: 2.16, h: 0.54, rotate: 0, zIndex: 22 },
  },

  game2Feedback: {
    awanKiri:      { x:  0.00, y:  0.00, w: 1.25, h: 1.25, rotate: 0, zIndex: 2 },
    awanKanan:     { x:  6.66, y:  0.16, w: 1.35, h: 2.09, rotate: 0, zIndex: 2 },
    pohonKelapa:   { x: -0.03, y:  5.09, w: 0.70, h: 1.26, rotate: 0, zIndex: 4 },
    aula:          { x:  0.02, y:  5.52, w: 2.24, h: 1.24, rotate: 0, zIndex: 5 },
    panggung:      { x:  2.22, y:  5.52, w: 3.92, h: 1.96, rotate: 0, zIndex: 6 },
    bendera:       { x:  5.58, y:  5.76, w: 0.96, h: 1.08, rotate: 0, zIndex: 7 },
    honai:         { x:  6.88, y:  5.44, w: 1.16, h: 1.54, rotate: 0, zIndex: 6 },
    bungaLeft:     { x:  2.34, y:  7.40, w: 1.20, h: 0.60, rotate: 0, zIndex: 9 },
    bungaRight:    { x:  4.52, y:  7.40, w: 1.20, h: 0.60, rotate: 0, flipH: true, zIndex: 9 },
    pagarLeft:     { x:  0.00, y:  6.50, w: 2.50, h: 1.50, rotate: 0, zIndex: 10 },
    satuPanggung:  { x:  5.60, y:  6.90, w: 2.40, h: 1.08, rotate: 0, zIndex: 11 },
    hasilGame:     { x:  1.86, y:  0.00, w: 4.25, h: 1.12, rotate: 0, zIndex: 15 },
    tandaLeft:     { x:  1.18, y:  0.50, w: 0.72, h: 0.72, rotate: 0, zIndex: 14 },
    tandaRight:    { x:  6.10, y:  0.50, w: 0.72, h: 0.72, rotate: 0, flipH: true, zIndex: 14 },
    cardBenar:     { x:  0.00, y:  0.99, w: 8.00, h: 4.57, rotate: 0, zIndex: 13 },
    cardSalah:     { x:  0.00, y:  0.99, w: 7.90, h: 4.64, rotate: 0, zIndex: 13 },
    cardSelamat:   { x:  0.03, y:  0.64, w: 7.84, h: 4.98, rotate: 0, zIndex: 14 },
  },

  // ==========================================================
  // GAMES 3 (MURNI GAME INTERAKTIF: SELAMATKAN POJOK BUDAYA)
  // ==========================================================
  game3: {
    // Header Bar Atas (GAMES 3, Selamatkan Pojok Budaya, 3 Bintang & Ikon Game)
    templateAtas:          { x: 0.00, y: 0.13, w: 8.00, h: 0.62, rotate: 0, zIndex: 6 },
    game3Badge:            { x: 0.13, y: 0.13, w: 2.00, h: 0.51, rotate: 0, zIndex: 8 },
    selamatkanPojok:       { x: 2.10, y: 0.13, w: 3.70, h: 0.56, rotate: 0, zIndex: 8 },
    bintang1:              { x: 5.79, y: 0.14, w: 0.45, h: 0.45, rotate: 0, zIndex: 8 },
    bintang2:              { x: 6.27, y: 0.14, w: 0.45, h: 0.45, rotate: 0, zIndex: 8 },
    bintang3:              { x: 6.75, y: 0.14, w: 0.45, h: 0.45, rotate: 0, zIndex: 8 },
    gameIcon:              { x: 7.30, y: 0.12, w: 0.61, h: 0.61, rotate: 0, zIndex: 9 },

    // Subjudul Instruksi "Geser kartu ke Pojok Budaya atau ke Budaya Terlupakan!"
    geserKartuKe:          { x: 0.17, y: 0.77, w: 7.66, h: 0.48, rotate: 0, zIndex: 8 },

    // Dua Area Drop Target: Kiri = Pojok Budaya, Kanan = Budaya Terlupakan
    zonePojokBudaya:       { x: 0.42, y: 1.30, w: 3.38, h: 2.95, rotate: 0, zIndex: 10 },
    zoneBudayaTerlupakan:  { x: 4.86, y: 1.54, w: 2.77, h: 2.71, rotate: 0, zIndex: 10 },

    // 4 Karakter Sahabat Nusantara di Bawah Kiri & Kanan
    charSinta:             { x: 0.63, y: 4.85, w: 0.82, h: 2.14, rotate: 0, zIndex: 12 },
    charRafi:              { x: 1.68, y: 4.68, w: 0.75, h: 2.27, rotate: 0, zIndex: 12 },
    charNaya:              { x: 5.62, y: 4.82, w: 0.85, h: 2.18, rotate: 0, zIndex: 12 },
    charDanu:              { x: 6.74, y: 4.68, w: 0.74, h: 2.33, rotate: 0, zIndex: 12 },

    // Area Dek Kartu Aktif di Tengah Bawah + Indikator Jumlah Kartu
    cardDeck:              { x: 3.00, y: 4.88, w: 2.02, h: 1.51, rotate: 0, zIndex: 18 },
    cardCounter:           { x: 3.30, y: 6.38, w: 1.40, h: 0.24, rotate: 0, zIndex: 18 },

    // Tombol PERIKSA JAWABAN
    periksaJawaban:        { x: 2.62, y: 6.62, w: 2.75, h: 0.63, rotate: 0, zIndex: 22 },
  },

  game3Feedback: {
    awanKiri:            { x: 0.03, y: 0.29, w: 1.90, h: 0.95, rotate: 0, zIndex: 2 },
    awanKanan:           { x: 6.03, y: 0.26, w: 1.96, h: 1.10, rotate: 0, zIndex: 2 },
    kelapaKiri:          { x: 0.00, y: 5.13, w: 0.61, h: 1.34, rotate: 0, zIndex: 4 },
    kelapaKanan:         { x: 7.39, y: 5.20, w: 0.61, h: 1.12, rotate: 0, zIndex: 4 },
    pojokBudayaBanner:   { x: 3.19, y: 5.62, w: 1.62, h: 0.62, rotate: 0, zIndex: 6 },
    pojokSumatraBarat:   { x: 0.14, y: 5.38, w: 1.64, h: 1.50, rotate: 0, zIndex: 7 },
    patung:              { x: 1.58, y: 5.87, w: 0.68, h: 0.91, rotate: 0, zIndex: 8 },
    pojokJawaBarat:      { x: 2.26, y: 6.00, w: 1.54, h: 1.38, rotate: 0, zIndex: 8 },
    pojokJawaTengah:     { x: 3.92, y: 5.75, w: 2.06, h: 1.82, rotate: 0, zIndex: 8 },
    tiang:               { x: 6.06, y: 5.87, w: 0.44, h: 0.99, rotate: 0, zIndex: 8 },
    pojokPapua:          { x: 6.64, y: 5.62, w: 1.36, h: 1.48, rotate: 0, zIndex: 7 },
    pagar:               { x: 0.00, y: 6.50, w: 2.50, h: 1.50, rotate: 0, zIndex: 10 },
    ayoJaga:             { x: 5.50, y: 6.86, w: 2.50, h: 1.12, rotate: 0, zIndex: 10 },
    bungaDaunKiri:       { x: 2.32, y: 7.26, w: 1.32, h: 0.74, rotate: 0, flipH: true, zIndex: 11 },
    bungaDaunKanan:      { x: 4.50, y: 7.36, w: 1.25, h: 0.64, rotate: 0, zIndex: 11 },
    hasilGame3:          { x: 1.89, y: 0.00, w: 4.20, h: 0.99, rotate: 0, zIndex: 15 },
    cardBenar:           { x: 0.08, y: 0.99, w: 7.84, h: 4.60, rotate: 0, zIndex: 14 },
    cardSalah:           { x: 0.08, y: 0.99, w: 7.84, h: 4.61, rotate: 0, zIndex: 14 },
    cardSelamat:         { x: 0.08, y: 0.62, w: 7.84, h: 4.98, rotate: 0, zIndex: 14 },
  },

  // ==========================================================
  // MISI 01 / POP-UP MODAL (MISI 1: PEMECAHAN MASALAH)
  // ==========================================================
  mission01: {
    // Badge Judul MISI
    misi: { x: 3.02, y: 0.41, w: 2.18, h: 0.77, rotate: 0, zIndex: 15 },

    // Lampu Ide & Pengantar Masalah
    lampu: { x: 1.23, y: 1.10, w: 5.45, h: 1.1, rotate: 0, zIndex: 14 },

    // Dedaunan Hias Kanan Atas & Kiri
    foliageTopRight: { x: 5.65, y: -0, w: 2.46, h: 2.05, rotate: 0, zIndex: 12 },
    foliageTopLeft: { x: 0, y: 0, w: 2.46, h: 2.05, rotate: 0, flipH: true, zIndex: 12 },

    // Kartu Pertanyaan Kuning
    questionCard: { x: 2.07, y: 2.36, w: 4.07, h: 1.65, rotate: 0, zIndex: 13 },

    // Kartu Pilihan Jawaban Interaktif (A, B, C)
    answerCard: { x: 1.33, y: 4.10, w: 5.34, h: 2.18, rotate: 0, zIndex: 25 },

    // Pagar Kayu Bawah Kiri & Kanan
    fenceLeft: { x: -0.07, y: 6.36, w: 2.28, h: 1.64, rotate: 0, zIndex: 6 },
    fenceRight: { x: 5.85, y: 6.51, w: 2.15, h: 1.55, rotate: 0, flipH: true, zIndex: 6 },

    // Semak Dedaunan & Bunga Bawah Kiri
    bushBottomLeft: { x: -0.3, y: 6.43, w: 2.53, h: 2.53, rotate: 0, zIndex: 8 },

    // Semak Bawah Kanan
    bushBottomRight: { x: 6.77, y: 6.86, w: 1.47, h: 1.14, rotate: 0, zIndex: 8 },
  },

  // ==========================================================
  // FEEDBACK MISI 1: JAWABAN BENAR (KOMPOSISI BERSIH TANPA NOMOR)
  // ==========================================================
  missionFeedbackRight: {
    matahari:        { x:  5.75, y: -0.45, w: 2.73, h: 2.73, rotate: 0, zIndex: 2 },
    burung:          { x:  6.18, y:  0.25, w: 1.92, h: 1.25, rotate: 0, zIndex: 4 },
    hamparanRumput:  { x:  0.06, y:  4.88, w: 8.10, h: 3.12, rotate: 0, zIndex: 5 },
    pohonBangku:     { x: -0.18, y:  3.36, w: 3.02, h: 3.18, rotate: 0, zIndex: 6 },
    daunDaunBawah:   { x: -0.45, y:  4.45, w: 8.84, h: 3.77, rotate: 0, zIndex: 7 },
    daunKiriAtas:    { x:  0.00, y:  0.00, w: 2.47, h: 2.06, rotate: 0, zIndex: 8 },
    daunKananBawah:  { x:  6.53, y:  6.86, w: 1.47, h: 1.15, rotate: 0, zIndex: 8 },
    card:            { x:  1.09, y:  0.99, w: 5.82, h: 3.86, rotate: 0, zIndex: 12 },
    continueBtn:     { x:  1.42, y:  5.82, w: 5.35, h: 0.94, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // FEEDBACK MISI 1: JAWABAN SALAH (KOMPOSISI BERSIH TANPA NOMOR)
  // ==========================================================
  missionFeedbackWrong: {
    matahari:        { x:  5.75, y: -0.45, w: 2.73, h: 2.73, rotate: 0, zIndex: 2 },
    burung:          { x:  6.18, y:  0.25, w: 1.92, h: 1.25, rotate: 0, zIndex: 4 },
    hamparanRumput:  { x:  0.06, y:  4.88, w: 8.10, h: 3.12, rotate: 0, zIndex: 5 },
    pohonBangku:     { x: -0.18, y:  3.36, w: 3.02, h: 3.18, rotate: 0, zIndex: 6 },
    daunDaunBawah:   { x: -0.45, y:  4.45, w: 8.84, h: 3.77, rotate: 0, zIndex: 7 },
    daunKiriAtas:    { x:  0.00, y:  0.00, w: 2.47, h: 2.06, rotate: 0, zIndex: 8 },
    daunKananBawah:  { x:  6.53, y:  6.86, w: 1.47, h: 1.15, rotate: 0, zIndex: 8 },
    card:            { x:  1.13, y:  1.32, w: 5.75, h: 3.91, rotate: 0, zIndex: 12 },
    retryBtn:        { x:  1.29, y:  5.69, w: 5.35, h: 0.92, rotate: 0, zIndex: 20 },
  },

  // ==========================================================
  // MISI 02 / POP-UP MODAL (MISI 2: KERJA SAMA - TRADISI BEBIE)
  // ==========================================================
  mission02: {
    // Hiasan Bendera Segitiga Atas Kiri & Kanan
    warnaWarniLeft:  { x: -0.71, y: -0.05, w: 4.96, h: 1.29, rotate: 0, zIndex: 3 },
    warnaWarniRight: { x: 4.11,  y: -0.11, w: 4.96, h: 1.29, rotate: 0, zIndex: 3 },

    // Dedaunan Hias Kiri Atas & Kanan Atas
    foliageTopLeft:  { x: -0.03, y: 0.00,  w: 1.68, h: 1.40, rotate: 0, zIndex: 12 },
    foliageTopRight: { x: 6.41,  y: -0.03, w: 1.75, h: 1.46, rotate: 0, flipH: true, zIndex: 12 },

    // Hamparan Bukit Hijau
    hamparanBukit:   { x: -0.20, y: 5.75,  w: 8.66, h: 3.39, rotate: 0, zIndex: 4 },

    // Pohon Rindang & Ayunan Kiri
    pohon:           { x: -0.10, y: 3.42,  w: 2.38, h: 2.93, rotate: 0, zIndex: 5 },

    // Bebatuan & Bunga
    batu:            { x: 0.06,  y: 5.89,  w: 1.54, h: 0.53, rotate: 0, zIndex: 6 },
    bungaLeft:       { x: 1.76,  y: 5.25,  w: 0.34, h: 0.48, rotate: 0, zIndex: 6 },
    bungaRight:      { x: 7.59,  y: 5.79,  w: 0.42, h: 0.58, rotate: 0, zIndex: 6 },

    // Pagar Kayu Bawah (4 segmen berjajar)
    fence1:          { x: -0.07, y: 6.36,  w: 2.28, h: 1.64, rotate: 0, zIndex: 7 },
    fence2:          { x: 1.98,  y: 6.46,  w: 2.20, h: 1.58, rotate: 0, zIndex: 7 },
    fence3:          { x: 3.95,  y: 6.48,  w: 2.20, h: 1.58, rotate: 0, zIndex: 7 },
    fence4:          { x: 5.85,  y: 6.51,  w: 2.15, h: 1.55, rotate: 0, flipH: true, zIndex: 7 },

    // Semak Rumput Berbunga Kuning Bawah
    rumput1:         { x: -0.12, y: 6.45,  w: 2.53, h: 2.53, rotate: 0, zIndex: 8 },
    rumput2:         { x: 1.75,  y: 6.55,  w: 2.30, h: 2.30, rotate: 0, zIndex: 8 },
    rumput3:         { x: 4.05,  y: 6.55,  w: 2.30, h: 2.30, rotate: 0, flipH: true, zIndex: 8 },
    rumput4:         { x: 5.72,  y: 6.45,  w: 2.53, h: 2.53, rotate: 0, flipH: true, zIndex: 8 },

    // Badge Judul MISI
    misi:            { x: 3.08,  y: 0.62,  w: 2.19, h: 0.90, rotate: 0, zIndex: 15 },

    // Banner Pengantar Masalah (Bintang Ungu)
    teksBintang:     { x: 1.24,  y: 1.56,  w: 5.62, h: 0.99, rotate: 0, zIndex: 14 },

    // Kartu Pertanyaan Ungu
    questionCard:    { x: 2.04,  y: 2.56,  w: 4.02, h: 1.64, rotate: 0, zIndex: 13 },

    // Kartu Putih Pilihan Jawaban
    answerCard:      { x: 1.20,  y: 4.15,  w: 5.44, h: 2.99, rotate: 0, zIndex: 12 },

    // Tombol Pilihan Jawaban Interaktif (PNG A, B, C)
    optionA:         { x: 2.06,  y: 4.83,  w: 4.14, h: 0.56, rotate: 0, zIndex: 25 },
    optionB:         { x: 2.06,  y: 5.45,  w: 4.14, h: 0.41, rotate: 0, zIndex: 25 },
    optionC:         { x: 2.04,  y: 5.86,  w: 4.16, h: 0.56, rotate: 0, zIndex: 25 },
  },

  // ==========================================================
  // FEEDBACK MISI 2: JAWABAN BENAR & SALAH
  // ==========================================================
  mission02FeedbackRight: {
    popupFull:   { x: 0,    y: 0,    w: 8.00, h: 8.00, rotate: 0, zIndex: 1 },
    continueBtn: { x: 1.42, y: 5.88, w: 5.34, h: 0.95, rotate: 0, zIndex: 20 },
  },

  mission02FeedbackWrong: {
    popupFull: { x: 0,    y: 0,    w: 8.00, h: 8.00, rotate: 0, zIndex: 1 },
    retryBtn:  { x: 1.44, y: 5.66, w: 5.20, h: 0.92, rotate: 0, zIndex: 20 },
  }
};


canvaLayouts.misi01 = canvaLayouts.mission01;
canvaLayouts.misi02 = canvaLayouts.mission02;

/**
 * Helper untuk mengonversi data Canva { x, y, w, h, rotate, flipH, zIndex } ke inline CSS style
 */
export function getCanvaStyle(pageKey, layerKey, extraStyle = '') {
  const item = canvaLayouts[pageKey]?.[layerKey];
  if (!item) return extraStyle;

  const { width: cw, height: ch } = canvaCanvasConfig;
  const left = (item.x / cw) * 100;
  const top = (item.y / ch) * 100;
  const width = (item.w / cw) * 100;
  const height = (item.h !== undefined && item.h !== null && item.h !== 'auto')
    ? (item.h / ch) * 100
    : null;
  const rot = item.rotate || 0;

  let s = `left: ${left.toFixed(2)}%; top: ${top.toFixed(2)}%; width: ${width.toFixed(2)}%;`;
  if (height !== null) {
    s += ` height: ${height.toFixed(2)}%;`;
  }

  const transforms = [];
  if (item.flipH) {
    transforms.push('scaleX(-1)');
  }
  if (item.flipV) {
    transforms.push('scaleY(-1)');
  }
  if (rot !== 0) {
    transforms.push(`rotate(${rot}deg)`);
  }
  if (transforms.length > 0) {
    s += ` transform: ${transforms.join(' ')};`;
  }

  if (item.zIndex !== undefined && item.zIndex !== null) {
    s += ` z-index: ${item.zIndex};`;
  }

  return extraStyle ? `${s} ${extraStyle}` : s;
}
