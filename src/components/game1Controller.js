import confetti from 'canvas-confetti';
import { getCanvaStyle } from '../data/canvaLayout.js';
import { audioService } from '../services/audioService.js';
import { quizService } from '../services/quizService.js';

const MAX_PER_STAND = 3;

const STAND_TARGET_COUNT = {
  naya: 2,
  rafi: 1,
  danu: 3
};

const CARD_META = {
  'julang-ngapak': { label: 'Rumah Julang Ngapak', targetStand: 'naya' },
  surabi: { label: 'Surabi', targetStand: 'naya' },
  gadang: { label: 'Rumah Gadang', targetStand: 'rafi' },
  honai: { label: 'Rumah Honai', targetStand: 'danu' },
  papeda: { label: 'Papeda', targetStand: 'danu' },
  'pakaian-khas-papua': { label: 'Pakaian khas Papua', targetStand: 'danu' }
};

const STAND_ORDER = ['naya', 'rafi', 'danu'];

const CARD_SLOT_KEYS = [
  'cardJulang',
  'cardGadang',
  'cardHonai',
  'cardSurabi',
  'cardPapeda',
  'cardPapua'
];

const COLUMN_STANDS = ['naya', 'rafi', 'danu', 'naya', 'rafi', 'danu'];

/**
 * Fisher-Yates shuffle yang memastikan kartu benar-benar teracak
 * (tidak sejajar kolom dengan stan pemiliknya).
 */
