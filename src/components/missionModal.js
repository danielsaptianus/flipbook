import { getCanvaStyle } from '../data/canvaLayout.js';

/**
 * Render layer visual Misi 01 (teks pilihan interaktif)
 */
function renderMission01Layers(missionData, existingAnswer) {
  const { assets, question, options = [] } = missionData;

  const optionsHTML = options
    .map((opt) => {
      const isMatch = existingAnswer && existingAnswer.selected === opt.key;
      const statusClass = isMatch ? (existingAnswer.isCorrect ? 'is-correct' : 'is-wrong') : '';
      const statusIcon = isMatch ? (existingAnswer.isCorrect ? '✓' : '✗') : opt.key;
      return `
        <button
          type="button"
          class="mission-option-btn mission-option-btn--${opt.key.toLowerCase()} ${statusClass}"
          data-key="${opt.key}"
          aria-label="Pilihan ${opt.key}: ${opt.text}"
        >
          <span class="mission-option-badge">${statusIcon}</span>
          <span class="mission-option-text">${opt.text}</span>
        </button>
      `;
    })
    .join('');

  return `
    <!-- Layer 1: Background Misi -->
    <img src="${assets.background}" alt="" class="layer layer-p10-bg" draggable="false" />

    <!-- Layer 2-3: Dedaunan Hias Atas -->
    <img src="${assets.foliageTop}" alt="" class="layer layer-p10-foliage-top-right" style="${getCanvaStyle('mission01', 'foliageTopRight')}" draggable="false" />
    <img src="${assets.foliageTop}" alt="" class="layer layer-p10-foliage-top-left" style="${getCanvaStyle('mission01', 'foliageTopLeft')}" draggable="false" />

    <!-- Layer 4-6: Pagar & Semak Bawah -->
    <img src="${assets.fence}" alt="" class="layer layer-p10-fence layer-p10-fence-left" style="${getCanvaStyle('mission01', 'fenceLeft')}" draggable="false" />
    <img src="${assets.fence}" alt="" class="layer layer-p10-fence layer-p10-fence-right" style="${getCanvaStyle('mission01', 'fenceRight')}" draggable="false" />
    <img src="${assets.bushBottomLeft}" alt="" class="layer layer-p10-bush-left" style="${getCanvaStyle('mission01', 'bushBottomLeft')}" draggable="false" />
    <img src="${assets.bushBottomRight}" alt="" class="layer layer-p10-bush-right" style="${getCanvaStyle('mission01', 'bushBottomRight')}" draggable="false" />

    <!-- Layer 7-9: Header & Pertanyaan -->
    <img src="${assets.misiBadge}" alt="Misi" class="layer layer-p10-misi" style="${getCanvaStyle('mission01', 'misi')}" draggable="false" />
    <img src="${assets.lampuHeader}" alt="Pengantar Masalah" class="layer layer-p10-lampu" style="${getCanvaStyle('mission01', 'lampu')}" draggable="false" />
    <div class="layer layer-p10-question-wrapper" style="${getCanvaStyle('mission01', 'questionCard')}">
      <img src="${assets.questionCard}" alt="${question}" class="p10-question-img" draggable="false" />
      <h2 id="mission-dialog-title" class="sr-only">${question}</h2>
    </div>

    <!-- Layer 10: Kartu Pilihan Jawaban Interaktif (A, B, C) -->
    <div class="mission-answers-container" style="${getCanvaStyle('mission01', 'answerCard')}">
      <div class="mission-options-list">
        ${optionsHTML}
      </div>
    </div>
  `;
}

/**
 * Render layer visual Misi 02 (aset gambar Canva + tombol opsi PNG interaktif)
 */
