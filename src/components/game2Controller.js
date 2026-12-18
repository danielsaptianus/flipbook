import confetti from 'canvas-confetti';
import { getCanvaStyle, canvaCanvasConfig } from '../data/canvaLayout.js';
import { audioService } from '../services/audioService.js';
import { quizService } from '../services/quizService.js';

const GAME2_FALLBACK_LAYOUT = {
  game2: {
    jendelaLeft:      { x: -0.06, y:  1.05, w: 0.56, h: 3.58, rotate: 0, zIndex: 2 },
    jendelaRight:     { x:  7.48, y:  1.02, w: 0.58, h: 3.71, rotate: 0, flipH: true, zIndex: 2 },
    templateAtas:     { x:  0.29, y:  0.22, w: 7.40, h: 0.61, rotate: 0, zIndex: 6 },
    game2Badge:       { x:  0.38, y:  0.26, w: 1.85, h: 0.49, rotate: 0, zIndex: 8 },
    panggungGotong:   { x:  2.43, y:  0.26, w: 3.30, h: 0.50, rotate: 0, zIndex: 8 },
    bintang1:         { x:  5.92, y:  0.26, w: 0.46, h: 0.46, rotate: 0, zIndex: 8 },
    bintang2:         { x:  6.40, y:  0.26, w: 0.46, h: 0.46, rotate: 0, zIndex: 8 },
    bintang3:         { x:  6.88, y:  0.26, w: 0.46, h: 0.46, rotate: 0, zIndex: 8 },
    gameIcon:         { x:  7.36, y:  0.21, w: 0.56, h: 0.56, rotate: 0, zIndex: 9 },
    sepertiBebie:     { x:  1.49, y:  0.86, w: 5.26, h: 0.38, rotate: 0, zIndex: 8 },
    panggung:         { x:  0.50, y:  1.39, w: 4.46, h: 2.60, rotate: 0, zIndex: 5 },
    stageJoglo:       { x:  1.36, y:  1.88, w: 1.25, h: 0.88, rotate: 0, zIndex: 6 },
    stageJulang:      { x:  3.16, y:  1.86, w: 1.25, h: 0.88, rotate: 0, zIndex: 6 },
    stageHonai:       { x:  0.98, y:  2.62, w: 0.86, h: 0.74, rotate: 0, zIndex: 7 },
    stageTumpeng:     { x:  2.37, y:  2.50, w: 1.00, h: 0.88, rotate: 0, zIndex: 7 },
    bubbleSinta:      { x:  0.42, y:  3.98, w: 1.65, h: 0.71, rotate: 0, zIndex: 10 },
    bubbleNaya:       { x:  2.16, y:  3.98, w: 1.65, h: 0.82, rotate: 0, zIndex: 10 },
    bubbleDanu:       { x:  3.80, y:  3.98, w: 1.65, h: 0.82, rotate: 0, zIndex: 10 },
    boxSinta:         { x:  0.40, y:  4.74, w: 1.68, h: 2.16, rotate: 0, zIndex: 11 },
    boxNaya:          { x:  2.16, y:  4.74, w: 1.56, h: 2.16, rotate: 0, zIndex: 11 },
    boxDanu:          { x:  3.78, y:  4.74, w: 1.68, h: 2.16, rotate: 0, zIndex: 11 },
    cardSlot1:        { x:  5.52, y:  1.44, w: 2.12, h: 0.86, rotate: 0, zIndex: 16 },
    cardSlot2:        { x:  5.52, y:  2.26, w: 2.12, h: 0.86, rotate: 0, zIndex: 16 },
    cardSlot3:        { x:  5.52, y:  3.10, w: 2.12, h: 0.76, rotate: 0, zIndex: 16 },
    cardSlot4:        { x:  5.52, y:  3.88, w: 2.12, h: 0.76, rotate: 0, zIndex: 16 },
    cardSlot5:        { x:  5.52, y:  4.65, w: 2.12, h: 0.90, rotate: 0, zIndex: 16 },
    kursi1:           { x: -0.06, y:  7.05, w: 1.45, h: 1.60, rotate: 0, zIndex: 14 },
    kursi2:           { x:  1.40, y:  7.05, w: 1.55, h: 1.71, rotate: 0, zIndex: 14 },
    periksaJawaban:   { x:  5.72, y:  7.12, w: 2.16, h: 0.54, rotate: 0, zIndex: 22 }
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
    cardSelamat:   { x:  0.03, y:  0.64, w: 7.84, h: 4.98, rotate: 0, zIndex: 14 }
  }
};

