// Self-contained Web Audio API engine (zero external audio files)

const MIDI_FREQ = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

const HAPPY_BIRTHDAY_MELODY: Array<{ midi: number; beats: number; pauseAfter?: number }> = [
  { midi: 60, beats: 0.5 },
  { midi: 60, beats: 0.5 },
  { midi: 62, beats: 1.0 },
  { midi: 60, beats: 1.0 },
  { midi: 65, beats: 1.0 },
  { midi: 64, beats: 2.0, pauseAfter: 1.2 },
  { midi: 60, beats: 0.5 },
  { midi: 60, beats: 0.5 },
  { midi: 62, beats: 1.0 },
  { midi: 60, beats: 1.0 },
  { midi: 67, beats: 1.0 },
  { midi: 65, beats: 2.0, pauseAfter: 1.2 },
  { midi: 60, beats: 0.5 },
  { midi: 60, beats: 0.5 },
  { midi: 72, beats: 1.0 },
  { midi: 69, beats: 1.0 },
  { midi: 65, beats: 1.0 },
  { midi: 64, beats: 1.0 },
  { midi: 62, beats: 2.0, pauseAfter: 1.2 },
  { midi: 70, beats: 0.5 },
  { midi: 70, beats: 0.5 },
  { midi: 69, beats: 1.0 },
  { midi: 65, beats: 1.0 },
  { midi: 67, beats: 1.0 },
  { midi: 65, beats: 3.0, pauseAfter: 2.0 },
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private songGain: GainNode | null = null;

  private musicEnabled = true;
  private sfxEnabled = true;
  private bgmStarted = false;
  private bgmLoopTimer: number | null = null;
  private bgmStepIndex = 0;
  private specialSongPlaying = false;
  private specialSongTimers: number[] = [];

  private readonly BGM_TARGET_VOL = 0.24;
  private readonly BGM_DUCKED_VOL = 0.08;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.9;
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = this.musicEnabled ? this.BGM_TARGET_VOL : 0;
      this.bgmGain.connect(this.masterGain);

      this.songGain = this.ctx.createGain();
      this.songGain.gain.value = this.musicEnabled ? 0.42 : 0;
      this.songGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxEnabled ? 0.5 : 0;
      this.sfxGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlockAndStartBgm(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.scheduleNextBgmNote();
    }
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    const ctx = this.ensureContext();
    if (!ctx || !this.bgmGain || !this.songGain) return;
    const now = ctx.currentTime;
    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setTargetAtTime(
      enabled && !this.specialSongPlaying ? this.BGM_TARGET_VOL : 0,
      now,
      0.15
    );
    this.songGain.gain.cancelScheduledValues(now);
    this.songGain.gain.setTargetAtTime(enabled ? 0.42 : 0, now, 0.12);
    if (enabled && !this.bgmStarted) {
      this.bgmStarted = true;
      this.scheduleNextBgmNote();
    }
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    this.sfxGain.gain.cancelScheduledValues(now);
    this.sfxGain.gain.setTargetAtTime(enabled ? 0.5 : 0, now, 0.08);
  }

  private playMusicBoxNote(
    freq: number,
    durationSec: number,
    targetGain: GainNode,
    volume = 0.25,
    bright = false,
    startTimeOffset = 0
  ): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const start = ctx.currentTime + startTimeOffset;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, start);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, start);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = bright ? 0.24 : 0.12;

    noteGain.gain.setValueAtTime(0.0001, start);
    noteGain.gain.linearRampToValueAtTime(volume, start + 0.018);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, start + Math.max(0.45, durationSec * 1.45));

    osc1.connect(noteGain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(noteGain);
    noteGain.connect(targetGain);

    osc1.start(start);
    osc2.start(start);
    const stopAt = start + Math.max(0.55, durationSec * 1.6);
    osc1.stop(stopAt);
    osc2.stop(stopAt);

    if (bright) {
      const bell = ctx.createOscillator();
      const bellGain = ctx.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(freq * 3, start);
      bellGain.gain.setValueAtTime(0.0001, start);
      bellGain.gain.linearRampToValueAtTime(volume * 0.14, start + 0.01);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      bell.connect(bellGain);
      bellGain.connect(targetGain);
      bell.start(start);
      bell.stop(start + 0.6);
    }
  }

  private scheduleNextBgmNote(): void {
    if (!this.bgmStarted) return;
    const ctx = this.ctx;
    if (!ctx || !this.bgmGain) return;

    const note = HAPPY_BIRTHDAY_MELODY[this.bgmStepIndex];
    const beatSec = 0.56;
    const noteDur = note.beats * beatSec;
    const waitMs = (noteDur + (note.pauseAfter ? note.pauseAfter * 0.42 : 0.04)) * 1000;

    if (this.musicEnabled && !this.specialSongPlaying && ctx.state === 'running') {
      this.playMusicBoxNote(MIDI_FREQ(note.midi + 12), noteDur, this.bgmGain, 0.22, false);
    }

    this.bgmStepIndex = (this.bgmStepIndex + 1) % HAPPY_BIRTHDAY_MELODY.length;
    this.bgmLoopTimer = window.setTimeout(() => this.scheduleNextBgmNote(), waitMs);
  }

  public playSpecialBirthdaySong(onFinish?: () => void): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.bgmGain || !this.songGain) {
      onFinish?.();
      return;
    }

    this.specialSongTimers.forEach((id) => window.clearTimeout(id));
    this.specialSongTimers = [];

    this.specialSongPlaying = true;
    const now = ctx.currentTime;
    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setTargetAtTime(0.0001, now, 0.25);

    this.songGain.gain.cancelScheduledValues(now);
    this.songGain.gain.setTargetAtTime(this.musicEnabled ? 0.48 : 0, now, 0.15);

    const phrases: Array<{ start: number; notes: Array<[number, number, number]> }> = [
      {
        start: 0.05,
        notes: [
          [72, 0.0, 0.24],
          [72, 0.24, 0.24],
          [74, 0.48, 0.45],
          [72, 0.94, 0.45],
          [77, 1.4, 0.48],
          [76, 1.9, 1.05],
        ],
      },
      {
        start: 3.1,
        notes: [
          [72, 0.0, 0.24],
          [72, 0.24, 0.24],
          [74, 0.48, 0.45],
          [72, 0.94, 0.45],
          [79, 1.4, 0.48],
          [77, 1.9, 1.05],
        ],
      },
      {
        start: 6.2,
        notes: [
          [72, 0.0, 0.24],
          [72, 0.24, 0.24],
          [84, 0.48, 0.48],
          [81, 0.98, 0.48],
          [77, 1.48, 0.48],
          [76, 1.98, 0.48],
          [74, 2.48, 0.95],
        ],
      },
      {
        start: 9.7,
        notes: [
          [82, 0.0, 0.24],
          [82, 0.24, 0.24],
          [81, 0.48, 0.48],
          [77, 0.98, 0.48],
          [79, 1.48, 0.48],
          [77, 1.98, 1.45],
        ],
      },
    ];

    phrases.forEach((phrase) => {
      phrase.notes.forEach(([midi, offset, dur]) => {
        const t = window.setTimeout(() => {
          if (!this.musicEnabled || !this.songGain) return;
          this.playMusicBoxNote(MIDI_FREQ(midi), dur, this.songGain, 0.34, true);
          if (offset === 0.48 || offset === 1.9 || offset === 1.98) {
            this.playMusicBoxNote(MIDI_FREQ(midi - 12), dur * 1.1, this.songGain, 0.14, false);
          }
        }, (phrase.start + offset) * 1000);
        this.specialSongTimers.push(t);
      });
    });

    const meowTimer = window.setTimeout(() => {
      if (this.musicEnabled) {
        this.playSoftMeow(true);
      }
    }, 13100);
    this.specialSongTimers.push(meowTimer);

    const endTimer = window.setTimeout(() => {
      this.specialSongPlaying = false;
      if (this.ctx && this.bgmGain) {
        const t = this.ctx.currentTime;
        this.bgmGain.gain.cancelScheduledValues(t);
        this.bgmGain.gain.setTargetAtTime(this.musicEnabled ? this.BGM_TARGET_VOL : 0, t, 0.45);
      }
      onFinish?.();
    }, 13600);
    this.specialSongTimers.push(endTimer);
  }

  public stopSpecialSong(): void {
    this.specialSongTimers.forEach((id) => window.clearTimeout(id));
    this.specialSongTimers = [];
    this.specialSongPlaying = false;
    if (this.ctx && this.bgmGain) {
      const t = this.ctx.currentTime;
      this.bgmGain.gain.setTargetAtTime(this.musicEnabled ? this.BGM_TARGET_VOL : 0, t, 0.3);
    }
  }

  public playSoftTap(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.07);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.06, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  // Soft mechanical-magic lock click for 17th Portal key turn
  public playPortalUnlockClick(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(920, now);
    clickOsc.frequency.exponentialRampToValueAtTime(1420, now + 0.045);
    clickGain.gain.setValueAtTime(0.001, now);
    clickGain.gain.linearRampToValueAtTime(0.11, now + 0.008);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    clickOsc.connect(clickGain);
    clickGain.connect(this.sfxGain);
    clickOsc.start(now);
    clickOsc.stop(now + 0.1);

    // Subtle golden chime right after the lock clicks
    this.playMusicBoxNote(MIDI_FREQ(84), 0.45, this.sfxGain, 0.14, true, 0.07);
    this.playMusicBoxNote(MIDI_FREQ(88), 0.45, this.sfxGain, 0.11, true, 0.14);
  }

  public playSparkleChime(pitchStep = 0): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const baseMidi = 77 + (pitchStep % 7) * 2;
    this.playMusicBoxNote(MIDI_FREQ(baseMidi), 0.35, this.sfxGain, 0.14, true);
    this.playMusicBoxNote(MIDI_FREQ(baseMidi + 4), 0.35, this.sfxGain, 0.1, true, 0.06);
  }

  public playSoftPop(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(590, now + 0.065);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  // Soft firework pop for Butterfly fireworks bursts
  public playButterflyFireworkPop(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.13);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.16);

    this.playMusicBoxNote(MIDI_FREQ(89), 0.25, this.sfxGain, 0.08, true, 0.02);
  }

  public playSoftMeow(useMusicBus = false): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const target = useMusicBus ? this.songGain : this.sfxGain;
    if (!target) return;
    if (!useMusicBus && !this.sfxEnabled) return;
    if (useMusicBus && !this.musicEnabled) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(790, now + 0.11);
    osc.frequency.exponentialRampToValueAtTime(610, now + 0.34);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.Q.value = 1.6;

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    osc.connect(filter);
    filter.connect(g);
    g.connect(target);

    osc.start(now);
    osc.stop(now + 0.38);
  }

  public duckBgmForFinaleShow(durationMs: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.bgmGain || !this.musicEnabled) return;
    const now = ctx.currentTime;
    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setTargetAtTime(this.BGM_DUCKED_VOL, now, 0.35);

    window.setTimeout(() => {
      if (!this.ctx || !this.bgmGain) return;
      const t = this.ctx.currentTime;
      if (this.musicEnabled && !this.specialSongPlaying) {
        this.bgmGain.gain.setTargetAtTime(this.BGM_TARGET_VOL, t, 0.7);
      }
    }, durationMs);
  }

  public playFireworkWhoosh(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const dur = 0.42;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1900, now + dur);
    filter.Q.value = 2.4;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    noise.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    noise.start(now);
    noise.stop(now + dur);
  }

  public playFireworkBurst(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(155, now);
    popOsc.frequency.exponentialRampToValueAtTime(48, now + 0.16);
    popGain.gain.setValueAtTime(0.001, now);
    popGain.gain.linearRampToValueAtTime(0.14, now + 0.012);
    popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    popOsc.connect(popGain);
    popGain.connect(this.sfxGain);
    popOsc.start(now);
    popOsc.stop(now + 0.2);

    for (let c = 0; c < 3; c++) {
      const offset = 0.04 + c * 0.065 + Math.random() * 0.03;
      const crackDur = 0.11;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * crackDur), ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ch.length, 2);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1800 + c * 600;

      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.055, now + offset);
      cg.gain.exponentialRampToValueAtTime(0.0001, now + offset + crackDur);

      src.connect(hp);
      hp.connect(cg);
      cg.connect(this.sfxGain);
      src.start(now + offset);
      src.stop(now + offset + crackDur);
    }
  }

  public dispose(): void {
    if (this.bgmLoopTimer !== null) {
      window.clearTimeout(this.bgmLoopTimer);
      this.bgmLoopTimer = null;
    }
    this.stopSpecialSong();
  }
}

export const soundEngine = new SoundEngine();
