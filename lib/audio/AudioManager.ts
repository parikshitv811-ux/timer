// Professional Centralized AudioManager Singleton for ChronoForm
import { TIMER_ALERTS, FOCUS_AMBIENCE, BREAK_AMBIENCE } from './sounds';

export class AudioManager {
  private static instance: AudioManager;
  private audioCtx: AudioContext | null = null;
  private activeAudio: HTMLAudioElement | null = null;
  private gainNode: GainNode | null = null;
  private previewAudio: HTMLAudioElement | null = null;

  private currentTrackId: string | null = null;
  private masterVolume: number = 0.8;
  private isMuted: boolean = false;
  private isInitialized: boolean = false;

  private constructor() {}

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  // Lazy initialize AudioContext on user interaction
  public initContext() {
    if (this.isInitialized && this.audioCtx) {
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      return;
    }

    try {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtxClass();
      this.gainNode = this.audioCtx.createGain();
      this.gainNode.gain.setValueAtTime(this.isMuted ? 0 : this.masterVolume, this.audioCtx.currentTime);
      this.gainNode.connect(this.audioCtx.destination);
      this.isInitialized = true;
    } catch (e) {
      console.warn('Web Audio API AudioContext not supported on this device');
    }
  }

  public setVolume(volume: number) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    if (this.activeAudio) {
      this.activeAudio.volume = this.isMuted ? 0 : this.masterVolume;
    }
    if (this.gainNode && this.audioCtx) {
      this.gainNode.gain.setValueAtTime(this.isMuted ? 0 : this.masterVolume, this.audioCtx.currentTime);
    }
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    this.setVolume(this.masterVolume);
  }

  // Play short completion alert chime
  public playAlert(alertId: string = 'bell') {
    this.initContext();
    if (this.isMuted) return;

    const alertTrack = TIMER_ALERTS.find((a) => a.id === alertId) || TIMER_ALERTS[0];
    const alertAudio = new Audio(alertTrack.src);
    alertAudio.volume = this.masterVolume;
    alertAudio.play().catch(() => {
      // Fallback synthetic bell chime if external track file is not present
      this.playSyntheticBeep();
    });
  }

  // Play long ambience track with smooth fade in
  public playAmbience(trackId: string, category: 'FOCUS' | 'BREAK' = 'FOCUS') {
    this.initContext();
    if (this.currentTrackId === trackId && this.activeAudio && !this.activeAudio.paused) {
      return; // Already playing target track
    }

    this.stopAmbience();

    const catalog = category === 'FOCUS' ? FOCUS_AMBIENCE : BREAK_AMBIENCE;
    const track = catalog.find((t) => t.id === trackId) || catalog[0];

    this.currentTrackId = track.id;
    this.activeAudio = new Audio(track.src);
    this.activeAudio.loop = true;
    this.activeAudio.volume = 0; // Start at 0 for fade in

    this.activeAudio.play().then(() => {
      this.fadeInAmbience(1500);
    }).catch(() => {
      console.warn(`Ambience audio track ${track.src} not loaded. Ready for asset drop.`);
    });
  }

  public fadeInAmbience(durationMs: number = 1500) {
    if (!this.activeAudio) return;
    const targetVol = this.isMuted ? 0 : this.masterVolume;
    const steps = 20;
    const stepTime = durationMs / steps;
    const volStep = targetVol / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      if (!this.activeAudio) {
        clearInterval(interval);
        return;
      }
      currentStep++;
      this.activeAudio.volume = Math.min(targetVol, currentStep * volStep);
      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepTime);
  }

  public fadeOutAmbience(durationMs: number = 1000): Promise<void> {
    return new Promise((resolve) => {
      if (!this.activeAudio) {
        resolve();
        return;
      }
      const initialVol = this.activeAudio.volume;
      const steps = 15;
      const stepTime = durationMs / steps;
      const volStep = initialVol / steps;
      let currentStep = 0;

      const interval = setInterval(() => {
        if (!this.activeAudio) {
          clearInterval(interval);
          resolve();
          return;
        }
        currentStep++;
        this.activeAudio.volume = Math.max(0, initialVol - currentStep * volStep);
        if (currentStep >= steps) {
          clearInterval(interval);
          this.stopAmbience();
          resolve();
        }
      }, stepTime);
    });
  }

  public pauseAmbience() {
    if (this.activeAudio && !this.activeAudio.paused) {
      this.activeAudio.pause();
    }
  }

  public resumeAmbience() {
    if (this.activeAudio && this.activeAudio.paused) {
      this.activeAudio.play().catch(() => {});
    }
  }

  public stopAmbience() {
    if (this.activeAudio) {
      this.activeAudio.pause();
      this.activeAudio.currentTime = 0;
      this.activeAudio = null;
    }
    this.currentTrackId = null;
  }

  // Preview track for UI selection
  public previewTrack(trackId: string, category: 'FOCUS' | 'BREAK' | 'ALERT') {
    this.initContext();
    if (this.previewAudio) {
      this.previewAudio.pause();
      this.previewAudio = null;
    }

    let src = '';
    if (category === 'ALERT') {
      src = TIMER_ALERTS.find((a) => a.id === trackId)?.src || '';
    } else if (category === 'FOCUS') {
      src = FOCUS_AMBIENCE.find((a) => a.id === trackId)?.src || '';
    } else {
      src = BREAK_AMBIENCE.find((a) => a.id === trackId)?.src || '';
    }

    if (!src) return;

    this.previewAudio = new Audio(src);
    this.previewAudio.volume = this.isMuted ? 0 : this.masterVolume;
    this.previewAudio.play().catch(() => {
      this.playSyntheticBeep();
    });
  }

  // Clean fallback synthetic chime
  private playSyntheticBeep() {
    if (!this.audioCtx || this.isMuted) return;
    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.2);
  }
}

export const audioManager = AudioManager.getInstance();
