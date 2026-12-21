/**
 * Konfigurasi alur baca & permainan per kelompok siswa.
 * Setiap kelompok membaca:
 *   Pembuka (Hal 1–6) -> Cerita & Kuis kelompoknya -> Games kelompoknya -> Penutup (Hal 34–39: Pesan Utama s.d. Terima Kasih)
 */

const INTRO_PAGES = [1, 2, 3, 4, 5, 6];
const PILIH_CERITA_STEP = { type: 'game', id: 'pilih-cerita' };
const CLOSING_PAGES = [34, 35, 36, 37, 38, 39];

function pageSteps(nums) {
  return nums.map((id) => ({ type: 'page', id }));
}

export const GROUP_STORAGE_KEY = 'ceritara_active_group';

export const GROUPS_CONFIG = {
  '1': {
    id: '1',
    name: 'Kelompok 1',
    shortLabel: 'Kelompok 1',
    storyTitle: 'Cerita 1: Semua Budaya Boleh Tampil',
    valueLabel: 'Nilai Toleransi',
    gameLabel: 'Games 1: Pertunjukan Tiga Stan',
    accentColor: '#10b981',
    quizPage: 13,
    gameId: 'game-1',
    storyStartPage: 7,
    steps: [
      ...pageSteps(INTRO_PAGES),
      PILIH_CERITA_STEP,
      ...pageSteps([7, 8, 9, 10, 11, 12, 13, 14]),
      { type: 'game', id: 'game-1' },
      ...pageSteps(CLOSING_PAGES)
    ]
  },
  '2': {
    id: '2',
    name: 'Kelompok 2',
    shortLabel: 'Kelompok 2',
    storyTitle: 'Cerita 2: Panggung Budaya Kita Buat Bersama',
    valueLabel: 'Nilai Kerja Sama',
    gameLabel: 'Games 2: Panggung Gotong Royong',
    accentColor: '#f59e0b',
    quizPage: 22,
    gameId: 'game-2',
    storyStartPage: 16,
    steps: [
      ...pageSteps(INTRO_PAGES),
      PILIH_CERITA_STEP,
      ...pageSteps([16, 17, 18, 19, 20, 21, 22, 23]),
      { type: 'game', id: 'game-2' },
      ...pageSteps(CLOSING_PAGES)
    ]
  },
  '3': {
    id: '3',
    name: 'Kelompok 3',
    shortLabel: 'Kelompok 3',
    storyTitle: 'Cerita 3: Ayo Jaga Budaya Kita',
    valueLabel: 'Nilai Kepedulian',
    gameLabel: 'Games 3: Selamatkan Pojok Budaya',
    accentColor: '#3b82f6',
    quizPage: 32,
    gameId: 'game-3',
    storyStartPage: 25,
    steps: [
      ...pageSteps(INTRO_PAGES),
      PILIH_CERITA_STEP,
      ...pageSteps([25, 26, 27, 28, 29, 30, 31, 32, 33]),
      { type: 'game', id: 'game-3' },
      ...pageSteps(CLOSING_PAGES)
    ]
  },
  all: {
    id: 'all',
    name: 'Mode Lengkap (Semua Cerita)',
    shortLabel: 'Semua Cerita',
    storyTitle: 'Cerita 1, 2 & 3 + Games 1, 2 & 3',
    valueLabel: 'Mode Guru / Penuh',
    gameLabel: 'Semua Games Interaktif',
    accentColor: '#6366f1',
    quizPage: 13,
    gameId: 'game-1',
    storyStartPage: 7,
    steps: [
      ...pageSteps(INTRO_PAGES),
      PILIH_CERITA_STEP,
      ...pageSteps(Array.from({ length: 27 }, (_, i) => i + 7)),
      { type: 'game', id: 'game-1' },
      { type: 'game', id: 'game-2' },
      { type: 'game', id: 'game-3' },
      ...pageSteps(CLOSING_PAGES)
    ]
  }
};

export function normalizeGroupId(raw) {
  if (!raw) return null;
  const val = String(raw).trim().toLowerCase();
  if (val === '1' || val === 'kelompok-1' || val === 'k1') return '1';
  if (val === '2' || val === 'kelompok-2' || val === 'k2') return '2';
  if (val === '3' || val === 'kelompok-3' || val === 'k3') return '3';
  if (val === 'all' || val === 'semua' || val === 'guru') return 'all';
  return null;
}

export function getGroupConfig(groupId) {
  return GROUPS_CONFIG[normalizeGroupId(groupId) || 'all'];
}

export function isStepAllowedInGroup(groupId, stepType, stepId) {
  const cfg = getGroupConfig(groupId);
  return cfg.steps.some((s) => s.type === stepType && s.id === stepId);
}

export function findStepIndexInGroup(groupId, stepType, stepId) {
  const cfg = getGroupConfig(groupId);
  return cfg.steps.findIndex((s) => s.type === stepType && s.id === stepId);
}

export function getNextStepInGroup(groupId, stepType, stepId) {
  const cfg = getGroupConfig(groupId);
  const idx = findStepIndexInGroup(groupId, stepType, stepId);
  if (idx === -1 || idx + 1 >= cfg.steps.length) return null;
  return cfg.steps[idx + 1];
}

export function getPrevStepInGroup(groupId, stepType, stepId) {
  const cfg = getGroupConfig(groupId);
  const idx = findStepIndexInGroup(groupId, stepType, stepId);
  if (idx <= 0) return null;
  return cfg.steps[idx - 1];
}
