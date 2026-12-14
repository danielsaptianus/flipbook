export const gamesData = {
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
      cardKlepon: '/games/game-1/klepon.png',
      cardOnde: '/games/game-1/onde-onde.png',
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
      { id: 'btn-next', action: 'next', icon: '/icons/next.svg', label: 'Game Berikutnya' }
    ]
  }
};

export function getGameById(gameId) {
  return gamesData[gameId] || null;
}
