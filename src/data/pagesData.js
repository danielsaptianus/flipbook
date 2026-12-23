export const pagesData = [
  {
    id: 1,
    pageNumber: 1,
    type: 'cover-page-01',
    titleTop: 'BERAGAM BUDAYA',
    titleBottom: 'INDONESIA',
    subtitleTop: 'Cerita Nilai untuk',
    subtitleBottom: 'Literasi Sosial',
    assets: {
      background: '/pages/page-01/backgorund.png',
      light: '/pages/page-02/cahaya.png',
      cloudDark: '/pages/page-01/awan.png',
      cloudLight: '/pages/page-01/awan-02.png',
      bird: '/pages/page-01/burung.png',
      titleArt: '/pages/page-01/judul.png',
      titleRibbon: '/pages/page-01/label-judul.png',
      subtitleArt: '/pages/page-01/sub%20judul.png',
      mountain: '/pages/page-01/gunung.png',
      hills: '/pages/page-01/hamparan-gunung.png',
      tree: '/pages/page-01/pohon.png',
      flower: '/pages/page-01/bunga.png',
      foliage: '/pages/page-01/daun-daun.png',
      houses: [
        { id: 'joglo', src: '/pages/page-01/rumah-adat-jawa-tengah.png', alt: 'Rumah Adat Joglo' },
        { id: 'honai', src: '/pages/page-01/rumah-adat-papua.png', alt: 'Rumah Adat Honai' },
        { id: 'julang', src: '/pages/page-01/rumah-adat-jawa-barat.png', alt: 'Rumah Adat Julang Ngapak' },
        { id: 'gadang', src: '/pages/page-01/rumah-adat-sumatra.png', alt: 'Rumah Adat Gadang' }
      ],
      characters: [
        { id: 'sinta', src: '/pages/page-01/sinta.png', alt: 'Sinta' },
        { id: 'naya', src: '/pages/page-01/naya.png', alt: 'Naya' },
        { id: 'danu', src: '/pages/page-01/danu.png', alt: 'Danu' },
        { id: 'rafi', src: '/pages/page-01/rafi.png', alt: 'Rafi' }
      ]
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Dengarkan Musik / Suara' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 2,
    pageNumber: 2,
    type: 'content-page-02',
    title: 'Kata Pengantar',
    bodyParagraphs: [
      'Indonesia memiliki banyak budaya yang berbeda. Setiap daerah memiliki ciri khasnya sendiri, seperti pakaian adat, rumah adat, bahasa, makanan khas, kesenian, dan tradisi. Perbedaan tersebut membuat Indonesia menjadi negara yang kaya akan budaya. ', 
      'Melalui buku ini, kita akan mengikuti perjalanan beberapa anak yang belajar mengenal budaya dari daerah yang berbeda. Dari cerita mereka, kita akan belajar bagaimana menghargai perbedaan, bekerja sama, dan peduli terhadap budaya Indonesia.',
      'Yuk, kita belajar sambil mengikuti petualangan mereka!'
    ],
    assets: {
      background: '/pages/page-02/backgorund.png',
      light: '/pages/page-02/cahaya.png',
      cloudDark: '/pages/page-02/awan.png',
      cloudLight: '/pages/page-02/awan-02.png',
      mountain: '/pages/page-02/gunung.png',
      hills: '/pages/page-02/hamparan-gunung.png',
      houseLeft: '/pages/page-02/rumah-adat-jawa-barat.png',
      tree: '/pages/page-02/pohon.png',
      houseRight: '/pages/page-02/rumah-adat-sumatra.png',
      rocks: '/pages/page-02/batu.png',
      noteFrame: '/pages/page-02/template-catatan.png',
      titleArt: '/pages/page-02/kata-pengantar.svg',
      foliage: '/pages/page-02/daun-daun.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Dengarkan Narasi' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 3,
    pageNumber: 3,
    type: 'content-page-03',
    title: 'DAFTAR ISI',
    items: [
      { title: 'Bagian Awal', isHeader: true },
      { title: 'Sampul Buku (Ceritara)', page: 1 },
      { title: 'Kata Pengantar', page: 2 },
      { title: 'Daftar Isi', page: 3 },
      { title: 'Kenali Tombol', page: 4 },
      { title: 'Petunjuk Penggunaan', page: 5 },
      { title: 'Yuk, Kita Mulai! Kenalan dengan Tokoh', page: 6 },
      { title: 'Pilih Cerita', game: 'pilih-cerita', pageLabel: 'Menu' },
      { title: 'Cerita, Kuis & Games', isHeader: true },
      { title: 'Cerita 1 – Semua Budaya Boleh Tampil (Toleransi)', page: 7 },
      { title: 'Kuis Cerita 1 (Soal 1 & 2)', page: 13, clickable: false },
      { title: 'Games 1: Pertunjukan Tiga Stan', game: 'game-1', pageLabel: 'Game 1', clickable: false },
      { title: 'Cerita 2 – Panggung Budaya Kita Buat Bersama', page: 16 },
      { title: 'Kuis Cerita 2 (Soal 1 & 2)', page: 22, clickable: false },
      { title: 'Games 2: Panggung Gotong Royong', game: 'game-2', pageLabel: 'Game 2', clickable: false },
      { title: 'Cerita 3 – Ayo Jaga Budaya Kita (Kepedulian)', page: 25 },
      { title: 'Kuis Cerita 3 (Soal 1 & 2)', page: 32, clickable: false },
      { title: 'Games 3: Selamatkan Pojok Budaya', game: 'game-3', pageLabel: 'Game 3', clickable: false },
      { title: 'Bagian Akhir', isHeader: true },
      { title: 'Pesan Utama', page: 34 },
      { title: 'Hal Menarik yang Aku Temukan', page: 35 },
      { title: 'Refleksi Bersama', page: 36 },
      { title: 'Glosarium', page: 37 },
      { title: 'Profil Penulis', page: 38 },
      { title: 'Terima Kasih & Sampai Jumpa!', page: 39 }
    ],
    assets: {
      background: '/pages/page-02/backgorund.png',
      light: '/pages/page-02/cahaya.png',
      cloudDark: '/pages/page-02/awan.png',
      cloudLight: '/pages/page-02/awan-02.png',
      mountain: '/pages/page-02/gunung.png',
      hills: '/pages/page-02/hamparan-gunung.png',
      flower: '/pages/page-03/bunga.png',
      butterfly: '/pages/page-03/kupu-kupu.png',
      noteFrame: '/pages/page-03/template-catatan.png',
      foliage: '/pages/page-02/daun-daun.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Dengarkan Narasi' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 4,
    pageNumber: 4,
    type: 'content-page-04',
    title: 'KENALI TOMBOL',
    buttons: [
      { id: 'btn-intro-audio', action: 'audio', icon: '/icons/audio.svg', label: 'AUDIO', desc: 'Dengarkan narasi suara' },
      { id: 'btn-intro-back', action: 'back', icon: '/icons/back.svg', label: 'KEMBALI', desc: 'Kembali ke halaman sebelumnya' },
      { id: 'btn-intro-next', action: 'next', icon: '/icons/next.svg', label: 'LANJUT', desc: 'Lanjut ke halaman berikutnya' },
      { id: 'btn-intro-kuis', action: 'kuis', icon: '/icons/kuis.svg', label: 'KUIS', desc: 'Buka kuis interaktif' },
      { id: 'btn-intro-home', action: 'home', icon: '/icons/home.svg', label: 'HOME', desc: 'Kembali ke halaman utama' },
      { id: 'btn-intro-games', action: 'games', icon: '/icons/game.svg', label: 'GAMES', desc: 'Buka permainan mini' }
    ],
    assets: {
      background: '/pages/page-04/backgorund.png',
      light: '/pages/page-02/cahaya.png',
      cloudDark: '/pages/page-04/awan.png',
      cloudLight: '/pages/page-04/awan-02.png',
      mountain: '/pages/page-04/gunung.png',
      hills: '/pages/page-04/hamparan-gunung.png',
      houseLeft: '/pages/page-04/rumah-honai.png',
      houseRight: '/pages/page-04/rumah-gadang.png',
      flowers: '/pages/page-04/rumput-bunga.png',
      cardFrame: '/pages/page-04/template-icons.png',
      crown: '/pages/page-04/ornamen-mahkota.png',
      foliage: '/pages/page-04/daun-daun.png'
    },
    controls: [
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 5,
    pageNumber: 5,
    type: 'content-page-05',
    title: 'PETUNJUK PENGGUNAAN',
    bodyParagraphs: [
      'Di buku ini ada 3 cerita. Bacalah setiap<br>cerita sampai selesai dengan baik.<br>Jangan terburu-buru, ya!',
      'Di setiap cerita akan muncul <span class="p5-keyword p5-keyword--misi">🎯 MISI</span> dan<br><span class="p5-keyword p5-keyword--kuis">? KUIS</span> secara otomatis. Kerjakan kuis<br>setelah ceritanya selesai dibaca.',
      'Di akhir buku, kamu akan memainkan<br><span class="p5-keyword p5-keyword--games">🎮 GAMES.</span>'
    ],
    assets: {
      background: '/pages/page-01/backgorund.png',
      light: '/pages/page-02/cahaya.png',
      cloudDark: '/pages/page-01/awan.png',
      cloudLight: '/pages/page-01/awan-02.png',
      mountain: '/pages/page-01/gunung.png',
      hills: '/pages/page-05/hamparan-bukit.png',
      houseLeft: '/pages/page-05/rumah-adat.png',
      tree: '/pages/page-05/pohon.png',
      houseRight: '/pages/page-05/rumah-gadang.png',
      character: '/pages/page-05/karakter.png',
      flowers: '/pages/page-05/bunga.png',
      titleBanner: '/pages/page-05/template-sub-judul.png',
      noteCard: '/pages/page-05/template-catatan.png',
      foliage: '/pages/page-01/daun-daun.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 6,
    pageNumber: 6,
    type: 'content-page-06',
    title: 'Yuk, Kita Mulai! Petualang Ceritanya!',
    characters: [
      { name: 'Naya', origin: '(Jawa Barat)' },
      { name: 'Rafi', origin: '(Sumatera Barat)' },
      { name: 'Sinta', origin: '(Jawa tengah)' },
      { name: 'Danu', origin: '(Papua)' }
    ],
    assets: {
      background: '/pages/page-06/background.png',
      light: '/pages/page-06/cahaya.png',
      sun: '/pages/page-06/awan-matahari.png',
      tree: '/pages/page-06/pohon.png',
      butterflies: '/pages/page-06/kupu-kupu.png',
      title: '/pages/page-06/judul.png',
      hills: '/pages/page-06/hamparan-gunung.png',
      houseGadang: '/pages/page-06/rumah-gadang.png',
      houseHonai: '/pages/page-06/honai.png',
      houseJulang: '/pages/page-06/julang-ngapak.png',
      houseJateng: '/pages/page-06/rumah-adat-jateng.png',
      angklung: '/pages/page-06/angklung.png',
      gamelan: '/pages/page-06/alat-musik.png',
      pond: '/pages/page-06/air.png',
      rocks: '/pages/page-06/batu.png',
      charNaya: '/pages/page-06/naya.png',
      charRafi: '/pages/page-06/rafi.png',
      charSinta: '/pages/page-06/sinta.png',
      charDanu: '/pages/page-06/danu.png',
      nameBadgeNaya: '/pages/page-06/template-nama-naya.png',
      nameBadgeRafi: '/pages/page-06/template-nama-rafi.png',
      nameBadgeSinta: '/pages/page-06/template-nama-sinta.png',
      nameBadgeDanu: '/pages/page-06/template-nama-danu.png',
      grass: '/pages/page-06/rumput-daun.png',
      flowers: '/pages/page-06/bunga.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 7,
    pageNumber: 7,
    type: 'content-page-07',
    title: 'Cerita 1: Semua Budaya Boleh Tampil',
    subtitle: 'Toleransi',
    characters: [
      { name: 'Rafi', origin: '(Sumatera Barat)' },
      { name: 'Naya', origin: '(Jawa Barat)' },
      { name: 'Danu', origin: '(Papua)' }
    ],
    assets: {
      background: '/pages/page-07/background.png',
      light: '/pages/page-07/cahaya.png',
      clouds: '/pages/page-07/awan-awan.png',
      birds: '/pages/page-07/burung-burung.png',
      tree: '/pages/page-07/pohon.png',
      houseGadang: '/pages/page-07/rumah-gadang.png',
      houseJulang: '/pages/page-07/julang-ngapak.png',
      school: '/pages/page-07/sekolah.png',
      swing: '/pages/page-07/ayunan-ranting.png',
      garden: '/pages/page-07/hamparan-taman.png',
      rocks: '/pages/page-07/batu.png',
      signpost: '/pages/page-07/papan.png',
      charRafi: '/pages/page-07/rafi.png',
      charNaya: '/pages/page-07/naya.png',
      charDanu: '/pages/page-07/danu.png',
      nameBadgeRafi: '/pages/page-07/template-nama-rafi.png',
      nameBadgeNaya: '/pages/page-07/template-nama-naya.png',
      nameBadgeDanu: '/pages/page-07/template-nama-danu.png',
      title: '/pages/page-07/judul.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 8,
    pageNumber: 8,
    type: 'content-page-08',
    title: 'Cerita 1: Menuju Sekolah',
    bodyParagraphs: [
      'Hari ini sekolah Naya mengadakan Pertunjukan Budaya Indonesia. Setiap kelompok menampilkan budaya dari beberapa daerah.',
      'Naya memakai pakaian adat Sunda dan membawa gambar Rumah Julang Ngapak. Rafi memakai pakaian adat Minangkabau dan membawa gambar Rumah Gadang. Danu membawa gambar Rumah Honai dari Papua.',
      'Mereka bertiga satu kelompok. Awalnya mereka sangat bersemangat.'
    ],
    characters: [
      { name: 'Rafi', role: 'Siswa' },
      { name: 'Naya', role: 'Siswi' },
      { name: 'Danu', role: 'Siswa' }
    ],
    assets: {
      background: '/pages/page-08/background.png',
      light: '/pages/page-06/cahaya.png',
      clouds: '/pages/page-08/awan.png',
      school: '/pages/page-08/sekolah.png',
      tree: '/pages/page-08/pohon.png',
      road: '/pages/page-08/jalan.png',
      flowers: '/pages/page-08/bunga-dayb.png',
      charRafi: '/pages/page-08/rafi.png',
      charNaya: '/pages/page-08/naya.png',
      charDanu: '/pages/page-08/danu.png',
      kalimat: '/pages/page-08/kalimat.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 9,
    pageNumber: 9,
    type: 'content-page-09',
    title: 'Cerita 1: Berbeda Keinginan',
    bodyParagraphs: [
      'Namun kemudian Naya berkata, "Kita tampilkan budaya Jawa Barat saja, ya."',
      'Rafi menggeleng. "Aku juga ingin mengenalkan Rumah Gadang."',
      'Danu menambahkan, "Aku ingin kalian mengenal Rumah Honai." Mereka tidak ada yang mau mengalah.'
    ],
    characters: [
      { name: 'Naya', role: 'Siswi' },
      { name: 'Rafi', role: 'Siswa' },
      { name: 'Danu', role: 'Siswa' }
    ],
    hasMission: true,
    missionId: 'misi-01',
    assets: {
      background: '/pages/page-09/background.png',
      storyText: '/pages/page-09/teks-cerita.png',
      foliageLeft: '/pages/page-09/daun.png',
      foliageRight: '/pages/page-09/daun.png',
      school: '/pages/page-09/sekolah.png',
      tree: '/pages/page-09/pohon.png',
      road: '/pages/page-09/jalan.png',
      traditionalHouse: '/pages/page-09/rumat-adat.png',
      mortarActivity: '/pages/page-09/orang-menumbuk.png',
      charNaya: '/pages/page-09/naya.png',
      charRafi: '/pages/page-09/rafi.png',
      charDanu: '/pages/page-09/danu.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 10,
    pageNumber: 10,
    type: 'content-page-10',
    title: 'Cerita 1: Tampil Bersama',
    bodyParagraphs: [
      'Guru tersenyum dan berkata, "Setiap budaya itu unik." Dan mereka memilih tampil bersama.',
      'Naya mengenalkan Rumah Julang Ngapak. Atapnya seperti burung julang yang mengepakkan sayap. Rafi mengenalkan Rumah Gadang yang atapnya bergonjong.',
      'Danu mengenalkan Rumah Honai yang bulat dan beratap jerami. Rumah itu hangat di pegunungan Papua yang dingin.'
    ],
    characters: [
      { name: 'Guru', role: 'Guru' },
      { name: 'Naya', role: 'Siswi' },
      { name: 'Rafi', role: 'Siswa' },
      { name: 'Danu', role: 'Siswa' }
    ],
    assets: {
      background: '/pages/page-10/background.png',
      sun: '/pages/page-10/matahari.png',
      birds: '/pages/page-10/burung.png',
      foliageTop: '/pages/page-10/daun-atas.png',
      school: '/pages/page-10/sekolah.png',
      tree: '/pages/page-10/pohon-depan.png',
      foliageBottom: '/pages/page-10/daun-bawah.png',
      storyText: '/pages/page-10/teks-cerita.png',
      charGuru: '/pages/page-10/guru.png',
      charNaya: '/pages/page-10/naya.png',
      charRafi: '/pages/page-10/rafi.png',
      charDanu: '/pages/page-10/danu.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 11,
    pageNumber: 11,
    type: 'content-page-11',
    title: 'Cerita 1: Berbagi Makanan Tradisional',
    bodyParagraphs: [
      'Naya membagikan surabi hangat, "Mangga, cicipi surabi khas Sunda, lezat sekali!" Danu juga membawa papeda, makanan khas Papua yang unik dan gurih. Rafi ikut tersenyum gembira menyambut kebersamaan mereka.',
      'Setiap daerah memiliki kuliner khas yang kaya rasa dan cerita. Itulah salah satu keberagaman budaya yang patut kita syukuri. Indonesia kaya akan suku, bahasa, pakaian, dan makanan yang istimewa!'
    ],
    characters: [
      { name: 'Naya', role: 'Siswi' },
      { name: 'Rafi', role: 'Siswa' },
      { name: 'Danu', role: 'Siswa' }
    ],
    assets: {
      background: '/pages/page-11/background.png',
      hamparan: '/pages/page-11/hamparan.png',
      treeLeft: '/pages/page-11/pohon-kiri.png',
      bunting: '/pages/page-11/warna-warni.png',
      honai: '/pages/page-11/honai.png',
      rumahGadang: '/pages/page-11/rumah-gadang.png',
      julangNgapak: '/pages/page-11/julang-ngapak.png',
      treeRight: '/pages/page-11/pohon-kanan.png',
      ranting: '/pages/page-11/ranting.png',
      rumputBawah: '/pages/page-11/rumput-bawah.png',
      storyText: '/pages/page-11/teks-cerita.png',
      tigaAnak: '/pages/page-11/3-anak.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 12,
    pageNumber: 12,
    type: 'content-page-12',
    title: 'Cerita 1: Belajar Menghargai Budaya',
    bodyParagraphs: [
      'Pertunjukan berlangsung meriah. Teman-teman tertarik pada rumah adat dari tiga daerah. Naya, Rafi, dan Danu merasa bangga.',
      'Mereka belajar menghargai budaya teman. Teman diberi kesempatan mengenalkan budayanya. Perbedaan membuat Indonesia indah dan unik.'
    ],
    characters: [
      { name: 'Naya', role: 'Siswi (Jawa Barat)' },
      { name: 'Rafi', role: 'Siswa (Sumatera Barat)' },
      { name: 'Danu', role: 'Siswa (Papua)' }
    ],
    assets: {
      background: '/pages/page-12/background.png',
      hamparan: '/pages/page-12/hamparan.png',
      treeLeft: '/pages/page-12/pohon-kiri.png',
      treeRight: '/pages/page-12/pohon-kanan.png',
      sekolah: '/pages/page-12/sekolah.png',
      buntingSmall: '/pages/page-12/warna-warni-kecil.png',
      stand: '/pages/page-12/stand.png',
      kidsWalking: '/pages/page-12/anak-sekolah-kiri-2.png',
      kidsSmall: '/pages/page-12/anak-sekolah-kiri.png',
      kidsRight: '/pages/page-12/anak-sekolah-kanan.png',
      gadang: '/pages/page-12/gadang.png',
      julangNgapak: '/pages/page-12/julang-ngapak.png',
      honai: '/pages/page-12/honai.png',
      gerobak: '/pages/page-12/gerobak.png',
      charFestival: '/pages/page-12/anak-festival-budaya.png',
      rumput: '/pages/page-12/rumput.png',
      buntingTop: '/pages/page-12/warna-warni.png',
      storyText: '/pages/page-12/teks-cerita.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 13,
    pageNumber: 13,
    type: 'content-page-13',
    title: 'Kuis Cerita 1',
    subtitle: 'Soal 1',
    question: 'Hari ini ada hari budaya di sekolah. Rafi memakai pakaian adat Minangkabau. Beberapa teman menertawakan pakaian itu. Sinta berdiri di dekat Rafi. Manakah contoh toleransi yang tepat?',
    options: [
      { key: 'A', text: 'Sinta ikut tertawa agar disukai teman.', isCorrect: false },
      { key: 'B', text: 'Sinta mengajak teman menghargai pakaian adat Rafi.', isCorrect: true },
      { key: 'C', text: 'Sinta meminta Rafi mengganti pakaiannya.', isCorrect: false }
    ],
    correctAnswer: 'B',
    assets: {
      background: '/pages/page-13/background.png',
      rumput: '/pages/page-13/rumput-bawah.png',
      teksKuis: '/pages/page-13/teks-kuis.png',
      tandaKuis: '/pages/page-13/tanda-kuis.png',
      optionA: '/pages/page-13/option-A.png',
      optionB: '/pages/page-13/option-B.png',
      optionC: '/pages/page-13/option-C.png',
      feedbackRight: {
        popupFull: '/pages/page-13/feedback/page-benar.png',
        background: '/pages/page-13/feedback/background.png',
        bungaAtas: '/pages/page-13/feedback/bunga-atas.png',
        hasilKuis: '/pages/page-13/feedback/hasil-kuis-1.png',
        jawabanBenar: '/pages/page-13/feedback/jawaban-benar.png',
        outputBenar: '/pages/page-13/feedback/output-benar.png',
        rumput: '/pages/page-13/feedback/rumput.png'
      },
      feedbackWrong: {
        popupFull: '/pages/page-13/feedback/page-salah.png',
        background: '/pages/page-13/feedback/background.png',
        bungaAtas: '/pages/page-13/feedback/bunga-atas.png',
        hasilKuis: '/pages/page-13/feedback/hasil-kuis-1.png',
        jawabanSalah: '/pages/page-13/feedback/jawaban-salah.png',
        outputSalah: '/pages/page-13/feedback/output-salah.png',
        rumput: '/pages/page-13/feedback/rumput.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 14,
    pageNumber: 14,
    type: 'content-page-14',
    title: 'Kuis Cerita 1',
    subtitle: 'Soal 2',
    question: 'Naya membawa surabi khas Sunda, sedangkan Danu membawa papeda khas Papua. Setiap daerah memiliki makanan tradisional yang khas. Hal ini menunjukkan bahwa...',
    options: [
      { key: 'A', text: 'Setiap daerah punya kekhasan kuliner yang memperkaya budaya Indonesia.', isCorrect: true },
      { key: 'B', text: 'Semua makanan di Indonesia harus sama rasanya di setiap daerah.', isCorrect: false },
      { key: 'C', text: 'Hanya satu daerah saja yang punya makanan enak di Indonesia.', isCorrect: false }
    ],
    correctAnswer: 'A',
    assets: {
      background: '/pages/page-14/background.png',
      rumput: '/pages/page-14/rumput-bawah.png',
      kartuKuis: '/pages/page-14/kartu-kuis.png',
      tandaKuis: '/pages/page-13/tanda-kuis.png',
      optionA: '/pages/page-14/option-A.png',
      optionB: '/pages/page-14/option-B.png',
      optionC: '/pages/page-14/option-C.png',
      feedbackRight: {
        popupFull: '/pages/page-14/feedback/page-pop-up-benar.png',
        background: '/pages/page-14/feedback/background.png',
        bungaAtas: '/pages/page-14/feedback/bunga-atas.png',
        hasilKuis: '/pages/page-14/feedback/hasil-kuis-2.png',
        jawabanBenar: '/pages/page-14/feedback/jawaban-benar.png',
        outputBenar: '/pages/page-14/feedback/output-benar.png',
        rumput: '/pages/page-14/feedback/rumput-bawah.png'
      },
      feedbackWrong: {
        popupFull: '/pages/page-14/feedback/page-pop-up-salah.png',
        background: '/pages/page-14/feedback/background.png',
        bungaAtas: '/pages/page-14/feedback/bunga-atas.png',
        hasilKuis: '/pages/page-14/feedback/hasil-kuis-2.png',
        jawabanSalah: '/pages/page-14/feedback/jawaban-salah.png',
        outputSalah: '/pages/page-14/feedback/output-salah.png',
        rumput: '/pages/page-14/feedback/rumput-bawah.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 15,
    pageNumber: 15,
    type: 'content-page-15',
    title: 'Saatnya Lanjut',
    subtitle: 'Yuk, Lanjut Petualangan!',
    bodyParagraphs: [
      'Kamu telah menyelesaikan Cerita 1 dan belajar tentang arti menghargai perbedaan budaya.',
      'Sekarang, mari kita buka lembaran berikutnya dan melanjutkan petualangan ke Cerita 2!'
    ],
    assets: {
      background: '/pages/page-15/background.png',
      matahari: '/pages/page-15/matahari.png',
      awan: '/pages/page-15/awan.png',
      burung: '/pages/page-15/burung.png',
      rantingAyunan: '/pages/page-15/ranting-ayunan.png',
      pohon: '/pages/page-15/pohon.png',
      rumahAdat: '/pages/page-15/rumah-adat.png',
      hamparan: '/pages/page-15/hamparan.png',
      batu: '/pages/page-15/batu.png',
      bungaDaun: '/pages/page-15/bunga-daun-bawah.png',
      rumputKecil: '/pages/page-15/rumput-kecil.png',
      bukuPeta: '/pages/page-15/buku-peta.png',
      saatnyaLanjut: '/pages/page-15/saatnya-lanjut.png',
      yukLanjut: '/pages/page-15/yuk-lanjut.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 16,
    pageNumber: 16,
    type: 'content-page-16',
    title: 'Cerita 2: Panggung Budaya Kita Buat Bersama',
    subtitle: 'Kerja Sama',
    value: 'Kerja Sama',
    characters: [
      { name: 'Sinta', origin: 'Jawa Tengah' },
      { name: 'Naya', origin: 'Jawa Barat' },
      { name: 'Danu', origin: 'Papua' }
    ],
    assets: {
      background: '/pages/page-16/background.png',
      awan: '/pages/page-16/awan.png',
      burung: '/pages/page-16/burung.png',
      treeRight: '/pages/page-16/pohon-kanan.png',
      hamparan: '/pages/page-16/hamparan.png',
      houseCenter: '/pages/page-16/rumah-tengah.png',
      houseRight: '/pages/page-16/rumah-kanan.png',
      honai: '/pages/page-16/honai.png',
      treeLeft: '/pages/page-16/pohon-kiri.png',
      hamparanBawah: '/pages/page-16/hamparan-bawah.png',
      batu: '/pages/page-16/batu.png',
      rumputTengah: '/pages/page-16/rumput-tengah.png',
      seruling: '/pages/page-16/seruling.png',
      charSinta: '/pages/page-16/sinta.png',
      charNaya: '/pages/page-16/naya.png',
      charDanu: '/pages/page-16/danu.png',
      namaSinta: '/pages/page-16/nama-sinta.png',
      namaNaya: '/pages/page-16/nama-naya.png',
      namaDanu: '/pages/page-16/nama-danu.png',
      rumputBawah: '/pages/page-16/rumput-bawah.png',
      rumputKecil: '/pages/page-16/rumput-kecil.png',
      alatMusik: '/pages/page-16/alat-musik.png',
      butterflyLeft: '/pages/page-16/kupu-kiri.png',
      butterflyRightTop: '/pages/page-16/kupu-kanan-atas.png',
      butterflyRightBottom: '/pages/page-16/kupu-kanan-bawah.png',
      title: '/pages/page-16/cerita2.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 17,
    pageNumber: 17,
    type: 'content-page-17',
    title: 'Cerita 2: Menyiapkan Pertunjukan Budaya',
    bodyParagraphs: [
      'Sekolah akan mengadakan pertunjukan budaya. Sinta, Naya, dan Danu satu kelompok. Mereka harus membuat panggung kecil.',
      'Sinta mengenalkan Jawa Tengah dengan gambar Rumah Joglo dan nasi tumpeng. Naya menyiapkan gambar budaya Jawa Barat. Danu menyiapkan gambar Rumah Honai.',
      'Awalnya mereka mengira tugas ini mudah. Ternyata banyak yang harus disiapkan.'
    ],
    characters: [
      { name: 'Sinta', role: 'Siswi (Jawa Tengah)' },
      { name: 'Naya', role: 'Siswi (Jawa Barat)' },
      { name: 'Danu', role: 'Siswa (Papua)' }
    ],
    assets: {
      background: '/pages/page-17/background.png',
      matahari: '/pages/page-17/matahari.png',
      awan: '/pages/page-17/awan-gelap.png',
      teksCerita: '/pages/page-17/teks-cerita.png',
      sekolah: '/pages/page-17/sekolah.png',
      rumahKiri: '/pages/page-17/rumah-kiri.png',
      rumahTengah: '/pages/page-17/rumah-tengah.png',
      rumahKanan: '/pages/page-17/rumah-kanan.png',
      warnaWarni: '/pages/page-17/warna-warni.png',
      pohon: '/pages/page-17/pohon.png',
      jalan: '/pages/page-17/jalan.png',
      rumput: '/pages/page-17/rumput.png',
      bungaKupu: '/pages/page-17/bunga-kupu.png',
      anakAnak: '/pages/page-17/anak-anak.png',
      bungaKiri: '/pages/page-17/bunga.png',
      bungaKanan: '/pages/page-17/bunga.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 18,
    pageNumber: 18,
    type: 'content-page-18',
    title: 'Cerita 2: Cerita Bu Guru tentang Bebie',
    bodyParagraphs: [
      'Sinta mulai menggambar atap Rumah Joglo. Naya menghias papan panggung. Danu mencari informasi tentang budaya Papua.',
      'Sinta kesulitan menggambar atap Joglo. Naya belum selesai menghias. Danu bingung menyusun informasi.',
      'Bu Guru bercerita tentang Bebie di Muara Enim, Sumatera Selatan. Masyarakat menanam padi bersama agar panen cepat selesai. Setelah panen, mereka bersyukur bersama.'
    ],
    characters: [
      { name: 'Bu Guru', role: 'Pendidik' },
      { name: 'Sinta', role: 'Siswi (Jawa Tengah)' },
      { name: 'Naya', role: 'Siswi (Jawa Barat)' },
      { name: 'Danu', role: 'Siswa (Papua)' }
    ],
    hasMission: true,
    missionId: 'misi-02',
    assets: {
      background: '/pages/page-18/background.png',
      warnaWarni: '/pages/page-18/warna-warni.png',
      teksCerita: '/pages/page-18/teks-cerita.png',
      teater: '/pages/page-18/teater.png',
      anakCowo: '/pages/page-18/anak-cowo.png',
      tiangBendera: '/pages/page-18/tiang-bendera.png',
      jalan: '/pages/page-18/jalan.png',
      sekolah: '/pages/page-18/sekolah.png',
      pohon: '/pages/page-18/pohon.png',
      batu: '/pages/page-18/batu.png',
      guru: '/pages/page-18/guru.png',
      anakCewe2: '/pages/page-18/anak-cewe-2.png',
      bunga: '/pages/page-18/bunga.png',
      naya: '/pages/page-18/naya.png',
      danuShinta: '/pages/page-18/danu-shinta.png',
      tandaTanya: '/pages/page-18/tanda-tanya.png',
      pagar: '/pages/page-18/pagar.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 19,
    pageNumber: 19,
    type: 'content-page-19',
    title: 'Cerita 2: Gotong Royong Membuat Pekerjaan Ringan',
    bodyParagraphs: [
      'Kemudian Naya membantu Sinta menggambar atap Joglo. Sinta membantu Naya menghias papan. Dan Danu menyiapkan bagian tulisan.',
      'Mereka membagi tugas menggambar, menghias, menulis, dan menata panggung. Semua bekerja bersama seperti Bebie.',
      'Itulah gotong royong. Pekerjaan berat jadi lebih ringan.'
    ],
    characters: [
      { name: 'Naya', role: 'Siswi (Jawa Barat)' },
      { name: 'Sinta', role: 'Siswi (Jawa Tengah)' },
      { name: 'Danu', role: 'Siswa (Papua)' }
    ],
    assets: {
      background: '/pages/page-19/background.png',
      awan: '/pages/page-19/awan.png',
      warnaWarni: '/pages/page-19/warna-warni.png',
      teksCerita: '/pages/page-19/teks-cerita.png',
      hamparanRumput: '/pages/page-19/hamparan-rumput.png',
      sekolah: '/pages/page-19/sekolah.png',
      operaMini: '/pages/page-19/opera-mini.png',
      tigaAnak: '/pages/page-19/3-anak.png',
      duaAnak: '/pages/page-19/2-anak.png',
      kucing: '/pages/page-19/kucing.png',
      daunPohonBawah: '/pages/page-19/daun-pohon-bawah.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 20,
    pageNumber: 20,
    type: 'content-page-20',
    title: 'Cerita 2: Panggung Budaya yang Indah',
    bodyParagraphs: [
      'Sudah terlihat panggung mereka tampak indah. Ada Rumah Joglo, Rumah Julang Ngapak, dan Rumah Honai.',
      'Sinta menaruh gambar nasi tumpeng. Nasi tumpeng adalah ungkapan rasa syukur masyarakat Jawa.',
      'Naya menjelaskan pakaian adat Sunda. Danu menjelaskan pakaian dan Rumah Honai dari Papua.'
    ],
    characters: [
      { name: 'Bu Guru', role: 'Pendidik' },
      { name: 'Sinta', role: 'Siswi (Jawa Tengah)' },
      { name: 'Naya', role: 'Siswi (Jawa Barat)' },
      { name: 'Danu', role: 'Siswa (Papua)' }
    ],
    assets: {
      background: '/pages/page-20/background.png',
      awan: '/pages/page-20/awan.png',
      teksCerita: '/pages/page-20/teks-cerita.png',
      hamparanRumput: '/pages/page-20/hamparan-rumput.png',
      sekolah: '/pages/page-20/sekolah.png',
      kupuKupu: '/pages/page-20/kupu-kupu.png',
      kucing: '/pages/page-20/kucing.png',
      pohon: '/pages/page-20/pohon.png',
      warnaWarniOperaMini: '/pages/page-20/warna-warni-opera-mini.png',
      anak2OperaMini: '/pages/page-20/anak-2-opera-mini.png',
      ibuGuru: '/pages/page-20/ibu-guru.png',
      anak2Kiri: '/pages/page-20/anak-2-kiri.png',
      mading: '/pages/page-20/mading.png',
      anak2Kanan: '/pages/page-20/anak-2-kanan.png',
      rumputBawah: '/pages/page-20/rumput-bawah.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 21,
    pageNumber: 21,
    type: 'content-page-21',
    title: 'Cerita 2: Pertunjukan Dimulai',
    bodyParagraphs: [
      'Pertunjukan dimulai. Penonton bertepuk tangan. Sinta, Naya, dan Danu merasa bangga.',
      'Kerja sama bukan berarti semua mengerjakan hal yang sama. Kerja sama berarti membagi tugas dan saling membantu.'
    ],
    characters: [
      { name: 'Sinta', role: 'Siswi (Jawa Tengah)' },
      { name: 'Naya', role: 'Siswi (Jawa Barat)' },
      { name: 'Danu', role: 'Siswa (Papua)' }
    ],
    assets: {
      background: '/pages/page-21/background.png',
      awan: '/pages/page-21/awan.png',
      teksCerita: '/pages/page-21/teks-cerita.png',
      hamparanRumput: '/pages/page-21/hamparan-rumput.png',
      sekolah: '/pages/page-21/sekolah.png',
      pohon: '/pages/page-21/pohon.png',
      warnaWarni: '/pages/page-21/warna-warni.png',
      mading: '/pages/page-21/mading.png',
      operaMini: '/pages/page-21/opera-mini.png',
      anak2Kanan: '/pages/page-21/anak-2-kanan.png',
      rumputBawah: '/pages/page-21/rumput-bawah.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 22,
    pageNumber: 22,
    type: 'content-page-22',
    title: 'Kuis Cerita 2',
    subtitle: 'Soal 1',
    question: 'Manakah contoh kerja sama yang dilakukan Sinta, Naya, dan Danu dalam cerita?',
    options: [
      { key: 'A', text: 'Mengerjakan semua tugas sendiri.', isCorrect: false },
      { key: 'B', text: 'Membagi tugas dan saling membantu menyelesaikan panggung.', isCorrect: true },
      { key: 'C', text: 'Meninggalkan teman yang sedang kesulitan.', isCorrect: false }
    ],
    correctAnswer: 'B',
    assets: {
      background: '/pages/page-22/background.png',
      sekolah: '/pages/page-22/sekolah.png',
      hamparanRumput: '/pages/page-22/hamparan-rumput.png',
      pohon: '/pages/page-22/pohon.png',
      rumputBawah: '/pages/page-22/feedback/rumput-bawah.png',
      kucing: '/pages/page-22/kucing.png',
      kuisCard: '/pages/page-22/kuis-1.png',
      tandaKuis: '/pages/page-13/tanda-kuis.png',
      optionA: '/pages/page-22/option-a.png',
      optionB: '/pages/page-22/option-b.png',
      optionC: '/pages/page-22/option-c.png',
      feedbackRight: {
        popupFull: '/pages/page-22/feedback/page-benar.png',
        background: '/pages/page-22/feedback/background.png',
        bungaAtas: '/pages/page-22/feedback/bunga-atas.png',
        hamparanRumput: '/pages/page-22/feedback/hamparan-rumput.png',
        pohon: '/pages/page-22/feedback/pohon.png',
        rumputBawah: '/pages/page-22/feedback/rumput-bawah.png',
        kucing: '/pages/page-22/feedback/kucing.png',
        hasilKuis: '/pages/page-22/feedback/hasil-kuis-1.png',
        jawabanBenar: '/pages/page-22/feedback/jawaban-benar.png',
        kamuLuarBiasa: '/pages/page-22/feedback/kamu-luar-biasa.png'
      },
      feedbackWrong: {
        background: '/pages/page-22/feedback/background.png',
        bungaAtas: '/pages/page-22/feedback/bunga-atas.png',
        hamparanRumput: '/pages/page-22/feedback/hamparan-rumput.png',
        pohon: '/pages/page-22/feedback/pohon.png',
        rumputBawah: '/pages/page-22/feedback/rumput-bawah.png',
        kucing: '/pages/page-22/feedback/kucing.png',
        hasilKuis: '/pages/page-22/feedback/hasil-kuis-1.png',
        jawabanSalah: '/pages/page-22/feedback/jawaban-salah.png',
        cobaLagiYa: '/pages/page-22/feedback/coba-lagi-ya.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 23,
    pageNumber: 23,
    type: 'content-page-23',
    title: 'Kuis Cerita 2',
    subtitle: 'Soal 2',
    question: 'Kelas Naya mengadakan kerja bakti di halaman sekolah. Danu menyapu daun-daun yang berserakan. Rafi kesulitan mengangkat tong sampah yang besar. Sinta melihat Rafi kesulitan. Manakah contoh kerja sama yang tepat?',
    options: [
      { key: 'A', text: 'Sinta membantu Rafi mengangkat tong sampah.', isCorrect: true },
      { key: 'B', text: 'Sinta hanya menonton dari kejauhan.', isCorrect: false },
      { key: 'C', text: 'Sinta menyuruh Rafi bekerja sendiri.', isCorrect: false }
    ],
    correctAnswer: 'A',
    assets: {
      background: '/pages/page-23/background.png',
      awan: '/pages/page-23/awan.png',
      sekolah: '/pages/page-23/sekolah.png',
      hamparanRumput: '/pages/page-23/hamparan-rumput.png',
      pohon: '/pages/page-23/pohon.png',
      teksKuis: '/pages/page-23/teks-kuis.png',
      tandaKuis: '/pages/page-13/tanda-kuis.png',
      optionA: '/pages/page-23/option-a.png',
      optionB: '/pages/page-23/option-b.png',
      optionC: '/pages/page-23/option-c.png',
      rumputBawah: '/pages/page-23/rumput-bawah.png',
      feedbackRight: {
        popupFull: '/pages/page-23/feedback/page-benar.png',
        background: '/pages/page-23/feedback/background.png',
        awan: '/pages/page-23/feedback/awan.png',
        daunAtas: '/pages/page-23/feedback/daun-atas.png',
        daunBawah: '/pages/page-23/feedback/daun-bawah.png',
        hamparanRumput: '/pages/page-23/feedback/hamparan-rumput.png',
        pohon: '/pages/page-23/feedback/pohon.png',
        rumputBawah: '/pages/page-23/feedback/rumput-bawah.png',
        hasilKuis: '/pages/page-23/feedback/hasil-kuis-2.png',
        jawabanBenar: '/pages/page-23/feedback/jawaban-benar.png',
        kamuLuarBiasa: '/pages/page-23/feedback/kamu-luar-biasa.png'
      },
      feedbackWrong: {
        popupFull: '/pages/page-23/feedback/page-salah.png',
        background: '/pages/page-23/feedback/background.png',
        awan: '/pages/page-23/feedback/awan.png',
        bungaAtasSalah: '/pages/page-23/feedback/bunga-atas-salah.png',
        hamparanRumput: '/pages/page-23/feedback/hamparan-rumput.png',
        pohon: '/pages/page-23/feedback/pohon.png',
        rumputBawah: '/pages/page-23/feedback/rumput-bawah.png',
        kucing: '/pages/page-23/feedback/kucing.png',
        hasilKuis: '/pages/page-23/feedback/hasil-kuis-2.png',
        jawabanSalah: '/pages/page-23/feedback/jawaban-salah.png',
        cobaLagiYa: '/pages/page-23/feedback/coba-lagi-ya.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 24,
    pageNumber: 24,
    type: 'content-page-24',
    title: 'Saatnya Lanjut!',
    subtitle: 'Yuk, Lanjut ke cerita berikutnya!',
    bodyParagraphs: [
      'Saatnya Lanjut! Yuk, Lanjut ke cerita berikutnya!'
    ],
    assets: {
      background: '/pages/page-24/background.png',
      awan: '/pages/page-24/awan.png',
      pohonBesar: '/pages/page-24/pohon-besar.png',
      jalan: '/pages/page-24/jalan.png',
      pohonKecil: '/pages/page-24/pohon-kecil.png',
      rumahKanan: '/pages/page-24/rumah-kanan.png',
      genanganAir: '/pages/page-24/genangan-air.png',
      burung: '/pages/page-24/burung.png',
      buku: '/pages/page-24/buku.png',
      daunBawah: '/pages/page-24/daun-bawah.png',
      saatnyaLanjut: '/pages/page-24/saatnya-lanjut.png',
      yukLanjut: '/pages/page-24/yuk-lanjut.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 25,
    pageNumber: 25,
    type: 'content-page-25',
    title: 'Cerita 3: Ayo Jaga Budaya Kita',
    subtitle: 'Warisan Budaya Indonesia',
    characters: [
      { name: 'Naya', origin: 'Jawa Barat' },
      { name: 'Rafi', origin: 'Sumatera Barat' },
      { name: 'Sinta', origin: 'Jawa Tengah' },
      { name: 'Danu', origin: 'Papua' }
    ],
    bodyParagraphs: [
      'Cerita 3. Ayo Jaga Budaya Kita! Bersama Naya dari Jawa Barat, Rafi dari Sumatera Barat, Sinta dari Jawa Tengah, dan Danu dari Papua.'
    ],
    assets: {
      background: '/pages/page-25/background.png',
      awan: '/pages/page-25/awan.png',
      pohon: '/pages/page-25/pohon.png',
      rumahKiri: '/pages/page-25/rumah-kiri.png',
      gadang: '/pages/page-25/gadang.png',
      honai: '/pages/page-25/honai.png',
      rumahKanan: '/pages/page-25/rumah-kanan.png',
      hamparanRumput: '/pages/page-25/hamparan-rumput.png',
      pagar: '/pages/page-25/pagar.png',
      charNaya: '/pages/page-25/naya.png',
      charRafi: '/pages/page-25/rafi.png',
      charSinta: '/pages/page-25/sinta.png',
      charDanu: '/pages/page-25/danu.png',
      kupu: '/pages/page-25/kupu.png',
      warisanTitle: '/pages/page-25/warisan.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 26,
    pageNumber: 26,
    type: 'content-page-26',
    title: 'Tugas Keberagaman Budaya',
    bodyParagraphs: [
      'Naya, Rafi, Sinta, dan Danu mengerjakan tugas tentang keberagaman budaya. Mereka melihat banyak gambar rumah adat, pakaian adat dan alat musik.',
      'Naya mengenalkan Alat musik Angklung. Rafi menunjukkan pakaian adat sumatera barat. Sinta menunjukkan alat musik bonang dari jawa tengah. Dan Danu memperlihatkan Rumah Honai. Mereka kagum karena setiap warisan budaya memiliki bentuk dan ciri berbeda.'
    ],
    assets: {
      background: '/pages/page-26/background.png',
      awan: '/pages/page-26/awan.png',
      gadang: '/pages/page-26/gadang.png',
      rumahKiri: '/pages/page-26/rumah-kiri.png',
      pohon: '/pages/page-26/pohon.png',
      honai: '/pages/page-26/honai.png',
      rumahKanan: '/pages/page-26/rumah-kanan.png',
      hamparanRumput: '/pages/page-26/hamparan-rumput.png',
      jalanBatu: '/pages/page-26/jalan-batu.png',
      pagar: '/pages/page-26/pagar.png',
      karpet: '/pages/page-26/karpet.png',
      empatAnak: '/pages/page-26/4-anak.png',
      bungaBawah: '/pages/page-26/bunga-bawah.png',
      teksCerita: '/pages/page-26/teks-cerita.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 27,
    pageNumber: 27,
    type: 'content-page-27',
    title: 'Menjaga Warisan Budaya',
    bodyParagraphs: [
      'Kemudian Danu berkata, "Budaya kita banyak sekali. Bagaimana kalau suatu hari anak-anak tidak mengenalnya?"',
      'Naya terdiam. Ia sadar mengenal budaya tidak cukup saat tugas sekolah saja.',
      'Rafi dan Sinta saling berpandangan. Sinta bertanya, "Lalu, apa yang bisa kita lakukan?" Mereka mulai berpikir.'
    ],
    assets: {
      background: '/pages/page-27/background.png',
      awan: '/pages/page-27/awan.png',
      hamparanRumput: '/pages/page-27/hamparan-rumput.png',
      gadang: '/pages/page-27/gadang.png',
      rumahKiri: '/pages/page-27/rumah-kiri.png',
      honai: '/pages/page-27/honai.png',
      rumahKanan: '/pages/page-27/rumah-kanan.png',
      pohon: '/pages/page-27/pohon.png',
      rumputKanan: '/pages/page-27/rumput-kanan.png',
      pagar: '/pages/page-27/pagar.png',
      karpet: '/pages/page-27/karpet.png',
      empatAnak: '/pages/page-27/4-anak.png',
      bunga: '/pages/page-27/bunga.png',
      teksCerita: '/pages/page-27/teks-cerita.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 28,
    pageNumber: 28,
    type: 'content-page-28',
    title: 'Misi Cerita 3: Menjaga Budaya',
    subtitle: 'Apa ide terbaik agar budaya tetap dikenal teman-teman?',
    introText: 'Danu khawatir anak-anak tidak lagi mengenal budaya. Naya dan Rafi dan Sinta bingung apa yang bisa dilakukan.',
    question: 'Apa ide terbaik agar budaya tetap dikenal teman-teman?',
    options: [
      { key: 'A', text: 'Membuat Pojok Budaya di kelas dan mengenalkan budaya kepada teman.', isCorrect: true },
      { key: 'B', text: 'Membiarkan saja, karena budaya tidak perlu dikenal.', isCorrect: false },
      { key: 'C', text: 'Menunggu anak lain belajar budaya sendiri.', isCorrect: false }
    ],
    correctAnswer: 'A',
    assets: {
      background: '/pages/page-28/background.png',
      awan: '/pages/page-28/awan.png',
      hamparanRumput: '/pages/page-28/hamparan-rumput.png',
      joglo: '/pages/page-28/joglo.png',
      gadang: '/pages/page-28/gadang.png',
      pohon: '/pages/page-28/pohon.png',
      julangNgapak: '/pages/page-28/julang-ngapak.png',
      honai: '/pages/page-28/honai.png',
      pagar: '/pages/page-28/pagar.png',
      bunga: '/pages/page-28/bunga.png',
      kartuMisi: '/pages/page-28/kartu-misi.png',
      kartuCerita: '/pages/page-28/kartu-cerita.png',
      kartuPertanyaan: '/pages/page-28/kartu-pertanyaan.png',
      templateJawaban: '/pages/page-28/template-jawaban.png',
      optionA: '/pages/page-28/option-a.png',
      optionB: '/pages/page-28/option-b.png',
      optionC: '/pages/page-28/option-c.png',
      feedbackRight: {
        popupFull: '/pages/page-28/feedback/page-benar.png',
        background: '/pages/page-28/feedback/background.png',
        awan: '/pages/page-28/feedback/awan.png',
        hamparanRumput: '/pages/page-28/feedback/hamparan-rumput.png',
        gadang: '/pages/page-28/feedback/gadang.png',
        pohon: '/pages/page-28/feedback/pohon.png',
        julangNgapak: '/pages/page-28/feedback/julang-ngapak.png',
        honai: '/pages/page-28/feedback/honai.png',
        pagar: '/pages/page-28/feedback/pagar.png',
        bunga: '/pages/page-28/feedback/bunga.png',
        jawabanBenar: '/pages/page-28/feedback/jawaban-benar.png',
        misiBerhasil: '/pages/page-28/feedback/misi-berhasil.png',
        lanjutCerita: '/pages/page-28/feedback/lanjut-cerita.png'
      },
      feedbackWrong: {
        popupFull: '/pages/page-28/feedback/page-salah.png',
        background: '/pages/page-28/feedback/background.png',
        awan: '/pages/page-28/feedback/awan.png',
        hamparanRumput: '/pages/page-28/feedback/hamparan-rumput.png',
        gadang: '/pages/page-28/feedback/gadang.png',
        pohon: '/pages/page-28/feedback/pohon.png',
        julangNgapak: '/pages/page-28/feedback/julang-ngapak.png',
        honai: '/pages/page-28/feedback/honai.png',
        pagar: '/pages/page-28/feedback/pagar.png',
        bunga: '/pages/page-28/feedback/bunga.png',
        jawabanSalah: '/pages/page-28/feedback/jawaban-salah.png',
        belumTepat: '/pages/page-28/feedback/belum-tepat.png',
        cobaLagi: '/pages/page-28/feedback/coba-lagi.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 29,
    pageNumber: 29,
    type: 'content-page-29',
    title: 'Pojok Budaya Indonesia',
    bodyParagraphs: [
      'Mereka sepakat mengenalkan dan menjaga budaya. Mereka membuat Pojok Budaya Indonesia di Depan kelas. Teman-teman ikut membantu.',
      'Naya membawa gambar Rumah Julang Ngapak dan pakaian adat Sunda. Rafi membawa gambar Rumah Gadang dan Makanan khas Sumatra barat.',
      'Sinta membawa gambar Rumah Joglo dan Alat Musik dari Jawa Tengah. Danu membawa gambar Rumah Honai dan pakaian khas Papua. Mereka memajang semuanya di papan.'
    ],
    assets: {
      background: '/pages/page-29/background.png',
      awan: '/pages/page-29/awan.png',
      hamparanRumput: '/pages/page-29/hamparan-rumput.png',
      gadang: '/pages/page-29/gadang.png',
      julangNgapak: '/pages/page-29/julang-ngapak.png',
      sekolah: '/pages/page-29/sekolah.png',
      pohon: '/pages/page-29/pohon.png',
      pagar: '/pages/page-29/pagar.png',
      benderaKecil: '/pages/page-29/bendera-kecil.png',
      siswiSd: '/pages/page-29/siswi-sd.png',
      anakSd: '/pages/page-29/anak-sd.png',
      tigaOrangKiri: '/pages/page-29/3-orang-kiri.png',
      mading: '/pages/page-29/mading.png',
      bunga: '/pages/page-29/bunga.png',
      teksCerita: '/pages/page-29/teks-cerita.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 30,
    pageNumber: 30,
    type: 'content-page-30',
    title: 'Antusiasme di Pojok Budaya Indonesia',
    bodyParagraphs: [
      'Akhirnya semua warisan budaya dan informasinya terpasang indah di papan. Teman-teman pun berdatangan dan berkumpul di depan papan dengan antusias.',
      'Sinta mengajak, "Monggo, lihat nasi tumpeng ini!" Ia menjelaskan, "Nasi tumpeng adalah tanda syukur masyarakat Jawa." Teman-teman ikut kagum melihat beragam budaya daerah yang dipajang.',
      'Rafi berseru, "Rancak bana, bagus sekali!" Danu tersenyum, "Wa, wa, wa, selamat datang!"'
    ],
    assets: {
      background: '/pages/page-30/background.png',
      awan: '/pages/page-30/awan.png',
      hamparanRumput: '/pages/page-30/hamparan-rumput.png',
      pohon: '/pages/page-30/pohon.png',
      sekolah: '/pages/page-30/sekolah.png',
      joglo: '/pages/page-30/joglo.png',
      honai: '/pages/page-30/honai.png',
      julangNgapak: '/pages/page-30/julang-ngapak.png',
      rumput: '/pages/page-30/rumput.png',
      pagar: '/pages/page-30/pagar.png',
      benderaKecil: '/pages/page-30/bendera-kecil.png',
      pojokBudaya: '/pages/page-30/pojok-budaya.png',
      siswaSdTas: '/pages/page-30/siswa-sd-tas.png',
      siswiSdHijab: '/pages/page-30/siswi-sd-hijab.png',
      siswaSdKebaya: '/pages/page-30/siswa-sd-kebaya.png',
      siswiSdTas: '/pages/page-30/siswi-sd-tas.png',
      siswiSdKebaya: '/pages/page-30/siswi-sd-kebaya.png',
      siswiSdBuku: '/pages/page-30/siswi-sd-buku.png',
      bunga: '/pages/page-30/bunga.png',
      teksCerita: '/pages/page-30/teks-cerita.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 31,
    pageNumber: 31,
    type: 'content-page-31',
    title: 'Pojok Budaya Akhirnya Selesai!',
    bodyParagraphs: [
      'Pojok Budaya akhirnya selesai! Teman-teman dan guru-guru datang melihat Pojok Budaya dan jadi tertarik. Naya mengatakan "Sampurasun!". Peduli budaya bisa dimulai dari hal sederhana.',
      'Naya, Rafi, Danu, dan Sinta merasa senang dan bangga. Budaya adalah kekayaan Indonesia yang perlu dijaga.',
      'Kita bisa mulai dengan mengenal budaya daerah. Kita juga bisa meneruskan kebiasaan baik dan memperkenalkannya.'
    ],
    assets: {
      background: '/pages/page-31/background.png',
      awan: '/pages/page-31/awan.png',
      hamparanRumput: '/pages/page-31/hamparan-rumput.png',
      sekolah: '/pages/page-31/sekolah.png',
      joglo: '/pages/page-31/joglo.png',
      honai: '/pages/page-31/honai.png',
      gadang: '/pages/page-31/gadang.png',
      pohon: '/pages/page-31/pohon.png',
      bunga: '/pages/page-31/bunga.png',
      rumput: '/pages/page-31/rumput.png',
      benderaKecil: '/pages/page-31/bendera-kecil.png',
      orangRamaiKiri: '/pages/page-31/orang-ramai-kiri.png',
      penunjukArah: '/pages/page-31/penunjuk-arah.png',
      pagar: '/pages/page-31/pagar.png',
      orangRamai: '/pages/page-31/orang-ramai.png',
      teksCerita: '/pages/page-31/teks-cerita.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 32,
    pageNumber: 32,
    type: 'content-page-32',
    title: 'KUIS CERITA 3',
    subtitle: 'SOAL 1',
    question: 'Sikap kepedulian terhadap budaya dapat ditunjukkan dengan ...',
    options: [
      { key: 'A', text: 'Mengenal, mempelajari, dan memperkenalkan budaya.', isCorrect: true },
      { key: 'B', text: 'Membiarkan budaya daerah tidak dikenal.', isCorrect: false },
      { key: 'C', text: 'Menganggap budaya daerah lain tidak penting.', isCorrect: false }
    ],
    correctAnswer: 'A',
    assets: {
      background: '/pages/page-32/background.png',
      awan: '/pages/page-32/awan.png',
      hamparanRumput: '/pages/page-32/hamparan-rumput.png',
      sekolah: '/pages/page-32/sekolah.png',
      pohon: '/pages/page-32/pohon.png',
      honai: '/pages/page-32/honai.png',
      julangNgapak: '/pages/page-32/julang-ngapak.png',
      rumput: '/pages/page-32/rumput.png',
      pagar: '/pages/page-32/pagar.png',
      kartuKuis: '/pages/page-32/kartu-kuis.png',
      kartuPertanyaan: '/pages/page-32/kartu-pertanyaan.png',
      tandaKuis: '/pages/page-13/tanda-kuis.png',
      optionA: '/pages/page-32/option-a.png',
      optionB: '/pages/page-32/option-b.png',
      optionC: '/pages/page-32/option-c.png',
      feedbackRight: {
        popupFull: '/pages/page-32/feedback/page-benar.png',
        background: '/pages/page-32/feedback/background.png',
        awan: '/pages/page-32/feedback/awan.png',
        hamparanRumput: '/pages/page-32/feedback/hamparan-rumput.png',
        sekolah: '/pages/page-32/feedback/sekolah.png',
        pohon: '/pages/page-32/feedback/pohon.png',
        honai: '/pages/page-32/feedback/honai.png',
        julangNgapak: '/pages/page-32/feedback/julang-ngapak.png',
        rumput: '/pages/page-32/feedback/rumput.png',
        kartuKuis: '/pages/page-32/feedback/kartu-kuis.png',
        jawabanBenar: '/pages/page-32/feedback/jawaban-benar.png',
        kamuLuarBiasa: '/pages/page-32/feedback/kamu-luar-biasa.png'
      },
      feedbackWrong: {
        background: '/pages/page-32/feedback/background.png',
        awan: '/pages/page-32/feedback/awan.png',
        hamparanRumput: '/pages/page-32/feedback/hamparan-rumput.png',
        sekolah: '/pages/page-32/feedback/sekolah.png',
        pohon: '/pages/page-32/feedback/pohon.png',
        honai: '/pages/page-32/feedback/honai.png',
        julangNgapak: '/pages/page-32/feedback/julang-ngapak.png',
        rumput: '/pages/page-32/feedback/rumput.png',
        kartuKuis: '/pages/page-32/feedback/kartu-kuis.png',
        jawabanSalah: '/pages/page-32/feedback/jawaban-salah.png',
        cobaLagi: '/pages/page-32/feedback/coba-lagi.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Halaman Berikutnya' }
    ]
  },
  {
    id: 33,
    pageNumber: 33,
    type: 'content-page-33',
    title: 'KUIS CERITA 3',
    subtitle: 'SOAL 2',
    question: 'Danu menemukan buku cerita rakyat daerah di sudut kelas. Buku itu berdebu dan jarang dibaca. Manakah contoh kepedulian terhadap budaya?',
    options: [
      { key: 'A', text: 'Danu membiarkan buku itu tetap berdebu.', isCorrect: false },
      { key: 'B', text: 'Danu menyimpan buku itu di gudang.', isCorrect: false },
      { key: 'C', text: 'Danu membersihkan buku itu, lalu membacakannya kepada teman.', isCorrect: true }
    ],
    correctAnswer: 'C',
    assets: {
      background: '/pages/page-33/background.png',
      awan: '/pages/page-33/awan.png',
      hamparanRumput: '/pages/page-33/hamparan-rumput.png',
      sekolah: '/pages/page-33/sekolah.png',
      pohon: '/pages/page-33/pohon.png',
      honai: '/pages/page-33/honai.png',
      julangNgapak: '/pages/page-33/julang-ngapak.png',
      rumput: '/pages/page-33/rumput.png',
      jalanBatu: '/pages/page-33/jalan-batu.png',
      sing: '/pages/page-33/sing.png',
      pagar: '/pages/page-33/pagar.png',
      kartuKuis: '/pages/page-33/kartu-kuis.png',
      kartuPertanyaan: '/pages/page-33/kartu-pertanyaan.png',
      tandaKuis: '/pages/page-13/tanda-kuis.png',
      optionA: '/pages/page-33/option-a.png',
      optionB: '/pages/page-33/option-b.png',
      optionC: '/pages/page-33/option-c.png',
      feedbackRight: {
        popupFull: '/pages/page-33/feedback/page-benar.png',
        background: '/pages/page-33/feedback/background.png',
        awan: '/pages/page-33/feedback/awan.png',
        hamparanRumput: '/pages/page-33/feedback/hamparan-rumput.png',
        sekolah: '/pages/page-33/feedback/sekolah.png',
        pohon: '/pages/page-33/feedback/pohon.png',
        honai: '/pages/page-33/feedback/honai.png',
        julangNgapak: '/pages/page-33/feedback/julang-ngapak.png',
        rumput: '/pages/page-33/feedback/rumput.png',
        jalanBatu: '/pages/page-33/feedback/jalan-batu.png',
        sing: '/pages/page-33/feedback/sing.png',
        pagar: '/pages/page-33/feedback/pagar.png',
        kartuKuis: '/pages/page-33/feedback/kartu-kuis.png',
        jawabanBenar: '/pages/page-33/feedback/jawaban-benar.png',
        kamuLuarBiasa: '/pages/page-33/feedback/kamu-luar-biasa.png'
      },
      feedbackWrong: {
        popupFull: '/pages/page-33/feedback/page-salah.png',
        background: '/pages/page-33/feedback/background.png',
        awan: '/pages/page-33/feedback/awan.png',
        hamparanRumput: '/pages/page-33/feedback/hamparan-rumput.png',
        sekolah: '/pages/page-33/feedback/sekolah.png',
        pohon: '/pages/page-33/feedback/pohon.png',
        honai: '/pages/page-33/feedback/honai.png',
        julangNgapak: '/pages/page-33/feedback/julang-ngapak.png',
        rumput: '/pages/page-33/feedback/rumput.png',
        jalanBatu: '/pages/page-33/feedback/jalan-batu.png',
        sing: '/pages/page-33/feedback/sing.png',
        pagar: '/pages/page-33/feedback/pagar.png',
        kartuKuis: '/pages/page-33/feedback/kartu-kuis.png',
        jawabanSalah: '/pages/page-33/feedback/jawaban-salah.png',
        cobaLagi: '/pages/page-33/feedback/coba-lagi.png'
      }
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Halaman Sebelumnya' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Mulai Games 1' }
    ]
  },
  {
    id: 34,
    pageNumber: 34,
    type: 'content-page-34',
    title: 'PESAN UTAMA',
    messages: [
      'Menghargai Perbedaan: Setiap daerah memiliki budaya yang unik.',
      'Bekerja Sama: Perbedaan tidak menghalangi kita mencapai tujuan bersama.',
      'Peduli Budaya: Budaya perlu dikenal, dihargai, dan dijaga.',
      'Bangga terhadap Keberagaman: Keberagaman merupakan bagian dari kekayaan Indonesia.'
    ],
    assets: {
      background: '/pages/page-34/background.png',
      awan: '/pages/page-34/awan.png',
      daunAtas: '/pages/page-34/daun-atas.png',
      burung: '/pages/page-34/burung.png',
      pohon: '/pages/page-34/pohon.png',
      hamparanRumput: '/pages/page-34/hamparan-rumput.png',
      gadang: '/pages/page-34/gadang.png',
      honai: '/pages/page-34/honai.png',
      julangNgapak: '/pages/page-34/julang-ngapak.png',
      pesanUtama: '/pages/page-34/pesan-utama.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Pesan Utama' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Games 3' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Lanjut ke Halaman 35' }
    ]
  },
  {
    id: 35,
    pageNumber: 35,
    type: 'content-page-35',
    title: 'Hal menarik yang aku temukan dari buku ini:',
    assets: {
      background: '/pages/page-35/background.png',
      cahaya: '/pages/page-35/cahaya.png',
      bunga: '/pages/page-35/bunga.png',
      burung: '/pages/page-35/burung.png',
      hamparanDaun: '/pages/page-35/hamparan-daun.png',
      kertas: '/pages/page-35/kertas.png',
      halMenarik: '/pages/page-35/hal-menarik.png',
      anggrek: '/pages/page-35/anggrek.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Catatan' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Halaman 34' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Lanjut ke Halaman 36' }
    ]
  },
  {
    id: 36,
    pageNumber: 36,
    type: 'content-page-36',
    title: 'REFLEKSI BERSAMA',
    introText: 'Setelah membaca ketiga cerita, coba pikirkan:',
    questions: [
      '1. Apa yang kamu pelajari tentang keberagaman budaya?',
      '2. Bagaimana sikapmu ketika bertemu teman yang memiliki budaya berbeda?',
      '3. Apa yang dapat kamu lakukan untuk menjaga budaya Indonesia?'
    ],
    assets: {
      background: '/pages/page-36/background.png',
      awan: '/pages/page-36/awan.png',
      gadang: '/pages/page-36/gadang.png',
      pohon: '/pages/page-36/pohon.png',
      julangNgapak: '/pages/page-36/julang-ngapak.png',
      hamparanRumput: '/pages/page-36/hamparan-rumput.png',
      kartuRefleksiBersama: '/pages/page-36/kartu-refleksi-bersama.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Refleksi' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Halaman 35' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Lanjut ke Halaman 37' }
    ]
  },
  {
    id: 37,
    pageNumber: 37,
    type: 'content-page-37',
    title: 'GLOSARIUM',
    terms: [
      'Keberagaman: Keadaan yang menunjukkan adanya berbagai perbedaan.',
      'Budaya: Cara hidup dan hasil karya yang berkembang dalam masyarakat.',
      'Toleransi: Sikap menghargai perbedaan.',
      'Kerja sama: Kegiatan yang dilakukan bersama untuk mencapai tujuan.',
      'Kepedulian: Sikap memperhatikan dan menjaga sesuatu yang dianggap penting.',
      'Rumah adat: Rumah tradisional yang menjadi ciri khas suatu daerah.'
    ],
    assets: {
      background: '/pages/page-37/background.png',
      awan: '/pages/page-37/awan.png',
      burung: '/pages/page-34/burung.png',
      gadang: '/pages/page-37/gadang.png',
      pohon: '/pages/page-37/pohon.png',
      julangNgapak: '/pages/page-37/julang-ngapak.png',
      hamparanRumput: '/pages/page-37/hamparan-rumput.png',
      glosarium: '/pages/page-37/glosarium.png',
      bungaBawah: '/pages/page-37/bunga-bawah.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Glosarium' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Halaman 36' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Lanjut ke Halaman 38' }
    ]
  },
  {
    id: 38,
    pageNumber: 38,
    type: 'content-page-38',
    title: 'Profil Penulis',
    authorName: 'Syafira Rama Dhani Novianingsih',
    authorRole: 'Penulis dan Pengembang Buku Cerita Anak',
    authorBio: 'Syafira memiliki ketertarikan dalam dunia pendidikan, literasi, dan penulisan cerita anak. Melalui buku ini, ia ingin mengajak anak-anak mengenal kekayaan budaya Nusantara serta belajar menghargai perbedaan melalui cerita yang menyenangkan.',
    assets: {
      background: '/pages/page-38/background.png',
      hamparanRumput: '/pages/page-38/hamparan-rumput.png',
      burung: '/pages/page-38/burung.png',
      bunga: '/pages/page-38/bunga.png',
      profilPenulis: '/pages/page-38/profil-penulis.png',
      kartuPenulis: '/pages/page-38/kartu-penulis.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Profil Penulis' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Halaman 37' },
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Lanjut ke Halaman 39' }
    ]
  },
  {
    id: 39,
    pageNumber: 39,
    type: 'content-page-39',
    title: 'TERIMA KASIH SUDAH MEMBACA! KAMU LUAR BIASA!',
    subtitle: 'SAMPAI JUMPA DI CERITA BERIKUTNYA!',
    assets: {
      background: '/pages/page-39/background.png',
      awan: '/pages/page-39/awan.png',
      jalanSetapak: '/pages/page-39/jalan-setapak.png',
      air: '/pages/page-39/air.png',
      pohonKiri: '/pages/page-39/pohon-kiri.png',
      pohon: '/pages/page-39/pohon.png',
      julangNgapak: '/pages/page-39/julang-ngapak.png',
      bungaBawah: '/pages/page-39/bunga-bawah.png',
      alatMusikLainnya: '/pages/page-39/alat-musik-lainnya.png',
      gendang: '/pages/page-39/gendang.png',
      bungaAngrek: '/pages/page-39/bunga-angrek.png',
      burung: '/pages/page-39/burung.png',
      terimaKasih: '/pages/page-39/terima-kasih.png',
      sampaiJumpa: '/pages/page-39/sampai-jumpa.png'
    },
    controls: [
      { id: 'btn-audio', action: 'audio', icon: '/icons/audio.svg', label: 'Audio Penutup' },
      { id: 'btn-home', action: 'home', icon: '/icons/home.svg', label: 'Kembali ke Beranda' },
      { id: 'btn-back', action: 'back', icon: '/icons/back.svg', label: 'Kembali ke Halaman 38' }
    ]
  }
];