function renderMission02Layers(missionData, existingAnswer) {
  const { assets, question, introText = '', options = [] } = missionData;

  const optionsHTML = options
    .map((opt) => {
      const isMatch = existingAnswer && existingAnswer.selected === opt.key;
      const statusClass = isMatch ? (existingAnswer.isCorrect ? 'is-correct' : 'is-wrong') : '';
      return `
        <button
          type="button"
          class="mission-option-btn misi2-option-btn ${statusClass}"
          data-key="${opt.key}"
          style="${getCanvaStyle('mission02', opt.layoutKey)}"
          aria-label="Pilihan ${opt.key}: ${opt.text}"
        >
          <img src="${opt.img}" alt="Pilihan ${opt.key}: ${opt.text}" class="misi2-option-img" draggable="false" />
        </button>
      `;
    })
    .join('');

  return `
    <!-- Layer 1: Background Langit Pastel Misi 2 -->
    <img src="${assets.background}" alt="" class="layer layer-misi2-bg" draggable="false" />

    <!-- Layer 2: Hiasan Bendera Segitiga Atas -->
    <img src="${assets.warnaWarni}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'warnaWarniLeft')}" draggable="false" />
    <img src="${assets.warnaWarni}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'warnaWarniRight')}" draggable="false" />

    <!-- Layer 3-5: Bukit, Pohon, Batu & Bunga -->
    <img src="${assets.hamparanBukit}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'hamparanBukit')}" draggable="false" />
    <img src="${assets.pohon}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'pohon')}" draggable="false" />
    <img src="${assets.batu}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'batu')}" draggable="false" />
    <img src="${assets.bunga}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'bungaLeft')}" draggable="false" />
    <img src="${assets.bunga}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'bungaRight')}" draggable="false" />

    <!-- Layer 6-7: Pagar Kayu & Semak Berbunga Bawah -->
    <img src="${assets.fence}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'fence1')}" draggable="false" />
    <img src="${assets.fence}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'fence2')}" draggable="false" />
    <img src="${assets.fence}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'fence3')}" draggable="false" />
    <img src="${assets.fence}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'fence4')}" draggable="false" />
    <img src="${assets.rumputBawah}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'rumput1')}" draggable="false" />
    <img src="${assets.rumputBawah}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'rumput2')}" draggable="false" />
    <img src="${assets.rumputBawah}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'rumput3')}" draggable="false" />
    <img src="${assets.rumputBawah}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'rumput4')}" draggable="false" />

    <!-- Layer 8: Dedaunan Hias Pojok Atas -->
    <img src="${assets.foliageTop}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'foliageTopLeft')}" draggable="false" />
    <img src="${assets.foliageTop}" alt="" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'foliageTopRight')}" draggable="false" />

    <!-- Layer 9-12: Badge MISI, Pengantar Bintang, Pertanyaan & Kartu Jawaban -->
    <img src="${assets.misiBadge}" alt="Misi ${missionData.missionNumber}" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'misi')}" draggable="false" />
    <img src="${assets.teksBintang}" alt="${introText}" class="layer layer-misi2-decor" style="${getCanvaStyle('mission02', 'teksBintang')}" draggable="false" />
    <div class="layer layer-misi2-question-wrapper" style="${getCanvaStyle('mission02', 'questionCard')}">
      <img src="${assets.questionCard}" alt="${question}" class="misi2-full-img" draggable="false" />
      <h2 id="mission-dialog-title" class="sr-only">${question}</h2>
    </div>
    <img src="${assets.answerCard}" alt="" class="layer layer-misi2-answer-card" style="${getCanvaStyle('mission02', 'answerCard')}" draggable="false" />

    <!-- Layer 13: Tombol Opsi A, B, C Interaktif -->
    ${optionsHTML}
  `;
}

/**
 * Render HTML untuk Pop-up Modal Misi Interaktif
 * @param {Object} missionData - Data misi dari missionsData.js
 * @param {Object|null} existingAnswer - Jawaban siswa sebelumnya { selected, isCorrect }
 * @returns {string} HTML string
 */
export function renderMissionModalHTML(missionData, existingAnswer = null) {
  const layersHTML =
    missionData.layoutType === 'canva-image-options'
      ? renderMission02Layers(missionData, existingAnswer)
      : renderMission01Layers(missionData, existingAnswer);

  return `
    <div id="mission-modal" class="mission-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="mission-dialog-title">
      <div class="mission-modal-container">
        <!-- Canvas Misi Rasio 1:1 Berbasis Canva Calibrated Layout -->
        <div class="mission-modal-canvas" id="mission-canvas">
          ${layersHTML}

          <!-- Tombol Lanjut ke Cerita di Bagian Bawah Modal -->
          <div class="mission-modal-bottom-bar">
            <button type="button" class="mission-back-story-btn" id="btn-return-story" aria-label="Kembali ke Cerita">
              <span>Kembali Membaca Cerita</span>
            </button>
          </div>

          <!-- Layer Feedback Interaktif (Jawaban Benar / Salah) -->
          <div id="mission-feedback-layer" class="mission-feedback-layer" aria-live="polite"></div>
        </div>
      </div>
    </div>
  `;
}

