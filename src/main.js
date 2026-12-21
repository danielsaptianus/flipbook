import { pagesData } from './data/pagesData.js';
import { renderPageHTML, renderP13FeedbackRightHTML, renderP13FeedbackWrongHTML, renderP14FeedbackRightHTML, renderP14FeedbackWrongHTML, renderP22FeedbackRightHTML, renderP22FeedbackWrongHTML, renderP23FeedbackRightHTML, renderP23FeedbackWrongHTML, renderP28FeedbackRightHTML, renderP28FeedbackWrongHTML, renderP32FeedbackRightHTML, renderP32FeedbackWrongHTML, renderP33FeedbackRightHTML, renderP33FeedbackWrongHTML } from './components/pageRenderer.js';
import { audioService } from './services/audioService.js';
import { quizService } from './services/quizService.js';
import { getMissionById } from './data/missionsData.js';
import { renderMissionModalHTML, renderFeedbackRightHTML, renderFeedbackWrongHTML } from './components/missionModal.js';
import { getGameById } from './data/gamesData.js';
import { renderGame1HTML, initGame1Interaction } from './components/game1Controller.js';
import { renderGame2HTML, initGame2Interaction } from './components/game2Controller.js';
import { renderGame3HTML, initGame3Interaction } from './components/game3Controller.js';
import { renderPilihGameHTML, initPilihGameInteraction } from './components/pilihGameController.js';
import {
  GROUPS_CONFIG,
  GROUP_STORAGE_KEY,
  normalizeGroupId,
  getGroupConfig,
  isStepAllowedInGroup,
  getNextStepInGroup,
  getPrevStepInGroup
} from './data/groupsConfig.js';

let currentPageIndex = 0;
let activeGameId = null;
let activeGroupId = '1';
let isAudioSpeaking = false;
let cleanupAnimation = null;

function getCurrentStep() {
  if (activeGameId) {
    return { type: 'game', id: activeGameId };
  }
  const page = pagesData[currentPageIndex];
  return { type: 'page', id: page ? page.id : 1 };
}

function navigateToStep(step, direction = 'forward') {
  if (!step) return;
  if (step.type === 'game') {
    openGame(step.id, direction);
  } else {
    goToPage(step.id, direction);
  }
}

function goNextInGroup() {
  if (activeGameId === 'pilih-cerita' && activeGroupId !== 'all') {
    showTemporaryNotice('📖 Yuk pilih salah satu cerita dulu dengan menekan tombol ▶!');
    return;
  }

  if (!activeGameId) {
    const currentPage = pagesData[currentPageIndex];
    if (currentPage?.hasMission && currentPage?.missionId) {
      openMissionModal(currentPage.missionId);
      return;
    }
  }

  const cur = getCurrentStep();
  const nextStep = getNextStepInGroup(activeGroupId, cur.type, cur.id);
  if (nextStep) {
    navigateToStep(nextStep, 'forward');
  } else {
    showTemporaryNotice('🎉 Terima kasih sudah membaca seluruh buku Ceritara! Kamu luar biasa!');
  }
}

function goPrevInGroup() {
  const cur = getCurrentStep();
  const prevStep = getPrevStepInGroup(activeGroupId, cur.type, cur.id);
  if (prevStep) {
    navigateToStep(prevStep, 'backward');
  }
}

function updateGroupBadgeUI() {
  const cfg = getGroupConfig(activeGroupId);
  const badgeBtn = document.getElementById('btn-group-switcher');
  const labelEl = document.getElementById('group-badge-label');
  if (labelEl) {
    labelEl.textContent = cfg.shortLabel;
  }
  if (badgeBtn) {
    badgeBtn.style.setProperty('--group-accent', cfg.accentColor);
    badgeBtn.title = `Aktif: ${cfg.name} (${cfg.storyTitle}). Klik untuk ganti kelompok.`;
  }
}

function setActiveGroup(groupId, { resetToStart = false, announce = true } = {}) {
  const normalized = normalizeGroupId(groupId) || '1';
  activeGroupId = normalized;

  try {
    localStorage.setItem(GROUP_STORAGE_KEY, normalized);
  } catch {
    // Abaikan bila storage tidak tersedia
  }

  // Sinkronkan query ?kelompok=... tanpa reload halaman
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('kelompok', normalized);
    window.history.replaceState(null, '', url.toString());
  } catch {
    // Abaikan bila history API terbatas
  }

  updateGroupBadgeUI();

  const cur = getCurrentStep();
  const allowedHere = isStepAllowedInGroup(activeGroupId, cur.type, cur.id);
  if (resetToStart || !allowedHere) {
    goToPage(1, 'forward');
  }

  if (announce) {
    const cfg = getGroupConfig(activeGroupId);
    showTemporaryNotice(`👥 ${cfg.name} aktif! (${cfg.storyTitle})`);
  }
}

