import confetti from 'canvas-confetti';
import { getCanvaStyle, canvaCanvasConfig } from '../data/canvaLayout.js';
import { audioService } from '../services/audioService.js';
import { quizService } from '../services/quizService.js';

const GAME3_FALLBACK_LAYOUT = {
  game3: {
    templateAtas:          { x: 0.00, y: 0.13, w: 8.00, h: 0.62, rotate: 0, zIndex: 6 },
    game3Badge:            { x: 0.13, y: 0.13, w: 2.00, h: 0.51, rotate: 0, zIndex: 8 },
    selamatkanPojok:       { x: 2.10, y: 0.13, w: 3.70, h: 0.56, rotate: 0, zIndex: 8 },
    bintang1:              { x: 5.79, y: 0.14, w: 0.45, h: 0.45, rotate: 0, zIndex: 8 },
    bintang2:              { x: 6.27, y: 0.14, w: 0.45, h: 0.45, rotate: 0, zIndex: 8 },
    bintang3:              { x: 6.75, y: 0.14, w: 0.45, h: 0.45, rotate: 0, zIndex: 8 },
    gameIcon:              { x: 7.30, y: 0.12, w: 0.61, h: 0.61, rotate: 0, zIndex: 9 },
    geserKartuKe:          { x: 0.17, y: 0.77, w: 7.66, h: 0.48, rotate: 0, zIndex: 8 },
    zonePojokBudaya:       { x: 0.42, y: 1.30, w: 3.38, h: 2.95, rotate: 0, zIndex: 10 },
    zoneBudayaTerlupakan:  { x: 4.86, y: 1.54, w: 2.77, h: 2.71, rotate: 0, zIndex: 10 },
    charSinta:             { x: 0.63, y: 4.85, w: 0.82, h: 2.14, rotate: 0, zIndex: 12 },
    charRafi:              { x: 1.68, y: 4.68, w: 0.75, h: 2.27, rotate: 0, zIndex: 12 },
    charNaya:              { x: 5.62, y: 4.82, w: 0.85, h: 2.18, rotate: 0, zIndex: 12 },
    charDanu:              { x: 6.74, y: 4.68, w: 0.74, h: 2.33, rotate: 0, zIndex: 12 },
    cardDeck:              { x: 3.00, y: 4.88, w: 2.02, h: 1.51, rotate: 0, zIndex: 18 },
    cardCounter:           { x: 3.30, y: 6.38, w: 1.40, h: 0.24, rotate: 0, zIndex: 18 },
    periksaJawaban:        { x: 2.62, y: 6.62, w: 2.75, h: 0.63, rotate: 0, zIndex: 22 }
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
    cardSelamat:         { x: 0.08, y: 0.62, w: 7.84, h: 4.98, rotate: 0, zIndex: 14 }
  }
};

