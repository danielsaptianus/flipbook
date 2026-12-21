import { audioService } from './services/audioService.js';

// Jika pengguna mengakses langsung dengan hash halaman buku (mis. #page-13),
// arahkan otomatis ke flipbook.html agar tautan lama tetap bekerja.
function redirectIfBookHash() {
  const hash = window.location.hash || '';
  if (/^#page-\d+$/i.test(hash) || /^#(pilih-cerita|pilih-game|game-\d+)$/i.test(hash)) {
    window.location.replace(`./flipbook.html${hash}`);
  }
}

redirectIfBookHash();
window.addEventListener('hashchange', redirectIfBookHash);

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // Tombol dengar suara unik masing-masing Sahabat Nusantara (Naya, Rafi, Sinta, Danu)
  const voiceButtons = Array.from(document.querySelectorAll('.friend-voice-btn'));
  let activeVoiceBtn = null;

  const resetVoiceBtnLabel = (btn) => {
    if (!btn) return;
    const labelSpan = btn.querySelector('span:last-child');
    if (labelSpan && btn.dataset.originalLabel) {
      labelSpan.textContent = btn.dataset.originalLabel;
    }
    btn.classList.remove('is-speaking');
  };

  voiceButtons.forEach((btn) => {
    const labelSpan = btn.querySelector('span:last-child');
    if (labelSpan) {
      btn.dataset.originalLabel = labelSpan.textContent;
    }

    btn.addEventListener('click', () => {
      const charKey = btn.dataset.voiceChar;
      const text = btn.dataset.voiceText;
      if (!charKey || !text) return;

      audioService.playClickSound();

      if (activeVoiceBtn === btn) {
        audioService.stop();
        resetVoiceBtnLabel(btn);
        activeVoiceBtn = null;
        return;
      }

      if (activeVoiceBtn) {
        resetVoiceBtnLabel(activeVoiceBtn);
      }

      activeVoiceBtn = btn;
      btn.classList.add('is-speaking');
      if (labelSpan) {
        labelSpan.textContent = 'Sedang berbicara...';
      }

      audioService.speakCharacter(charKey, text, () => {
        resetVoiceBtnLabel(btn);
        if (activeVoiceBtn === btn) {
          activeVoiceBtn = null;
        }
      });
    });
  });

  // Smooth scroll reveal animation
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
