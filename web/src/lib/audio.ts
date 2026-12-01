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
    tempoBpm: 196,
    notes: [
      [N.E4, N.C4, 1], [N.E4, 0, 1], [N.E4, N.G3, 2],
      [N.E4, N.C4, 1], [N.E4, 0, 1], [N.E4, N.G3, 2],
      [N.E4, N.C4, 1], [N.G4, 0, 1], [N.C4, N.G3, 1.5], [N.D4, 0, 0.5],
      [N.E4, N.C4, 2], [0, N.G3, 1],
      [N.F4, N.A3, 1], [N.F4, 0, 1], [N.F4, N.C4, 1.5], [N.F4, 0, 0.5],
      [N.F4, N.G3, 1], [N.E4, 0, 1], [N.E4, N.C4, 1], [N.E4, 0, 0.5], [N.E4, 0, 0.5],
      [N.E4, N.D4, 1], [N.D4, 0, 1], [N.D4, N.G3, 1], [N.E4, 0, 1],
      [N.D4, N.G3, 2], [N.G4, N.B3, 2],
      [N.E4, N.C4, 1], [N.E4, 0, 1], [N.E4, N.G3, 2],
      [N.E4, N.C4, 1], [N.E4, 0, 1], [N.E4, N.G3, 2],
      [N.E4, N.C4, 1], [N.G4, 0, 1], [N.C4, N.G3, 1.5], [N.D4, 0, 0.5],
      [N.E4, N.C4, 2], [0, N.G3, 1],
      [N.F4, N.A3, 1], [N.F4, 0, 1], [N.F4, N.C4, 1.5], [N.F4, 0, 0.5],
      [N.F4, N.G3, 1], [N.E4, 0, 1], [N.E4, N.C4, 1], [N.E4, 0, 0.5], [N.E4, 0, 0.5],
      [N.G4, N.B3, 1], [N.G4, 0, 1], [N.F4, N.G3, 1], [N.D4, 0, 1],
      [N.C4, N.G3, 3],
    ],
  },
  {
    id: "we-wish-you",
    title: "We Wish You a Merry Christmas",
    tempoBpm: 184,
    notes: [
      [N.G4, N.C4, 1],
      [N.C5, N.E4, 1], [N.C5, 0, 0.5], [N.D5, 0, 0.5], [N.C5, N.G4, 0.5], [N.B4, 0, 0.5],
      [N.A4, N.F4, 1], [N.A4, 0, 1], [N.A4, N.C4, 1],
      [N.D5, N.G4, 1], [N.D5, 0, 0.5], [N.E5, 0, 0.5], [N.D5, N.B4, 0.5], [N.C5, 0, 0.5],
      [N.B4, N.G4, 1], [N.G4, 0, 1], [N.G4, N.B3, 1],
      [N.E5, N.C5, 1], [N.E5, 0, 0.5], [N.F5, 0, 0.5], [N.E5, N.G4, 0.5], [N.D5, 0, 0.5],
      [N.C5, N.A4, 1], [N.A4, 0, 1], [N.G4, N.C4, 0.5], [N.G4, 0, 0.5],
      [N.A4, N.F4, 1], [N.D5, N.G4, 1], [N.B4, N.G4, 1],
      [N.C5, N.E4, 2], [N.G4, N.C4, 1],
      [N.C5, N.E4, 1], [N.C5, 0, 1], [N.C5, N.G4, 1],
      [N.B4, N.G4, 2], [N.B4, 0, 1],
      [N.C5, N.E4, 1], [N.B4, 0, 1], [N.A4, N.F4, 1],
      [N.G4, N.B3, 2], [N.D5, N.G4, 1],
      [N.E5, N.C5, 1], [N.D5, 0, 0.5], [N.D5, 0, 0.5], [N.C5, N.G4, 0.5], [N.C5, 0, 0.5],
      [N.G5, N.C5, 1], [N.G4, N.E4, 1], [N.G4, 0, 0.5], [N.G4, 0, 0.5],
      [N.A4, N.F4, 1], [N.D5, N.G4, 1], [N.B4, N.G4, 1],
      [N.C5, N.E4, 2.5],
    ],
  },
  {
    id: "deck-the-halls",
    title: "Deck the Halls",
    tempoBpm: 192,
    notes: [
      [N.G4, N.C4, 1.5], [N.F4, 0, 0.5], [N.E4, N.C4, 1], [N.D4, 0, 1],
      [N.C4, N.G3, 1], [N.D4, 0, 1], [N.E4, N.C4, 1], [N.C4, 0, 1],
      [N.D4, N.G3, 0.5], [N.E4, 0, 0.5], [N.F4, N.A3, 0.5], [N.D4, 0, 0.5],
      [N.E4, N.C4, 1.5], [N.D4, 0, 0.5], [N.C4, N.G3, 1], [N.B3, 0, 1],
      [N.C4, N.G3, 2.5], [N.R, 0, 0.5],
      [N.G4, N.C4, 1.5], [N.F4, 0, 0.5], [N.E4, N.C4, 1], [N.D4, 0, 1],
      [N.C4, N.G3, 1], [N.D4, 0, 1], [N.E4, N.C4, 1], [N.C4, 0, 1],
      [N.D4, N.G3, 0.5], [N.E4, 0, 0.5], [N.F4, N.A3, 0.5], [N.D4, 0, 0.5],
      [N.E4, N.C4, 1.5], [N.D4, 0, 0.5], [N.C4, N.G3, 1], [N.B3, 0, 1],
      [N.C4, N.G3, 2.5],
    ],
  },
  {
    id: "silent-night",
    title: "Silent Night",
    tempoBpm: 146,
    notes: [
      [N.G4, N.C4, 1.5], [N.A4, 0, 0.5], [N.G4, N.E4, 1],
      [N.E4, N.C4, 2.5],
      [N.G4, N.C4, 1.5], [N.A4, 0, 0.5], [N.G4, N.E4, 1],
      [N.E4, N.C4, 2.5],
      [N.D5, N.G4, 2], [N.D5, 0, 1],
      [N.B4, N.G4, 2.5],
      [N.C5, N.E4, 2], [N.C5, 0, 1],
      [N.G4, N.C4, 2.5],
      [N.A4, N.F4, 2], [N.A4, 0, 1],
      [N.C5, N.F4, 1.5], [N.B4, 0, 0.5], [N.A4, N.C4, 1],
      [N.G4, N.E4, 1.5], [N.A4, 0, 0.5], [N.G4, N.C4, 1],
      [N.E4, N.C4, 2.5],
      [N.D5, N.G4, 2], [N.D5, 0, 1],
      [N.F5, N.B4, 1.5], [N.D5, 0, 0.5], [N.B4, N.G4, 1],
      [N.C5, N.E4, 2.5],
      [N.E5, N.G4, 2.5],
      [N.C5, N.E4, 1], [N.G4, N.C4, 1], [N.E4, 0, 1],
      [N.G4, N.B3, 1.5], [N.F4, 0, 0.5], [N.D4, N.G3, 1],
      [N.C4, N.G3, 3],
    ],
  },
];