function openGroupSelectorModal({ canDismiss = true } = {}) {
  const modalRoot = document.getElementById('group-modal-root');
  if (!modalRoot) return;

  const groupKeys = ['1', '2', '3'];
  const cardsHTML = groupKeys
    .map((key) => {
      const g = GROUPS_CONFIG[key];
      const isCurrent = activeGroupId === key;
      return `
        <button
          type="button"
          class="group-option-btn ${isCurrent ? 'is-active' : ''}"
          data-select-group="${key}"
          style="--opt-accent: ${g.accentColor};"
        >
          <span class="group-option-num">${key}</span>
          <span class="group-option-body">
            <span class="group-option-name">${g.name}</span>
            <span class="group-option-meta">${g.storyTitle} &amp; ${g.gameLabel.split(':')[0]}</span>
          </span>
          <span class="group-option-pill">${g.valueLabel}</span>
        </button>
      `;
    })
    .join('');

  modalRoot.innerHTML = `
    <div class="group-modal-backdrop" id="group-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="group-modal-title">
      <div class="group-modal-card">
        ${canDismiss ? '<button type="button" class="group-modal-close" id="btn-group-modal-close" aria-label="Tutup">&times;</button>' : ''}
        <span class="group-modal-kicker">Mode Belajar Kelompok</span>
        <h2 class="group-modal-title" id="group-modal-title">Kamu Kelompok Berapa?</h2>
        <p class="group-modal-subtitle">
          Pilih kelompokmu agar kamu langsung membaca cerita, mengerjakan kuis, bermain games, lalu menuju <strong>Pesan Utama</strong> sesuai bagian kelompokmu!
        </p>

        <div class="group-modal-options">
          ${cardsHTML}
        </div>

        <div class="group-modal-footer">
          <button
            type="button"
            class="group-all-btn"
            id="btn-open-pilih-game-from-modal"
          >
            🗺️ Buka Halaman Pilih Cerita
          </button>
          <button
            type="button"
            class="group-all-btn ${activeGroupId === 'all' ? 'is-active' : ''}"
            data-select-group="all"
          >
            📚 Mode Lengkap / Guru (Baca Semua Cerita)
          </button>
          <span class="group-modal-hint">Bisa diganti kapan saja dari tombol kelompok di pojok kiri atas.</span>
        </div>
      </div>
    </div>
  `;

  const backdrop = document.getElementById('group-modal-backdrop');
  requestAnimationFrame(() => {
    backdrop?.classList.add('is-open');
  });

  const closeModal = () => {
    backdrop?.classList.remove('is-open');
    setTimeout(() => {
      modalRoot.innerHTML = '';
    }, 240);
  };

  if (canDismiss) {
    document.getElementById('btn-group-modal-close')?.addEventListener('click', closeModal);
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
  }

  document.getElementById('btn-open-pilih-game-from-modal')?.addEventListener('click', () => {
    audioService.playClickSound();
    closeModal();
    openGame('pilih-cerita', 'forward');
  });

  modalRoot.querySelectorAll('[data-select-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.selectGroup;
      const isChanging = chosen !== activeGroupId;
      audioService.playClickSound();
      closeModal();
      setActiveGroup(chosen, { resetToStart: isChanging && !canDismiss ? true : false, announce: true });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Tentukan kelompok aktif dari query (?kelompok=1/2/3/all) atau localStorage
  const params = new URLSearchParams(window.location.search);
  const urlGroup = normalizeGroupId(params.get('kelompok') || params.get('group'));
  let storedGroup = null;
  try {
    storedGroup = normalizeGroupId(localStorage.getItem(GROUP_STORAGE_KEY));
  } catch {
    storedGroup = null;
  }

  activeGroupId = urlGroup || storedGroup || '1';
  if (urlGroup) {
    try {
      localStorage.setItem(GROUP_STORAGE_KEY, urlGroup);
    } catch {
      // Abaikan
    }
  }
  updateGroupBadgeUI();

  // Bind tombol ganti kelompok di pojok kiri atas
  document.getElementById('btn-group-switcher')?.addEventListener('click', () => {
    audioService.playClickSound();
    openGroupSelectorModal({ canDismiss: true });
  });

  // 2. Cek hash awal (#pilih-cerita, #pilih-game, #game-X, atau #page-X), tetap patuh pada rute kelompok aktif
  const gameHashMatch = window.location.hash.match(/^#?(pilih-cerita|pilih-game|game-\d+)$/i);
  if (gameHashMatch) {
    const rawId = gameHashMatch[1].toLowerCase();
    const gId = rawId === 'pilih-game' ? 'pilih-cerita' : rawId;
    if (getGameById(gId) && isStepAllowedInGroup(activeGroupId, 'game', gId)) {
      openGame(gId);
    } else {
      currentPageIndex = 0;
      renderCurrentPage();
    }
  } else {
    const hashMatch = window.location.hash.match(/page-(\d+)/i) || window.location.hash.match(/(\d+)/);
    if (hashMatch) {
      const pageNum = parseInt(hashMatch[1], 10);
      if (pageNum >= 1 && pageNum <= pagesData.length && isStepAllowedInGroup(activeGroupId, 'page', pageNum)) {
        currentPageIndex = pageNum - 1;
      }
    }
    renderCurrentPage();
  }

  // Keyboard navigation mengikuti rute kelompok aktif
  window.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) {
      return;
    }
    if (document.getElementById('group-modal-backdrop')) {
      return;
    }

    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      goNextInGroup();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      goPrevInGroup();
    }
  });

  // Listen to hash changes (e.g. browser back/forward)
  window.addEventListener('hashchange', () => {
    const gameMatch = window.location.hash.match(/^#?(pilih-cerita|pilih-game|game-\d+)$/i);
    if (gameMatch) {
      const rawId = gameMatch[1].toLowerCase();
      const gId = rawId === 'pilih-game' ? 'pilih-cerita' : rawId;
      if (getGameById(gId) && activeGameId !== gId) {
        if (isStepAllowedInGroup(activeGroupId, 'game', gId)) {
          openGame(gId, 'forward');
        } else {
          const cfg = getGroupConfig(activeGroupId);
          showTemporaryNotice(`Bagian ini khusus kelompok lain. Kamu di ${cfg.name}.`);
          const cur = getCurrentStep();
          window.location.hash = cur.type === 'game' ? `#${cur.id}` : `#page-${cur.id}`;
        }
      }
      return;
    }

    const match = window.location.hash.match(/page-(\d+)/i) || window.location.hash.match(/(\d+)/);
    if (match) {
      const pageNum = parseInt(match[1], 10);
      const targetIndex = pageNum - 1;
      if (targetIndex >= 0 && targetIndex < pagesData.length && (activeGameId !== null || targetIndex !== currentPageIndex)) {
        if (isStepAllowedInGroup(activeGroupId, 'page', pageNum)) {
          goToPage(pageNum, activeGameId !== null ? 'backward' : (targetIndex > currentPageIndex ? 'forward' : 'backward'));
        } else {
          const cfg = getGroupConfig(activeGroupId);
          showTemporaryNotice(`Halaman ini khusus kelompok lain. Kamu di ${cfg.name}.`);
          const cur = getCurrentStep();
          window.location.hash = cur.type === 'game' ? `#${cur.id}` : `#page-${cur.id}`;
        }
      }
    }
  });
});

function goToPage(pageNumber, direction = 'forward') {
  const targetIndex = pageNumber - 1;
  if (targetIndex < 0 || targetIndex >= pagesData.length) return;

  // Stop TTS narration if active when changing page
  if (isAudioSpeaking) {
    audioService.stop();
    isAudioSpeaking = false;
  }

  activeGameId = null;
  currentPageIndex = targetIndex;
  window.location.hash = `#page-${pageNumber}`;
  renderCurrentPage(direction);
}

function openGame(gameId, direction = '') {
  const gameData = getGameById(gameId);
  if (!gameData) return;

  if (isAudioSpeaking) {
    audioService.stop();
    isAudioSpeaking = false;
  }

  activeGameId = gameId;
  if (window.location.hash !== `#${gameId}`) {
    window.location.hash = `#${gameId}`;
  }

  const stage = document.getElementById('page-stage');
  if (!stage) return;

  if (cleanupAnimation) {
    cleanupAnimation();
    cleanupAnimation = null;
  }

  if (gameId === 'pilih-cerita') {
    stage.innerHTML = renderPilihGameHTML(gameData);
  } else if (gameId === 'game-1') {
    stage.innerHTML = renderGame1HTML(gameData);
  } else if (gameId === 'game-2') {
    stage.innerHTML = renderGame2HTML(gameData);
  } else if (gameId === 'game-3') {
    stage.innerHTML = renderGame3HTML(gameData);
  }

  const canvas = stage.querySelector('.page-canvas');
  if (canvas && direction) {
    canvas.classList.add(direction === 'forward' ? 'page-transition-forward' : 'page-transition-backward');
  }

  // Bind navigasi game (Audio, Home, Back, Next)
  const nextBtn = stage.querySelector('.floating-nav-btn--next');
  const backBtn = stage.querySelector('.floating-nav-btn--back');
  const homeBtn = stage.querySelector('.floating-nav-btn--home');
  const audioBtn = stage.querySelector('.floating-nav-btn--audio');

  backBtn?.addEventListener('click', () => {
    goPrevInGroup();
  });
  homeBtn?.addEventListener('click', () => {
    goToPage(1, 'backward');
  });
  audioBtn?.addEventListener('click', () => {
    toggleAudioNarration(audioBtn);
  });
  nextBtn?.addEventListener('click', () => {
    goNextInGroup();
  });

  const cleanupFloat = initFloatingCursorButtons();
  const cleanupGame =
    gameId === 'pilih-cerita'
      ? initPilihGameInteraction({
          stage,
          onSelectStory: ({ groupId, storyPage }) => {
            setActiveGroup(groupId, { resetToStart: false, announce: true });
            goToPage(storyPage, 'forward');
          }
        })
      : gameId === 'game-1'
        ? initGame1Interaction({
            stage,
            gameData,
            showNotice: showTemporaryNotice,
            onNextGame: () => {
              goNextInGroup();
            }
          })
        : gameId === 'game-2'
          ? initGame2Interaction({
              stage,
              gameData,
              showNotice: showTemporaryNotice,
              onNextGame: () => {
                goNextInGroup();
              }
            })
          : gameId === 'game-3'
            ? initGame3Interaction({
                stage,
                gameData,
                showNotice: showTemporaryNotice,
                onNextGame: () => {
                  goNextInGroup();
                }
              })
            : null;

  cleanupAnimation = () => {
    if (cleanupFloat) cleanupFloat();
    if (cleanupGame) cleanupGame();
  };
}

function renderCurrentPage(direction = '') {
  const stage = document.getElementById('page-stage');
  if (!stage) return;

  // Cancel prior animation frame loop if any
  if (cleanupAnimation) {
    cleanupAnimation();
    cleanupAnimation = null;
  }

  const pageData = pagesData[currentPageIndex];
  stage.innerHTML = renderPageHTML(pageData);

  const canvas = stage.querySelector('.page-canvas');
  if (canvas && direction) {
    canvas.classList.add(direction === 'forward' ? 'page-transition-forward' : 'page-transition-backward');
  }

  setupInteractions();
  cleanupAnimation = initFloatingCursorButtons();
}

