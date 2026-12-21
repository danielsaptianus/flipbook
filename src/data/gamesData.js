export const gamesData = {
  'pilih-cerita': {
    id: 'pilih-cerita',
    title: 'PILIH CERITA',
    subtitle: 'Selesaikan ketiga cerita untuk menjadi Penjaga Budaya Indonesia!',
    assets: {
      background: '/games/pilih-cerita/background.png',
      anakAnak: '/games/pilih-cerita/anak-anak.png',
      pilihCeritaBanner: '/games/pilih-cerita/pilih-cerita.png',
      tombolMulai: '/games/pilih-cerita/tombol-mulai.png',
      kiriBawah: '/games/pilih-cerita/kiri-bawah.png',
      kananBawah: '/games/pilih-cerita/kanan-bawah.png'
    },
    options: [
      {
        groupId: '1',
        gameId: 'game-1',
        storyPage: 7,
        layoutKey: 'cardCerita1',
        cardSrc: '/games/pilih-cerita/cerita-1.png',
        label: 'Cerita 1: Semua Budaya Boleh Tampil (Toleransi)',
        ariaLabel: 'Mulai Cerita 1: Semua Budaya Boleh Tampil (Toleransi)'
      },
      {
        groupId: '2',
        gameId: 'game-2',
        storyPage: 16,
        layoutKey: 'cardCerita2',
        cardSrc: '/games/pilih-cerita/cerita-2.png',
        label: 'Cerita 2: Panggung Budaya Kita Buat Bersama (Kerja Sama)',
        ariaLabel: 'Mulai Cerita 2: Panggung Budaya Kita Buat Bersama (Kerja Sama)'
      },
      {
        groupId: '3',
        gameId: 'game-3',
        storyPage: 25,
        layoutKey: 'cardCerita3',
        cardSrc: '/games/pilih-cerita/cerita-3.png',
        label: 'Cerita 3: Ayo Jaga Budaya Kita (Kepedulian)',
        ariaLabel: 'Mulai Cerita 3: Ayo Jaga Budaya Kita (Kepedulian)'
      }
    ],
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Petunjuk Pilih Cerita' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Halaman 6' }
    ]
  },
  'game-1': {
    id: 'game-1',
    title: 'GAMES 1: Pertunjukan Tiga Stan',
    subtitle: 'Tarik kartu ke stan yang tepat!',
    returnPage: 33,
    assets: {
      backgroundAwan: '/games/game-1/background-awan.png',
      backgroundHijauTengah: '/games/game-1/background-hijau-tengah.png',
      hamparanRumput: '/games/game-1/hamparan-rumput.png',
      templateAtas: '/games/game-1/template-atas.png',
      game1Badge: '/games/game-1/game-1.png',
      pertunjukanTiga: '/games/game-1/pertunjukan-tiga.png',
      bintangCahaya: '/games/game-1/bintang-cahaya.png',
      bintangRedup: '/games/game-1/bintang-redup.png',
      gameIcon: '/icons/game.svg',
      yangTepat: '/games/game-1/yang-tepat.png',
      cardJulang: '/games/game-1/julang-ngapak.png',
      cardGadang: '/games/game-1/gadang.png',
      cardHonai: '/games/game-1/honai.png',
      cardSurabi: '/games/game-1/surabi.png',
      cardPapeda: '/games/game-1/papeda.png',
      cardPapua: '/games/game-1/pakaian-khas-papua.png',
      tarikKartu: '/games/game-1/tarik-kartu.png',
      standNaya: '/games/game-1/stand-naya.png',
      standRafi: '/games/game-1/stand-rafi.png',
      standDanu: '/games/game-1/stand-danu.png',
      charNaya: '/games/game-1/naya.png',
      charRafi: '/games/game-1/rafi.png',
      charDanu: '/games/game-1/danu.png',
      periksaJawaban: '/games/game-1/periksa-jawaban.png',
      feedback: {
        background: '/games/game-1/feedback/background.png',
        awanKiri: '/games/game-1/feedback/awan-kiri.png',
        awanKanan: '/games/game-1/feedback/awan-kanan.png',
        kelapaKiri: '/games/game-1/feedback/kelapa-kiri.png',
        kelapaKanan: '/games/game-1/feedback/kelapan-kanan.png',
        gadang: '/games/game-1/feedback/gadang.png',
        julangNgapak: '/games/game-1/feedback/julang-ngapak.png',
        honai: '/games/game-1/feedback/honai.png',
        angklung: '/games/game-1/feedback/angklung.png',
        bungaTengah: '/games/game-1/feedback/bunga-tengah.png',
        tigaWarna: '/games/game-1/feedback/tiga-warna.png',
        pagar: '/games/game-1/feedback/pagar.png',
        hasilGame: '/games/game-1/feedback/hasil-game.png',
        tanda2: '/games/game-1/feedback/tanda-2.png',
        jawabanBenar: '/games/game-1/feedback/jawaban-benar.png',
        jawabanSalah: '/games/game-1/feedback/jawaban-salah.png',
        selamat: '/games/game-1/feedback/selamat.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Petunjuk Game' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Halaman 33' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Lanjut ke Games 2' }
    ]
  },
  'game-2': {
    id: 'game-2',
    title: 'GAMES 2: Panggung Gotong Royong',
    subtitle: 'Seperti Bebie: kerja bersama, cepat selesai!',
    prevGame: 'game-1',
    assets: {
      background: '/games/game-2/background.png',
      jendela: '/games/game-2/jendela.png',
      templateAtas: '/games/game-2/template-atas.png',
      game2Badge: '/games/game-2/game-2.png',
      panggungGotong: '/games/game-2/panggung-gotong.png',
      bintangCahaya: '/games/game-2/bintang-cahaya.png',
      bintangRedup: '/games/game-2/bintang-redup.png',
      gameIcon: '/icons/game.svg',
      sepertiBebie: '/games/game-2/seperti-bebie.png',
      panggung: '/games/game-2/panggung.png',
      rumahJoglo: '/games/game-2/rumah-joglo.png',
      julangNgapak: '/games/game-2/julang-ngapak.png',
      honai: '/games/game-2/honai.png',
      nasiKuning: '/games/game-2/nasi-kuning.png',
      bubbleAtapJoglo: '/games/game-2/atap-joglo.png',
      bubblePapanBelum: '/games/game-2/papan-belum.png',
      bubbleAkuBingung: '/games/game-2/aku-bingung.png',
      charSintaBox: '/games/game-2/naya.png',
      charNayaBox: '/games/game-2/sinta.png',
      charDanuBox: '/games/game-2/danu.png',
      cardNayaMembantu: '/games/game-2/naya-membantu.png',
      cardSintaMembantu: '/games/game-2/sinta-membantu.png',
      cardSintaDan: '/games/game-2/sinta-dan.png',
      cardMenungguGuru: '/games/game-2/menunggu-guru.png',
      cardBekerjaSendiri: '/games/game-2/bekerja-sendiri.png',
      kursi: '/games/game-2/kursi.png',
      periksaJawaban: '/games/game-2/periksa-jawaban.png',
      feedback: {
        background: '/games/game-2/feedback/background.png',
        awanKiri: '/games/game-2/feedback/awan-kiri.png',
        awanKanan: '/games/game-2/feedback/awan-kanan.png',
        pohonKelapa: '/games/game-2/feedback/pohon-kelapa.png',
        aula: '/games/game-2/feedback/aula.png',
        panggung: '/games/game-2/feedback/panggung.png',
        bendera: '/games/game-2/feedback/bendera.png',
        honai: '/games/game-2/feedback/honai.png',
        bungaDaun: '/games/game-2/feedback/bunga-daun.png',
        pagar: '/games/game-2/feedback/pagar.png',
        satuPanggung: '/games/game-2/feedback/satu-panggung.png',
        hasilGame: '/games/game-2/feedback/hasil-game.png',
        tanda2: '/games/game-2/feedback/tanda-2.png',
        jawabanBenar: '/games/game-2/feedback/jawaban-benar.png',
        jawabanSalah: '/games/game-2/feedback/jawaban-salah.png',
        selamat: '/games/game-2/feedback/selamat.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Petunjuk Game 2' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Games 1' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Lanjut ke Games 3' }
    ]
  },
  'game-3': {
    id: 'game-3',
    title: 'GAMES 3: Selamatkan Pojok Budaya',
    subtitle: 'Geser kartu ke Pojok Budaya atau ke Budaya Terlupakan!',
    prevGame: 'game-2',
    // Daftar lengkap 6 kartu Game 3: Selamatkan Pojok Budaya (4 Pojok Budaya + 2 Budaya Terlupakan)
    cards: [
      {
        id: 'kartu-1',
        label: 'Mengenalkan pakaian adat kepada teman',
        src: '/games/game-3/kartu-layer-1.png',
        targetZone: 'pojok-budaya'
      },
      {
        id: 'kartu-2',
        label: 'Membiarkan budaya tidak dikenal',
        src: '/games/game-3/kartu-layer-2.png',
        targetZone: 'terlupakan'
      },
      {
        id: 'kartu-3',
        label: 'Mementaskan tarian daerah bersama teman',
        src: '/games/game-3/kartu-layer-3.png',
        targetZone: 'pojok-budaya'
      },
      {
        id: 'kartu-4',
        label: 'Mempelajari lagu dan musik daerah',
        src: '/games/game-3/kartu-layer-4.png',
        targetZone: 'pojok-budaya'
      },
      {
        id: 'kartu-5',
        label: 'Mengabaikan alat musik tradisional',
        src: '/games/game-3/kartu-layer-5.png',
        targetZone: 'terlupakan'
      },
      {
        id: 'kartu-6',
        label: 'Bercerita tentang rendang dan rempahnya',
        src: '/games/game-3/kartu-layer-6.png',
        targetZone: 'pojok-budaya'
      }
    ],
    assets: {
      background: '/games/game-3/background.png',
      templateAtas: '/games/game-3/template-atas.png',
      game3Badge: '/games/game-3/game-3.png',
      selamatkanPojok: '/games/game-3/selamatkan-pojok.png',
      bintangBercahaya: '/games/game-3/bintang-bercahaya.png',
      bintangRedup: '/games/game-3/bintang-redup.png',
      gameIcon: '/icons/game.svg',
      geserKartuKe: '/games/game-3/geser-kartu-ke.png',
      papanPojokBudaya: '/games/game-3/papan-pojok-budaya.png',
      budayaTerlupakan: '/games/game-3/budaya-terlupakan.png',
      tarikPojokBudaya: '/games/game-3/tarik-pojok-budaya.png',
      tarikBudayaTerlupakan: '/games/game-3/tarik-ke-budaya-terlupakan.png',
      charSinta: '/games/game-3/sinta.png',
      charRafi: '/games/game-3/rafi.png',
      charNaya: '/games/game-3/naya.png',
      charDanu: '/games/game-3/danu.png',
      periksaJawaban: '/games/game-3/periksa-jawaban.png',
      feedback: {
        background: '/games/game-3/feedback/background.png',
        awanKiri: '/games/game-3/feedback/awan-kiri.png',
        awanKanan: '/games/game-3/feedback/awan-kanan.png',
        kelapaKiri: '/games/game-3/feedback/kelapa-kiri.png',
        kelapaKanan: '/games/game-3/feedback/kelapa-kanan.png',
        pojokBudaya: '/games/game-3/feedback/pojok-budaya.png',
        pojokSumatraBarat: '/games/game-3/feedback/pojok-sumatra-barat.png',
        patung: '/games/game-3/feedback/patung.png',
        pojokJawaBarat: '/games/game-3/feedback/pojok-jawabarat.png',
        pojokJawaTengah: '/games/game-3/feedback/pojok-jawa-tengah.png',
        tiang: '/games/game-3/feedback/tiang.png',
        pojokPapua: '/games/game-3/feedback/pojok-papua.png',
        pagar: '/games/game-3/feedback/pagar.png',
        ayoJaga: '/games/game-3/feedback/ayo-jaga.png',
        bungaDaunBawah: '/games/game-3/feedback/bunga-daun-bawah.png',
        hasilGame3: '/games/game-3/feedback/hasil-game-3.png',
        yeyHebat: '/games/game-3/feedback/yey-hebat.png',
        jawabanSalah: '/games/game-3/feedback/jawaban-salah.png',
        selamat: '/games/game-3/feedback/selamat.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Petunjuk Game 3' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Games 2' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Lanjut ke Halaman 34' }
    ]
  }
};

export function getGameById(gameId) {
  return gamesData[gameId] || null;
}
