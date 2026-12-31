/**
 * A gentle, original Web Audio music-box lullaby preview.
 * Used ONLY when the user clicks Play and hasn't connected their own
 * authorized MP3 file yet. Never autoplays. Zero copyrighted material.
 */

interface Note {
  freq: number;
  time: number;
  dur: number;
  gain?: number;
}

// Original romantic waltz-like arpeggio melody in F major / D minor
const MELODY: Note[] = [
  // Bar 1 (Fmaj7)
  { freq: 349.23, time: 0.0, dur: 1.4, gain: 0.14 },
  { freq: 440.0, time: 0.5, dur: 1.2, gain: 0.11 },
  { freq: 523.25, time: 1.0, dur: 1.2, gain: 0.11 },
  { freq: 659.25, time: 1.5, dur: 1.8, gain: 0.13 },
  // Bar 2 (Dm7)
  { freq: 293.66, time: 2.5, dur: 1.4, gain: 0.14 },
  { freq: 440.0, time: 3.0, dur: 1.2, gain: 0.1 },
  { freq: 523.25, time: 3.5, dur: 1.2, gain: 0.11 },
  { freq: 587.33, time: 4.0, dur: 1.7, gain: 0.13 },
  // Bar 3 (Bbmaj7)
  { freq: 233.08, time: 5.0, dur: 1.4, gain: 0.13 },
  { freq: 349.23, time: 5.5, dur: 1.2, gain: 0.1 },
  { freq: 440.0, time: 6.0, dur: 1.2, gain: 0.11 },
  { freq: 523.25, time: 6.5, dur: 1.7, gain: 0.12 },
  // Bar 4 (C6)
  { freq: 261.63, time: 7.5, dur: 1.5, gain: 0.14 },
  { freq: 392.0, time: 8.0, dur: 1.2, gain: 0.1 },
  { freq: 440.0, time: 8.5, dur: 1.2, gain: 0.11 },
  { freq: 523.25, time: 9.0, dur: 2.0, gain: 0.13 },
  // Bar 5 (Fmaj7 high)
  { freq: 349.23, time: 10.2, dur: 1.4, gain: 0.14 },
  { freq: 523.25, time: 10.7, dur: 1.2, gain: 0.11 },
  { freq: 659.25, time: 11.2, dur: 1.4, gain: 0.12 },
  { freq: 698.46, time: 11.7, dur: 2.0, gain: 0.13 },
  // Bar 6 (Am7 -> Dm7)
  { freq: 329.63, time: 12.8, dur: 1.4, gain: 0.12 },
  { freq: 493.88, time: 13.3, dur: 1.2, gain: 0.1 },
  { freq: 659.25, time: 13.8, dur: 1.2, gain: 0.11 },
  { freq: 587.33, time: 14.3, dur: 1.8, gain: 0.12 },
  // Bar 7 (Gm9)
  { freq: 293.66, time: 15.4, dur: 1.4, gain: 0.12 },
  { freq: 392.0, time: 15.9, dur: 1.2, gain: 0.1 },
  { freq: 440.0, time: 16.4, dur: 1.2, gain: 0.11 },
  { freq: 523.25, time: 16.9, dur: 1.6, gain: 0.11 },
  // Bar 8 (C -> F resolve)
  { freq: 261.63, time: 18.0, dur: 1.3, gain: 0.12 },
  { freq: 392.0, time: 18.5, dur: 1.3, gain: 0.1 },
  { freq: 493.88, time: 19.0, dur: 1.2, gain: 0.1 },
  { freq: 349.23, time: 19.8, dur: 2.8, gain: 0.14 },
  { freq: 523.25, time: 20.1, dur: 2.5, gain: 0.1 },
  { freq: 659.25, time: 20.4, dur: 2.2, gain: 0.09 },
];

export const MUSIC_BOX_DURATION = 23; // seconds per loop

export class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private tickId: number | null = null;
  private playing = false;
  private volume = 0.65;
  private startOffset = 0;
  private startedAt = 0;
  private onProgress?: (current: number, duration: number) => void;

  setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  setOnProgress(cb: (current: number, duration: number) => void) {
    this.onProgress = cb;
  }

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private scheduleLoop(offsetSec: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    for (const note of MELODY) {
      if (note.time < offsetSec - 0.05) continue;
      const playAt = now + Math.max(0, note.time - offsetSec);
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, playAt);
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(note.freq * 2, playAt);

      const ovGain = this.ctx.createGain();
      ovGain.gain.value = 0.14;

      const peak = note.gain ?? 0.12;
      env.gain.setValueAtTime(0.0001, playAt);
      env.gain.exponentialRampToValueAtTime(peak, playAt + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, playAt + note.dur);

      osc.connect(env);
      overtone.connect(ovGain);
      ovGain.connect(env);
      env.connect(this.masterGain);

      osc.start(playAt);
      overtone.start(playAt);
      osc.stop(playAt + note.dur + 0.05);
      overtone.stop(playAt + note.dur + 0.05);
    }
  }

  play(fromSec?: number) {
    this.ensureContext();
    if (this.playing) this.stopTimers();
    this.playing = true;
    const offset = typeof fromSec === 'number' ? fromSec % MUSIC_BOX_DURATION : this.startOffset;
    this.startOffset = offset;
    this.startedAt = performance.now() - offset * 1000;

    this.scheduleLoop(offset);
    const firstRemaining = (MUSIC_BOX_DURATION - offset) * 1000;

    this.intervalId = window.setTimeout(() => {
      if (!this.playing) return;
      this.startOffset = 0;
      this.startedAt = performance.now();
      this.scheduleLoop(0);
      this.intervalId = window.setInterval(() => {
        if (!this.playing) return;
        this.startOffset = 0;
        this.startedAt = performance.now();
        this.scheduleLoop(0);
      }, MUSIC_BOX_DURATION * 1000);
    }, Math.max(100, firstRemaining));

    this.tickId = window.setInterval(() => {
      if (!this.playing) return;
      const elapsed = ((performance.now() - this.startedAt) / 1000) % MUSIC_BOX_DURATION;
      this.onProgress?.(elapsed, MUSIC_BOX_DURATION);
    }, 150);
  }

  pause() {
    if (!this.playing) return;
    this.startOffset = ((performance.now() - this.startedAt) / 1000) % MUSIC_BOX_DURATION;
    this.playing = false;
    this.stopTimers();
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  seek(sec: number) {
    const clamped = Math.max(0, Math.min(MUSIC_BOX_DURATION, sec));
    this.startOffset = clamped;
    this.onProgress?.(clamped, MUSIC_BOX_DURATION);
    if (this.playing) {
      this.play(clamped);
    }
  }

  private stopTimers() {
    if (this.intervalId !== null) {
      clearTimeout(this.intervalId);
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.tickId !== null) {
      clearInterval(this.tickId);
      this.tickId = null;
    }
  }

  destroy() {
    this.playing = false;
    this.stopTimers();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
