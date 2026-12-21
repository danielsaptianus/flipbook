import { getCanvaStyle } from '../data/canvaLayout.js';
import { audioService } from '../services/audioService.js';
import { quizService } from '../services/quizService.js';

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
 * Render layar Pilih Cerita (muncul setelah Halaman 6)
 */
export function renderPilihGameHTML(gameData) {
  const { assets, controls, title, options = [] } = gameData;
  const controlsHTML = renderControlsHTML(controls);

  const cardsHTML = options
    .map((opt) => {
      const done = Boolean(quizService.getAnswer(opt.gameId)?.isCorrect);
      return `
        <button
          type="button"
          class="pg-card-btn pg-card-btn--${opt.groupId} ${done ? 'is-completed' : ''}"
          data-group-id="${opt.groupId}"
          data-story-page="${opt.storyPage}"
          style="${getCanvaStyle('pilihCerita', opt.layoutKey)}"
          aria-label="${opt.ariaLabel}"
          title="${opt.ariaLabel}"
        >
          <img src="${opt.cardSrc}" alt="${opt.label}" class="pg-card-bg" draggable="false" />
          <img src="${assets.tombolMulai}" alt="Mulai ${opt.label}" class="pg-play-icon" draggable="false" />
          ${done ? '<span class="pg-done-pill" aria-label="Sudah selesai">✓ Selesai</span>' : ''}
        </button>
      `;
    })
    .join('');

  return `
    <section class="pilih-game-canvas page-canvas" data-game="pilih-cerita" aria-label="${title}">
      <!-- Latar Desa Nusantara -->
      <img src="${assets.background}" alt="" class="layer layer-pg-bg" draggable="false" />

      <!-- 4 Sahabat Nusantara di Atas Papan Kayu -->
      <img src="${assets.anakAnak}" alt="Naya, Rafi, Sinta, dan Danu" class="layer layer-pg-kids" style="${getCanvaStyle('pilihCerita', 'anakAnak')}" draggable="false" />

      <!-- Papan Kayu Judul PILIH CERITA -->
      <img src="${assets.pilihCeritaBanner}" alt="Pilih Cerita: Selesaikan ketiga cerita untuk menjadi Penjaga Budaya Indonesia!" class="layer layer-pg-banner" style="${getCanvaStyle('pilihCerita', 'pilihCeritaBanner')}" draggable="false" />

      <!-- 3 Kartu Pilihan Cerita (Cerita 1, Cerita 2, Cerita 3) -->
      ${cardsHTML}

      <!-- Hiasan Dedaunan & Bunga Sudut Kiri & Kanan Bawah -->
      ${assets.kiriBawah ? `<img src="${assets.kiriBawah}" alt="" class="layer layer-pg-foliage" style="${getCanvaStyle('pilihCerita', 'kiriBawah')}" draggable="false" />` : ''}
      ${assets.kananBawah ? `<img src="${assets.kananBawah}" alt="" class="layer layer-pg-foliage" style="${getCanvaStyle('pilihCerita', 'kananBawah')}" draggable="false" />` : ''}

      <!-- Navigasi Bawah (Audio, Home, Back ke Halaman 6) -->
      <nav class="floating-nav-dock floating-nav-dock--pilih-game" id="floating-nav-dock" aria-label="Navigasi Pilih Cerita">
        ${controlsHTML}
      </nav>
    </section>
  `;
}

/**
 * Controller interaksi layar Pilih Games / Pilih Cerita
 */
export function initPilihGameInteraction({ stage, onSelectStory }) {
  const root = stage.querySelector('.pilih-game-canvas');
  if (!root) return () => {};

  const buttons = Array.from(root.querySelectorAll('.pg-card-btn'));

  buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const groupId = btn.dataset.groupId;
      const storyPage = parseInt(btn.dataset.storyPage, 10);
      if (!groupId || !storyPage) return;

      audioService.playClickSound();
      btn.classList.add('is-pressed');

      setTimeout(() => {
        if (onSelectStory) {
          onSelectStory({ groupId, storyPage });
        }
      }, 140);
    });
  });

  return () => {};
}
