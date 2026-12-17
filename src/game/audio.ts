/* Cozy night-cafe background music + soft SFX, synthesized with Web Audio (no audio files needed) */

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

const PROG: { bass: number; notes: number[] }[] = [
  { bass: 41, notes: [53, 57, 60, 64] }, // Fmaj7
  { bass: 40, notes: [52, 55, 59, 62] }, // Em7
  { bass: 38, notes: [50, 53, 57, 60] }, // Dm7
  { bass: 36, notes: [48, 52, 55, 59] }, // Cmaj7
];

const ARP_PATTERNS = [
  [0, 1, 2, 3, 2, 1, 2, 3],
  [0, 2, 1, 3, 2, 3, 1, 2],
  [0, 1, 3, 2, 3, 1, 2, 1],
  [0, 2, 3, 1, 2, 0, 3, 2],
];

const MELODY: number[][] = [
  [],
  [76, 74, 71],
  [],
  [72, 74, 76, 79],
];

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private timer: number | null = null;
  private nextBarTime = 0;
  private barIndex = 0;
  private noiseBuffer: AudioBuffer | null = null;
  musicOn = true;

  /** Must be called from a user gesture at least once. */
  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const Ctor: typeof AudioContext | undefined = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      const ctx = new Ctor();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(ctx.destination);
      const music = ctx.createGain();
      music.gain.value = this.musicOn ? 0.62 : 0;
      music.connect(master);
      this.musicGain = music;
      const sfx = ctx.createGain();
      sfx.gain.value = 0.8;
      sfx.connect(master);
      this.sfxGain = sfx;

      // small noise buffer for shaker / water
      const len = Math.floor(ctx.sampleRate * 0.35);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;

      this.nextBarTime = ctx.currentTime + 0.15;
      if (this.musicOn) this.startMusic();
    } catch {
      /* audio unsupported: ignore */
    }
  }

  setMusic(on: boolean): void {
    this.musicOn = on;
    const ctx = this.ctx;
    if (!ctx || !this.musicGain) return;
    const now = ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setTargetAtTime(on ? 0.62 : 0, now, 0.15);
    if (on) this.startMusic();
    else this.stopMusic();
  }

  private startMusic(): void {
    if (!this.ctx || this.timer !== null) return;
    if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => {});
    this.nextBarTime = Math.max(this.nextBarTime, this.ctx.currentTime + 0.12);
    this.timer = window.setInterval(() => this.schedule(), 240);
    this.schedule();
  }

  private stopMusic(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  private schedule(): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicGain) return;
    if (this.nextBarTime < ctx.currentTime - 1) this.nextBarTime = ctx.currentTime + 0.12;
    const beat = 60 / 74;
    const barLen = beat * 4;
    let guard = 0;
    while (this.nextBarTime < ctx.currentTime + 1.0 && guard++ < 6) {
      this.scheduleBar(this.nextBarTime, this.barIndex, beat);
      this.nextBarTime += barLen;
      this.barIndex += 1;
    }
  }

  private tone(opts: {
    freq: number; type: OscillatorType; start: number; dur: number; gain: number;
    attack?: number; release?: number; destination?: AudioNode; detune?: number;
  }): void {
    const ctx = this.ctx;
    const dest = opts.destination ?? this.musicGain;
    if (!ctx || !dest) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = opts.type;
    osc.frequency.setValueAtTime(opts.freq, opts.start);
    if (opts.detune) osc.detune.setValueAtTime(opts.detune, opts.start);
    const attack = opts.attack ?? 0.02;
    const release = opts.release ?? 0.25;
    const peak = Math.max(0.0002, opts.gain);
    g.gain.setValueAtTime(0.0001, opts.start);
    g.gain.linearRampToValueAtTime(peak, opts.start + attack);
    g.gain.setValueAtTime(peak, Math.max(opts.start + attack, opts.start + opts.dur - release));
    g.gain.exponentialRampToValueAtTime(0.0001, opts.start + opts.dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(opts.start);
    osc.stop(opts.start + opts.dur + 0.05);
  }

  private scheduleBar(t: number, bar: number, beat: number): void {
    const chord = PROG[bar % 4];
    const barLen = beat * 4;
    const music = this.musicGain;

    // warm sine pad
    chord.notes.forEach((n, i) => {
      this.tone({ freq: midi(n), type: 'sine', start: t, dur: barLen + 1.1, gain: 0.055, attack: 0.7, release: 1.1, destination: music! });
      if (i === 0) this.tone({ freq: midi(n + 12), type: 'triangle', start: t + 0.05, dur: barLen + 0.9, gain: 0.014, attack: 0.9, release: 1.0, destination: music!, detune: 4 });
      if (i === 2) this.tone({ freq: midi(n), type: 'sine', start: t, dur: barLen + 1.0, gain: 0.025, attack: 0.9, release: 1.0, destination: music!, detune: -5 });
    });

    // upright-ish bass
    [0, 2].forEach((b, i) => {
      this.tone({ freq: midi(chord.bass + (i === 1 ? 7 : 0)), type: 'sine', start: t + b * beat, dur: beat * 1.5, gain: 0.17, attack: 0.02, release: 0.35, destination: music! });
      this.tone({ freq: midi(chord.bass + 12 + (i === 1 ? 7 : 0)), type: 'triangle', start: t + b * beat, dur: beat * 0.7, gain: 0.025, attack: 0.01, release: 0.3, destination: music! });
    });

    // soft keys arpeggio
    const pattern = ARP_PATTERNS[(bar + Math.floor(bar / 4)) % ARP_PATTERNS.length];
    for (let i = 0; i < 8; i++) {
      const swing = i % 2 === 1 ? 0.035 : 0;
      const n = chord.notes[pattern[i]];
      const vel = i === 0 ? 0.06 : i % 2 === 0 ? 0.048 : 0.034;
      this.tone({ freq: midi(n + 12), type: 'triangle', start: t + i * beat * 0.5 + swing, dur: 0.65, gain: vel, attack: 0.008, release: 0.55, destination: music! });
      if (i % 4 === 2) this.tone({ freq: midi(n + 24), type: 'sine', start: t + i * beat * 0.5 + swing, dur: 0.45, gain: 0.018, attack: 0.005, release: 0.4, destination: music! });
    }

    // mellow melody bell on some bars
    const mel = MELODY[bar % 4];
    mel.forEach((n, i) => {
      this.tone({ freq: midi(n), type: 'sine', start: t + (1 + i * 0.75) * beat, dur: 1.4, gain: 0.042, attack: 0.01, release: 1.1, destination: music! });
      this.tone({ freq: midi(n + 12), type: 'sine', start: t + (1 + i * 0.75) * beat, dur: 0.8, gain: 0.01, attack: 0.005, release: 0.7, destination: music! });
    });

    // brushed shaker on the off-beats
    if (this.noiseBuffer) {
      const ctx = this.ctx!;
      for (let i = 0; i < 8; i++) {
        if (i % 2 === 0 && i !== 0) continue;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const filt = ctx.createBiquadFilter();
        filt.type = 'bandpass';
        filt.frequency.value = 5200 + (i % 3) * 600;
        filt.Q.value = 0.9;
        const g = ctx.createGain();
        const start = t + i * beat * 0.5 + 0.01;
        const vel = i === 0 ? 0.018 : 0.012;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(vel, start + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.1);
        src.connect(filt); filt.connect(g); g.connect(music!);
        src.start(start); src.stop(start + 0.14);
      }
    }
  }

  /* ---------------------------------- SFX ---------------------------------- */

  sfx(name: string): void {
    const ctx = this.ctx;
    const dest = this.sfxGain;
    if (!ctx || !dest) return;
    const t = ctx.currentTime + 0.01;
    const note = (freq: number, at: number, dur: number, gain = 0.15, type: OscillatorType = 'sine') => {
      this.tone({ freq, type, start: t + at, dur, gain, attack: 0.008, release: Math.min(0.2, dur * 0.6), destination: dest });
    };
    switch (name) {
      case 'click':
        note(620, 0, 0.07, 0.07); note(840, 0.025, 0.08, 0.05);
        break;
      case 'open':
        note(520, 0, 0.1, 0.08, 'triangle'); note(780, 0.05, 0.12, 0.07, 'triangle');
        break;
      case 'close':
        note(660, 0, 0.08, 0.06); note(440, 0.04, 0.1, 0.05);
        break;
      case 'plant':
        note(392, 0, 0.12, 0.11, 'triangle'); note(523, 0.07, 0.14, 0.1, 'triangle'); note(659, 0.14, 0.18, 0.09, 'triangle');
        break;
      case 'water': {
        note(880, 0, 0.1, 0.08); note(660, 0.05, 0.12, 0.09); note(1180, 0.11, 0.14, 0.06);
        if (this.noiseBuffer) {
          const src = ctx.createBufferSource(); src.buffer = this.noiseBuffer;
          const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1700; f.Q.value = 1.4;
          const g = ctx.createGain(); g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
          src.connect(f); f.connect(g); g.connect(dest); src.start(t); src.stop(t + 0.25);
        }
        break;
      }
      case 'harvest':
        note(784, 0, 0.14, 0.11, 'triangle'); note(988, 0.07, 0.14, 0.11, 'triangle'); note(1319, 0.14, 0.24, 0.1, 'triangle');
        break;
      case 'coin':
        note(1319, 0, 0.16, 0.1); note(1760, 0.07, 0.28, 0.1); note(2093, 0.13, 0.3, 0.05);
        break;
      case 'buy':
        note(988, 0, 0.12, 0.09, 'triangle'); note(1319, 0.06, 0.2, 0.09, 'triangle'); note(1568, 0.13, 0.24, 0.07, 'triangle');
        break;
      case 'craft':
        note(523, 0, 0.14, 0.09, 'triangle'); note(659, 0.08, 0.14, 0.09, 'triangle'); note(784, 0.16, 0.14, 0.09, 'triangle'); note(1047, 0.24, 0.3, 0.1, 'triangle');
        break;
      case 'gacha':
        [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * 0.06, 0.3, 0.08, 'triangle'));
        note(1568, 0.34, 0.5, 0.07);
        break;
      case 'legend':
        [523, 659, 784, 1047, 1319, 1568, 2093].forEach((f, i) => note(f, i * 0.075, 0.5, 0.09, 'triangle'));
        break;
      case 'discovery':
        [392, 523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * 0.085, 0.55, 0.1, 'triangle'));
        note(1568, 0.56, 0.8, 0.08);
        break;
      case 'success':
        note(659, 0, 0.12, 0.1, 'triangle'); note(880, 0.07, 0.12, 0.1, 'triangle'); note(1175, 0.14, 0.28, 0.1, 'triangle');
        break;
      case 'error':
        note(233, 0, 0.14, 0.09, 'triangle'); note(175, 0.09, 0.2, 0.09, 'triangle');
        break;
      default:
        note(620, 0, 0.08, 0.06);
    }
  }
}

export const audio = new AudioEngine();
