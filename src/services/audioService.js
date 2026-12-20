// Audio Service: Narasi Suara Multi-Karakter (TTS Bahasa Indonesia) & Sound Effects Web Audio API

const CHARACTER_VOICE_PROFILES = {
  narrator: {
    label: 'Narator',
    gender: 'female',
    rate: 0.94,
    pitch: 1.02,
    pitchFallback: 1.02
  },
  guru: {
    label: 'Bu Guru',
    gender: 'female',
    rate: 0.90,
    pitch: 0.93,
    pitchFallback: 0.93
  },
  naya: {
    label: 'Naya',
    gender: 'female',
    rate: 1.04,
    pitch: 1.34,
    pitchFallback: 1.34
  },
  sinta: {
    label: 'Sinta',
    gender: 'female',
    rate: 0.92,
    pitch: 1.16,
    pitchFallback: 1.16
  },
  rafi: {
    label: 'Rafi',
    gender: 'male',
    rate: 1.03,
    pitch: 1.08,
    pitchFallback: 0.84
  },
  danu: {
    label: 'Danu',
    gender: 'male',
    rate: 0.90,
    pitch: 0.90,
    pitchFallback: 0.74
  }
};

function normalizeCharacterKey(raw) {
  if (!raw) return 'narrator';
  const k = String(raw).trim().toLowerCase();
  if (k.includes('naya')) return 'naya';
  if (k.includes('rafi')) return 'rafi';
  if (k.includes('sinta')) return 'sinta';
  if (k.includes('danu')) return 'danu';
  if (k.includes('guru')) return 'guru';
  return CHARACTER_VOICE_PROFILES[k] ? k : 'narrator';
}

function detectSpeakerFromContext(contextText, lastSpeaker) {
  const snippet = (contextText || '').slice(-140);
  const regex = /\b(Bu\s+Guru|Ibu\s+Guru|Guru|Naya|Rafi|Sinta|Danu)\b/gi;
  let match;
  let lastFound = null;
  while ((match = regex.exec(snippet)) !== null) {
    lastFound = normalizeCharacterKey(match[1]);
  }
  if (lastFound) return lastFound;

  if (/\b(Ia|Dia)\b/i.test(snippet) && lastSpeaker && lastSpeaker !== 'narrator') {
    return lastSpeaker;
  }

  return lastSpeaker || 'narrator';
}

/**
 * Memecah teks cerita menjadi segmen Narator dan Dialog tokoh (Naya, Rafi, Sinta, Danu, Bu Guru)
 * sehingga setiap ucapan dalam tanda kutip dibacakan dengan suara karakter masing-masing.
 */
function parseDialogueSegments(text) {
  const normalized = String(text || '').replace(/[“”]/g, '"').trim();
  if (!normalized) return [];

  if (!normalized.includes('"')) {
    return [{ character: 'narrator', text: normalized }];
  }

  const segments = [];
  const quoteRegex = /"([^"]+)"/g;
  let lastIndex = 0;
  let lastSpeaker = 'narrator';
  let match;

  while ((match = quoteRegex.exec(normalized)) !== null) {
    const beforeQuote = normalized.slice(lastIndex, match.index);
    const beforeTrimmed = beforeQuote.trim();
    if (beforeTrimmed) {
      segments.push({ character: 'narrator', text: beforeTrimmed });
    }

    let speaker = detectSpeakerFromContext(beforeQuote, lastSpeaker);

    const afterStart = match.index + match[0].length;
    const afterPeek = normalized.slice(afterStart, afterStart + 45);
    if (speaker === 'narrator' || !beforeTrimmed) {
      const afterMatch = afterPeek.match(/^[\s,]*(?:kata|ujar|seru|tanya|jawab|ucap)\s+(Bu\s+Guru|Guru|Naya|Rafi|Sinta|Danu)\b/i);
      if (afterMatch) {
        speaker = normalizeCharacterKey(afterMatch[1]);
      }
    }

    const spokenText = match[1].trim();
    if (spokenText) {
      segments.push({ character: speaker, text: spokenText });
      if (speaker !== 'narrator') {
        lastSpeaker = speaker;
      }
    }

    lastIndex = afterStart;
  }

  const trailing = normalized.slice(lastIndex).trim();
  if (trailing) {
    segments.push({ character: 'narrator', text: trailing });
  }

  return segments.length > 0 ? segments : [{ character: 'narrator', text: normalized }];
}

class AudioService {
  constructor() {
    this.synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
    this.currentUtterance = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.sfxMuted = false;
    this.audioCtx = null;
    this.onStateChangeCallbacks = [];
    this.idVoices = [];
    this.selectedVoice = null;
    this.femaleVoice = null;
    this.maleVoice = null;
    this.speechSessionId = 0;
    this.pendingStartTimer = null;

    this.initVoices();
  }