function renderFeedbackHTML(missionData, isRight) {
  const cfg = (isRight ? missionData.assets.feedbackRight : missionData.assets.feedbackWrong) || {
    popupFull: isRight
      ? '/mission/misi-01/feedback/right/pop-up-jawaban-benar.png'
      : '/mission/misi-01/feedback/wrong/pop-up-jawaban-salah.png',
    btnContinue: '/mission/misi-01/feedback/right/lanjut-cerita.png',
    btnRetry: '/mission/misi-01/feedback/wrong/coba-lagi.png'
  };

  const viewMod = isRight ? 'right' : 'wrong';
  const btnId = isRight ? 'btn-feedback-continue' : 'btn-feedback-retry';
  const btnMod = isRight ? 'continue' : 'retry';
  const btnLabel = isRight ? 'Lanjut Cerita' : 'Coba Lagi';
  const btnImg = isRight ? cfg.btnContinue : cfg.btnRetry;
  const layoutGroup = cfg.layoutKey || (isRight ? 'missionFeedbackRight' : 'missionFeedbackWrong');
  const layoutBtnKey = isRight ? 'continueBtn' : 'retryBtn';
  const hitboxClass = btnImg ? '' : 'feedback-action-btn--hitbox';
  const btnContentHTML = btnImg
    ? `<img src="${btnImg}" alt="${btnLabel}" class="feedback-action-btn-img" draggable="false" />`
    : `<span class="sr-only">${btnLabel}</span>`;

  const bgLayersHTML = cfg.hamparanRumput
    ? `
      <img src="${cfg.background}" alt="" class="layer feedback-bg-img" draggable="false" />
      <img src="${cfg.matahari}" alt="" class="layer layer-m1-fb-decor" style="${getCanvaStyle(layoutGroup, 'matahari')}" draggable="false" />
      <img src="${cfg.burung}" alt="" class="layer layer-m1-fb-decor" style="${getCanvaStyle(layoutGroup, 'burung')}" draggable="false" />
      <img src="${cfg.hamparanRumput}" alt="" class="layer layer-m1-fb-decor" style="${getCanvaStyle(layoutGroup, 'hamparanRumput')}" draggable="false" />
      <img src="${cfg.pohonBangku}" alt="" class="layer layer-m1-fb-decor" style="${getCanvaStyle(layoutGroup, 'pohonBangku')}" draggable="false" />
      <img src="${cfg.daunDaunBawah}" alt="" class="layer layer-m1-fb-decor" style="${getCanvaStyle(layoutGroup, 'daunDaunBawah')}" draggable="false" />
      <img src="${cfg.daunKiriAtas}" alt="" class="layer layer-m1-fb-decor" style="${getCanvaStyle(layoutGroup, 'daunKiriAtas')}" draggable="false" />
      <img src="${cfg.daunKananBawah}" alt="" class="layer layer-m1-fb-decor" style="${getCanvaStyle(layoutGroup, 'daunKananBawah')}" draggable="false" />
      <img src="${cfg.card}" alt="${isRight ? 'Jawaban Benar! Misi Berhasil!' : 'Jawaban Salah! Belum Tepat, Yuk Coba Lagi!'}" class="layer layer-m1-fb-card" style="${getCanvaStyle(layoutGroup, 'card')}" draggable="false" />
    `
    : `
      <img
        src="${cfg.popupFull}"
        alt="${isRight ? 'Jawaban Benar! Misi Berhasil!' : 'Jawaban Salah! Belum Tepat, Yuk Coba Lagi!'}"
        class="feedback-bg-img"
        draggable="false"
      />
    `;

  return `
    <div class="feedback-modal-view feedback-modal-view--${viewMod}" id="feedback-${viewMod}-view">
      ${bgLayersHTML}
      <button
        type="button"
        class="feedback-action-btn feedback-action-btn--${btnMod} ${hitboxClass}"
        id="${btnId}"
        style="${getCanvaStyle(layoutGroup, layoutBtnKey)}"
        aria-label="${btnLabel}"
        title="${btnLabel}"
      >
        ${btnContentHTML}
      </button>
    </div>
  `;
}

/**
 * Render HTML untuk Pop-up Jawaban Benar (Misi Berhasil)
 * @param {Object} missionData - Data misi
 * @returns {string} HTML string
 */
export function renderFeedbackRightHTML(missionData) {
  return renderFeedbackHTML(missionData, true);
}

/**
 * Render HTML untuk Pop-up Jawaban Salah (Belum Tepat, Yuk Coba Lagi!)
 * @param {Object} missionData - Data misi
 * @returns {string} HTML string
 */
export function renderFeedbackWrongHTML(missionData) {
  return renderFeedbackHTML(missionData, false);
}