function getGame2Style(pageKey, layerKey) {
  const fromCanva = getCanvaStyle(pageKey, layerKey);
  if (fromCanva) return fromCanva;

  const item = GAME2_FALLBACK_LAYOUT[pageKey]?.[layerKey];
  if (!item) return '';
  const cw = canvaCanvasConfig?.width || 8.0;
  const ch = canvaCanvasConfig?.height || 8.0;
  let s = `left: ${((item.x / cw) * 100).toFixed(2)}%; top: ${((item.y / ch) * 100).toFixed(2)}%; width: ${((item.w / cw) * 100).toFixed(2)}%; height: ${((item.h / ch) * 100).toFixed(2)}%;`;
  const transforms = [];
  if (item.flipH) transforms.push('scaleX(-1)');
  if (item.rotate) transforms.push(`rotate(${item.rotate}deg)`);
  if (transforms.length) s += ` transform: ${transforms.join(' ')};`;
  if (item.zIndex != null) s += ` z-index: ${item.zIndex};`;
  return s;
}

const CARD_META = {
  'naya-membantu': {
    label: 'Naya membantu menggambar atap',
    targetChar: 'sinta'
  },
  'sinta-membantu': {
    label: 'Sinta membantu menghias papan',
    targetChar: 'naya'
  },
  'sinta-dan': {
    label: 'Sinta dan Naya membantu menyusun informasi',
    targetChar: 'danu'
  },
  'menunggu-guru': {
    label: 'Menunggu guru menyelesaikan',
    targetChar: null
  },
  'bekerja-sendiri': {
    label: 'Bekerja sendiri-sendiri sampai selesai',
    targetChar: null
  }
};

const CHAR_ORDER = ['sinta', 'naya', 'danu'];

const CHAR_STAGE_ART = {
  sinta: 'stageJoglo',
  naya: 'stageJulang',
  danu: 'stageHonai'
};

const CARD_SLOT_KEYS = [
  'cardSlot1',
  'cardSlot2',
  'cardSlot3',
  'cardSlot4',
  'cardSlot5'
];

const DEFAULT_TOP_ORDER = ['naya-membantu', 'sinta-membantu', 'sinta-dan'];

/**
 * Fisher-Yates shuffle untuk 5 kartu bantuan di kanan agar selalu acak & menantang
 */
function shuffleGame2Cards(items) {
  const arr = [...items];
  for (let attempt = 0; attempt < 12; attempt += 1) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const ids = arr.map((it) => (typeof it === 'string' ? it : (it.dataset?.cardId || it.id)));
    const sameTop = DEFAULT_TOP_ORDER.every((id, idx) => ids[idx] === id);
    if (!sameTop) break;
  }
  return arr;
}

function renderControlsHTML(controls = []) {
  return controls
    .map(
      (btn, index) => `
      <button
        type="button"
        id="${btn.id}"
        class="floating-nav-btn floating-nav-btn--${btn.action}"
        data-action="${btn.action}"
        data-index="${index}"
        aria-label="${btn.label}"
        title="${btn.label}"
      >
        <img src="${btn.icon}" alt="" class="floating-nav-icon" draggable="false" />
      </button>
    `
    )
    .join('');
}

/**
 * Render layar murni Games 2: Panggung Gotong Royong (bukan halaman bernomor biasa)
 */
