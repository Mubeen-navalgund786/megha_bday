// Warm Web Audio API music-box & celesta birthday synthesizer + tactile sound effects

interface MelodyNote {
  freq: number;
  duration: number;
  chord?: number[];
  isWishEnd?: boolean;
}

class BirthdaySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private musicPlaying = false;
  private noteIndex = 0;

  // Complete 4-phrase "Happy Birthday" wish melody with phrase-aligned warm chords
  private readonly melody: MelodyNote[] = [
    // Phrase 1: "Happy birthday to you" (C major -> G7)
    { freq: 392.0, duration: 0.36, chord: [261.63, 329.63] }, // G4 (C)
    { freq: 392.0, duration: 0.24 },                           // G4
    { freq: 440.0, duration: 0.56, chord: [261.63, 329.63] }, // A4
    { freq: 392.0, duration: 0.56 },                           // G4
    { freq: 523.25, duration: 0.56, chord: [261.63, 329.63] }, // C5
    { freq: 493.88, duration: 1.02, chord: [196.0, 293.66] }, // B4 (G)

    // Phrase 2: "Happy birthday to you" (G7 -> C major)
    { freq: 392.0, duration: 0.36, chord: [196.0, 293.66] }, // G4 (G)
    { freq: 392.0, duration: 0.24 },                           // G4
    { freq: 440.0, duration: 0.56, chord: [196.0, 293.66] }, // A4
    { freq: 392.0, duration: 0.56 },                           // G4
    { freq: 587.33, duration: 0.56, chord: [246.94, 349.23] }, // D5 (G7)
    { freq: 523.25, duration: 1.02, chord: [261.63, 329.63] }, // C5 (C)

    // Phrase 3: "Happy birthday dear Sony" (C major -> C7 -> F major)
    { freq: 392.0, duration: 0.36, chord: [261.63, 329.63] }, // G4 (C)
    { freq: 392.0, duration: 0.24 },                           // G4
    { freq: 783.99, duration: 0.56, chord: [261.63, 392.0] }, // G5
    { freq: 659.25, duration: 0.56 },                           // E5
    { freq: 523.25, duration: 0.56, chord: [174.61, 261.63] }, // C5 (F)
    { freq: 493.88, duration: 0.56 },                           // B4
    { freq: 440.0, duration: 0.96, chord: [174.61, 261.63] }, // A4 (F)

    // Phrase 4: "Happy birthday to you!" (F -> C/G -> G7 -> Complete Wish C major)
    { freq: 698.46, duration: 0.36, chord: [174.61, 261.63] }, // F5 (F)
    { freq: 698.46, duration: 0.24 },                           // F5
    { freq: 659.25, duration: 0.56, chord: [261.63, 329.63] }, // E5 (C)
    { freq: 523.25, duration: 0.56, chord: [196.0, 293.66] }, // C5 (G)
    { freq: 587.33, duration: 0.56, chord: [196.0, 349.23] }, // D5 (G7)
    {
      freq: 523.25,
      duration: 1.45,
      chord: [261.63, 329.63, 392.0],
      isWishEnd: true,
    }, // C5 + Complete Wish Chord
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.9, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Autoplay blocked before first gesture; handled gracefully on interaction
      });
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    volume = 0.08,
    type: OscillatorType = 'sine',
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  private playMusicBoxNote(freq: number, duration: number, volume = 0.075) {
    // Warm fundamental + gentle celesta-like octave chime
    this.playTone(freq, duration * 0.96, volume, 'sine', 0);
    this.playTone(freq * 2, duration * 0.55, volume * 0.28, 'triangle', 0.006);
  }

  public playTap() {
    this.playTone(620, 0.09, 0.065, 'triangle');
  }

  public playSparkle() {
    this.playTone(659.25, 0.14, 0.07, 'sine', 0);
    this.playTone(880.0, 0.16, 0.07, 'sine', 0.06);
    this.playTone(1174.66, 0.24, 0.065, 'sine', 0.12);
  }

  public playPlayfulBoing() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(510, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  }

  public playErrorWobble() {
    this.playTone(280, 0.14, 0.07, 'triangle', 0);
    this.playTone(230, 0.22, 0.07, 'triangle', 0.11);
  }

  public playUnlockFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.playTone(n, 0.36, 0.075, 'triangle', idx * 0.09));
  }

  public playCardFlip() {
    this.playTone(540, 0.08, 0.055, 'sine');
  }

  public playMatchSuccess() {
    this.playTone(587.33, 0.18, 0.075, 'triangle', 0);
    this.playTone(880.0, 0.28, 0.075, 'triangle', 0.09);
  }

  public playCelebrationFanfare() {
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    chord.forEach((n, idx) => this.playTone(n, 0.55, 0.08, 'sine', idx * 0.075));
  }

  public resumeOnUserGesture() {
    if (!this.musicPlaying) return;
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().then(() => {
        if (this.musicPlaying && this.musicTimer === null) {
          this.scheduleNextNote();
        }
      });
    } else if (this.musicPlaying && this.musicTimer === null) {
      this.scheduleNextNote();
    }
  }

  public toggleBackgroundMusic(): boolean {
    if (this.musicPlaying) {
      this.stopMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  public isMusicPlaying(): boolean {
    return this.musicPlaying;
  }

  private scheduleNextNote = () => {
    if (!this.musicPlaying) return;
    const ctx = this.ensureContext();
    // If browser has not yet allowed audio playback, wait for first gesture instead of silently skipping notes
    if (ctx && ctx.state === 'suspended') {
      this.musicTimer = null;
      return;
    }

    const item = this.melody[this.noteIndex % this.melody.length];
    this.playMusicBoxNote(item.freq, item.duration, 0.078);

    // Warm harmonic accompaniment on beat accents
    if (item.chord) {
      item.chord.forEach((chordFreq, cIdx) => {
        this.playTone(
          chordFreq,
          item.isWishEnd ? 1.55 : item.duration * 1.45,
          item.isWishEnd ? 0.042 : 0.032,
          'triangle',
          cIdx * 0.015
        );
      });
    }

    // Gentle celebratory wish sparkle arpeggio at the end of the complete Happy Birthday wish
    if (item.isWishEnd) {
      const wishChime = [659.25, 783.99, 1046.5, 1318.51];
      wishChime.forEach((chimeFreq, idx) => {
        this.playTone(chimeFreq, 0.55, 0.04, 'sine', 0.22 + idx * 0.11);
      });
    }

    const isEndOfLoop = this.noteIndex === this.melody.length - 1;
    this.noteIndex = (this.noteIndex + 1) % this.melody.length;

    const pauseMs = isEndOfLoop ? 750 : 0;
    this.musicTimer = window.setTimeout(
      this.scheduleNextNote,
      item.duration * 1000 + pauseMs
    );
  };

  public startMusic() {
    if (this.musicPlaying) return;
    this.musicPlaying = true;
    this.noteIndex = 0;
    this.ensureContext();
    this.scheduleNextNote();
  }

  public stopMusic() {
    this.musicPlaying = false;
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundFx = new BirthdaySoundEngine();
