// Web Audio API sound effects — no external audio files required

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
  }

  getContext() {
    if (!this.enabled) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.12, type = 'sine', volume = 0.12, delay = 0) {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration);
    } catch {
      // Ignore audio errors
    }
  }

  click() {
    this.playTone(520, 0.05, 'triangle', 0.07);
  }

  correct() {
    this.playTone(523.25, 0.1, 'sine', 0.12, 0);
    this.playTone(659.25, 0.14, 'sine', 0.12, 0.07);
  }

  incorrect() {
    this.playTone(240, 0.15, 'sawtooth', 0.08, 0);
    this.playTone(180, 0.2, 'sawtooth', 0.08, 0.1);
  }

  levelUp() {
    this.playTone(523.25, 0.1, 'triangle', 0.12, 0);
    this.playTone(659.25, 0.1, 'triangle', 0.12, 0.09);
    this.playTone(783.99, 0.18, 'triangle', 0.14, 0.18);
  }

  levelDown() {
    this.playTone(392, 0.12, 'sine', 0.1, 0);
    this.playTone(311.13, 0.18, 'sine', 0.1, 0.1);
  }

  gameOver() {
    this.playTone(440, 0.12, 'sine', 0.12, 0);
    this.playTone(554.37, 0.12, 'sine', 0.12, 0.1);
    this.playTone(659.25, 0.22, 'sine', 0.14, 0.2);
  }

  tick() {
    this.playTone(880, 0.03, 'sine', 0.04);
  }
}

export const sound = new SoundEngine();