type TrackListener = (track: ChristmasTrack, isPlaying: boolean) => void;

class ChristmasAudioEngine {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private playing = false;
  private userMuted = false;
  private trackIndex = 0;
  private noteIndex = 0;
  private listeners = new Set<TrackListener>();

  public subscribe(fn: TrackListener): () => void {
    this.listeners.add(fn);
    fn(this.getCurrentTrack(), this.playing);
    return () => this.listeners.delete(fn);
  }

  private emit(): void {
    const track = this.getCurrentTrack();
    this.listeners.forEach((fn) => fn(track, this.playing));
  }

  public getCurrentTrack(): ChristmasTrack {
    return CHRISTMAS_PLAYLIST[this.trackIndex % CHRISTMAS_PLAYLIST.length];
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public isUserMuted(): boolean {
    return this.userMuted;
  }

  public async tryAutoplay(): Promise<boolean> {
    if (this.userMuted || this.playing) return this.playing;
    if (typeof window === "undefined") return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    try {
      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }
      if (this.ctx.state === "running") {
        this.playing = true;
        this.emit();
        this.scheduleNext();
        return true;
      }
    } catch {
      // Autoplay blocked until first user gesture
    }
    return false;
  }

  public start(): void {
    this.userMuted = false;
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    if (!this.playing) {
      this.playing = true;
      this.emit();
      this.scheduleNext();
    }
  }

  public stop(): void {
    this.userMuted = true;
    this.playing = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    this.emit();
  }

  public nextTrack(): void {
    this.trackIndex = (this.trackIndex + 1) % CHRISTMAS_PLAYLIST.length;
    this.noteIndex = 0;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    if (!this.playing) {
      this.start();
    } else {
      this.emit();
      this.scheduleNext();
    }
  }

  private scheduleNext(): void {
    if (!this.playing || !this.ctx) return;
    const track = this.getCurrentTrack();
    if (this.noteIndex >= track.notes.length) {
      // Snappy transition to next Christmas beat!
      this.trackIndex = (this.trackIndex + 1) % CHRISTMAS_PLAYLIST.length;
      this.noteIndex = 0;
      this.emit();
      this.timer = window.setTimeout(() => this.scheduleNext(), 320);
      return;
    }

    const [melody, harmony, beats] = track.notes[this.noteIndex];
    const secPerBeat = 60 / track.tempoBpm;
    const dur = beats * secPerBeat;

    if (melody > 0) {
      this.playTone(melody * 2, dur, 0.068, "sine");
      this.playTone(melody * 4, dur * 0.65, 0.022, "triangle"); // crisp bell shimmer
    }
    if (harmony > 0) {
      this.playTone(harmony, dur * 1.25, 0.038, "triangle"); // warm bouncy chord pad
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