function setupInteractions() {
  const stage = document.getElementById('page-stage');
  if (!stage) return;

  const currentPage = pagesData[currentPageIndex];

  const nextBtn = stage.querySelector('.floating-nav-btn--next');
  const backBtn = stage.querySelector('.floating-nav-btn--back');
  const homeBtn = stage.querySelector('.floating-nav-btn--home');
  const audioBtn = stage.querySelector('.floating-nav-btn--audio');
  const kuisBtn = stage.querySelector('.floating-nav-btn--kuis');

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goNextInGroup();
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      goPrevInGroup();
    });
  }

  if (homeBtn) {
    homeBtn.addEventListener('click', () => {
      goToPage(1, 'backward');
    });
  }

  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      toggleAudioNarration(audioBtn);
    });
  }

  if (kuisBtn) {
    kuisBtn.addEventListener('click', () => {
      const targetQuiz = getGroupConfig(activeGroupId).quizPage || 13;
      goToPage(targetQuiz, currentPageIndex + 1 < targetQuiz ? 'forward' : 'backward');
    });
  }

  // Interactive Table of Contents items on Page 3 (patuh pada kelompok aktif)
  const tocItems = stage.querySelectorAll('.p3-toc-item');
  tocItems.forEach((item) => {
    item.addEventListener('click', () => {
      const targetPage = parseInt(item.dataset.targetPage, 10);
      if (targetPage <= pagesData.length) {
        if (isStepAllowedInGroup(activeGroupId, 'page', targetPage)) {
          goToPage(targetPage, targetPage > currentPageIndex + 1 ? 'forward' : 'backward');
        } else {
          const cfg = getGroupConfig(activeGroupId);
          showTemporaryNotice(`Bagian ini untuk kelompok lain. Yuk fokus di ${cfg.name}!`);
        }
      } else {
        showTemporaryNotice(`Halaman ${targetPage} segera hadir!`);
      }
    });
  });

  // Interactive Mission Trigger (misalnya tombol Misi 1 di Halaman 9)
  const missionTriggers = stage.querySelectorAll('[data-mission]');
  missionTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const missionId = btn.dataset.mission || 'misi-01';
      openMissionModal(missionId);
    });
  });

  // Interactive Quiz Option Buttons on Page 13 (Kuis Cerita 1)
  const p13QuizOptionBtns = stage.querySelectorAll('.p13-quiz-option-btn');
  if (p13QuizOptionBtns.length > 0) {
    // Preload gambar pop-up feedback agar instan saat ditampilkan
    const preloadImg = (src) => {
      if (!src) return;
      const img = new Image();
      img.src = src;
      if (img.decode) img.decode().catch(() => {});
    };
    Object.values(currentPage.assets?.feedbackRight || {}).forEach(preloadImg);
    Object.values(currentPage.assets?.feedbackWrong || {}).forEach(preloadImg);

    const feedbackLayer = stage.querySelector('#p13-feedback-layer');

    const correctKeyP13 = currentPage.correctAnswer || 'B';

    p13QuizOptionBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.dataset.key;
        const isCorrect = (key === correctKeyP13);

        // Reset visual status
        p13QuizOptionBtns.forEach((b) => b.classList.remove('is-correct', 'is-wrong'));
        btn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

        if (isCorrect) {
          quizService.submitAnswer(13, key, correctKeyP13);
          showTemporaryNotice('🎉 Luar biasa! Jawabanmu benar!');

          setTimeout(() => {
            if (feedbackLayer) {
              feedbackLayer.innerHTML = renderP13FeedbackRightHTML(currentPage.assets);
              feedbackLayer.classList.add('is-active');

              // Narasi audio penjelasan benar
              audioService.speak('Jawaban benar! Hebat! Sinta menghargai pakaian adat Rafi. Ia juga mengajak teman lain menghargainya. Toleransi berarti menghargai perbedaan.');

              // Tombol Lanjut Cerita
              const continueBtn = feedbackLayer.querySelector('#btn-p13-feedback-continue');
              continueBtn?.addEventListener('click', (ev) => {
                ev.stopPropagation();
                audioService.stop();
                feedbackLayer.classList.remove('is-active');
                feedbackLayer.innerHTML = '';
                showTemporaryNotice('🎉 Selamat! Kamu telah menyelesaikan Kuis Cerita 1!');
                goNextInGroup();
              });
            }
          }, 450);
        } else {
          quizService.submitAnswer(13, key, correctKeyP13);
          showTemporaryNotice('Belum tepat, yuk coba lagi!');

          setTimeout(() => {
            if (feedbackLayer) {
              feedbackLayer.innerHTML = renderP13FeedbackWrongHTML(currentPage.assets);
              feedbackLayer.classList.add('is-active');

              // Narasi audio penjelasan salah
              audioService.speak('Jawaban belum tepat, coba lagi, ya! Menertawakan atau menolak pakaian teman bukan toleransi. Toleransi berarti menghargai perbedaan. Pikirkan lagi apa yang sebaiknya Sinta lakukan, lalu pilih jawaban yang tepat!');

              // Tombol Coba Lagi
              const retryBtn = feedbackLayer.querySelector('#btn-p13-feedback-retry');
              retryBtn?.addEventListener('click', (ev) => {
                ev.stopPropagation();
                audioService.stop();
                feedbackLayer.classList.remove('is-active');
                feedbackLayer.innerHTML = '';
                p13QuizOptionBtns.forEach((b) => b.classList.remove('is-correct', 'is-wrong'));
              });
            }
          }, 450);
        }
      });
    });
  }

  // Interactive Quiz Option Buttons on Page 14 (Kuis Cerita 1 Soal 2)
  const p14QuizOptionBtns = stage.querySelectorAll('.p14-quiz-option-btn');
  if (p14QuizOptionBtns.length > 0) {
    // Preload gambar pop-up feedback agar instan saat ditampilkan
    const preloadImg = (src) => {
      if (!src) return;
      const img = new Image();
      img.src = src;
      if (img.decode) img.decode().catch(() => {});
    };
    Object.values(currentPage.assets?.feedbackRight || {}).forEach(preloadImg);
    Object.values(currentPage.assets?.feedbackWrong || {}).forEach(preloadImg);

    const feedbackLayer = stage.querySelector('#p14-feedback-layer');

    p14QuizOptionBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.dataset.key;
        const isCorrect = (key === 'A');

        // Reset visual status
        p14QuizOptionBtns.forEach((b) => b.classList.remove('is-correct', 'is-wrong'));
        btn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

        if (isCorrect) {
          quizService.submitAnswer(14, key, 'A');
          showTemporaryNotice('🎉 Luar biasa! Jawabanmu benar!');

          setTimeout(() => {
            if (feedbackLayer) {
              feedbackLayer.innerHTML = renderP14FeedbackRightHTML(currentPage.assets);
              feedbackLayer.classList.add('is-active');

              // Narasi audio penjelasan benar
              audioService.speak('Jawaban benar! Perbedaan nama klepon dan onde-onde adalah salah satu contoh keragaman budaya. Mengenalnya membantu kita memahami bahwa Indonesia memiliki banyak budaya yang berbeda.');

              // Tombol Lanjut Cerita
              const continueBtn = feedbackLayer.querySelector('#btn-p14-feedback-continue');
              continueBtn?.addEventListener('click', (ev) => {
                ev.stopPropagation();
                audioService.stop();
                feedbackLayer.classList.remove('is-active');
                feedbackLayer.innerHTML = '';
                showTemporaryNotice('🎉 Selamat! Kamu telah menyelesaikan Kuis Cerita 1 Soal 2!');
                goNextInGroup();
              });
            }
          }, 450);
        } else {
          quizService.submitAnswer(14, key, 'A');
          showTemporaryNotice('Belum tepat, yuk coba lagi!');

          setTimeout(() => {
            if (feedbackLayer) {
              feedbackLayer.innerHTML = renderP14FeedbackWrongHTML(currentPage.assets);
              feedbackLayer.classList.add('is-active');

              // Narasi audio penjelasan salah
              audioService.speak('Jawaban belum tepat, coba lagi ya! Tidak ada nama yang salah, dan tidak ada yang lebih baik. Setiap daerah memiliki sebutan sendiri, dan itu adalah bagian dari keragaman budaya.');

              // Tombol Coba Lagi
              const retryBtn = feedbackLayer.querySelector('#btn-p14-feedback-retry');
              retryBtn?.addEventListener('click', (ev) => {
                ev.stopPropagation();
                audioService.stop();
                feedbackLayer.classList.remove('is-active');
                feedbackLayer.innerHTML = '';
                p14QuizOptionBtns.forEach((b) => b.classList.remove('is-correct', 'is-wrong'));
              });
            }
          }, 450);
        }
      });
    });
  }

  // Interactive Quiz Option Buttons on Page 22 & Page 23 (Kuis Cerita 2 Soal 1 & 2)
  const bindQuizPageInteraction = ({
    optionSelector,
    feedbackLayerId,
    pageId,
    defaultCorrectKey,
    preloadUrls,
    renderRight,
    renderWrong,
    continueBtnId,
    retryBtnId,
    rightAudioText,
    wrongAudioText,
    endNoticeText
  }) => {
    const optionBtns = stage.querySelectorAll(optionSelector);
    if (optionBtns.length === 0) return;

    const preloadImg = (src) => {
      if (!src) return;
      const img = new Image();
      img.src = src;
      if (img.decode) img.decode().catch(() => {});
    };
    preloadUrls.forEach(preloadImg);

    const feedbackLayer = stage.querySelector(feedbackLayerId);
    const correctKey = currentPage.correctAnswer || defaultCorrectKey;

    optionBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.dataset.key;
        const isCorrect = (key === correctKey);

        optionBtns.forEach((b) => b.classList.remove('is-correct', 'is-wrong'));
        btn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

        quizService.submitAnswer(pageId, key, correctKey);
        showTemporaryNotice(isCorrect ? '🎉 Luar biasa! Jawabanmu benar!' : 'Belum tepat, yuk coba lagi!');

        setTimeout(() => {
          if (!feedbackLayer) return;

          if (isCorrect) {
            feedbackLayer.innerHTML = renderRight(currentPage.assets);
            feedbackLayer.classList.add('is-active');
            audioService.speak(rightAudioText);

            feedbackLayer.querySelector(continueBtnId)?.addEventListener('click', (ev) => {
              ev.stopPropagation();
              audioService.stop();
              feedbackLayer.classList.remove('is-active');
              feedbackLayer.innerHTML = '';
              goNextInGroup();
            });
          } else {
            feedbackLayer.innerHTML = renderWrong(currentPage.assets);
            feedbackLayer.classList.add('is-active');
            audioService.speak(wrongAudioText);

            feedbackLayer.querySelector(retryBtnId)?.addEventListener('click', (ev) => {
              ev.stopPropagation();
              audioService.stop();
              feedbackLayer.classList.remove('is-active');
              feedbackLayer.innerHTML = '';
              optionBtns.forEach((b) => b.classList.remove('is-correct', 'is-wrong'));
            });
          }
        }, 450);
      });
    });
  };

  bindQuizPageInteraction({
    optionSelector: '.p22-quiz-option-btn',
    feedbackLayerId: '#p22-feedback-layer',
    pageId: 22,
    defaultCorrectKey: 'B',
    preloadUrls: [
      currentPage.assets?.feedbackRight?.popupFull || '/pages/page-22/feedback/page-benar.png',
      ...Object.values(currentPage.assets?.feedbackWrong || {})
    ],
    renderRight: renderP22FeedbackRightHTML,
    renderWrong: renderP22FeedbackWrongHTML,
    continueBtnId: '#btn-p22-feedback-continue',
    retryBtnId: '#btn-p22-feedback-retry',
    rightAudioText: 'Jawaban benar! Kamu luar biasa! Sinta, Naya, dan Danu membagi tugas dan saling membantu. Jika semua mau membantu dan bertanggung jawab, tujuan lebih mudah tercapai.',
    wrongAudioText: 'Jawaban belum tepat. Coba lagi, ya! Kerja sama bukan berarti bekerja sendiri-sendiri tanpa peduli pada teman. Ingat, dalam cerita mereka saling membantu dan membagi tugas.',
    endNoticeText: '🎉 Kuis Cerita 2 Soal 1 selesai! Halaman berikutnya segera hadir.'
  });

  bindQuizPageInteraction({
    optionSelector: '.p23-quiz-option-btn',
    feedbackLayerId: '#p23-feedback-layer',
    pageId: 23,
    defaultCorrectKey: 'A',
    preloadUrls: [
      currentPage.assets?.feedbackRight?.popupFull || '/pages/page-23/feedback/page-benar.png',
      currentPage.assets?.feedbackWrong?.popupFull || '/pages/page-23/feedback/page-salah.png'
    ],
    renderRight: renderP23FeedbackRightHTML,
    renderWrong: renderP23FeedbackWrongHTML,
    continueBtnId: '#btn-p23-feedback-continue',
    retryBtnId: '#btn-p23-feedback-retry',
    rightAudioText: 'Jawaban benar! Kamu luar biasa! Sinta membantu Rafi mengangkat tong sampah. Itu contoh kerja sama dan gotong royong. Kerja sama berarti saling membantu.',
    wrongAudioText: 'Jawaban belum tepat. Coba lagi, ya! Menonton atau menyuruh teman bekerja sendiri bukan kerja sama. Ingat tradisi Bebie bekerja bersama, hasilnya lebih cepat. Pikirkan lagi cara membantu Rafi!',
    endNoticeText: '🎉 Kuis Cerita 2 selesai! Halaman berikutnya segera hadir.'
  });

  bindQuizPageInteraction({
    optionSelector: '.p28-quiz-option-btn',
    feedbackLayerId: '#p28-feedback-layer',
    pageId: 28,
    defaultCorrectKey: 'A',
    preloadUrls: [
      ...Object.values(currentPage.assets?.feedbackRight || {}),
      ...Object.values(currentPage.assets?.feedbackWrong || {})
    ],
    renderRight: renderP28FeedbackRightHTML,
    renderWrong: renderP28FeedbackWrongHTML,
    continueBtnId: '#btn-p28-feedback-continue',
    retryBtnId: '#btn-p28-feedback-retry',
    rightAudioText: 'Jawaban benar! Misi berhasil! Hebat! Pojok Budaya membuat budaya tetap dikenal. Peduli budaya dapat dimulai dari hal sederhana.',
    wrongAudioText: 'Belum tepat, yuk coba lagi! Budaya tetap dikenal jika kita mengenalkannya kepada teman. Pilih ide yang membuat budaya dilihat dan dipelajari.',
    endNoticeText: '🎉 Misi Cerita 3 selesai! Halaman berikutnya segera hadir.'
  });

  bindQuizPageInteraction({
    optionSelector: '.p32-quiz-option-btn',
    feedbackLayerId: '#p32-feedback-layer',
    pageId: 32,
    defaultCorrectKey: 'A',
    preloadUrls: [
      ...Object.values(currentPage.assets?.feedbackRight || {}),
      ...Object.values(currentPage.assets?.feedbackWrong || {})
    ],
    renderRight: renderP32FeedbackRightHTML,
    renderWrong: renderP32FeedbackWrongHTML,
    continueBtnId: '#btn-p32-feedback-continue',
    retryBtnId: '#btn-p32-feedback-retry',
    rightAudioText: 'Jawaban benar! Kamu luar biasa! Naya, Rafi, dan Danu peduli. Mereka membuat Pojok Budaya dan mengenalkan budaya kepada teman.',
    wrongAudioText: 'Jawaban salah! Coba lagi, ya! Coba ingat kembali tujuan Pojok Budaya. Mereka membuatnya agar teman-teman dapat mengenal dan menghargai budaya Indonesia.',
    endNoticeText: '🎉 Kuis Cerita 3 Soal 1 selesai! Halaman berikutnya segera hadir.'
  });

  bindQuizPageInteraction({
    optionSelector: '.p33-quiz-option-btn',
    feedbackLayerId: '#p33-feedback-layer',
    pageId: 33,
    defaultCorrectKey: 'C',
    preloadUrls: [
      ...Object.values(currentPage.assets?.feedbackRight || {}),
      ...Object.values(currentPage.assets?.feedbackWrong || {})
    ],
    renderRight: renderP33FeedbackRightHTML,
    renderWrong: renderP33FeedbackWrongHTML,
    continueBtnId: '#btn-p33-feedback-continue',
    retryBtnId: '#btn-p33-feedback-retry',
    rightAudioText: 'Jawaban benar! Kamu luar biasa! Danu merawat buku itu dan memperkenalkannya kepada teman. Peduli budaya dimulai dari mengenalnya dan membagikannya.',
    wrongAudioText: 'Jawaban salah! Coba lagi, ya! Membiarkan atau menyimpan buku di gudang membuat budaya terlupakan. Pikirkan lagi cara menjaga budaya!',
    endNoticeText: '🎉 Kuis Cerita 3 selesai! Membuka Games...'
  });

  // Interactive Reflection Inputs on Page 36 (Refleksi Bersama - auto-save ke localStorage)
  const p36Inputs = stage.querySelectorAll('.p36-reflection-input');
  if (p36Inputs.length > 0) {
    const STORAGE_KEY = 'ceritara_reflection_p36';
    const LEGACY_KEY = 'ceritara_reflection_p34';
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY) || '{}') || {};
    } catch {
      saved = {};
    }

    p36Inputs.forEach((input) => {
      const idx = input.dataset.reflectionIdx;
      if (saved[idx]) {
        input.value = saved[idx];
      }
      input.addEventListener('input', () => {
        saved[idx] = input.value;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        } catch {
          // Abaikan bila storage penuh / private mode
        }
      });
    });
  }

  // Interactive Notes Textarea on Page 35 (Hal menarik yang aku temukan - auto-save ke localStorage)
  const p35Notes = stage.querySelector('#p35-notes-textarea');
  if (p35Notes) {
    const NOTES_KEY = 'ceritara_notes_p35';
    const LEGACY_NOTES_KEY = 'ceritara_notes_p39';
    try {
      const savedNotes = localStorage.getItem(NOTES_KEY) || localStorage.getItem(LEGACY_NOTES_KEY);
      if (savedNotes) p35Notes.value = savedNotes;
    } catch {
      // Abaikan bila storage tidak tersedia
    }
    p35Notes.addEventListener('input', () => {
      try {
        localStorage.setItem(NOTES_KEY, p35Notes.value);
      } catch {
        // Abaikan bila storage penuh / private mode
      }
    });
  }

  // Interactive Book Illustration on Page 15 (Saatnya Lanjut)
  const p15BukuPeta = stage.querySelector('#btn-p15-buku-peta');
  if (p15BukuPeta) {
    p15BukuPeta.addEventListener('click', (e) => {
      e.stopPropagation();
      audioService.playClickSound();
      showTemporaryNotice('✨ Membuka lembaran Cerita 2...');
      if (currentPageIndex + 1 < pagesData.length) {
        goToPage(currentPageIndex + 2, 'forward');
      } else {
        showTemporaryNotice('🎉 Halaman 16 (Cerita 2) segera hadir!');
      }
    });
  }

  // Interactive Book Illustration on Page 24 (Saatnya Lanjut Cerita 3)
  const p24Buku = stage.querySelector('#btn-p24-buku');
  if (p24Buku) {
    p24Buku.addEventListener('click', (e) => {
      e.stopPropagation();
      audioService.playClickSound();
      if (currentPageIndex + 1 < pagesData.length) {
        showTemporaryNotice('✨ Membuka lembaran Cerita 3...');
        goToPage(currentPageIndex + 2, 'forward');
      } else {
        showTemporaryNotice('✨ Cerita 3 segera hadir!');
      }
    });
  }

  // Interactive Characters (Halaman 6, 7, 16, 25) — masing-masing karakter punya suara sendiri!
  const interactiveChars = stage.querySelectorAll('[data-char]');
  if (interactiveChars.length > 0) {
    const greetings = {
      Naya: 'Mangga! Halo, aku Naya dari Jawa Barat! Hayu kita mengenal budaya Indonesia!',
      Rafi: 'Rancak bana! Halo, aku Rafi dari Sumatera Barat!',
      Sinta: 'Sugeng rawuh! Halo, aku Sinta dari Jawa Tengah! Monggo kita belajar bersama!',
      Danu: 'Wa, wa, wa! Halo, aku Danu dari Papua!'
    };
    interactiveChars.forEach((charEl) => {
      charEl.style.pointerEvents = 'auto';
      charEl.style.cursor = 'pointer';
      charEl.addEventListener('click', (e) => {
        e.stopPropagation();
        const name = charEl.dataset.char;
        const msg = greetings[name] || `Halo, aku ${name}!`;
        showTemporaryNotice(`👋 ${msg}`);
        audioService.speakCharacter(name, msg);
      });
    });
  }

  // Interactive Button Cards on Page 4 (Kenali Tombol)
  const introBtns = stage.querySelectorAll('.p4-circle-btn');
  introBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = btn.dataset.action;
      if (action === 'audio') {
        audioService.speak('Ini tombol Audio, digunakan untuk mendengarkan narasi suara cerita.');
      } else if (action === 'back') {
        goToPage(3, 'backward');
      } else if (action === 'next') {
        goToPage(5, 'forward');
      } else if (action === 'home') {
        goToPage(1, 'backward');
      } else if (action === 'kuis') {
        audioService.speak('Ini tombol Kuis, untuk menguji pemahaman budaya setelah membaca cerita.');
        showTemporaryNotice('Kuis interaktif segera hadir di Halaman 12!');
      } else if (action === 'games') {
        audioService.speak('Ini tombol Games, untuk memainkan permainan budaya nusantara yang seru.');
        showTemporaryNotice('Mini games interaktif segera hadir!');
      }
    });
  });
}

