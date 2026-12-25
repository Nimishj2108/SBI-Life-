// Subtle original Web Audio API interface sound synthesizer.
// Zero external audio files, zero voiceover, strictly user-interaction gated.

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public isMuted() {
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.045,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public welcomeChime() {
    this.playTone(523.25, 0.55, 'sine', 0.032, 0);
    this.playTone(659.25, 0.65, 'sine', 0.026, 0.12);
    this.playTone(783.99, 0.85, 'sine', 0.022, 0.24);
  }

  public buttonConfirm() {
    this.playTone(580, 0.09, 'sine', 0.028, 0, 720);
  }

  public paperScan() {
    this.playTone(260, 0.45, 'triangle', 0.018, 0, 520);
    this.playTone(390, 0.45, 'sine', 0.014, 0.18, 620);
  }

  public counterTick() {
    this.playTone(880, 0.035, 'sine', 0.015, 0);
  }

  public softNotification() {
    this.playTone(587.33, 0.18, 'sine', 0.028, 0);
    this.playTone(880, 0.26, 'sine', 0.024, 0.09);
  }

  public blockchainPulse() {
    this.playTone(320, 0.18, 'triangle', 0.025, 0, 480);
    this.playTone(480, 0.22, 'sine', 0.02, 0.08, 640);
  }

  public credentialIssued() {
    this.playTone(440, 0.25, 'sine', 0.028, 0);
    this.playTone(554.37, 0.28, 'sine', 0.026, 0.09);
    this.playTone(659.25, 0.4, 'sine', 0.025, 0.18);
    this.playTone(880, 0.55, 'sine', 0.022, 0.28);
  }

  public qrScan() {
    this.playTone(980, 0.07, 'sine', 0.03, 0);
    this.playTone(1320, 0.14, 'sine', 0.025, 0.07);
  }

  public successChime() {
    this.playTone(523.25, 0.24, 'sine', 0.028, 0);
    this.playTone(659.25, 0.28, 'sine', 0.026, 0.08);
    this.playTone(783.99, 0.45, 'sine', 0.024, 0.16);
  }
}

export const soundEngine = new SoundEngine();
