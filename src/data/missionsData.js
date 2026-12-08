/**
 * Data Konfigurasi Misi Interaktif (Pop-up Modal)
 * Aset disimpan di folder /mission/misi-01/ dan /mission/misi-02/
 */
export const missionsData = {
  'misi-01': {
    id: 'misi-01',
    missionNumber: 1,
    triggerPage: 9,
    title: 'Misi 1: Solusi Terbaik',
    question: 'Apa solusi terbaik agar mereka tidak bertengkar?',
    options: [
      { key: 'A', text: 'Hanya budaya Naya yang tampil, karena Naya bicara lebih dulu.', isCorrect: false },
      { key: 'B', text: 'Tidak ada budaya yang tampil.', isCorrect: false },
      { key: 'C', text: 'Ketiga budaya tampil bersama, dan setiap anak bergantian mengenalkan budayanya.', isCorrect: true }
    ],
    correctAnswer: 'C',
    feedback: {
      correct: '🎉 Luar biasa! Ketiga budaya tampil bersama dengan rukun dan saling menghargai!',
      wrong: 'Coba pikirkan lagi ya, apa solusi terbaik agar ketiga sahabat tetap bisa menampilkan budayanya?'
    },
    assets: {
      background: '/mission/misi-01/background.png',
      misiBadge: '/mission/misi-01/misi.png',
      lampuHeader: '/mission/misi-01/lampu.png',
      foliageTop: '/mission/misi-01/daun-atas.png',
      questionCard: '/mission/misi-01/template-pertanyaan.png',
      answerCard: '/mission/misi-01/template-jawaban.png',
      fence: '/mission/misi-01/pagar.png',
      bushBottomLeft: '/mission/misi-01/daun-bawah.png',
      bushBottomRight: '/mission/misi-01/daun-bawah-kanan.png',
      feedbackRight: {
        card: '/mission/misi-01/feedback/right/jawaban-benar.png',
        btnContinue: '/mission/misi-01/feedback/right/lanjut-cerita.png',
        background: '/mission/misi-01/feedback/right/background.png',
        matahari: '/mission/misi-01/feedback/right/matahari.png',
        burung: '/mission/misi-01/feedback/right/burung.png',
        hamparanRumput: '/mission/misi-01/feedback/right/hamparan-rumput.png',
        pohonBangku: '/mission/misi-01/feedback/right/pohon-bangku.png',
        daunDaunBawah: '/mission/misi-01/feedback/right/daun-daun-bawah.png',
        daunKiriAtas: '/mission/misi-01/feedback/right/daun-kiri-atas.png',
        daunKananBawah: '/mission/misi-01/feedback/right/daun-kanan-bawah.png'
      },
      feedbackWrong: {
        card: '/mission/misi-01/feedback/wrong/jawaban-salah.png',
        btnRetry: '/mission/misi-01/feedback/wrong/coba-lagi.png',
        background: '/mission/misi-01/feedback/wrong/background.png',
        matahari: '/mission/misi-01/feedback/wrong/matahari.png',
        burung: '/mission/misi-01/feedback/wrong/burung.png',
        hamparanRumput: '/mission/misi-01/feedback/wrong/hamparan-rumput.png',
        pohonBangku: '/mission/misi-01/feedback/wrong/pohon-bangku.png',
        daunDaunBawah: '/mission/misi-01/feedback/wrong/daun-daun-bawah.png',
        daunKiriAtas: '/mission/misi-01/feedback/wrong/daun-kiri-atas.png',
        daunKananBawah: '/mission/misi-01/feedback/wrong/daun-kanan-bawah.png'
      }
    }
  },
  'misi-02': {
    id: 'misi-02',
    missionNumber: 2,
    triggerPage: 18,
    nextPage: 19,
    layoutType: 'canva-image-options',
    title: 'Misi 2: Kerja Sama Tradisi Bebie',
    introText: 'Sinta kesulitan menggambar atap Joglo. Naya belum selesai menghias papan. Danu bingung menyusun informasi.',
    question: 'Seperti masyarakat dalam tradisi Bebie, apa yang sebaiknya Sinta, Naya, dan Danu lakukan?',
    options: [
      {
        key: 'A',
        text: 'Masing-masing bekerja sendiri sampai selesai.',
        img: '/mission/misi-02/option-a.png',
        layoutKey: 'optionA',
        isCorrect: false
      },
      {
        key: 'B',
        text: 'Menunggu guru menyelesaikan semuanya.',
        img: '/mission/misi-02/option-b.png',
        layoutKey: 'optionB',
        isCorrect: false
      },
      {
        key: 'C',
        text: 'Membagi tugas dan saling membantu teman yang kesulitan.',
        img: '/mission/misi-02/option-c.png',
        layoutKey: 'optionC',
        isCorrect: true
      }
    ],
    correctAnswer: 'C',
    feedback: {
      correct: '🎉 Luar biasa! Dengan membagi tugas dan saling membantu seperti tradisi Bebie, pekerjaan selesai bersama!',
      wrong: 'Belum tepat. Ingat tradisi Bebie tentang gotong royong dan saling membantu. Yuk coba lagi!'
    },
    assets: {
      background: '/mission/misi-02/background.png',
      warnaWarni: '/mission/misi-02/warna-warni-atas.png',
      foliageTop: '/mission/misi-02/daun-atas.png',
      hamparanBukit: '/mission/misi-02/hamparan-bukit.png',
      pohon: '/mission/misi-02/pohon.png',
      batu: '/mission/misi-02/batu.png',
      bunga: '/mission/misi-02/bunga.png',
      fence: '/mission/misi-02/pagar-1.png',
      rumputBawah: '/mission/misi-02/rumput-bawah.png',
      misiBadge: '/mission/misi-02/misi.png',
      teksBintang: '/mission/misi-02/teks-bintang.png',
      questionCard: '/mission/misi-02/teks-pertanyaan.png',
      answerCard: '/mission/misi-02/template-jawaban.png',
      feedbackRight: {
        popupFull: '/mission/misi-02/feedback/page-benar.png',
        card: '/mission/misi-02/feedback/jawaban-benar.png',
        btnContinue: '/mission/misi-02/feedback/benar-lanjut.png',
        background: '/mission/misi-02/feedback/background.png',
        layoutKey: 'mission02FeedbackRight'
      },
      feedbackWrong: {
        popupFull: '/mission/misi-02/feedback/page-salah.png',
        card: '/mission/misi-02/feedback/jawaban-salah.png',
        btnRetry: null,
        background: '/mission/misi-02/feedback/background.png',
        layoutKey: 'mission02FeedbackWrong'
      }
    }
  }
};

export function getMissionById(missionId) {
  return missionsData[missionId] || null;
}