function toggleAudioNarration(audioBtn) {
  if (isAudioSpeaking) {
    audioService.stop();
    isAudioSpeaking = false;
    audioBtn.classList.remove('is-playing');
    return;
  }

  const currentPage = pagesData[currentPageIndex];
  let textToRead = '';

  if (activeGameId === 'pilih-cerita') {
    textToRead = `Pilih Cerita! Selesaikan ketiga cerita untuk menjadi Penjaga Budaya Indonesia! Pilih Cerita 1: Semua Budaya Boleh Tampil tentang Toleransi, Cerita 2: Panggung Budaya Kita Buat Bersama tentang Kerja Sama, atau Cerita 3: Ayo Jaga Budaya Kita tentang Kepedulian. Tekan tombol mulai pada cerita yang ingin kamu baca!`;
  } else if (activeGameId === 'game-1') {
    textToRead = `Games 1. Pertunjukan Tiga Stan. Tarik kartu ke stan yang tepat! Pasangkan Rumah Julang Ngapak, Rumah Gadang, Rumah Honai, Surabi, Papeda, dan Pakaian khas Papua ke stan Naya dari Jawa Barat, Rafi dari Sumatera Barat, dan Danu dari Papua. Seret kartu atau ketuk kartu lalu ketuk stannya. Setelah semua terpasang, tekan Periksa Jawaban.`;
  } else if (activeGameId === 'game-2') {
    textToRead = `Games 2. Panggung Gotong Royong. Seperti Bebie: kerja bersama, cepat selesai! Pasangkan kartu bantuan yang tepat untuk Sinta yang kesulitan menggambar atap Joglo, Naya yang papannya belum selesai dihias, dan Danu yang bingung menyusun informasi. Seret kartu atau ketuk kartu lalu ketuk kotak teman yang membutuhkan, lalu tekan Periksa Jawaban.`;
  } else if (activeGameId === 'game-3') {
    textToRead = `Games 3. Selamatkan Pojok Budaya. Geser kartu ke Pojok Budaya atau ke Budaya Terlupakan! Seret kartu atau ketuk kartu lalu pilih Pojok Budaya untuk sikap yang menjaga budaya, atau Budaya Terlupakan untuk sikap yang mengabaikan budaya. Setelah semua kartu tersusun, tekan Periksa Jawaban.`;
  } else if (currentPage.type === 'cover-page-01') {
    textToRead = `${currentPage.titleTop} ${currentPage.titleBottom}. ${currentPage.subtitleTop} ${currentPage.subtitleBottom}. Selamat datang di buku interaktif keberagaman budaya Indonesia!`;
  } else if (currentPage.type === 'content-page-02') {
    textToRead = `${currentPage.title}. ${currentPage.bodyParagraphs.join(' ')}`;
  } else if (currentPage.type === 'content-page-03') {
    textToRead = `Daftar Isi. Cover halaman 1, Kata Pengantar halaman 2, Daftar Isi halaman 3, Kenali Tombol halaman 4, Petunjuk Penggunaan halaman 5, Cerita 1 Semua Budaya Boleh Tampil halaman 7.`;
  } else if (currentPage.type === 'content-page-04') {
    textToRead = `Kenali Tombol. Audio untuk mendengarkan suara narasi. Kembali untuk halaman sebelumnya. Lanjut untuk halaman berikutnya. Kuis untuk membuka kuis interaktif. Home untuk kembali ke halaman utama. Games untuk bermain mini games.`;
  } else if (currentPage.type === 'content-page-05') {
    textToRead = `${currentPage.title}. ${currentPage.bodyParagraphs.map(p => p.replace(/<[^>]*>/g, '')).join(' ')}`;
  } else if (currentPage.type === 'content-page-06') {
    textToRead = `Yuk, Kita Mulai! Petualang Ceritanya! Kenalkan para sahabat nusantara: Naya dari Jawa Barat, Rafi dari Sumatera Barat, Sinta dari Jawa Tengah, dan Danu dari Papua. Mari berpetualang bersama!`;
  } else if (currentPage.type === 'content-page-07') {
    textToRead = `Cerita 1. Semua Budaya Boleh Tampil. Nilai: Toleransi. Bersama para sahabat nusantara: Rafi dari Sumatera Barat, Naya dari Jawa Barat, dan Danu dari Papua di pertunjukan budaya sekolah!`;
  } else if (currentPage.type === 'content-page-08') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Hari ini sekolah Naya mengadakan Pertunjukan Budaya Indonesia. Setiap kelompok menampilkan budaya dari beberapa daerah. Naya memakai pakaian adat Sunda dan membawa gambar Rumah Julang Ngapak. Rafi memakai pakaian adat Minangkabau dan membawa gambar Rumah Gadang. Danu membawa gambar Rumah Honai dari Papua. Mereka bertiga satu kelompok. Awalnya mereka sangat bersemangat.`;
  } else if (currentPage.type === 'content-page-09') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Namun kemudian Naya berkata, "Kita tampilkan budaya Jawa Barat saja, ya." Rafi menggeleng. "Aku juga ingin mengenalkan Rumah Gadang." Danu menambahkan, "Aku ingin kalian mengenal Rumah Honai." Mereka tidak ada yang mau mengalah.`;
  } else if (currentPage.type === 'content-page-10') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? `${currentPage.title}. ${currentPage.bodyParagraphs.join(' ')}`
      : `Guru tersenyum dan berkata, "Setiap budaya itu unik." Dan mereka memilih tampil bersama. Naya mengenalkan Rumah Julang Ngapak. Atapnya seperti burung julang yang mengepakkan sayap. Rafi mengenalkan Rumah Gadang yang atapnya bergonjong. Danu mengenalkan Rumah Honai yang bulat dan beratap jerami. Rumah itu hangat di pegunungan Papua yang dingin.`;
  } else if (currentPage.type === 'content-page-11') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Naya membagikan surabi hangat, "Mangga, cicipi surabi khas Sunda, lezat sekali!" Danu juga membawa papeda, makanan khas Papua yang unik dan gurih. Rafi ikut tersenyum gembira menyambut kebersamaan mereka. Setiap daerah memiliki kuliner khas yang kaya rasa dan cerita. Itulah salah satu keberagaman budaya yang patut kita syukuri. Indonesia kaya akan suku, bahasa, pakaian, dan makanan yang istimewa!`;
  } else if (currentPage.type === 'content-page-12') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? `${currentPage.title}. ${currentPage.bodyParagraphs.join(' ')}`
      : `Pertunjukan berlangsung meriah. Teman-teman tertarik pada rumah adat dari tiga daerah. Naya, Rafi, dan Danu merasa bangga. Mereka belajar menghargai budaya teman. Teman diberi kesempatan mengenalkan budayanya. Perbedaan membuat Indonesia indah dan unik.`;
  } else if (currentPage.type === 'content-page-13') {
    textToRead = `Kuis Cerita 1. Soal satu. Hari ini ada hari budaya di sekolah. Rafi memakai pakaian adat Minangkabau. Beberapa teman menertawakan pakaian itu. Sinta berdiri di dekat Rafi. Manakah contoh toleransi yang tepat? Pilihan A: Sinta ikut tertawa agar disukai teman. Pilihan B: Sinta mengajak teman menghargai pakaian adat Rafi. Pilihan C: Sinta meminta Rafi mengganti pakaiannya. Tekan salah satu pilihan jawabanmu.`;
  } else if (currentPage.type === 'content-page-14') {
    textToRead = `Kuis Cerita 1. Soal dua. Naya membawa surabi khas Sunda, sedangkan Danu membawa papeda khas Papua. Setiap daerah memiliki makanan tradisional yang khas. Hal ini menunjukkan bahwa ... Pilihan A: Setiap daerah punya kekhasan kuliner yang memperkaya budaya Indonesia. Pilihan B: Semua makanan di Indonesia harus sama rasanya di setiap daerah. Pilihan C: Hanya satu daerah saja yang punya makanan enak di Indonesia. Tekan salah satu pilihan jawabanmu.`;
  } else if (currentPage.type === 'content-page-15') {
    textToRead = `Saatnya lanjut! Yuk, lanjut petualangan ke cerita berikutnya dan temukan keindahan alat musik tradisional Indonesia bersama sahabat nusantara! Ketuk buku peta atau tombol lanjut untuk memulai Cerita dua.`;
  } else if (currentPage.type === 'content-page-16') {
    textToRead = `Cerita 2. Panggung Budaya Kita Buat Bersama. Nilai: Kerja Sama. Bersama para sahabat nusantara: Sinta dari Jawa Tengah, Naya dari Jawa Barat, dan Danu dari Papua. Mari kita dengarkan dan mainkan alunan musik tradisional Indonesia bersama-sama!`;
  } else if (currentPage.type === 'content-page-17') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Sekolah akan mengadakan pertunjukan budaya. Sinta, Naya, dan Danu satu kelompok. Mereka harus membuat panggung kecil. Sinta mengenalkan Jawa Tengah dengan gambar Rumah Joglo dan nasi tumpeng. Naya menyiapkan gambar budaya Jawa Barat. Danu menyiapkan gambar Rumah Honai. Awalnya mereka mengira tugas ini mudah. Ternyata banyak yang harus disiapkan.`;
  } else if (currentPage.type === 'content-page-18') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Sinta mulai menggambar atap Rumah Joglo. Naya menghias papan panggung. Danu mencari informasi tentang budaya Papua. Sinta kesulitan menggambar atap Joglo. Naya belum selesai menghias. Danu bingung menyusun informasi. Bu Guru bercerita tentang Bebie di Muara Enim, Sumatera Selatan. Masyarakat menanam padi bersama agar panen cepat selesai. Setelah panen, mereka bersyukur bersama.`;
  } else if (currentPage.type === 'content-page-19') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Kemudian Naya membantu Sinta menggambar atap Joglo. Sinta membantu Naya menghias papan. Dan Danu menyiapkan bagian tulisan. Mereka membagi tugas menggambar, menghias, menulis, dan menata panggung. Semua bekerja bersama seperti Bebie. Itulah gotong royong. Pekerjaan berat jadi lebih ringan.`;
  } else if (currentPage.type === 'content-page-20') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Sudah terlihat panggung mereka tampak indah. Ada Rumah Joglo, Rumah Julang Ngapak, dan Rumah Honai. Sinta menaruh gambar nasi tumpeng. Nasi tumpeng adalah ungkapan rasa syukur masyarakat Jawa. Naya menjelaskan pakaian adat Sunda. Danu menjelaskan pakaian dan Rumah Honai dari Papua.`;
  } else if (currentPage.type === 'content-page-21') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Pertunjukan dimulai. Penonton bertepuk tangan. Sinta, Naya, dan Danu merasa bangga. Kerja sama bukan berarti semua mengerjakan hal yang sama. Kerja sama berarti membagi tugas dan saling membantu.`;
  } else if (currentPage.type === 'content-page-22') {
    textToRead = `Kuis Cerita 2. Soal satu. Manakah contoh kerja sama yang dilakukan Sinta, Naya, dan Danu dalam cerita? Pilihan A: Mengerjakan semua tugas sendiri. Pilihan B: Membagi tugas dan saling membantu menyelesaikan panggung. Pilihan C: Meninggalkan teman yang sedang kesulitan. Tekan salah satu pilihan jawabanmu.`;
  } else if (currentPage.type === 'content-page-23') {
    textToRead = `Kuis Cerita 2. Soal dua. Kelas Naya mengadakan kerja bakti di halaman sekolah. Danu menyapu daun-daun yang berserakan. Rafi kesulitan mengangkat tong sampah yang besar. Sinta melihat Rafi kesulitan. Manakah contoh kerja sama yang tepat? Pilihan A: Sinta membantu Rafi mengangkat tong sampah. Pilihan B: Sinta hanya menonton dari kejauhan. Pilihan C: Sinta menyuruh Rafi bekerja sendiri. Tekan salah satu pilihan jawabanmu.`;
  } else if (currentPage.type === 'content-page-24') {
    textToRead = `Saatnya lanjut! Yuk, lanjut ke cerita berikutnya! Ketuk gambar buku terbuka atau tombol lanjut untuk meneruskan petualangan.`;
  } else if (currentPage.type === 'content-page-25') {
    textToRead = `Cerita 3. Ayo Jaga Budaya Kita! Bersama Naya dari Jawa Barat, Rafi dari Sumatera Barat, Sinta dari Jawa Tengah, dan Danu dari Papua.`;
  } else if (currentPage.type === 'content-page-26') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Naya, Rafi, Sinta, dan Danu mengerjakan tugas tentang keberagaman budaya. Mereka melihat banyak gambar rumah adat, pakaian adat dan alat musik. Naya mengenalkan Alat musik Angklung. Rafi menunjukkan pakaian adat sumatera barat. Sinta menunjukkan alat musik bonang dari jawa tengah. Dan Danu memperlihatkan Rumah Honai. Mereka kagum karena setiap warisan budaya memiliki bentuk dan ciri berbeda.`;
  } else if (currentPage.type === 'content-page-27') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Kemudian Danu berkata, "Budaya kita banyak sekali. Bagaimana kalau suatu hari anak-anak tidak mengenalnya?" Naya terdiam. Ia sadar mengenal budaya tidak cukup saat tugas sekolah saja. Rafi dan Sinta saling berpandangan. Sinta bertanya, "Lalu, apa yang bisa kita lakukan?" Mereka mulai berpikir.`;
  } else if (currentPage.type === 'content-page-28') {
    textToRead = `Misi! ${currentPage.introText} ${currentPage.question} Pilihan A: Membuat Pojok Budaya di kelas dan mengenalkan budaya kepada teman. Pilihan B: Membiarkan saja, karena budaya tidak perlu dikenal. Pilihan C: Menunggu anak lain belajar budaya sendiri. Tekan salah satu pilihan jawabanmu.`;
  } else if (currentPage.type === 'content-page-29') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Mereka sepakat mengenalkan dan menjaga budaya. Mereka membuat Pojok Budaya Indonesia di Depan kelas. Teman-teman ikut membantu. Naya membawa gambar Rumah Julang Ngapak dan pakaian adat Sunda. Rafi membawa gambar Rumah Gadang dan Makanan khas Sumatra barat. Sinta membawa gambar Rumah Joglo dan Alat Musik dari Jawa Tengah. Danu membawa gambar Rumah Honai dan pakaian khas Papua. Mereka memajang semuanya di papan.`;
  } else if (currentPage.type === 'content-page-30') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Akhirnya semua warisan budaya dan informasinya terpasang indah di papan. Teman-teman pun berdatangan dan berkumpul di depan papan dengan antusias. Sinta mengajak, "Monggo, lihat nasi tumpeng ini!" Ia menjelaskan, "Nasi tumpeng adalah tanda syukur masyarakat Jawa." Teman-teman ikut kagum melihat beragam budaya daerah yang dipajang. Rafi berseru, "Rancak bana, bagus sekali!" Danu tersenyum, "Wa, wa, wa, selamat datang!"`;
  } else if (currentPage.type === 'content-page-31') {
    textToRead = currentPage.bodyParagraphs && currentPage.bodyParagraphs.length > 0
      ? currentPage.bodyParagraphs.join(' ')
      : `Pojok Budaya akhirnya selesai! Teman-teman dan guru-guru datang melihat Pojok Budaya dan jadi tertarik. Peduli budaya bisa dimulai dari hal sederhana. Naya, Rafi, Danu, dan Sinta merasa senang dan bangga. Budaya adalah kekayaan Indonesia yang perlu dijaga. Kita bisa mulai dengan mengenal budaya daerah. Kita juga bisa meneruskan kebiasaan baik dan memperkenalkannya.`;
  } else if (currentPage.type === 'content-page-32') {
    textToRead = `Kuis Cerita 3. Soal satu. Sikap kepedulian terhadap budaya dapat ditunjukkan dengan ... Pilihan A: Mengenal, mempelajari, dan memperkenalkan budaya. Pilihan B: Membiarkan budaya daerah tidak dikenal. Pilihan C: Menganggap budaya daerah lain tidak penting. Tekan salah satu pilihan jawabanmu.`;
  } else if (currentPage.type === 'content-page-33') {
    textToRead = `Kuis Cerita 3. Soal dua. Danu menemukan buku cerita rakyat daerah di sudut kelas. Buku itu berdebu dan jarang dibaca. Manakah contoh kepedulian terhadap budaya? Pilihan A: Danu membiarkan buku itu tetap berdebu. Pilihan B: Danu menyimpan buku itu di gudang. Pilihan C: Danu membersihkan buku itu, lalu membacakannya kepada teman. Tekan salah satu pilihan jawabanmu.`;
  } else if (currentPage.type === 'content-page-34') {
    textToRead = `Pesan Utama. Menghargai Perbedaan: Setiap daerah memiliki budaya yang unik. Bekerja Sama: Perbedaan tidak menghalangi kita mencapai tujuan bersama. Peduli Budaya: Budaya perlu dikenal, dihargai, dan dijaga. Bangga terhadap Keberagaman: Keberagaman merupakan bagian dari kekayaan Indonesia.`;
  } else if (currentPage.type === 'content-page-35') {
    textToRead = `Hal menarik yang aku temukan dari buku ini. Yuk, tuliskan semua cerita, budaya, atau hal seru yang paling kamu sukai di buku catatan bergaris ini!`;
  } else if (currentPage.type === 'content-page-36') {
    textToRead = `Refleksi Bersama. Setelah membaca ketiga cerita, coba pikirkan: Satu, Apa yang kamu pelajari tentang keberagaman budaya? Dua, Bagaimana sikapmu ketika bertemu teman yang memiliki budaya berbeda? Tiga, Apa yang dapat kamu lakukan untuk menjaga budaya Indonesia? Kamu bisa menuliskan jawabanmu langsung pada garis titik-titik yang tersedia.`;
  } else if (currentPage.type === 'content-page-37') {
    textToRead = `Glosarium. Keberagaman: Keadaan yang menunjukkan adanya berbagai perbedaan. Budaya: Cara hidup dan hasil karya yang berkembang dalam masyarakat. Toleransi: Sikap menghargai perbedaan. Kerja sama: Kegiatan yang dilakukan bersama untuk mencapai tujuan. Kepedulian: Sikap memperhatikan dan menjaga sesuatu yang dianggap penting. Rumah adat: Rumah tradisional yang menjadi ciri khas suatu daerah.`;
  } else if (currentPage.type === 'content-page-38') {
    textToRead = `Profil Penulis. ${currentPage.authorName}, ${currentPage.authorRole}. ${currentPage.authorBio}`;
  } else if (currentPage.type === 'content-page-39') {
    textToRead = `Terima kasih sudah membaca! Kamu luar biasa! Sampai jumpa di cerita berikutnya!`;
  }

  isAudioSpeaking = true;
  audioBtn.classList.add('is-playing');

  audioService.speak(textToRead, () => {
    isAudioSpeaking = false;
    audioBtn.classList.remove('is-playing');
  });
}

