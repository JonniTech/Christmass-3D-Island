// Polyphonic Web Audio API Christmas Playlist Engine
// Plays 4 classic public-domain Christmas songs with warm music-box bells + festive harmony chords

export interface ChristmasTrack {
  id: string;
  title: string;
  tempoBpm: number;
  // [melodyFreq (0 = rest), harmonyFreq (0 = none), beats]
  notes: Array<[number, number, number]>;
}

// Note frequencies (Hz)
const N = {
  R: 0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

export const CHRISTMAS_PLAYLIST: ChristmasTrack[] = [
  {
    id: "jingle-bells",
    title: "Jingle Bells",
    tempoBpm: 162,
    notes: [
      [N.E4, N.C4, 1], [N.E4, 0, 1], [N.E4, N.G3, 2],
      [N.E4, N.C4, 1], [N.E4, 0, 1], [N.E4, N.G3, 2],
      [N.E4, N.C4, 1], [N.G4, 0, 1], [N.C4, N.G3, 1.5], [N.D4, 0, 0.5],
      [N.E4, N.C4, 3],
      [N.F4, N.A3, 1], [N.F4, 0, 1], [N.F4, N.C4, 1.5], [N.F4, 0, 0.5],
      [N.F4, N.G3, 1], [N.E4, 0, 1], [N.E4, N.C4, 1], [N.E4, 0, 0.5], [N.E4, 0, 0.5],
      [N.E4, N.D4, 1], [N.D4, 0, 1], [N.D4, N.G3, 1], [N.E4, 0, 1],
      [N.D4, N.G3, 2], [N.G4, N.B3, 2],
      [N.E4, N.C4, 1], [N.E4, 0, 1], [N.E4, N.G3, 2],
      [N.E4, N.C4, 1], [N.E4, 0, 1], [N.E4, N.G3, 2],
      [N.E4, N.C4, 1], [N.G4, 0, 1], [N.C4, N.G3, 1.5], [N.D4, 0, 0.5],
      [N.E4, N.C4, 3],
      [N.F4, N.A3, 1], [N.F4, 0, 1], [N.F4, N.C4, 1.5], [N.F4, 0, 0.5],
      [N.F4, N.G3, 1], [N.E4, 0, 1], [N.E4, N.C4, 1], [N.E4, 0, 0.5], [N.E4, 0, 0.5],
      [N.G4, N.B3, 1], [N.G4, 0, 1], [N.F4, N.G3, 1], [N.D4, 0, 1],
      [N.C4, N.G3, 3.5],
    ],
  },
];

type TrackListener = (track: ChristmasTrack, isSoundOn: boolean) => void;

class ChristmasAudioEngine {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private running = false;
  private userMuted = false; // Sound is ON by default!
  private trackIndex = 0;
  private noteIndex = 0;
  private listeners = new Set<TrackListener>();

  public subscribe(fn: TrackListener): () => void {
    this.listeners.add(fn);
    fn(this.getCurrentTrack(), !this.userMuted);
    return () => this.listeners.delete(fn);
  }

  private emit(): void {
    const track = this.getCurrentTrack();
    this.listeners.forEach((fn) => fn(track, !this.userMuted));
  }

  public getCurrentTrack(): ChristmasTrack {
    return CHRISTMAS_PLAYLIST[this.trackIndex % CHRISTMAS_PLAYLIST.length];
  }

  public isSoundOn(): boolean {
    return !this.userMuted;
  }

  public isAudible(): boolean {
    return this.running && this.ctx?.state === "running";
  }

  public isUserMuted(): boolean {
    return this.userMuted;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  public async tryAutoplay(): Promise<boolean> {
    if (this.userMuted) return false;
    if (this.isAudible()) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      if ((ctx.state as string) === "running") {
        if (!this.running) {
          this.running = true;
          this.scheduleNext();
        }
        this.emit();
        return true;
      }
    } catch {
      // Browser waits for first tap/click gesture
    }
    return false;
  }

  public start(): void {
    this.userMuted = false;
    this.emit();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const beginPlayback = () => {
      if (this.userMuted) return;
      if ((ctx.state as string) === "running" && !this.running) {
        this.running = true;
        this.scheduleNext();
      }
    };

    if (ctx.state === "suspended") {
      void ctx.resume().then(beginPlayback).catch(() => {});
    } else {
      beginPlayback();
    }
  }

  public stop(): void {
    this.userMuted = true;
    this.running = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    this.emit();
  }

  public toggle(): void {
    if (this.userMuted) {
      this.start();
    } else if (!this.isAudible()) {
      // Sound is default ON, but mobile browser hadn't unlocked AudioContext yet -> unlock now!
      this.start();
    } else {
      this.stop();
    }
  }

  private scheduleNext(): void {
    if (!this.running || this.userMuted || !this.ctx || this.ctx.state !== "running") {
      this.running = false;
      return;
    }
    const track = this.getCurrentTrack();
    if (this.noteIndex >= track.notes.length) {
      this.noteIndex = 0;
      this.timer = window.setTimeout(() => this.scheduleNext(), 460);
      return;
    }

    const [melody, harmony, beats] = track.notes[this.noteIndex];
    const secPerBeat = 60 / track.tempoBpm;
    const dur = beats * secPerBeat;

    if (melody > 0) {
      this.playTone(melody * 2, dur, 0.065, "sine");
      this.playTone(melody * 4, dur * 0.65, 0.02, "triangle");
    }
    if (harmony > 0) {
      this.playTone(harmony, dur * 1.25, 0.036, "triangle");
    }

    this.noteIndex++;
    this.timer = window.setTimeout(() => this.scheduleNext(), dur * 1000);
  }

  private playTone(
    freq: number,
    dur: number,
    peakGain: number,
    wave: OscillatorType
  ): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.36);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + dur + 0.4);
  }
}

export const christmasAudio = new ChristmasAudioEngine();