export function renderGame2HTML(gameData) {
  const { assets, controls, title, subtitle } = gameData;
  const controlsHTML = renderControlsHTML(controls);

  const cards = shuffleGame2Cards([
    { id: 'naya-membantu', src: assets.cardNayaMembantu, label: CARD_META['naya-membantu'].label },
    { id: 'sinta-membantu', src: assets.cardSintaMembantu, label: CARD_META['sinta-membantu'].label },
    { id: 'sinta-dan', src: assets.cardSintaDan, label: CARD_META['sinta-dan'].label },
    { id: 'menunggu-guru', src: assets.cardMenungguGuru, label: CARD_META['menunggu-guru'].label },
    { id: 'bekerja-sendiri', src: assets.cardBekerjaSendiri, label: CARD_META['bekerja-sendiri'].label }
  ]);

  // Catatan: file naya.png di folder game-2 adalah gadis berkebaya ungu (Sinta, kiri),
  // dan sinta.png adalah gadis berkebaya hijau (Naya, tengah), sesuai referensi page-game-2.png.
  const characters = [
    {
      id: 'sinta',
      boxKey: 'boxSinta',
      bubbleKey: 'bubbleSinta',
      boxSrc: assets.charSintaBox,
      bubbleSrc: assets.bubbleAtapJoglo,
      bubbleAlt: 'Atap Joglo sulit digambar!',
      label: 'Kotak bantuan untuk Sinta (Atap Joglo sulit digambar)'
    },
    {
      id: 'naya',
      boxKey: 'boxNaya',
      bubbleKey: 'bubbleNaya',
      boxSrc: assets.charNayaBox,
      bubbleSrc: assets.bubblePapanBelum,
      bubbleAlt: 'Papan belum selesai dihias!',
      label: 'Kotak bantuan untuk Naya (Papan belum selesai dihias)'
    },
    {
      id: 'danu',
      boxKey: 'boxDanu',
      bubbleKey: 'bubbleDanu',
      boxSrc: assets.charDanuBox,
      bubbleSrc: assets.bubbleAkuBingung,
      bubbleAlt: 'Aku bingung menyusun informasi!',
      label: 'Kotak bantuan untuk Danu (Aku bingung menyusun informasi)'
    }
  ];

  return `
    <section class="game-2-canvas page-canvas" data-game="game-2" aria-label="${title}">
      <!-- Background Ruang Kelas -->
      <img src="${assets.background}" alt="" class="layer layer-g2-bg" draggable="false" />

      <!-- Jendela Kelas Kiri & Kanan -->
      <img src="${assets.jendela}" alt="" class="layer layer-g2-decor" style="${getGame2Style('game2', 'jendelaLeft')}" draggable="false" />
      <img src="${assets.jendela}" alt="" class="layer layer-g2-decor" style="${getGame2Style('game2', 'jendelaRight')}" draggable="false" />

      <!-- Header Bar Atas (GAMES 2, Panggung Gotong Royong, 3 Bintang & Ikon Game) -->
      <img src="${assets.templateAtas}" alt="" class="layer layer-g2-decor" style="${getGame2Style('game2', 'templateAtas')}" draggable="false" />
      <img src="${assets.game2Badge}" alt="Games 2" class="layer layer-g2-decor" style="${getGame2Style('game2', 'game2Badge')}" draggable="false" />
      <img src="${assets.panggungGotong}" alt="Panggung Gotong Royong" class="layer layer-g2-decor" style="${getGame2Style('game2', 'panggungGotong')}" draggable="false" />
      <img src="${assets.bintangRedup}" alt="Bintang 1" id="g2-star-1" class="layer layer-g2-star" style="${getGame2Style('game2', 'bintang1')}" draggable="false" />
      <img src="${assets.bintangRedup}" alt="Bintang 2" id="g2-star-2" class="layer layer-g2-star" style="${getGame2Style('game2', 'bintang2')}" draggable="false" />
      <img src="${assets.bintangRedup}" alt="Bintang 3" id="g2-star-3" class="layer layer-g2-star" style="${getGame2Style('game2', 'bintang3')}" draggable="false" />
      <img src="${assets.gameIcon}" alt="" class="layer layer-g2-decor" style="${getGame2Style('game2', 'gameIcon')}" draggable="false" />

      <!-- Subjudul "Seperti Bebie: kerja bersama, cepat selesai!" -->
      <img src="${assets.sepertiBebie}" alt="${subtitle}" class="layer layer-g2-decor" style="${getGame2Style('game2', 'sepertiBebie')}" draggable="false" />

      <!-- Panggung Mini & 4 Gambar Budaya di Atas Panggung -->
      <img src="${assets.panggung}" alt="Panggung Pertunjukan" class="layer layer-g2-stage" style="${getGame2Style('game2', 'panggung')}" draggable="false" />
      <img src="${assets.rumahJoglo}" alt="Rumah Joglo" id="g2-stage-joglo" class="layer layer-g2-stage-art" style="${getGame2Style('game2', 'stageJoglo')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak" id="g2-stage-julang" class="layer layer-g2-stage-art" style="${getGame2Style('game2', 'stageJulang')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai" id="g2-stage-honai" class="layer layer-g2-stage-art" style="${getGame2Style('game2', 'stageHonai')}" draggable="false" />
      <img src="${assets.nasiKuning}" alt="Nasi Tumpeng" class="layer layer-g2-stage-tumpeng" style="${getGame2Style('game2', 'stageTumpeng')}" draggable="false" />

      <!-- 3 Balon Ucapan Masalah -->
      ${characters
        .map(
          (ch) => `
          <img src="${ch.bubbleSrc}" alt="${ch.bubbleAlt}" class="layer layer-g2-bubble" style="${getGame2Style('game2', ch.bubbleKey)}" draggable="false" />
        `
        )
        .join('')}

      <!-- 3 Kotak Karakter Drop Target (Sinta, Naya, Danu) -->
      ${characters
        .map(
          (ch) => `
          <div
            class="g2-char-dropzone g2-char-dropzone--${ch.id}"
            data-char="${ch.id}"
            style="${getGame2Style('game2', ch.boxKey)}"
            role="region"
            aria-label="${ch.label}"
          >
            <img src="${ch.boxSrc}" alt="" class="g2-char-box-img" draggable="false" />
            <div class="g2-char-slot" aria-live="polite"></div>
          </div>
        `
        )
        .join('')}

      <!-- 5 Kartu Aksi Bantuan di Kolom Kanan (Acak Tiap Permainan) -->
      ${cards
        .map(
          (card, idx) => `
          <button
            type="button"
            class="g2-card-btn"
            data-card-id="${card.id}"
            style="${getGame2Style('game2', CARD_SLOT_KEYS[idx])}"
            aria-label="Kartu ${card.label}. Seret atau ketuk untuk dipasangkan ke teman yang membutuhkan."
            title="Seret atau klik: ${card.label}"
          >
            <img src="${card.src}" alt="${card.label}" class="g2-card-img" draggable="false" />
          </button>
        `
        )
        .join('')}

      <!-- 2 Kursi Kelas Bawah Kiri -->
      <img src="${assets.kursi}" alt="" class="layer layer-g2-decor" style="${getGame2Style('game2', 'kursi1')}" draggable="false" />
      <img src="${assets.kursi}" alt="" class="layer layer-g2-decor" style="${getGame2Style('game2', 'kursi2')}" draggable="false" />

      <!-- Tombol PERIKSA JAWABAN (Bawah Kanan) -->
      <button
        type="button"
        id="btn-g2-check"
        class="g2-check-btn"
        style="${getGame2Style('game2', 'periksaJawaban')}"
        aria-label="Periksa Jawaban"
        title="Periksa Jawaban"
      >
        <img src="${assets.periksaJawaban}" alt="Periksa Jawaban" class="g2-check-img" draggable="false" />
      </button>

      <!-- Layer Pop-up Feedback (Benar / Salah / Selamat) -->
      <div id="g2-feedback-layer" class="g2-feedback-layer" aria-live="polite"></div>

      <!-- Navigasi Game (Audio, Home, Back ke Game 1, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--g2" id="floating-nav-dock" aria-label="Navigasi Game 2">
        ${controlsHTML}
      </nav>
    </section>
  `;
}