function showTemporaryNotice(message) {
  const existing = document.querySelector('.floating-notice-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'floating-notice-toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    top: 24px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(22, 39, 61, 0.92);
    color: #ffffff;
    font-family: var(--font-title);
    font-size: 0.95rem;
    font-weight: 700;
    padding: 10px 22px;
    border-radius: 999px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
    z-index: 9999;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.25s ease, transform 0.25s ease;
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(4px)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(-4px)';
    setTimeout(() => toast.remove(), 260);
  }, 2200);
}

/**
 * Floating cursor-reactive wave ("naik-turun" mengikuti kursor)
 * for the bottom navigation buttons.
 */
function initFloatingCursorButtons() {
  const stage = document.getElementById('page-stage');
  const buttons = Array.from(document.querySelectorAll('.floating-nav-btn'));
  if (!stage || buttons.length === 0) return null;

  let isRunning = true;
  let rafId = null;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const pointer = {
    active: false,
    x: 0,
    y: 0
  };

  const states = buttons.map((el, index) => ({
    el,
    index,
    tx: 0,
    ty: 0,
    scale: 1,
    rot: 0,
    shadowY: 6,
    shadowBlur: 10,
    clickBounce: 0
  }));

  const onPointerMove = (e) => {
    pointer.active = true;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  };

  const onPointerLeave = () => {
    pointer.active = false;
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerleave', onPointerLeave);
  document.addEventListener('mouseleave', onPointerLeave);

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      audioService.playClickSound();
      states[idx].clickBounce = -10;
    });
  });

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  const tick = (now) => {
    if (!isRunning) return;

    const t = now * 0.001;
    const stageRect = stage.getBoundingClientRect();
    const scaleRatio = stageRect.width / 800;
    const radius = Math.max(150, stageRect.width * 0.44);
    const maxLift = 24 * scaleRatio;
    const idleAmp = reducedMotion ? 0 : 4.5 * scaleRatio;

    for (const state of states) {
      const rect = state.el.getBoundingClientRect();
      const baseCx = rect.left + rect.width * 0.5 - state.tx;
      const baseCy = rect.top + rect.height * 0.5 - state.ty;

      const idleWave = Math.sin(t * 2.4 + state.index * 0.95) * idleAmp;

      let targetTx = 0;
      let targetTy = idleWave;
      let targetScale = 1;
      let targetRot = 0;
      let targetShadowY = 6;
      let targetShadowBlur = 10;

      if (pointer.active && !reducedMotion) {
        const dx = pointer.x - baseCx;
        const dy = pointer.y - baseCy;
        const dist = Math.hypot(dx, dy);

        if (dist < radius) {
          const proximity = Math.pow(1 - dist / radius, 1.5);
          const cursorLift = -proximity * maxLift;
          const followX = clamp(dx * 0.14 * proximity, -14 * scaleRatio, 14 * scaleRatio);
          const followY = clamp(dy * 0.11 * proximity, -12 * scaleRatio, 10 * scaleRatio);

          targetTx = followX;
          targetTy = idleWave * (1 - proximity * 0.35) + cursorLift + followY;
          targetScale = 1 + proximity * 0.16;
          targetRot = clamp(dx * 0.045 * proximity, -6, 6);
          targetShadowY = 6 + proximity * 14;
          targetShadowBlur = 10 + proximity * 12;
        }
      }

      state.clickBounce *= 0.82;
      if (Math.abs(state.clickBounce) < 0.05) state.clickBounce = 0;
      targetTy += state.clickBounce * scaleRatio;

      const ease = 0.16;
      state.tx += (targetTx - state.tx) * ease;
      state.ty += (targetTy - state.ty) * ease;
      state.scale += (targetScale - state.scale) * ease;
      state.rot += (targetRot - state.rot) * ease;
      state.shadowY += (targetShadowY - state.shadowY) * ease;
      state.shadowBlur += (targetShadowBlur - state.shadowBlur) * ease;

      state.el.style.setProperty('--tx', `${state.tx.toFixed(2)}px`);
      state.el.style.setProperty('--ty', `${state.ty.toFixed(2)}px`);
      state.el.style.setProperty('--scale', state.scale.toFixed(4));
      state.el.style.setProperty('--rot', `${state.rot.toFixed(2)}deg`);
      state.el.style.setProperty('--shadow-y', `${state.shadowY.toFixed(1)}px`);
      state.el.style.setProperty('--shadow-blur', `${state.shadowBlur.toFixed(1)}px`);
    }

    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);

  return () => {
    isRunning = false;
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerleave', onPointerLeave);
    document.removeEventListener('mouseleave', onPointerLeave);
  };
}