function getGame3Style(pageKey, layerKey) {
  const fromCanva = getCanvaStyle(pageKey, layerKey);
  if (fromCanva) return fromCanva;

  const item = GAME3_FALLBACK_LAYOUT[pageKey]?.[layerKey];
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

/**
 * Fisher-Yates shuffle agar urutan kartu selalu acak setiap kali bermain
 */
function shuffleCards(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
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
 * Render layar murni Games 3: Selamatkan Pojok Budaya (bukan halaman bernomor biasa)
 */
export function renderGame3HTML(gameData) {
  const { assets, controls, title, subtitle, cards = [] } = gameData;
  const controlsHTML = renderControlsHTML(controls);
  const totalCards = cards.length;

  return `
    <section class="game-3-canvas page-canvas" data-game="game-3" aria-label="${title}">
      <!-- Background Ruang Kelas -->
      <img src="${assets.background}" alt="" class="layer layer-g3-bg" draggable="false" />

      <!-- Header Bar Atas (GAMES 3, Selamatkan Pojok Budaya, 3 Bintang & Ikon Game) -->
      <img src="${assets.templateAtas}" alt="" class="layer layer-g3-decor" style="${getGame3Style('game3', 'templateAtas')}" draggable="false" />
      <img src="${assets.game3Badge}" alt="Games 3" class="layer layer-g3-decor" style="${getGame3Style('game3', 'game3Badge')}" draggable="false" />
      <img src="${assets.selamatkanPojok}" alt="Selamatkan Pojok Budaya" class="layer layer-g3-decor" style="${getGame3Style('game3', 'selamatkanPojok')}" draggable="false" />
      <img src="${assets.bintangRedup}" alt="Bintang 1" id="g3-star-1" class="layer layer-g3-star" style="${getGame3Style('game3', 'bintang1')}" draggable="false" />
      <img src="${assets.bintangRedup}" alt="Bintang 2" id="g3-star-2" class="layer layer-g3-star" style="${getGame3Style('game3', 'bintang2')}" draggable="false" />
      <img src="${assets.bintangRedup}" alt="Bintang 3" id="g3-star-3" class="layer layer-g3-star" style="${getGame3Style('game3', 'bintang3')}" draggable="false" />
      <img src="${assets.gameIcon}" alt="" class="layer layer-g3-decor" style="${getGame3Style('game3', 'gameIcon')}" draggable="false" />

      <!-- Instruksi "Geser kartu ke Pojok Budaya atau ke Budaya Terlupakan!" -->
      <img src="${assets.geserKartuKe}" alt="${subtitle}" class="layer layer-g3-decor" style="${getGame3Style('game3', 'geserKartuKe')}" draggable="false" />

      <!-- Drop Zone Kiri: POJOK BUDAYA -->
      <div
        class="g3-dropzone g3-dropzone--pojok"
        data-zone="pojok-budaya"
        style="${getGame3Style('game3', 'zonePojokBudaya')}"
        role="region"
        aria-label="Area Pojok Budaya: letakkan perilaku menjaga budaya di sini"
      >
        <div class="g3-zone-visual g3-zone-visual--pojok">
          <img src="${assets.papanPojokBudaya}" alt="Pojok Budaya" class="g3-zone-bg-img" draggable="false" />
          <div class="g3-zone-cards g3-zone-cards--pojok" aria-live="polite"></div>
        </div>
        <img src="${assets.tarikPojokBudaya}" alt="Tarik ke Pojok Budaya" class="g3-zone-pill-img" draggable="false" />
      </div>

      <!-- Drop Zone Kanan: BUDAYA TERLUPAKAN -->
      <div
        class="g3-dropzone g3-dropzone--terlupakan"
        data-zone="terlupakan"
        style="${getGame3Style('game3', 'zoneBudayaTerlupakan')}"
        role="region"
        aria-label="Area Budaya Terlupakan: letakkan perilaku mengabaikan budaya di sini"
      >
        <div class="g3-zone-visual g3-zone-visual--terlupakan">
          <img src="${assets.budayaTerlupakan}" alt="Budaya Terlupakan" class="g3-zone-bg-img" draggable="false" />
          <div class="g3-zone-cards g3-zone-cards--terlupakan" aria-live="polite"></div>
        </div>
        <img src="${assets.tarikBudayaTerlupakan}" alt="Tarik ke Budaya Terlupakan" class="g3-zone-pill-img" draggable="false" />
      </div>

      <!-- 4 Karakter Sahabat Nusantara (Kiri: Sinta & Rafi, Kanan: Naya & Danu) -->
      <img src="${assets.charSinta}" alt="Sinta" class="layer layer-g3-char" style="${getGame3Style('game3', 'charSinta')}" draggable="false" />
      <img src="${assets.charRafi}" alt="Rafi" class="layer layer-g3-char" style="${getGame3Style('game3', 'charRafi')}" draggable="false" />
      <img src="${assets.charNaya}" alt="Naya" class="layer layer-g3-char" style="${getGame3Style('game3', 'charNaya')}" draggable="false" />
      <img src="${assets.charDanu}" alt="Danu" class="layer layer-g3-char" style="${getGame3Style('game3', 'charDanu')}" draggable="false" />

      <!-- Dek Kartu Aktif di Tengah Bawah -->
      <div
        id="g3-card-deck"
        class="g3-card-deck"
        style="${getGame3Style('game3', 'cardDeck')}"
        aria-live="polite"
      ></div>

      <!-- Penghitung Kartu Dinamis (1/2, otomatis menjadi 1/7 saat kartu 3-7 ditambahkan) -->
      <div
        id="g3-card-counter"
        class="g3-card-counter"
        style="${getGame3Style('game3', 'cardCounter')}"
        aria-live="polite"
      >1/${totalCards}</div>

      <!-- Tombol PERIKSA JAWABAN -->
      <button
        type="button"
        id="btn-g3-check"
        class="g3-check-btn"
        style="${getGame3Style('game3', 'periksaJawaban')}"
        aria-label="Periksa Jawaban"
        title="Periksa Jawaban"
      >
        <img src="${assets.periksaJawaban}" alt="Periksa Jawaban" class="g3-check-img" draggable="false" />
      </button>

      <!-- Layer Pop-up Feedback (Benar / Coba Lagi) -->
      <div id="g3-feedback-layer" class="g3-feedback-layer" aria-live="polite"></div>

      <!-- Navigasi Game (Audio, Home, Back ke Games 2, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--g3" id="floating-nav-dock" aria-label="Navigasi Game 3">
        ${controlsHTML}
      </nav>
    </section>
  `;
}

/**
 * Render layar komposisi Feedback Games 3 (Benar / Salah / Selamat)
 */
function renderGame3FeedbackBaseHTML({ mode, assets }) {
  const fb = assets?.feedback || {};
  const bg = fb.background || '/games/game-3/feedback/background.png';
  const awanKiri = fb.awanKiri || '/games/game-3/feedback/awan-kiri.png';
  const awanKanan = fb.awanKanan || '/games/game-3/feedback/awan-kanan.png';
  const kelapaKiri = fb.kelapaKiri || '/games/game-3/feedback/kelapa-kiri.png';
  const kelapaKanan = fb.kelapaKanan || '/games/game-3/feedback/kelapa-kanan.png';
  const pojokBudaya = fb.pojokBudaya || '/games/game-3/feedback/pojok-budaya.png';
  const pojokSumatraBarat = fb.pojokSumatraBarat || '/games/game-3/feedback/pojok-sumatra-barat.png';
  const patung = fb.patung || '/games/game-3/feedback/patung.png';
  const pojokJawaBarat = fb.pojokJawaBarat || '/games/game-3/feedback/pojok-jawabarat.png';
  const pojokJawaTengah = fb.pojokJawaTengah || '/games/game-3/feedback/pojok-jawa-tengah.png';
  const tiang = fb.tiang || '/games/game-3/feedback/tiang.png';
  const pojokPapua = fb.pojokPapua || '/games/game-3/feedback/pojok-papua.png';
  const pagar = fb.pagar || '/games/game-3/feedback/pagar.png';
  const ayoJaga = fb.ayoJaga || '/games/game-3/feedback/ayo-jaga.png';
  const bungaDaunBawah = fb.bungaDaunBawah || '/games/game-3/feedback/bunga-daun-bawah.png';
  const hasilGame3 = fb.hasilGame3 || '/games/game-3/feedback/hasil-game-3.png';

  const isCongrats = mode === 'congrats';
  const isRight = mode === 'right';

  const cardSrc = isCongrats
    ? (fb.selamat || '/games/game-3/feedback/selamat.png')
    : isRight
      ? (fb.yeyHebat || '/games/game-3/feedback/yey-hebat.png')
      : (fb.jawabanSalah || '/games/game-3/feedback/jawaban-salah.png');
  const cardLayoutKey = isCongrats ? 'cardSelamat' : isRight ? 'cardBenar' : 'cardSalah';
  const cardAlt = isCongrats
    ? 'Selamat! Kamu telah menyelesaikan Games 3'
    : isRight
      ? 'Yey Jawaban Benar Hebat!'
      : 'Jawaban Salah, Coba Lagi, Ya!';

  const headerHTML = isCongrats
    ? ''
    : `<img src="${hasilGame3}" alt="Hasil Games 3" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'hasilGame3')}" draggable="false" />`;

  const actionsHTML = isCongrats
    ? `
        <div class="g1-feedback-actions">
          <button type="button" class="g1-feedback-btn g1-feedback-btn--secondary" id="btn-g3-replay" aria-label="Main Lagi">
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
            <span>Main Lagi</span>
          </button>
          <button type="button" class="g1-feedback-btn g1-feedback-btn--continue" id="btn-g3-finish" aria-label="Lanjut">
            <span>Lanjut</span>
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      `
    : isRight
      ? `
        <div class="g1-feedback-actions">
          <button type="button" class="g1-feedback-btn g1-feedback-btn--continue" id="btn-g3-continue" aria-label="Lanjut">
            <span>Lanjut</span>
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      `
      : `
        <div class="g1-feedback-actions">
          <button type="button" class="g1-feedback-btn g1-feedback-btn--retry" id="btn-g3-retry" aria-label="Coba Lagi">
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
            <span>Coba Lagi</span>
          </button>
        </div>
      `;

  return `
    <div class="g3-feedback-modal-view">
      <div class="g3-feedback-canvas">
        <img src="${bg}" alt="" class="layer layer-g3-fb-bg" draggable="false" />
        <img src="${awanKiri}" alt="" class="layer layer-g3-fb-awan" style="${getGame3Style('game3Feedback', 'awanKiri')}" draggable="false" />
        <img src="${awanKanan}" alt="" class="layer layer-g3-fb-awan" style="${getGame3Style('game3Feedback', 'awanKanan')}" draggable="false" />

        <img src="${kelapaKiri}" alt="" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'kelapaKiri')}" draggable="false" />
        <img src="${kelapaKanan}" alt="" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'kelapaKanan')}" draggable="false" />
        <img src="${pojokBudaya}" alt="Pojok Budaya Sekolah" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'pojokBudayaBanner')}" draggable="false" />
        <img src="${pojokSumatraBarat}" alt="Pojok Sumatera Barat" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'pojokSumatraBarat')}" draggable="false" />
        <img src="${patung}" alt="" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'patung')}" draggable="false" />
        <img src="${pojokJawaBarat}" alt="Pojok Jawa Barat" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'pojokJawaBarat')}" draggable="false" />
        <img src="${pojokJawaTengah}" alt="Pojok Jawa Tengah" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'pojokJawaTengah')}" draggable="false" />
        <img src="${tiang}" alt="" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'tiang')}" draggable="false" />
        <img src="${pojokPapua}" alt="Pojok Papua" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'pojokPapua')}" draggable="false" />
        <img src="${pagar}" alt="" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'pagar')}" draggable="false" />
        <img src="${ayoJaga}" alt="Ayo Jaga Budaya Kita!" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'ayoJaga')}" draggable="false" />
        <img src="${bungaDaunBawah}" alt="" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'bungaDaunKiri')}" draggable="false" />
        <img src="${bungaDaunBawah}" alt="" class="layer layer-g3-fb-decor" style="${getGame3Style('game3Feedback', 'bungaDaunKanan')}" draggable="false" />

        ${headerHTML}
        <img src="${cardSrc}" alt="${cardAlt}" class="layer layer-g3-fb-card" style="${getGame3Style('game3Feedback', cardLayoutKey)}" draggable="false" />

        ${actionsHTML}
      </div>
    </div>
  `;
}

export function renderGame3FeedbackBenarHTML(assets) {
  return renderGame3FeedbackBaseHTML({ mode: 'right', assets });
}

export function renderGame3FeedbackSalahHTML(assets) {
  return renderGame3FeedbackBaseHTML({ mode: 'wrong', assets });
}

export function renderGame3FeedbackSelamatHTML(assets) {
  return renderGame3FeedbackBaseHTML({ mode: 'congrats', assets });
}

/**
 * Inisialisasi seluruh interaksi Games 3:
 * - Dek kartu acak (Fisher-Yates), tampil 1 per 1 dengan penghitung dinamis
 * - Drag-and-drop halus (Pointer Events) + tap-to-place ke Pojok Budaya / Budaya Terlupakan
 * - Kartu terkunci begitu diletakkan (tanpa tombol silang)
 * - Animasi bintang bercahaya terbang dari tengah ke slot bintang redup di kanan atas
 * - Validasi tombol PERIKSA JAWABAN -> Feedback Benar (HASIL GAMES 3) + confetti / Coba Lagi
 */
export function initGame3Interaction({ stage, gameData, showNotice, onNextGame }) {
  const root = stage.querySelector('.game-3-canvas');
  if (!root) return () => {};

  const assets = gameData.assets;
  const allCards = Array.isArray(gameData.cards) ? gameData.cards : [];
  const cardById = Object.fromEntries(allCards.map((c) => [c.id, c]));
  const totalCards = allCards.length;

  const deckEl = root.querySelector('#g3-card-deck');
  const counterEl = root.querySelector('#g3-card-counter');
  const dropZones = Array.from(root.querySelectorAll('.g3-dropzone'));
  const checkBtn = root.querySelector('#btn-g3-check');
  const feedbackLayer = root.querySelector('#g3-feedback-layer');
  const starEls = [
    root.querySelector('#g3-star-1'),
    root.querySelector('#g3-star-2'),
    root.querySelector('#g3-star-3')
  ];

  // Preload aset feedback benar agar tampil instan tanpa jeda
  Object.values(assets.feedback || {}).forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  // State permainan
  let deckQueue = shuffleCards(allCards.map((c) => c.id));
  const placements = {
    'pojok-budaya': [],
    terlupakan: []
  };
  let selectedCardId = null;
  let isChecking = false;
  let activeDrag = null;
  let starsAwardedCount = 0;
  let litStarCount = 0;

  const pendingTimers = new Set();
  const activeFlyingEls = new Set();

  const totalPlaced = () => placements['pojok-budaya'].length + placements.terlupakan.length;

  const countCorrectPlacements = () => {
    let correct = 0;
    ['pojok-budaya', 'terlupakan'].forEach((zoneId) => {
      placements[zoneId].forEach((cardId) => {
        if (cardById[cardId]?.targetZone === zoneId) correct += 1;
      });
    });
    return correct;
  };

  // Hitung target bintang (0..3) secara proporsional dari jumlah kartu benar
  const computeTargetStars = (correctCount) => {
    if (totalCards <= 0 || correctCount <= 0) return 0;
    const t1 = Math.ceil(totalCards / 3);
    const t2 = Math.ceil((totalCards * 2) / 3);
    const t3 = totalCards;
    let count = 0;
    if (correctCount >= t1) count += 1;
    if (correctCount >= t2) count += 1;
    if (correctCount >= t3) count += 1;
    return Math.min(3, count);
  };

  const clearFlyingEffects = () => {
    pendingTimers.forEach((tid) => clearTimeout(tid));
    pendingTimers.clear();
    activeFlyingEls.forEach((el) => el.remove());
    activeFlyingEls.clear();
  };

  const lightStarSlot = (starIdx) => {
    const star = starEls[starIdx];
    if (!star) return;
    star.src = assets.bintangBercahaya || '/games/game-3/bintang-bercahaya.png';
    star.classList.remove('is-lit');
    void star.offsetWidth;
    star.classList.add('is-lit');
    litStarCount = Math.max(litStarCount, starIdx + 1);
  };

  const syncStarsStatic = (count) => {
    litStarCount = count;
    starEls.forEach((star, idx) => {
      if (!star) return;
      const lit = idx < count;
      star.src = lit
        ? (assets.bintangBercahaya || '/games/game-3/bintang-bercahaya.png')
        : (assets.bintangRedup || '/games/game-3/bintang-redup.png');
      star.classList.toggle('is-lit', lit);
    });
  };

  /**
   * Animasi bintang bercahaya muncul dari tengah layar lalu terbang masuk ke 1 bintang redup di kanan atas
   */
  const animateFlyingStarToSlot = (starIdx, delayMs = 0) => {
    const launch = () => {
      const targetStar = starEls[starIdx];
      if (!targetStar) return;

      const canvasRect = root.getBoundingClientRect();
      const targetRect = targetStar.getBoundingClientRect();
      if (!canvasRect.width || !targetRect.width) {
        lightStarSlot(starIdx);
        return;
      }

      const startX = canvasRect.width / 2;
      const startY = canvasRect.height * 0.48;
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
      img.src = assets.bintangBercahaya || '/games/game-3/bintang-bercahaya.png';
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
            duration: 960,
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

    if (delayMs > 0) {
      const tid = setTimeout(() => {
        pendingTimers.delete(tid);
        launch();
      }, delayMs);
      pendingTimers.add(tid);
    } else {
      launch();
    }
  };

  const clearSelection = () => {
    selectedCardId = null;
    dropZones.forEach((z) => z.classList.remove('is-selectable'));
    const activeBtn = deckEl?.querySelector('.g3-active-card');
    if (activeBtn) activeBtn.classList.remove('is-selected');
  };

  const renderState = (validationMap = null) => {
    // 1. Render dek kartu aktif (tampil 1 kartu teratas)
    if (deckEl) {
      if (deckQueue.length === 0) {
        deckEl.innerHTML = `
          <div class="g3-deck-empty" aria-label="Semua kartu telah ditempatkan">
            <span class="g3-deck-empty-badge">✓ Semua kartu tersusun!</span>
          </div>
        `;
      } else {
        const currentId = deckQueue[0];
        const card = cardById[currentId];
        const hasMore = deckQueue.length > 1;
        deckEl.innerHTML = `
          ${hasMore ? '<div class="g3-deck-stack-back" aria-hidden="true"></div>' : ''}
          <button
            type="button"
            class="g3-active-card ${selectedCardId === currentId ? 'is-selected' : ''}"
            data-card-id="${currentId}"
            aria-label="Kartu ${card.label}. Seret atau ketuk lalu pilih Pojok Budaya atau Budaya Terlupakan."
            title="Seret atau ketuk: ${card.label}"
          >
            <img src="${card.src}" alt="${card.label}" class="g3-active-card-img" draggable="false" />
          </button>
        `;
      }
    }

    // 2. Update teks counter kartu (contoh: 1/2 -> 2/2, otomatis 1/7 -> 7/7)
    if (counterEl) {
      if (deckQueue.length === 0) {
        counterEl.textContent = `${totalCards}/${totalCards}`;
      } else {
        const currentNum = Math.min(totalCards, totalPlaced() + 1);
        counterEl.textContent = `${currentNum}/${totalCards}`;
      }
    }

    // 3. Render kartu mini yang sudah terkunci di Pojok Budaya & Budaya Terlupakan (tanpa silang)
    dropZones.forEach((zone) => {
      const zoneId = zone.dataset.zone;
      const tray = zone.querySelector('.g3-zone-cards');
      const ids = placements[zoneId] || [];

      zone.classList.toggle('is-selectable', Boolean(selectedCardId));
      zone.classList.toggle('has-cards', ids.length > 0);

      if (!tray) return;
      tray.dataset.count = String(ids.length);
      tray.innerHTML = ids
        .map((cardId) => {
          const card = cardById[cardId];
          const statusClass = validationMap
            ? validationMap[cardId]
              ? 'is-correct'
              : 'is-wrong'
            : '';
          return `
            <div class="g3-placed-card ${statusClass}" data-card-id="${cardId}" title="${card.label}">
              <img src="${card.src}" alt="${card.label}" draggable="false" />
            </div>
          `;
        })
        .join('');
    });

    // 4. Efek pulse pada tombol Periksa Jawaban saat semua kartu sudah tersusun
    if (checkBtn) {
      checkBtn.classList.toggle('is-ready', deckQueue.length === 0 && totalPlaced() === totalCards);
    }
  };

  const placeActiveCardInZone = (cardId, zoneId) => {
    if (!cardById[cardId] || !placements[zoneId]) return false;
    const idx = deckQueue.indexOf(cardId);
    if (idx === -1) return false;

    deckQueue.splice(idx, 1);
    placements[zoneId].push(cardId);
    clearSelection();
    audioService.playClickSound();

    renderState();

    // Cek apakah kartu yang baru diletakkan benar & memicu bintang terbang baru
    const isCorrectCard = cardById[cardId].targetZone === zoneId;
    if (isCorrectCard) {
      const targetStars = computeTargetStars(countCorrectPlacements());
      if (targetStars > starsAwardedCount) {
        let stagger = 0;
        for (let s = starsAwardedCount; s < targetStars; s += 1) {
          animateFlyingStarToSlot(s, stagger);
          stagger += 240;
        }
        starsAwardedCount = targetStars;
      }
    }

    return true;
  };

  const findDropZoneAtPoint = (clientX, clientY) => {
    for (const zone of dropZones) {
      const rect = zone.getBoundingClientRect();
      const pad = 16;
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
    dropZones.forEach((z) => z.classList.remove('is-drag-over'));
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
      img.src = cardById[activeDrag.cardId]?.src || '';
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

      const hoveredZone = findDropZoneAtPoint(e.clientX, e.clientY);
      dropZones.forEach((z) => z.classList.toggle('is-drag-over', z === hoveredZone));
    }
  };

  const handlePointerUp = (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;

    const { cardId, moved } = activeDrag;
    cleanupGhost();

    if (moved) {
      const targetZone = findDropZoneAtPoint(e.clientX, e.clientY);
      if (targetZone) {
        placeActiveCardInZone(cardId, targetZone.dataset.zone);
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

  // Delegated pointerdown pada dek kartu aktif
  const handleDeckPointerDown = (e) => {
    if (isChecking || e.button > 0) return;
    const cardBtn = e.target.closest('.g3-active-card');
    if (!cardBtn) return;

    const cardId = cardBtn.dataset.cardId;
    if (!cardId || !deckQueue.includes(cardId)) return;

    e.preventDefault();
    activeDrag = {
      pointerId: e.pointerId,
      cardId,
      sourceEl: cardBtn,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      ghost: null,
      offsetX: 0,
      offsetY: 0
    };
  };

  deckEl?.addEventListener('pointerdown', handleDeckPointerDown);
  window.addEventListener('pointermove', handlePointerMove, { passive: false });
  window.addEventListener('pointerup', handlePointerUp);
  window.addEventListener('pointercancel', cleanupGhost);

  dropZones.forEach((zone) => {
    zone.addEventListener('click', (e) => {
      if (isChecking || !selectedCardId) return;
      e.stopPropagation();
      placeActiveCardInZone(selectedCardId, zone.dataset.zone);
    });
  });

  const resetGame = () => {
    clearFlyingEffects();
    placements['pojok-budaya'] = [];
    placements.terlupakan = [];
    deckQueue = shuffleCards(allCards.map((c) => c.id));
    starsAwardedCount = 0;
    selectedCardId = null;
    isChecking = false;
    syncStarsStatic(0);
    if (feedbackLayer) {
      feedbackLayer.classList.remove('is-active');
      feedbackLayer.innerHTML = '';
    }
    renderState();
  };

  const showFeedbackSelamat = () => {
    if (!feedbackLayer) return;
    feedbackLayer.innerHTML = renderGame3FeedbackSelamatHTML(assets);
    feedbackLayer.classList.add('is-active');

    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.48 },
      colors: ['#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#fbbf24']
    });

    const replayBtn = feedbackLayer.querySelector('#btn-g3-replay');
    const finishBtn = feedbackLayer.querySelector('#btn-g3-finish');

    replayBtn?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      audioService.playClickSound();
      resetGame();
    });

    finishBtn?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      audioService.playClickSound();
      if (typeof onNextGame === 'function') {
        onNextGame();
      } else {
        showNotice('🎉 Hebat! Kamu sudah menyelesaikan Games 3!');
      }
    });
  };

  const showFeedbackBenar = () => {
    if (!feedbackLayer) return;
    feedbackLayer.innerHTML = renderGame3FeedbackBenarHTML(assets);
    feedbackLayer.classList.add('is-active');

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.55 },
      colors: ['#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#fbbf24']
    });

    const continueBtn = feedbackLayer.querySelector('#btn-g3-continue');
    continueBtn?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      audioService.playClickSound();
      showFeedbackSelamat();
    });
  };

  const showFeedbackSalah = (wrongIds) => {
    if (!feedbackLayer) return;
    feedbackLayer.innerHTML = renderGame3FeedbackSalahHTML(assets);
    feedbackLayer.classList.add('is-active');

    const retryBtn = feedbackLayer.querySelector('#btn-g3-retry');
    retryBtn?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      audioService.playClickSound();
      feedbackLayer.classList.remove('is-active');
      feedbackLayer.innerHTML = '';

      // Kembalikan hanya kartu yang salah ke dek agar pemain memperbaiki penempatannya
      const wrongSet = new Set(wrongIds);
      ['pojok-budaya', 'terlupakan'].forEach((zoneId) => {
        placements[zoneId] = placements[zoneId].filter((id) => !wrongSet.has(id));
      });
      deckQueue = shuffleCards(wrongIds);
      isChecking = false;
      renderState();
    });
  };

  // Tombol PERIKSA JAWABAN
  checkBtn?.addEventListener('click', () => {
    if (isChecking) return;

    if (deckQueue.length > 0) {
      audioService.playWrongSound();
      showNotice(`Masih ada ${deckQueue.length} kartu! Geser semua kartu dulu, ya.`);
      const activeCard = deckEl?.querySelector('.g3-active-card');
      if (activeCard) {
        activeCard.classList.add('is-nudge');
        const tid = setTimeout(() => {
          pendingTimers.delete(tid);
          activeCard.classList.remove('is-nudge');
        }, 550);
        pendingTimers.add(tid);
      }
      return;
    }

    isChecking = true;
    clearSelection();

    const validationMap = {};
    const wrongIds = [];
    ['pojok-budaya', 'terlupakan'].forEach((zoneId) => {
      placements[zoneId].forEach((cardId) => {
        const ok = cardById[cardId]?.targetZone === zoneId;
        validationMap[cardId] = ok;
        if (!ok) wrongIds.push(cardId);
      });
    });

    renderState(validationMap);

    if (wrongIds.length === 0) {
      clearFlyingEffects();
      syncStarsStatic(3);
      starsAwardedCount = 3;
      audioService.playCorrectSound();
      quizService.submitAnswer('game-3', 'completed', 'completed');

      const tid = setTimeout(() => {
        pendingTimers.delete(tid);
        showFeedbackBenar();
      }, 480);
      pendingTimers.add(tid);
    } else {
      audioService.playWrongSound();
      const tid = setTimeout(() => {
        pendingTimers.delete(tid);
        showFeedbackSalah(wrongIds);
      }, 650);
      pendingTimers.add(tid);
    }
  });

  // Render awal
  syncStarsStatic(0);
  renderState();

  return () => {
    clearFlyingEffects();
    cleanupGhost();
    deckEl?.removeEventListener('pointerdown', handleDeckPointerDown);
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
    window.removeEventListener('pointercancel', cleanupGhost);
  };
}