function renderG2FeedbackBaseHTML({ mode, assets }) {
  const fb = assets?.feedback || {};
  const bg = fb.background || '/games/game-2/feedback/background.png';
  const awanKiri = fb.awanKiri || '/games/game-2/feedback/awan-kiri.png';
  const awanKanan = fb.awanKanan || '/games/game-2/feedback/awan-kanan.png';
  const pohonKelapa = fb.pohonKelapa || '/games/game-2/feedback/pohon-kelapa.png';
  const aula = fb.aula || '/games/game-2/feedback/aula.png';
  const panggung = fb.panggung || '/games/game-2/feedback/panggung.png';
  const bendera = fb.bendera || '/games/game-2/feedback/bendera.png';
  const honai = fb.honai || '/games/game-2/feedback/honai.png';
  const bungaDaun = fb.bungaDaun || '/games/game-2/feedback/bunga-daun.png';
  const pagar = fb.pagar || '/games/game-2/feedback/pagar.png';
  const satuPanggung = fb.satuPanggung || '/games/game-2/feedback/satu-panggung.png';
  const hasilGame = fb.hasilGame || '/games/game-2/feedback/hasil-game.png';
  const tanda2 = fb.tanda2 || '/games/game-2/feedback/tanda-2.png';

  const isCongrats = mode === 'congrats';
  const isRight = mode === 'right';

  const cardSrc = isCongrats
    ? (fb.selamat || '/games/game-2/feedback/selamat.png')
    : isRight
      ? (fb.jawabanBenar || '/games/game-2/feedback/jawaban-benar.png')
      : (fb.jawabanSalah || '/games/game-2/feedback/jawaban-salah.png');
  const cardLayoutKey = isCongrats ? 'cardSelamat' : isRight ? 'cardBenar' : 'cardSalah';
  const cardAlt = isCongrats
    ? 'Selamat! Kamu telah menyelesaikan Games 2'
    : isRight
      ? 'Yey Jawaban Benar Hebat!'
      : 'Jawaban Salah, Coba Lagi, Ya!';

  const headerHTML = isCongrats
    ? ''
    : `
        <img src="${hasilGame}" alt="Hasil Games 2" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'hasilGame')}" draggable="false" />
        <img src="${tanda2}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'tandaLeft')}" draggable="false" />
        <img src="${tanda2}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'tandaRight')}" draggable="false" />
      `;

  const actionsHTML = isCongrats
    ? `
        <div class="g1-feedback-actions">
          <button type="button" class="g1-feedback-btn g1-feedback-btn--secondary" id="btn-g2-replay" aria-label="Main Lagi">
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
            <span>Main Lagi</span>
          </button>
          <button type="button" class="g1-feedback-btn g1-feedback-btn--continue" id="btn-g2-finish" aria-label="Lanjut">
            <span>Lanjut</span>
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      `
    : isRight
      ? `
        <div class="g1-feedback-actions">
          <button type="button" class="g1-feedback-btn g1-feedback-btn--continue" id="btn-g2-feedback-continue" aria-label="Lanjut ke Layar Selamat">
            <span>Lanjut</span>
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      `
      : `
        <div class="g1-feedback-actions">
          <button type="button" class="g1-feedback-btn g1-feedback-btn--retry" id="btn-g2-feedback-retry" aria-label="Coba Lagi">
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
            <span>Coba Lagi</span>
          </button>
        </div>
      `;

  return `
    <div class="g2-feedback-modal-view g2-feedback-modal-view--${mode}" id="g2-feedback-${mode}-view">
      <div class="g2-feedback-canvas">
        <img src="${bg}" alt="" class="layer layer-g2-fb-bg" draggable="false" />
        <img src="${awanKiri}" alt="" class="layer layer-g2-fb-awan" style="${getGame2Style('game2Feedback', 'awanKiri')}" draggable="false" />
        <img src="${awanKanan}" alt="" class="layer layer-g2-fb-awan" style="${getGame2Style('game2Feedback', 'awanKanan')}" draggable="false" />
        <img src="${pohonKelapa}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'pohonKelapa')}" draggable="false" />
        <img src="${aula}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'aula')}" draggable="false" />
        <img src="${panggung}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'panggung')}" draggable="false" />
        <img src="${bendera}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'bendera')}" draggable="false" />
        <img src="${honai}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'honai')}" draggable="false" />
        <img src="${bungaDaun}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'bungaLeft')}" draggable="false" />
        <img src="${bungaDaun}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'bungaRight')}" draggable="false" />
        <img src="${pagar}" alt="" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'pagarLeft')}" draggable="false" />
        <img src="${satuPanggung}" alt="Satu Panggung, Banyak Budaya" class="layer layer-g2-fb-decor" style="${getGame2Style('game2Feedback', 'satuPanggung')}" draggable="false" />
        ${headerHTML}
        <img src="${cardSrc}" alt="${cardAlt}" class="layer layer-g2-fb-card" style="${getGame2Style('game2Feedback', cardLayoutKey)}" draggable="false" />
        ${actionsHTML}
      </div>
    </div>
  `;
}

