export type BgmTrackId = "lofi" | "night" | "phonk" | "sky";

export type SfxId =
  | "click"
  | "hover"
  | "swipe"
  | "whoosh"
  | "zip"
  | "missionStart"
  | "missionDone"
  | "turbo";

export interface BgmTrack {
  id: BgmTrackId;
  title: string;
  subtitle: string;
  src: string;
}

export const BGM_TRACKS: BgmTrack[] = [
  { id: "lofi", title: "Lo-Fi Skyline", subtitle: "Orbital Focus", src: "/audio/lofi-skyline.mp3" },
  { id: "night", title: "Oracle Night Drive", subtitle: "24/7 Ops", src: "/audio/gta-night-drive.mp3" },
  { id: "phonk", title: "Overclock Drift", subtitle: "56-Agent Turbo", src: "/audio/phonk-drift.mp3" },
  { id: "sky", title: "Sky Atelier FM", subtitle: "Horizon", src: "/audio/sky-radio.mp3" },
];

const SFX_MAP: Record<SfxId, { src: string; volume: number }> = {
  click: { src: "/audio/sfx-click.wav", volume: 0.42 },
  hover: { src: "/audio/sfx-hover.wav", volume: 0.18 },
  swipe: { src: "/audio/sfx-swipe.wav", volume: 0.34 },
  whoosh: { src: "/audio/sfx-whoosh.wav", volume: 0.36 },
  zip: { src: "/audio/sfx-zip.wav", volume: 0.35 },
  missionStart: { src: "/audio/sfx-mission-start.mp3", volume: 0.48 },
  missionDone: { src: "/audio/sfx-mission-done.mp3", volume: 0.5 },
  turbo: { src: "/audio/sfx-turbo.mp3", volume: 0.44 },
};

class SoundEngine {
  private bgm: HTMLAudioElement | null = null;
  private trackId: BgmTrackId = "lofi";
  private bgmPlaying = false;
  private sfxEnabled = true;
  private lastHoverTs = 0;
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private freqBins = new Uint8Array(16);
  private listeners = new Set<() => void>();

  constructor() {
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden && this.bgm && !this.bgm.paused) {
          this.bgm.pause();
        } else if (!document.hidden && this.bgmPlaying && this.bgm?.paused) {
          void this.bgm.play().catch(() => {});
        }
      });
    }
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    for (const fn of this.listeners) fn();
  }

  private ensureBgm(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.bgm) {
      const track = BGM_TRACKS.find((t) => t.id === this.trackId) ?? BGM_TRACKS[0];
      const audio = new Audio(track.src);
      audio.loop = true;
      audio.volume = 0.28;
      audio.preload = "none";
      this.bgm = audio;
    }
    return this.bgm;
  }

  private ensureAnalyser() {
    if (typeof window === "undefined" || !this.bgm || this.analyser) return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx();
      this.sourceNode = this.ctx.createMediaElementSource(this.bgm);
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 32;
      this.sourceNode.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    } catch {
      // Fallback safely if WebAudio context is blocked
    }
  }

  async toggleBgm(): Promise<boolean> {
    const audio = this.ensureBgm();
    if (!audio) return false;
    this.ensureAnalyser();
    if (this.ctx?.state === "suspended") {
      await this.ctx.resume().catch(() => {});
    }
    if (this.bgmPlaying) {
      audio.pause();
      this.bgmPlaying = false;
      this.playSfx("swipe");
    } else {
      try {
        await audio.play();
        this.bgmPlaying = true;
        this.playSfx("zip");
      } catch {
        this.bgmPlaying = false;
      }
    }
    this.emit();
    return this.bgmPlaying;
  }

  async selectTrack(id: BgmTrackId): Promise<void> {
    this.trackId = id;
    const track = BGM_TRACKS.find((t) => t.id === id) ?? BGM_TRACKS[0];
    const audio = this.ensureBgm();
    if (!audio) return;
    const wasPlaying = this.bgmPlaying;
    audio.src = track.src;
    audio.load();
    this.playSfx("swipe");
    if (wasPlaying) {
      this.ensureAnalyser();
      if (this.ctx?.state === "suspended") {
        await this.ctx.resume().catch(() => {});
      }
      await audio.play().catch(() => {});
    }
    this.emit();
  }

  toggleSfx(): boolean {
    this.sfxEnabled = !this.sfxEnabled;
    if (this.sfxEnabled) this.playSfx("click");
    this.emit();
    return this.sfxEnabled;
  }

  playSfx(id: SfxId): void {
    if (typeof window === "undefined" || !this.sfxEnabled || document.hidden) return;
    if (id === "hover") {
      const now = performance.now();
      if (now - this.lastHoverTs < 140) return;
      this.lastHoverTs = now;
    }
    const cfg = SFX_MAP[id];
    try {
      const el = new Audio(cfg.src);
      el.volume = cfg.volume;
      void el.play().catch(() => {});
    } catch {
      // Ignore autoplay blocks prior to interaction
    }
  }

  getVisualizerBars(count = 6): number[] {
    if (!this.bgmPlaying) return Array.from({ length: count }, () => 0.18);
    if (this.analyser) {
      this.analyser.getByteFrequencyData(this.freqBins);
      return Array.from({ length: count }, (_, idx) => {
        const val = this.freqBins[(idx * 2) % this.freqBins.length] ?? 40;
        return Math.max(0.2, Math.min(1, val / 220));
      });
    }
    const t = performance.now() * 0.006;
    return Array.from({ length: count }, (_, idx) => 0.35 + 0.55 * Math.abs(Math.sin(t + idx * 0.9)));
  }

  getState() {
    return {
      bgmPlaying: this.bgmPlaying,
      trackId: this.trackId,
      sfxEnabled: this.sfxEnabled,
      currentTrack: BGM_TRACKS.find((t) => t.id === this.trackId) ?? BGM_TRACKS[0],
    };
  }
}

export const soundEngine = new SoundEngine();
