// Procedural Web Audio API Lo-Fi chill Rhodes progression + soft rain texture
// Zero external MP3 dependencies; starts cleanly on user interaction.

const CHORD_PROGRESSION: number[][] = [
  // Fmaj7 (F3, A3, C4, E4)
  [174.61, 220.0, 261.63, 329.63],
  // Em7 (E3, G3, B3, D4)
  [164.81, 196.0, 246.94, 293.66],
  // Dm9 (D3, F3, A3, C4, E4)
  [146.83, 174.61, 220.0, 261.63, 329.63],
  // Cmaj9 (C3, G3, B3, D4, E4)
  [130.81, 196.0, 246.94, 293.66, 329.63],
];

class LofiAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private rainNode: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;
  private intervalId: number | null = null;
  private chordIndex = 0;
  private isPlaying = false;
  private volume = 0.35;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.035);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  private playChord(freqs: number[]): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, now);
    filter.Q.setValueAtTime(1.2, now);
    filter.connect(this.masterGain);

    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      // Subtle lo-fi detune for warm tape character
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 1.5) * 4, now);

      const start = now + idx * 0.045;
      noteGain.gain.setValueAtTime(0.0001, start);
      noteGain.gain.linearRampToValueAtTime(0.065, start + 0.14);
      noteGain.gain.exponentialRampToValueAtTime(0.001, start + 3.4);

      osc.connect(noteGain);
      noteGain.connect(filter);
      osc.start(start);
      osc.stop(start + 3.5);
    });
  }

  private startRainTexture(ctx: AudioContext): void {
    if (!this.masterGain || this.rainNode) return;
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Pink-ish warm noise for gentle Tokyo rain ambience
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= 0.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1100;
    bandpass.Q.value = 0.6;

    const gain = ctx.createGain();
    gain.gain.value = 0.045;

    noise.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(this.masterGain);
    noise.start();

    this.rainNode = noise;
    this.rainGain = gain;
  }

  public start(): void {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.isPlaying = true;
    this.startRainTexture(ctx);
    this.playChord(CHORD_PROGRESSION[this.chordIndex]);
    this.chordIndex = (this.chordIndex + 1) % CHORD_PROGRESSION.length;
    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.playChord(CHORD_PROGRESSION[this.chordIndex]);
      this.chordIndex = (this.chordIndex + 1) % CHORD_PROGRESSION.length;
    }, 3600);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.rainNode) {
      try {
        this.rainNode.stop();
      } catch {
        // already stopped
      }
      this.rainNode.disconnect();
      this.rainNode = null;
    }
    if (this.rainGain) {
      this.rainGain.disconnect();
      this.rainGain = null;
    }
  }
}

export const lofiEngine = new LofiAudioEngine();