/**
 * Controller ringan (0 library drag-and-drop) untuk Games 2: Panggung Gotong Royong
 */
export function initGame2Interaction({
  stage,
  gameData,
  showNotice,
  onNextGame
}) {
  const root = stage.querySelector('.game-2-canvas');
  if (!root) return () => {};

  const assets = gameData.assets || {};
  const feedbackLayer = root.querySelector('#g2-feedback-layer');
  const checkBtn = root.querySelector('#btn-g2-check');
  const starImgs = [
    root.querySelector('#g2-star-1'),
    root.querySelector('#g2-star-2'),
    root.querySelector('#g2-star-3')
  ];
  const stageArtEls = {
    sinta: root.querySelector('#g2-stage-joglo'),
    naya: root.querySelector('#g2-stage-julang'),
    danu: root.querySelector('#g2-stage-honai')
  };
  const cardButtons = Array.from(root.querySelectorAll('.g2-card-btn'));
  const charZones = Array.from(root.querySelectorAll('.g2-char-dropzone'));

  // Preload feedback assets
  Object.values(assets.feedback || {}).forEach((src) => {
    if (!src) return;
    const img = new Image();
    img.src = src;
  });

  // State penempatan: 1 kartu bantuan per karakter { sinta: null, naya: null, danu: null }
  const placements = { sinta: null, naya: null, danu: null };
  const awardedChars = new Set();
  const activeFlyingEls = new Set();
  const pendingTimers = new Set();
  let selectedCardId = null;
  let activeDrag = null;
  let isChecking = false;

  const getCardSrc = (cardId) => {
    const map = {
      'naya-membantu': assets.cardNayaMembantu,
      'sinta-membantu': assets.cardSintaMembantu,
      'sinta-dan': assets.cardSintaDan,
      'menunggu-guru': assets.cardMenungguGuru,
      'bekerja-sendiri': assets.cardBekerjaSendiri
    };
    return map[cardId] || '';
  };

  const getCardAssignedChar = (cardId) => {
    for (const ch of CHAR_ORDER) {
      if (placements[ch] === cardId) return ch;
    }
    return null;
  };

  const totalPlaced = () =>
    CHAR_ORDER.reduce((sum, ch) => sum + (placements[ch] ? 1 : 0), 0);

  const clearFlyingEffects = () => {
    pendingTimers.forEach((tid) => clearTimeout(tid));
    pendingTimers.clear();
    activeFlyingEls.forEach((el) => el.remove());
    activeFlyingEls.clear();
  };

  const updateStars = (litCount) => {
    const litSrc = assets.bintangCahaya || '/games/game-2/bintang-cahaya.png';
    const dimSrc = assets.bintangRedup || '/games/game-2/bintang-redup.png';
    starImgs.forEach((img, idx) => {
      if (!img) return;
      const shouldLit = idx < litCount;
      img.src = shouldLit ? litSrc : dimSrc;
      img.classList.toggle('is-lit', shouldLit);
    });
  };

  const lightStarSlot = (starIdx) => {
    const img = starImgs[starIdx];
    if (!img) return;
    img.src = assets.bintangCahaya || '/games/game-2/bintang-cahaya.png';
    img.classList.remove('is-lit');
    void img.offsetWidth;
    img.classList.add('is-lit');
  };

  const animateFlyingStarToSlot = (starIdx) => {
    const targetImg = starImgs[starIdx];
    if (!targetImg) return;

    const canvasRect = root.getBoundingClientRect();
    const targetRect = targetImg.getBoundingClientRect();
    if (!canvasRect.width || !targetRect.width) {
      lightStarSlot(starIdx);
      return;
    }

    const startX = canvasRect.width / 2;
    const startY = canvasRect.height / 2;
    const endX = targetRect.left - canvasRect.left + targetRect.width / 2;
    const endY = targetRect.top - canvasRect.top + targetRect.height / 2;
    const dx = endX - startX;
    const dy = endY - startY;

    const starW = targetRect.width;
    const starH = targetRect.height;

    const flyer = document.createElement('div');
    flyer.className = 'g1-flying-star';
    flyer.style.left = `${startX - starW / 2}px`;
    flyer.style.top = `${startY - starH / 2}px`;
    flyer.style.width = `${starW}px`;
    flyer.style.height = `${starH}px`;

    const halo = document.createElement('span');
    halo.className = 'g1-flying-star-halo';

    const img = document.createElement('img');
    img.src = assets.bintangCahaya || '/games/game-2/bintang-cahaya.png';
    img.alt = '';
    img.draggable = false;

    flyer.appendChild(halo);
    flyer.appendChild(img);
    root.appendChild(flyer);
    activeFlyingEls.add(flyer);

    audioService.playCorrectSound();

    if (typeof flyer.animate === 'function') {
      const anim = flyer.animate(
        [
          { transform: 'translate3d(0px, 0px, 0) scale(0.25) rotate(-40deg)', opacity: 0, offset: 0 },
          { transform: 'translate3d(0px, 0px, 0) scale(2.9) rotate(14deg)', opacity: 1, offset: 0.24 },
          { transform: 'translate3d(0px, 0px, 0) scale(2.35) rotate(-4deg)', opacity: 1, offset: 0.42 },
          {
            transform: `translate3d(${dx * 0.55}px, ${dy * 0.45 - 24}px, 0) scale(1.7) rotate(180deg)`,
            opacity: 1,
            offset: 0.72
          },
          { transform: `translate3d(${dx}px, ${dy}px, 0) scale(1.05) rotate(360deg)`, opacity: 1, offset: 1 }
        ],
        {
          duration: 980,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        }
      );

      anim.onfinish = () => {
        flyer.remove();
        activeFlyingEls.delete(flyer);
        lightStarSlot(starIdx);
      };
    } else {
      const tid = setTimeout(() => {
        pendingTimers.delete(tid);
        flyer.remove();
        activeFlyingEls.delete(flyer);
        lightStarSlot(starIdx);
      }, 450);
      pendingTimers.add(tid);
    }
  };

  const clearSelection = () => {
    selectedCardId = null;
    cardButtons.forEach((btn) => btn.classList.remove('is-selected'));
    charZones.forEach((z) => z.classList.remove('is-selectable'));
  };

  const updateStageArtGlow = () => {
    CHAR_ORDER.forEach((ch) => {
      const el = stageArtEls[ch];
      if (!el) return;
      el.classList.toggle('is-completed', awardedChars.has(ch));
    });
  };

  const renderState = (validationMap = null) => {
    // 1. Update status 5 kartu aksi di kanan
    cardButtons.forEach((btn) => {
      const id = btn.dataset.cardId;
      const placedChar = getCardAssignedChar(id);
      btn.classList.toggle('is-placed', Boolean(placedChar));
      btn.classList.toggle('is-selected', selectedCardId === id);
      btn.setAttribute('aria-disabled', placedChar ? 'true' : 'false');
    });

    // 2. Render kartu bantuan yang sudah terkunci di tiap kotak karakter (tanpa silang & tidak bisa ditarik balik)
    charZones.forEach((zone) => {
      const ch = zone.dataset.char;
      const slot = zone.querySelector('.g2-char-slot');
      const cardId = placements[ch];

      zone.classList.toggle('has-card', Boolean(cardId));
      zone.classList.toggle('is-selectable', Boolean(selectedCardId) && !cardId);

      if (!slot) return;
      if (!cardId) {
        slot.innerHTML = '';
      } else {
        const meta = CARD_META[cardId];
        const statusClass = validationMap
          ? validationMap[ch]
            ? 'is-correct'
            : 'is-wrong'
          : '';
        slot.innerHTML = `
          <div class="g2-placed-pill ${statusClass}" data-card-id="${cardId}" aria-label="${meta.label} terpasang">
            <img src="${getCardSrc(cardId)}" alt="${meta.label}" draggable="false" />
          </div>
        `;
      }
    });

    // 3. Efek cerah pada hiasan panggung untuk karakter yang sudah benar dibantu
    updateStageArtGlow();

    // 4. Pulse tombol Periksa Jawaban jika ketiga teman sudah dapat bantuan
    if (checkBtn) {
      checkBtn.classList.toggle('is-ready', totalPlaced() === 3);
    }
  };

  const placeCardOnChar = (cardId, charId) => {
    if (!CARD_META[cardId] || !CHAR_ORDER.includes(charId)) return false;
    if (placements[charId]) {
      showNotice('Kotak teman ini sudah terisi kartu bantuan.');
      return false;
    }
    if (getCardAssignedChar(cardId)) return false;

    placements[charId] = cardId;
    clearSelection();
    audioService.playClickSound();

    // Jika bantuan cocok dengan teman tersebut -> bintang terbang dari tengah + hiasan panggung menyala!
    const isCorrectMatch = CARD_META[cardId]?.targetChar === charId;
    if (isCorrectMatch && !awardedChars.has(charId)) {
      awardedChars.add(charId);
      const starIdx = awardedChars.size - 1;
      renderState();
      animateFlyingStarToSlot(starIdx);
    } else {
      renderState();
    }
    return true;
  };

  const findCharZoneAtPoint = (clientX, clientY) => {
    for (const zone of charZones) {
      const rect = zone.getBoundingClientRect();
      const pad = 12;
      if (
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad
      ) {
        return zone;
      }
    }
    return null;
  };

  const cleanupGhost = () => {
    if (activeDrag?.ghost) {
      activeDrag.ghost.remove();
    }
    if (activeDrag?.sourceEl) {
      activeDrag.sourceEl.classList.remove('is-dragging');
    }
    charZones.forEach((z) => z.classList.remove('is-drag-over'));
    activeDrag = null;
  };

  const handlePointerMove = (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;

    const dx = e.clientX - activeDrag.startX;
    const dy = e.clientY - activeDrag.startY;
    if (!activeDrag.moved && Math.hypot(dx, dy) > 4) {
      activeDrag.moved = true;
      activeDrag.sourceEl.classList.add('is-dragging');

      const rect = activeDrag.sourceEl.getBoundingClientRect();
      const ghost = document.createElement('div');
      ghost.className = 'g1-drag-ghost';
      ghost.style.width = `${rect.width}px`;
      ghost.style.height = `${rect.height}px`;
      const img = document.createElement('img');
      img.src = getCardSrc(activeDrag.cardId);
      img.draggable = false;
      ghost.appendChild(img);
      document.body.appendChild(ghost);

      activeDrag.ghost = ghost;
      activeDrag.offsetX = rect.width / 2;
      activeDrag.offsetY = rect.height / 2;
    }

    if (activeDrag.moved && activeDrag.ghost) {
      e.preventDefault();
      const x = e.clientX - activeDrag.offsetX;
      const y = e.clientY - activeDrag.offsetY;
      activeDrag.ghost.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.06) rotate(-2deg)`;

      const hoveredZone = findCharZoneAtPoint(e.clientX, e.clientY);
      charZones.forEach((z) => z.classList.toggle('is-drag-over', z === hoveredZone && !placements[z.dataset.char]));
    }
  };

  const handlePointerUp = (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;

    const { cardId, moved } = activeDrag;
    cleanupGhost();

    if (moved) {
      const dropZone = findCharZoneAtPoint(e.clientX, e.clientY);
      if (dropZone) {
        placeCardOnChar(cardId, dropZone.dataset.char);
      }
    } else {
      if (selectedCardId === cardId) {
        clearSelection();
      } else {
        selectedCardId = cardId;
        audioService.playClickSound();
        renderState();
      }
    }
  };

  cardButtons.forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      if (isChecking || e.button > 0) return;
      const cardId = btn.dataset.cardId;
      if (getCardAssignedChar(cardId)) return;

      e.preventDefault();
      activeDrag = {
        pointerId: e.pointerId,
        cardId,
        sourceEl: btn,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
        ghost: null,
        offsetX: 0,
        offsetY: 0
      };
    });
  });

  window.addEventListener('pointermove', handlePointerMove, { passive: false });
  window.addEventListener('pointerup', handlePointerUp);
  window.addEventListener('pointercancel', cleanupGhost);

  charZones.forEach((zone) => {
    zone.addEventListener('click', (e) => {
      if (isChecking || !selectedCardId) return;
      e.stopPropagation();
      placeCardOnChar(selectedCardId, zone.dataset.char);
    });
  });

  const reshuffleDeckSlots = () => {
    const shuffledButtons = shuffleGame2Cards(cardButtons);
    shuffledButtons.forEach((btn, idx) => {
      btn.setAttribute('style', getGame2Style('game2', CARD_SLOT_KEYS[idx]));
    });
  };

  const resetGame = () => {
    clearFlyingEffects();
    awardedChars.clear();
    placements.sinta = null;
    placements.naya = null;
    placements.danu = null;
    isChecking = false;
    clearSelection();
    updateStars(0);
    reshuffleDeckSlots();
    if (feedbackLayer) {
      feedbackLayer.classList.remove('is-active');
      feedbackLayer.innerHTML = '';
    }
    renderState();
  };

  const showCongratsOverlay = () => {
    if (!feedbackLayer) return;
    feedbackLayer.innerHTML = renderG2FeedbackBaseHTML({ mode: 'congrats', assets });
    feedbackLayer.classList.add('is-active');

    try {
      confetti({
        particleCount: 95,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#facc15']
      });
    } catch (_) {}

    audioService.speak(
      'Selamat! Kamu telah menyelesaikan Games 2 Panggung Gotong Royong! Kerja bersama membuat panggung cepat selesai.'
    );

    feedbackLayer.querySelector('#btn-g2-replay')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      audioService.stop();
      resetGame();
    });

    feedbackLayer.querySelector('#btn-g2-finish')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      audioService.stop();
      feedbackLayer.classList.remove('is-active');
      feedbackLayer.innerHTML = '';
      isChecking = false;
      if (onNextGame) onNextGame();
    });
  };

  checkBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isChecking) return;

    if (totalPlaced() < 3) {
      showNotice('Pasangkan kartu bantuan untuk Sinta, Naya, dan Danu dulu, ya!');
      cardButtons.forEach((btn) => {
        if (!getCardAssignedChar(btn.dataset.cardId)) {
          btn.classList.remove('is-nudge');
          void btn.offsetWidth;
          btn.classList.add('is-nudge');
        }
      });
      return;
    }

    isChecking = true;
    clearSelection();

    const validationMap = {};
    let correctCount = 0;

    CHAR_ORDER.forEach((ch) => {
      const ok = CARD_META[placements[ch]]?.targetChar === ch;
      validationMap[ch] = ok;
      if (ok) correctCount += 1;
    });

    updateStars(correctCount);
    renderState(validationMap);

    const allCorrect = correctCount === 3;
    quizService.submitAnswer('game-2', allCorrect ? 'ALL_CORRECT' : 'RETRY', 'ALL_CORRECT');

    if (allCorrect) {
      audioService.playCorrectSound();
      showNotice('🎉 Hebat! Semua teman saling membantu membangun panggung!');
      try {
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.6 }
        });
      } catch (_) {}

      setTimeout(() => {
        if (!feedbackLayer) return;
        feedbackLayer.innerHTML = renderG2FeedbackBaseHTML({ mode: 'right', assets });
        feedbackLayer.classList.add('is-active');

        audioService.speak(
          'Yey! Jawaban benar, hebat! Seperti tradisi Bebie, dengan saling membantu dan bergotong royong, panggung budaya cepat selesai!'
        );

        feedbackLayer.querySelector('#btn-g2-feedback-continue')?.addEventListener('click', (ev) => {
          ev.stopPropagation();
          audioService.stop();
          showCongratsOverlay();
        });
      }, 550);
    } else {
      audioService.playWrongSound();
      showNotice('Ada bantuan yang kurang tepat, yuk coba lagi!');

      setTimeout(() => {
        if (!feedbackLayer) return;
        feedbackLayer.innerHTML = renderG2FeedbackBaseHTML({ mode: 'wrong', assets });
        feedbackLayer.classList.add('is-active');

        audioService.speak(
          'Jawaban salah, coba lagi, ya! Pilih cara saling membantu dan bekerja sama, bukan bekerja sendiri atau menunggu saja.'
        );

        feedbackLayer.querySelector('#btn-g2-feedback-retry')?.addEventListener('click', (ev) => {
          ev.stopPropagation();
          audioService.stop();
          feedbackLayer.classList.remove('is-active');
          feedbackLayer.innerHTML = '';

          // Kembalikan hanya kartu yang salah agar pemain bisa langsung memperbaiki
          CHAR_ORDER.forEach((ch) => {
            if (!validationMap[ch]) {
              placements[ch] = null;
            }
          });

          isChecking = false;
          renderState();
        });
      }, 550);
    }
  });

  // Render awal
  updateStars(0);
  renderState();

  return () => {
    clearFlyingEffects();
    cleanupGhost();
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
    window.removeEventListener('pointercancel', cleanupGhost);
  };
}