function shuffleCardsArray(items) {
  const arr = [...items];
  for (let attempt = 0; attempt < 12; attempt += 1) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // Pastikan minimal 4 kartu tidak berada tepat di kolom stan pemiliknya
    const alignedCount = arr.reduce((acc, item, idx) => {
      const id = typeof item === 'string' ? item : (item.dataset?.cardId || item.id);
      return acc + (CARD_META[id]?.targetStand === COLUMN_STANDS[idx] ? 1 : 0);
    }, 0);
    if (alignedCount <= 2) break;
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
 * Render layar murni Games 1 (bukan halaman bernomor biasa)
 */
export function renderGame1HTML(gameData) {
  const { assets, controls, title, subtitle } = gameData;
  const controlsHTML = renderControlsHTML(controls);

  const cards = shuffleCardsArray([
    { id: 'julang-ngapak', src: assets.cardJulang, label: 'Rumah Julang Ngapak' },
    { id: 'gadang', src: assets.cardGadang, label: 'Rumah Gadang' },
    { id: 'honai', src: assets.cardHonai, label: 'Rumah Honai' },
    { id: 'surabi', src: assets.cardSurabi, label: 'Surabi' },
    { id: 'papeda', src: assets.cardPapeda, label: 'Papeda' },
    { id: 'pakaian-khas-papua', src: assets.cardPapua, label: 'Pakaian khas Papua' }
  ]);

  const stands = [
    { id: 'naya', layoutKey: 'zoneNaya', standSrc: assets.standNaya, label: 'Stan Naya (Jawa Barat)' },
    { id: 'rafi', layoutKey: 'zoneRafi', standSrc: assets.standRafi, label: 'Stan Rafi (Sumatera Barat)' },
    { id: 'danu', layoutKey: 'zoneDanu', standSrc: assets.standDanu, label: 'Stan Danu (Papua)' }
  ];

  return `
    <section class="game-1-canvas page-canvas" data-game="game-1" aria-label="${title}">
      <!-- Background Langit Biru, Bukit Hijau & Padang Rumput -->
      <img src="${assets.backgroundAwan}" alt="" class="layer layer-g1-sky" style="${getCanvaStyle('game1', 'backgroundAwan')}" draggable="false" />
      <img src="${assets.backgroundHijauTengah}" alt="" class="layer layer-g1-hills" style="${getCanvaStyle('game1', 'backgroundHijauTengah')}" draggable="false" />
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-g1-grass" style="${getCanvaStyle('game1', 'hamparanRumput')}" draggable="false" />

      <!-- Header Bar Atas (GAMES 1, Judul, 3 Bintang & Ikon Game) -->
      <img src="${assets.templateAtas}" alt="" class="layer layer-g1-topbar" style="${getCanvaStyle('game1', 'templateAtas')}" draggable="false" />
      <img src="${assets.game1Badge}" alt="Games 1" class="layer layer-g1-badge" style="${getCanvaStyle('game1', 'game1Badge')}" draggable="false" />
      <img src="${assets.pertunjukanTiga}" alt="Pertunjukan Tiga Stan" class="layer layer-g1-title" style="${getCanvaStyle('game1', 'pertunjukanTiga')}" draggable="false" />
      <img src="${assets.bintangRedup}" alt="Bintang 1" id="g1-star-1" class="layer layer-g1-star" style="${getCanvaStyle('game1', 'bintang1')}" draggable="false" />
      <img src="${assets.bintangRedup}" alt="Bintang 2" id="g1-star-2" class="layer layer-g1-star" style="${getCanvaStyle('game1', 'bintang2')}" draggable="false" />
      <img src="${assets.bintangRedup}" alt="Bintang 3" id="g1-star-3" class="layer layer-g1-star" style="${getCanvaStyle('game1', 'bintang3')}" draggable="false" />
      <img src="${assets.gameIcon}" alt="" class="layer layer-g1-icon" style="${getCanvaStyle('game1', 'gameIcon')}" draggable="false" />

      <!-- Instruksi "Tarik kartu ke stan yang tepat!" -->
      <img src="${assets.yangTepat}" alt="${subtitle}" class="layer layer-g1-instruction" style="${getCanvaStyle('game1', 'yangTepat')}" draggable="false" />

      <!-- 6 Kartu Budaya Interaktif (diacak posisinya tiap permainan) -->
      ${cards
        .map(
          (card, idx) => `
          <button
            type="button"
            class="g1-card-btn"
            data-card-id="${card.id}"
            style="${getCanvaStyle('game1', CARD_SLOT_KEYS[idx])}"
            aria-label="Kartu ${card.label}. Seret atau ketuk untuk menempatkan ke stan."
            title="Seret atau klik ${card.label}"
          >
            <img src="${card.src}" alt="${card.label}" class="g1-card-img" draggable="false" />
          </button>
        `
        )
        .join('')}

      <!-- 3 Zona Stan Drop Target (NAYA, RAFI, DANU) -->
      ${stands
        .map(
          (stand) => `
          <div
            class="g1-stand-dropzone g1-stand-dropzone--${stand.id}"
            data-stand="${stand.id}"
            style="${getCanvaStyle('game1', stand.layoutKey)}"
            role="region"
            aria-label="${stand.label}"
          >
            <div class="g1-stand-slot">
              <img src="${assets.tarikKartu}" alt="Tarik kartu ke sini" class="g1-tarik-hint" draggable="false" />
              <div class="g1-stand-tray" aria-live="polite"></div>
            </div>
            <img src="${stand.standSrc}" alt="${stand.label}" class="g1-stand-img" draggable="false" />
          </div>
        `
        )
        .join('')}

      <!-- 3 Karakter Penjaga Stan (dekoratif, pointer-events: none agar tidak menghalangi dropzone) -->
      <img src="${assets.charNaya}" alt="Naya dari Jawa Barat" class="layer layer-g1-char" style="${getCanvaStyle('game1', 'charNaya')}" draggable="false" />
      <img src="${assets.charRafi}" alt="Rafi dari Sumatera Barat" class="layer layer-g1-char" style="${getCanvaStyle('game1', 'charRafi')}" draggable="false" />
      <img src="${assets.charDanu}" alt="Danu dari Papua" class="layer layer-g1-char" style="${getCanvaStyle('game1', 'charDanu')}" draggable="false" />

      <!-- Tombol PERIKSA JAWABAN -->
      <button
        type="button"
        id="btn-g1-check"
        class="g1-check-btn"
        style="${getCanvaStyle('game1', 'periksaJawaban')}"
        aria-label="Periksa Jawaban"
        title="Periksa Jawaban"
      >
        <img src="${assets.periksaJawaban}" alt="Periksa Jawaban" class="g1-check-img" draggable="false" />
      </button>

      <!-- Layer Pop-up Feedback (Benar / Salah / Selamat) -->
      <div id="g1-feedback-layer" class="g1-feedback-layer" aria-live="polite"></div>

      <!-- Navigasi Game (Audio, Home, Back, Next) — tanpa nomor halaman karena murni game -->
      <nav class="floating-nav-dock floating-nav-dock--g1" id="floating-nav-dock" aria-label="Navigasi Game 1">
        ${controlsHTML}
      </nav>
    </section>
  `;
}

function renderG1FeedbackBaseHTML({ mode, assets }) {
  const fb = assets?.feedback || {};
  const bg = fb.background || '/games/game-1/feedback/background.png';
  const awanKiri = fb.awanKiri || '/games/game-1/feedback/awan-kiri.png';
  const awanKanan = fb.awanKanan || '/games/game-1/feedback/awan-kanan.png';
  const kelapaKiri = fb.kelapaKiri || '/games/game-1/feedback/kelapa-kiri.png';
  const kelapaKanan = fb.kelapaKanan || '/games/game-1/feedback/kelapan-kanan.png';
  const gadang = fb.gadang || '/games/game-1/feedback/gadang.png';
  const julang = fb.julangNgapak || '/games/game-1/feedback/julang-ngapak.png';
  const honai = fb.honai || '/games/game-1/feedback/honai.png';
  const angklung = fb.angklung || '/games/game-1/feedback/angklung.png';
  const bungaTengah = fb.bungaTengah || '/games/game-1/feedback/bunga-tengah.png';
  const tigaWarna = fb.tigaWarna || '/games/game-1/feedback/tiga-warna.png';
  const pagar = fb.pagar || '/games/game-1/feedback/pagar.png';
  const hasilGame = fb.hasilGame || '/games/game-1/feedback/hasil-game.png';
  const tanda2 = fb.tanda2 || '/games/game-1/feedback/tanda-2.png';

  const isCongrats = mode === 'congrats';
  const isRight = mode === 'right';

  const cardSrc = isCongrats
    ? (fb.selamat || '/games/game-1/feedback/selamat.png')
    : isRight
      ? (fb.jawabanBenar || '/games/game-1/feedback/jawaban-benar.png')
      : (fb.jawabanSalah || '/games/game-1/feedback/jawaban-salah.png');
  const cardLayoutKey = isCongrats ? 'cardSelamat' : isRight ? 'cardBenar' : 'cardSalah';
  const cardAlt = isCongrats
    ? 'Selamat! Kamu telah menyelesaikan Games 1'
    : isRight
      ? 'Yey Jawaban Benar Hebat!'
      : 'Jawaban Salah, Coba Lagi, Ya!';

  const headerHTML = isCongrats
    ? ''
    : `
        <img src="${hasilGame}" alt="Hasil Games 1" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'hasilGame')}" draggable="false" />
        <img src="${tanda2}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'tandaLeft')}" draggable="false" />
        <img src="${tanda2}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'tandaRight')}" draggable="false" />
      `;

  const actionsHTML = isCongrats
    ? `
        <div class="g1-feedback-actions">
          <button type="button" class="g1-feedback-btn g1-feedback-btn--secondary" id="btn-g1-replay" aria-label="Main Lagi">
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
            <span>Main Lagi</span>
          </button>
          <button type="button" class="g1-feedback-btn g1-feedback-btn--continue" id="btn-g1-finish" aria-label="Lanjut">
            <span>Lanjut</span>
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      `
    : isRight
      ? `
        <div class="g1-feedback-actions">
          <button type="button" class="g1-feedback-btn g1-feedback-btn--continue" id="btn-g1-feedback-continue" aria-label="Lanjut ke Layar Selamat">
            <span>Lanjut</span>
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      `
      : `
        <div class="g1-feedback-actions">
          <button type="button" class="g1-feedback-btn g1-feedback-btn--retry" id="btn-g1-feedback-retry" aria-label="Coba Lagi">
            <svg class="g1-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
            <span>Coba Lagi</span>
          </button>
        </div>
      `;

  return `
    <div class="g1-feedback-modal-view g1-feedback-modal-view--${mode}" id="g1-feedback-${mode}-view">
      <div class="g1-feedback-canvas">
        <img src="${bg}" alt="" class="layer layer-g1-fb-bg" draggable="false" />
        <img src="${awanKiri}" alt="" class="layer layer-g1-fb-awan" style="${getCanvaStyle('game1Feedback', 'awanKiri')}" draggable="false" />
        <img src="${awanKanan}" alt="" class="layer layer-g1-fb-awan" style="${getCanvaStyle('game1Feedback', 'awanKanan')}" draggable="false" />
        <img src="${kelapaKiri}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'kelapaKiri')}" draggable="false" />
        <img src="${kelapaKanan}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'kelapaKanan')}" draggable="false" />
        <img src="${gadang}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'gadang')}" draggable="false" />
        <img src="${julang}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'julangNgapak')}" draggable="false" />
        <img src="${honai}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'honai')}" draggable="false" />
        <img src="${angklung}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'angklung')}" draggable="false" />
        <img src="${bungaTengah}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'bungaTengah')}" draggable="false" />
        <img src="${tigaWarna}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'tigaWarna')}" draggable="false" />
        <img src="${pagar}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'pagarLeft')}" draggable="false" />
        <img src="${pagar}" alt="" class="layer layer-g1-fb-decor" style="${getCanvaStyle('game1Feedback', 'pagarRight')}" draggable="false" />
        ${headerHTML}
        <img src="${cardSrc}" alt="${cardAlt}" class="layer layer-g1-fb-card" style="${getCanvaStyle('game1Feedback', cardLayoutKey)}" draggable="false" />
        ${actionsHTML}
      </div>
    </div>
  `;
}

/**
 * Controller ringan (0 library drag-and-drop, murni Pointer Events + Tap-to-Place)
 * untuk Games 1: Pertunjukan Tiga Stan.
 */
export function initGame1Interaction({
  stage,
  gameData,
  showNotice,
  onNextGame
}) {
  const root = stage.querySelector('.game-1-canvas');
  if (!root) return () => {};

  const assets = gameData.assets || {};
  const feedbackLayer = root.querySelector('#g1-feedback-layer');
  const checkBtn = root.querySelector('#btn-g1-check');
  const starImgs = [
    root.querySelector('#g1-star-1'),
    root.querySelector('#g1-star-2'),
    root.querySelector('#g1-star-3')
  ];
  const cardButtons = Array.from(root.querySelectorAll('.g1-card-btn'));
  const standZones = Array.from(root.querySelectorAll('.g1-stand-dropzone'));

  // Preload feedback assets agar transisi pop-up instan
  Object.values(assets.feedback || {}).forEach((src) => {
    if (!src) return;
    const img = new Image();
    img.src = src;
  });

  // State penempatan: { naya: [], rafi: [], danu: [] }
  const placements = { naya: [], rafi: [], danu: [] };
  const awardedStands = new Set();
  const activeFlyingEls = new Set();
  const pendingTimers = new Set();
  let selectedCardId = null;
  let activeDrag = null;
  let isChecking = false;

  const getCardSrc = (cardId) => {
    const map = {
      'julang-ngapak': assets.cardJulang,
      gadang: assets.cardGadang,
      honai: assets.cardHonai,
      surabi: assets.cardSurabi,
      papeda: assets.cardPapeda,
      'pakaian-khas-papua': assets.cardPapua
    };
    return map[cardId] || '';
  };

  const getCardStand = (cardId) => {
    for (const s of STAND_ORDER) {
      if (placements[s].includes(cardId)) return s;
    }
    return null;
  };

  const totalPlaced = () =>
    placements.naya.length + placements.rafi.length + placements.danu.length;

  const updateStars = (litCount) => {
    const litSrc = assets.bintangCahaya || '/games/game-1/bintang-cahaya.png';
    const dimSrc = assets.bintangRedup || '/games/game-1/bintang-redup.png';
    starImgs.forEach((img, idx) => {
      if (!img) return;
      const shouldLit = idx < litCount;
      img.src = shouldLit ? litSrc : dimSrc;
      img.classList.toggle('is-lit', shouldLit);
    });
  };

  const clearSelection = () => {
    selectedCardId = null;
    cardButtons.forEach((btn) => btn.classList.remove('is-selected'));
    standZones.forEach((z) => z.classList.remove('is-selectable'));
  };

  const removeCardFromStand = (cardId) => {
    for (const s of STAND_ORDER) {
      const idx = placements[s].indexOf(cardId);
      if (idx !== -1) {
        placements[s].splice(idx, 1);
      }
    }
  };

  const clearFlyingEffects = () => {
    pendingTimers.forEach((tid) => clearTimeout(tid));
    pendingTimers.clear();
    activeFlyingEls.forEach((el) => el.remove());
    activeFlyingEls.clear();
  };

  const lightStarSlot = (starIdx) => {
    const img = starImgs[starIdx];
    if (!img) return;
    img.src = assets.bintangCahaya || '/games/game-1/bintang-cahaya.png';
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
    img.src = assets.bintangCahaya || '/games/game-1/bintang-cahaya.png';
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

  const checkStandStarReward = (standId) => {
    if (awardedStands.has(standId)) return;
    const cardsInStand = placements[standId] || [];
    const expectedCount = STAND_TARGET_COUNT[standId] || 2;
    if (cardsInStand.length !== expectedCount) return;
    const isStandCompleteAndCorrect = cardsInStand.every(
      (cid) => CARD_META[cid]?.targetStand === standId
    );
    if (!isStandCompleteAndCorrect) return;

    awardedStands.add(standId);
    const starIdx = awardedStands.size - 1;
    animateFlyingStarToSlot(starIdx);
  };

  const placeCardInStand = (cardId, standId) => {
    if (!CARD_META[cardId] || !placements[standId]) return false;
    const prevStand = getCardStand(cardId);
    if (prevStand === standId) return true;

    if (placements[standId].length >= MAX_PER_STAND) {
      showNotice(`Stan ${standId.toUpperCase()} sudah penuh (maksimal ${MAX_PER_STAND} kartu).`);
      return false;
    }

    removeCardFromStand(cardId);
    placements[standId].push(cardId);
    clearSelection();
    audioService.playClickSound();
    renderState();
    checkStandStarReward(standId);
    return true;
  };

  const startDrag = (e, cardId, sourceEl, fromStand = null) => {
    if (isChecking || e.button > 0) return;
    e.preventDefault();
    activeDrag = {
      pointerId: e.pointerId,
      cardId,
      sourceEl,
      fromStand,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      ghost: null,
      offsetX: 0,
      offsetY: 0
    };
  };

  const renderState = (validationMap = null) => {
    // 1. Update status 6 kartu di dek
    cardButtons.forEach((btn) => {
      const id = btn.dataset.cardId;
      const placedStand = getCardStand(id);
      btn.classList.toggle('is-placed', Boolean(placedStand));
      btn.classList.toggle('is-selected', selectedCardId === id);
      btn.setAttribute('aria-disabled', placedStand ? 'true' : 'false');
    });

    // 2. Render kartu mini yang sudah masuk ke tiap stan
    standZones.forEach((zone) => {
      const standId = zone.dataset.stand;
      const tray = zone.querySelector('.g1-stand-tray');
      const hintImg = zone.querySelector('.g1-tarik-hint');
      const cardsInStand = placements[standId] || [];

      zone.classList.toggle('has-cards', cardsInStand.length > 0);
      zone.classList.toggle('is-full', cardsInStand.length >= MAX_PER_STAND);
      zone.classList.toggle('is-selectable', Boolean(selectedCardId) && cardsInStand.length < MAX_PER_STAND);

      if (hintImg) {
        hintImg.classList.toggle('is-hidden', cardsInStand.length > 0);
      }

      if (!tray) return;
      tray.classList.toggle('has-three', cardsInStand.length >= 3);
      tray.innerHTML = cardsInStand
        .map((cardId) => {
          const meta = CARD_META[cardId];
          const statusClass = validationMap
            ? validationMap[cardId]
              ? 'is-correct'
              : 'is-wrong'
            : '';
          return `
            <div
              class="g1-placed-chip ${statusClass}"
              data-card-id="${cardId}"
              aria-label="Kartu ${meta.label} terpasang di stan ${standId}"
            >
              <img src="${getCardSrc(cardId)}" alt="${meta.label}" draggable="false" />
            </div>
          `;
        })
        .join('');
    });

    // 3. Tombol Periksa Jawaban berdenyut halus saat 6 kartu sudah ditempatkan
    if (checkBtn) {
      checkBtn.classList.toggle('is-ready', totalPlaced() === 6);
    }
  };

  const findStandAtPoint = (clientX, clientY) => {
    for (const zone of standZones) {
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
    standZones.forEach((z) => z.classList.remove('is-drag-over'));
    activeDrag = null;
  };

  const handlePointerMove = (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;

    const dx = e.clientX - activeDrag.startX;
    const dy = e.clientY - activeDrag.startY;
    if (!activeDrag.moved && Math.hypot(dx, dy) > 4) {
      activeDrag.moved = true;
      activeDrag.sourceEl.classList.add('is-dragging');

      // Gunakan ukuran kartu penuh agar ghost selalu jelas terlihat
      const deckCard = root.querySelector(`.g1-card-btn[data-card-id="${activeDrag.cardId}"]`);
      const rect = (deckCard || activeDrag.sourceEl).getBoundingClientRect();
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

      const hoveredZone = findStandAtPoint(e.clientX, e.clientY);
      standZones.forEach((z) => z.classList.toggle('is-drag-over', z === hoveredZone));
    }
  };

  const handlePointerUp = (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;

    const { cardId, moved, fromStand } = activeDrag;
    cleanupGhost();

    if (moved) {
      const dropZone = findStandAtPoint(e.clientX, e.clientY);
      if (dropZone) {
        placeCardInStand(cardId, dropZone.dataset.stand);
      } else if (fromStand) {
        // Diseret keluar dari stan -> kembalikan ke dek atas
        removeCardFromStand(cardId);
        audioService.playClickSound();
        renderState();
      }
    } else if (fromStand) {
      // Klik chip di stan -> kembalikan ke dek atas
      removeCardFromStand(cardId);
      audioService.playClickSound();
      renderState();
    } else {
      // Klik kartu di dek -> pilih kartu (mode tap-to-place)
      if (selectedCardId === cardId) {
        clearSelection();
      } else {
        selectedCardId = cardId;
        audioService.playClickSound();
        renderState();
      }
    }
  };

  // Bind Pointer Events pada 6 kartu di dek
  cardButtons.forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      const cardId = btn.dataset.cardId;
      if (getCardStand(cardId)) return;
      startDrag(e, cardId, btn, null);
    });
  });

  window.addEventListener('pointermove', handlePointerMove, { passive: false });
  window.addEventListener('pointerup', handlePointerUp);
  window.addEventListener('pointercancel', cleanupGhost);

  // Bind klik pada 3 zona stan untuk mode tap-to-place
  standZones.forEach((zone) => {
    zone.addEventListener('click', (e) => {
      if (isChecking || !selectedCardId) return;
      e.stopPropagation();
      placeCardInStand(selectedCardId, zone.dataset.stand);
    });
  });

  // Acak ulang posisi 6 kartu di grid 2x3
  const reshuffleDeckSlots = () => {
    const shuffledButtons = shuffleCardsArray(cardButtons);
    shuffledButtons.forEach((btn, idx) => {
      btn.setAttribute('style', getCanvaStyle('game1', CARD_SLOT_KEYS[idx]));
    });
  };

  // Reset seluruh permainan
  const resetGame = () => {
    clearFlyingEffects();
    awardedStands.clear();
    placements.naya = [];
    placements.rafi = [];
    placements.danu = [];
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

  // Tampilkan pop-up Selamat!
  const showCongratsOverlay = () => {
    if (!feedbackLayer) return;
    feedbackLayer.innerHTML = renderG1FeedbackBaseHTML({ mode: 'congrats', assets });
    feedbackLayer.classList.add('is-active');

    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#facc15']
      });
    } catch (_) {}

    audioService.speak(
      'Selamat! Kamu telah menyelesaikan Games 1 Pertunjukan Tiga Stan! Kamu hebat mengenal budaya Naya, Rafi, dan Danu.'
    );

    feedbackLayer.querySelector('#btn-g1-replay')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      audioService.stop();
      resetGame();
    });

    feedbackLayer.querySelector('#btn-g1-finish')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      audioService.stop();
      feedbackLayer.classList.remove('is-active');
      feedbackLayer.innerHTML = '';
      isChecking = false;
      if (onNextGame) {
        onNextGame();
      }
    });
  };

  // Bind tombol PERIKSA JAWABAN
  checkBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isChecking) return;

    if (totalPlaced() < 6) {
      showNotice('Tarik semua 6 kartu ke stan Naya, Rafi, dan Danu dulu, ya!');
      cardButtons.forEach((btn) => {
        if (!getCardStand(btn.dataset.cardId)) {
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
    let correctStands = 0;

    STAND_ORDER.forEach((standId) => {
      const expectedCount = STAND_TARGET_COUNT[standId] || 2;
      let standOk = placements[standId].length === expectedCount;
      placements[standId].forEach((cardId) => {
        const ok = CARD_META[cardId]?.targetStand === standId;
        validationMap[cardId] = ok;
        if (!ok) standOk = false;
      });
      if (standOk) correctStands += 1;
    });

    updateStars(correctStands);
    renderState(validationMap);

    const allCorrect = correctStands === 3;
    quizService.submitAnswer('game-1', allCorrect ? 'ALL_CORRECT' : 'RETRY', 'ALL_CORRECT');

    if (allCorrect) {
      audioService.playCorrectSound();
      showNotice('🎉 Hebat! Semua kartu sudah di stan yang tepat!');
      try {
        confetti({
          particleCount: 65,
          spread: 65,
          origin: { y: 0.6 }
        });
      } catch (_) {}

      setTimeout(() => {
        if (!feedbackLayer) return;
        feedbackLayer.innerHTML = renderG1FeedbackBaseHTML({ mode: 'right', assets });
        feedbackLayer.classList.add('is-active');

        audioService.speak(
          'Yey! Jawaban benar, hebat! Semua kartu budaya sudah berada di stan Naya, Rafi, dan Danu dengan tepat.'
        );

        feedbackLayer.querySelector('#btn-g1-feedback-continue')?.addEventListener('click', (ev) => {
          ev.stopPropagation();
          audioService.stop();
          showCongratsOverlay();
        });
      }, 550);
    } else {
      audioService.playWrongSound();
      showNotice('Masih ada kartu yang tertukar, yuk periksa lagi!');

      setTimeout(() => {
        if (!feedbackLayer) return;
        feedbackLayer.innerHTML = renderG1FeedbackBaseHTML({ mode: 'wrong', assets });
        feedbackLayer.classList.add('is-active');

        audioService.speak(
          'Jawaban salah, coba lagi, ya! Ingat, Naya dari Jawa Barat, Rafi dari Sumatera Barat, dan Danu dari Papua.'
        );

        feedbackLayer.querySelector('#btn-g1-feedback-retry')?.addEventListener('click', (ev) => {
          ev.stopPropagation();
          audioService.stop();
          feedbackLayer.classList.remove('is-active');
          feedbackLayer.innerHTML = '';

          // Kembalikan hanya kartu yang salah agar anak bisa langsung memperbaiki
          STAND_ORDER.forEach((standId) => {
            placements[standId] = placements[standId].filter((cid) => validationMap[cid]);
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