  refreshVoices() {
    if (!this.synth) return;
    const voices = this.synth.getVoices() || [];
    const idVoices = voices.filter(
      (v) => (v.lang && v.lang.toLowerCase().startsWith('id')) || /indonesia/i.test(v.name || '')
    );

    this.idVoices = idVoices;
    if (idVoices.length === 0) {
      this.femaleVoice = null;
      this.maleVoice = null;
      this.selectedVoice = null;
      return;
    }

    const malePattern = /\b(ardi|andika|budi|dika|male|pria|laki)\b/i;
    const femalePattern = /\b(gadis|damayanti|siti|ayu|female|wanita|perempuan)\b/i;

    this.femaleVoice =
      idVoices.find((v) => femalePattern.test(v.name || '')) ||
      idVoices.find((v) => /google/i.test(v.name || '') && !malePattern.test(v.name || '')) ||
      idVoices.find((v) => !malePattern.test(v.name || '')) ||
      idVoices[0];

    this.maleVoice = idVoices.find((v) => malePattern.test(v.name || '')) || null;
    this.selectedVoice = this.femaleVoice || idVoices[0];
  }

  initVoices() {
    if (!this.synth) return;
    this.refreshVoices();
    if (typeof this.synth.addEventListener === 'function') {
      this.synth.addEventListener('voiceschanged', () => this.refreshVoices());
    } else if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = () => this.refreshVoices();
    }
  }

  resolveVoiceConfig(characterKey, { forceDefaultVoice = false } = {}) {
    const key = normalizeCharacterKey(characterKey);
    const profile = CHARACTER_VOICE_PROFILES[key] || CHARACTER_VOICE_PROFILES.narrator;

    if (forceDefaultVoice || this.idVoices.length === 0) {
      return {
        voice: null,
        rate: profile.rate,
        pitch: profile.pitchFallback ?? profile.pitch
      };
    }

    if (profile.gender === 'male' && this.maleVoice) {
      return {
        voice: this.maleVoice,
        rate: profile.rate,
        pitch: profile.pitch
      };
    }

    return {
      voice: this.femaleVoice || this.selectedVoice,
      rate: profile.rate,
      pitch: profile.pitchFallback ?? profile.pitch
    };
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  // --- TTS NARRATION (MULTI-KARAKTER) ---
  speakCharacter(character, text, onEnd) {
    this.speak(text, onEnd, { character, parseDialogues: false });
  }

  speak(text, onEnd, options = {}) {
    if (this.isMuted || !this.synth || typeof SpeechSynthesisUtterance === 'undefined') {
      if (onEnd) onEnd();
      return;
    }

    const hadActiveSpeech = Boolean(this.isPlaying || this.synth.speaking || this.synth.pending);
    this.stop();

    if (!text || String(text).trim() === '') {
      if (onEnd) onEnd();
      return;
    }

    if (this.idVoices.length === 0) {
      this.refreshVoices();
    }

    const forcedCharacter = options?.character ? normalizeCharacterKey(options.character) : null;
    const shouldParse = options?.parseDialogues !== false && !forcedCharacter;

    const segments = shouldParse
      ? parseDialogueSegments(text)
      : [{ character: forcedCharacter || 'narrator', text: String(text).trim() }];

    if (segments.length === 0) {
      if (onEnd) onEnd();
      return;
    }

    const sessionId = ++this.speechSessionId;
    this.isPlaying = true;
    this.notifyState();

    const speakNext = (index, retryWithDefault = false) => {
      if (sessionId !== this.speechSessionId) return;

      if (index >= segments.length) {
        this.isPlaying = false;
        this.currentUtterance = null;
        if (typeof window !== 'undefined') window.__ceritaraUtterance = null;
        this.notifyState();
        if (onEnd) onEnd();
        return;
      }

      const seg = segments[index];
      const utterance = new SpeechSynthesisUtterance(seg.text);
      const voiceCfg = this.resolveVoiceConfig(seg.character, { forceDefaultVoice: retryWithDefault });

      utterance.lang = 'id-ID';
      utterance.rate = voiceCfg.rate;
      utterance.pitch = voiceCfg.pitch;
      utterance.volume = 1;
      if (voiceCfg.voice) {
        utterance.voice = voiceCfg.voice;
      }

      utterance.onstart = () => {
        if (sessionId !== this.speechSessionId) return;
        this.isPlaying = true;
        this.notifyState();
      };

      utterance.onend = () => {
        if (sessionId !== this.speechSessionId) return;
        speakNext(index + 1, false);
      };

      utterance.onerror = (err) => {
        if (sessionId !== this.speechSessionId) return;
        // Jika gagal saat memakai voice spesifik (misal remote voice offline), coba sekali lagi pakai default OS
        if (!retryWithDefault && voiceCfg.voice && err?.error !== 'canceled' && err?.error !== 'interrupted') {
          speakNext(index, true);
          return;
        }
        this.isPlaying = false;
        this.currentUtterance = null;
        if (typeof window !== 'undefined') window.__ceritaraUtterance = null;
        this.notifyState();
        if (onEnd) onEnd();
      };

      this.currentUtterance = utterance;
      // Simpan referensi global sementara agar tidak terkena garbage collection di Chrome
      if (typeof window !== 'undefined') {
        window.__ceritaraUtterance = utterance;
      }

      try {
        if (this.synth.paused) {
          this.synth.resume();
        }
        this.synth.speak(utterance);
      } catch (e) {
        console.warn('TTS speak error', e);
        this.isPlaying = false;
        this.currentUtterance = null;
        this.notifyState();
        if (onEnd) onEnd();
      }
    };

    // Jika baru saja membatalkan ucapan sebelumnya, beri jeda 60ms agar Chromium tidak membatalkan ucapan baru
    if (hadActiveSpeech) {
      this.pendingStartTimer = setTimeout(() => {
        this.pendingStartTimer = null;
        speakNext(0, false);
      }, 60);
    } else {
      speakNext(0, false);
    }
  }

  pause() {
    if (this.synth && this.isPlaying) {
      this.synth.pause();
      this.isPlaying = false;
      this.notifyState();
    }
  }

  resume() {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
      this.isPlaying = true;
      this.notifyState();
    }
  }

  stop() {
    this.speechSessionId += 1;
    if (this.pendingStartTimer) {
      clearTimeout(this.pendingStartTimer);
      this.pendingStartTimer = null;
    }
    if (this.synth) {
      if (this.synth.speaking || this.synth.pending || this.isPlaying) {
        this.synth.cancel();
      }
      this.isPlaying = false;
      this.currentUtterance = null;
      if (typeof window !== 'undefined') window.__ceritaraUtterance = null;
      this.notifyState();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stop();
    }
    this.notifyState();
    return this.isMuted;
  }

  toggleSfx() {
    this.sfxMuted = !this.sfxMuted;
    return this.sfxMuted;
  }

  onStateChange(cb) {
    this.onStateChangeCallbacks.push(cb);
  }

  notifyState() {
    this.onStateChangeCallbacks.forEach((cb) =>
      cb({
        isPlaying: this.isPlaying,
        isMuted: this.isMuted,
        sfxMuted: this.sfxMuted
      })
    );
  }

  // --- SYNTHESIZED SOUND EFFECTS ---
  playPageTurnSound() {
    if (this.sfxMuted) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const bufferSize = ctx.sampleRate * 0.18;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(3200, ctx.currentTime + 0.08);
      filter.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.18);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start();
      whiteNoise.stop(ctx.currentTime + 0.18);
    } catch (e) {
      console.warn('Audio FX error', e);
    }
  }

  playCorrectSound() {
    if (this.sfxMuted) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.08);

        gain.gain.setValueAtTime(0, ctx.currentTime + index * 0.08);
        gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + index * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.08 + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + index * 0.08);
        osc.stop(ctx.currentTime + index * 0.08 + 0.35);
      });
    } catch (e) {
      console.warn('Audio FX error', e);
    }
  }

  playWrongSound() {
    if (this.sfxMuted) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const steps = [
        { startFreq: 392.0, endFreq: 349.23, offset: 0.0, duration: 0.22, gain: 0.24 },
        { startFreq: 293.66, endFreq: 220.0, offset: 0.16, duration: 0.38, gain: 0.28 }
      ];

      steps.forEach(({ startFreq, endFreq, offset, duration, gain }) => {
        const t0 = now + offset;
        ['triangle', 'sine'].forEach((type, layerIdx) => {
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(startFreq, t0);
          osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);

          const layerPeak = layerIdx === 0 ? gain : gain * 0.55;
          gainNode.gain.setValueAtTime(0.001, t0);
          gainNode.gain.linearRampToValueAtTime(layerPeak, t0 + 0.02);
          gainNode.gain.exponentialRampToValueAtTime(0.001, t0 + duration);

          osc.connect(gainNode);
          gainNode.connect(ctx.destination);

          osc.start(t0);
          osc.stop(t0 + duration + 0.02);
        });
      });
    } catch (e) {
      console.warn('Audio FX error', e);
    }
  }

  playClickSound() {
    if (this.sfxMuted) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch (e) {
      console.warn('Audio FX error', e);
    }
  }
}

export const audioService = new AudioService();