/**
 * Membuka Pop-up Modal Misi Interaktif
 * @param {string} missionId - ID misi (misal: 'misi-01')
 */
function openMissionModal(missionId = 'misi-01') {
  const missionData = getMissionById(missionId);
  if (!missionData) return;

  const modalRoot = document.getElementById('mission-modal-root');
  if (!modalRoot) return;

  // Selalu tampilkan misi dalam keadaan segar agar bisa dikerjakan lagi saat dibaca berulang-ulang
  modalRoot.innerHTML = renderMissionModalHTML(missionData, null);

  const backdrop = document.getElementById('mission-modal');
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => {
    backdrop?.classList.add('is-open');
  });

  // Pre-decode gambar feedback jawaban agar saat muncul tidak ada lag / freeze
  const preloadImg = (src) => {
    if (!src) return;
    const img = new Image();
    img.src = src;
    if (img.decode) {
      img.decode().catch(() => {});
    }
  };
  preloadImg(missionData.assets?.feedbackRight?.popupFull || '/mission/misi-01/feedback/right/pop-up-jawaban-benar.png');
  preloadImg(missionData.assets?.feedbackWrong?.popupFull || '/mission/misi-01/feedback/wrong/pop-up-jawaban-salah.png');

  const returnStoryBtn = document.getElementById('btn-return-story');

  const closeModal = () => {
    document.body.classList.remove('modal-open');
    backdrop?.classList.remove('is-open');
    setTimeout(() => {
      modalRoot.innerHTML = '';
    }, 280);
  };

  returnStoryBtn?.addEventListener('click', closeModal);

  // Klik di luar container untuk menutup modal
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  // Tutup dengan tombol ESC
  const handleKeydown = (e) => {
    if (e.key === 'Escape') {
      closeModal();
      window.removeEventListener('keydown', handleKeydown);
    }
  };
  window.addEventListener('keydown', handleKeydown);

  // Handle pilihan interaktif A, B, C di dalam modal
  const optionBtns = backdrop.querySelectorAll('.mission-option-btn');
  optionBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.dataset.key;
      const isCorrect = quizService.submitAnswer(missionId, key, missionData.correctAnswer);

      // Reset semua status visual opsi
      optionBtns.forEach((b) => {
        b.classList.remove('is-correct', 'is-wrong');
        const bBadge = b.querySelector('.mission-option-badge');
        if (bBadge) bBadge.textContent = b.dataset.key;
      });

      // Tandai tombol yang dipilih
      btn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
      const badge = btn.querySelector('.mission-option-badge');
      if (badge) {
        badge.textContent = isCorrect ? '✓' : '✗';
      }

      if (isCorrect) {
        showTemporaryNotice(missionData.feedback?.correct || '🎉 Luar biasa! Solusi terbaik!');

        // Tampilkan pop-up Jawaban Benar (Misi Berhasil) setelah selebrasi
        setTimeout(() => {
          const feedbackLayer = backdrop.querySelector('#mission-feedback-layer');
          if (feedbackLayer) {
            feedbackLayer.innerHTML = renderFeedbackRightHTML(missionData);
            feedbackLayer.classList.add('is-active');

            // Handle klik tombol "Lanjut Cerita"
            const continueBtn = feedbackLayer.querySelector('#btn-feedback-continue');
            continueBtn?.addEventListener('click', (ev) => {
              ev.stopPropagation();
              closeModal();
              const targetPage = missionData.nextPage || (missionData.triggerPage ? missionData.triggerPage + 1 : currentPageIndex + 2);
              const missionNum = missionData.missionNumber || '';
              if (targetPage <= pagesData.length) {
                showTemporaryNotice(`🎉 Hebat! Kamu telah menyelesaikan Misi ${missionNum}!`);
                goToPage(targetPage, 'forward');
              } else {
                showTemporaryNotice(`🎉 Hebat! Kamu telah menyelesaikan Misi ${missionNum}! Halaman berikutnya segera hadir!`);
              }
            });
          }
        }, 650);
      } else {
        showTemporaryNotice(missionData.feedback?.wrong || 'Coba pikirkan lagi ya!');

        // Tampilkan pop-up Jawaban Salah (Belum Tepat, Yuk Coba Lagi!)
        setTimeout(() => {
          const feedbackLayer = backdrop.querySelector('#mission-feedback-layer');
          if (feedbackLayer) {
            feedbackLayer.innerHTML = renderFeedbackWrongHTML(missionData);
            feedbackLayer.classList.add('is-active');

            // Handle klik tombol "Coba Lagi"
            const retryBtn = feedbackLayer.querySelector('#btn-feedback-retry');
            retryBtn?.addEventListener('click', (ev) => {
              ev.stopPropagation();
              feedbackLayer.classList.remove('is-active');
              feedbackLayer.innerHTML = '';
              // Reset status tombol opsi agar siswa dapat mencoba lagi
              optionBtns.forEach((b) => {
                b.classList.remove('is-correct', 'is-wrong');
                const bBadge = b.querySelector('.mission-option-badge');
                if (bBadge) bBadge.textContent = b.dataset.key;
              });
            });
          }
        }, 650);
      }
    });
  });
}
