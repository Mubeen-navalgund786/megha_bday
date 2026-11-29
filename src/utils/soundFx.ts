// Gentle Web Audio API music-box synthesizer & tactile birthday sound effects

class BirthdaySoundEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private musicPlaying = false;
  private noteIndex = 0;

  // Gentle music-box arrangement of "Happy Birthday to You" (notes in Hz + beats)
  private readonly melody: Array<{ freq: number; duration: number }> = [
    { freq: 392.0, duration: 0.36 }, // G4
    { freq: 392.0, duration: 0.24 }, // G4
    { freq: 440.0, duration: 0.56 }, // A4
    { freq: 392.0, duration: 0.56 }, // G4
    { freq: 523.25, duration: 0.56 }, // C5
    { freq: 493.88, duration: 1.0 },  // B4

    { freq: 392.0, duration: 0.36 }, // G4
    { freq: 392.0, duration: 0.24 }, // G4
    { freq: 440.0, duration: 0.56 }, // A4
    { freq: 392.0, duration: 0.56 }, // G4
    { freq: 587.33, duration: 0.56 }, // D5
    { freq: 523.25, duration: 1.0 },  // C5

    { freq: 392.0, duration: 0.36 }, // G4
    { freq: 392.0, duration: 0.24 }, // G4
    { freq: 783.99, duration: 0.56 }, // G5
    { freq: 659.25, duration: 0.56 }, // E5
    { freq: 523.25, duration: 0.56 }, // C5
    { freq: 493.88, duration: 0.56 }, // B4
    { freq: 440.0, duration: 0.9 },   // A4

    { freq: 698.46, duration: 0.36 }, // F5
    { freq: 698.46, duration: 0.24 }, // F5
    { freq: 659.25, duration: 0.56 }, // E5
    { freq: 523.25, duration: 0.56 }, // C5
    { freq: 587.33, duration: 0.56 }, // D5
    { freq: 523.25, duration: 1.15 }, // C5
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    volume = 0.06,
    type: OscillatorType = 'sine',
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  public playTap() {
    this.playTone(620, 0.09, 0.045, 'triangle');
  }

  public playSparkle() {
    this.playTone(659.25, 0.14, 0.05, 'sine', 0);
    this.playTone(880.0, 0.16, 0.05, 'sine', 0.06);
    this.playTone(1174.66, 0.22, 0.045, 'sine', 0.12);
  }

  public playPlayfulBoing() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(510, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  }

  public playErrorWobble() {
    this.playTone(280, 0.14, 0.05, 'triangle', 0);
    this.playTone(230, 0.22, 0.05, 'triangle', 0.11);
  }

  public playUnlockFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.playTone(n, 0.35, 0.055, 'triangle', idx * 0.09));
  }

  public playCardFlip() {
    this.playTone(540, 0.08, 0.04, 'sine');
  }

  public playMatchSuccess() {
    this.playTone(587.33, 0.18, 0.055, 'triangle', 0);
    this.playTone(880.0, 0.26, 0.055, 'triangle', 0.09);
  }

  public playCelebrationFanfare() {
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    chord.forEach((n, idx) => this.playTone(n, 0.45, 0.055, 'sine', idx * 0.08));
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
    const item = this.melody[this.noteIndex % this.melody.length];
    this.playTone(item.freq, item.duration * 0.92, 0.032, 'sine');
    // Soft lower harmony bell on phrase starts
    if (this.noteIndex % 6 === 0) {
      this.playTone(item.freq / 2, item.duration * 1.4, 0.018, 'triangle');
    }
    this.noteIndex = (this.noteIndex + 1) % this.melody.length;
    this.musicTimer = window.setTimeout(this.scheduleNextNote, item.duration * 1000);
  };

  public startMusic() {
    if (this.musicPlaying) return;
    this.ensureContext();
    this.musicPlaying = true;
    this.noteIndex = 0;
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
