import { useEffect, useState } from "react";
import { Disc3, Music, Volume2, VolumeX } from "lucide-react";
import { BGM_TRACKS, soundEngine, type BgmTrackId } from "../audio/SoundEngine";

export function AudioDeck() {
  const [state, setState] = useState(() => soundEngine.getState());
  const [bars, setBars] = useState<number[]>([0.2, 0.2, 0.2, 0.2, 0.2]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    return soundEngine.subscribe(() => setState(soundEngine.getState()));
  }, []);

  useEffect(() => {
    if (!state.bgmPlaying) {
      setBars([0.18, 0.22, 0.18, 0.24, 0.18]);
      return;
    }
    let raf = 0;
    const tick = () => {
      setBars(soundEngine.getVisualizerBars(5));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state.bgmPlaying]);

  return (
    <div className="audio-deck-wrap">
      <button
        type="button"
        className={`audio-pill ${state.bgmPlaying ? "is-live" : ""}`}
        onClick={() => void soundEngine.toggleBgm()}
        aria-label={state.bgmPlaying ? "Pause station soundtrack" : "Play station soundtrack"}
        title={state.bgmPlaying ? `Playing ${state.currentTrack.title}` : "Start M4ST Station Radio (BGM + SFX)"}
      >
        <Disc3 size={14} className={state.bgmPlaying ? "spin-slow" : ""} aria-hidden="true" />
        <span className="eq-bars" aria-hidden="true">
          {bars.map((v, i) => (
            <span key={i} style={{ transform: `scaleY(${v.toFixed(2)})` }} />
          ))}
        </span>
        <span className="audio-pill-label">
          {state.bgmPlaying ? state.currentTrack.title : "Sound Off"}
        </span>
      </button>

      <button
        type="button"
        className="audio-sub-btn"
        onClick={() => {
          soundEngine.playSfx("click");
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-label="Open radio stations and SFX controls"
        title="Radio Stations & SFX"
      >
        <Music size={14} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="audio-sub-btn"
        onClick={() => soundEngine.toggleSfx()}
        aria-label={state.sfxEnabled ? "Mute UI SFX" : "Enable UI SFX"}
        title={state.sfxEnabled ? "UI SFX On" : "UI SFX Muted"}
      >
        {state.sfxEnabled ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
      </button>

      {open && (
        <div className="audio-popover" role="dialog" aria-label="M4ST Station Audio Deck">
          <div className="audio-pop-head">
            <span>Station Radio Deck</span>
            <span>Real MP3 + 48kHz SFX</span>
          </div>
          <div className="audio-track-list">
            {BGM_TRACKS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`audio-track-btn ${state.trackId === t.id ? "active" : ""}`}
                onClick={() => void soundEngine.selectTrack(t.id as BgmTrackId)}
              >
                <span>{t.title}</span>
                <small>{t.subtitle}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
