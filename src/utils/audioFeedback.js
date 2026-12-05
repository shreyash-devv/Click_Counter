/**
 * Web Audio API Synthesizer for tactile audio feedback.
 * Uses a lazy singleton AudioContext with zero external dependencies.
 */

class AudioFeedbackService {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
  }

  getAudioContext() {
    if (typeof window === 'undefined') return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!this.ctx) {
      this.ctx = new AudioContextClass();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  setMuted(muted) {
    this.isMuted = Boolean(muted);
  }

  toggleMuted() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  playTone(frequency = 440, duration = 0.08, type = 'sine', volume = 0.12) {
    if (this.isMuted) return;

    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      // Smooth envelope attack and decay to prevent audio pops
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);

      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
    } catch {
      // Audio execution safe catch
    }
  }

  playIncrement() {
    this.playTone(587.33, 0.06, 'triangle', 0.1); // D5
  }

  playDecrement() {
    this.playTone(440, 0.06, 'triangle', 0.1); // A4
  }

  playReset() {
    this.playTone(329.63, 0.1, 'sine', 0.08); // E4
  }
}

export const soundEffects = new AudioFeedbackService();
