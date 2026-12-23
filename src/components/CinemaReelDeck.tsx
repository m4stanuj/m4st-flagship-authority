import { useState } from "react";
import { Film, PlayCircle, Sparkles } from "lucide-react";
import { soundEngine } from "../audio/SoundEngine";

const REELS = [
  {
    id: "mastclaw",
    title: "M4STCLAW Autonomous Mesh OS",
    tag: "Coder -> Auditor -> Tester",
    metric: "20 FastMCP Tools · 0.0 GB VRAM",
    src: "/reels/mastclaw-mesh.mp4",
    poster: "/scenes/mastclaw-hero.webp",
    summary: "11-provider failover waterfall, 3-tier SQLite memory, and multi-agent verification loop running headless.",
  },
  {
    id: "oracle",
    title: "Oracle 24/7 Autonomous Jarvis",
    tag: "Cloud infrastructure · systemd",
    metric: "Queue-First + Artifact Gate",
    src: "/reels/oracle-24x7.mp4",
    poster: "/scenes/command-room.webp",
    summary: "Daily autonomous recon, memory reflection, and night-shift execution on Oracle Cloud Free Tier.",
  },
  {
    id: "kairocut",
    title: "KairoCut AI Video Director",
    tag: "FFprobe + WhisperX + 48kHz SFX",
    metric: "Beat-Sync & Silence Trim",
    src: "/reels/kairocut-director.mp4",
    poster: "/scenes/kairocut-creative.webp",
    summary: "Agentic rough-cut director extracting beat cues, removing retakes, burning captions, and rendering via libx264.",
  },
  {
    id: "skycity",
    title: "3D SkyCity MetaPortfolio",
    tag: "Three.js + Rapier3D + Spatial Audio",
    metric: "Walkable World Portfolio",
    src: "/reels/skycity-3d.mp4",
    poster: "/scenes/skycity-world.webp",
    summary: "Interactive 3D city where every project is a district and AI pets roam & collaborate in real time.",
  },
  {
    id: "mast",
    title: "MAST One-Command Bootstrapper",
    tag: "6 Agent Hosts · 28 Skills",
    metric: "Cross-IDE Capability Layer",
    src: "/reels/mast-terminal.mp4",
    poster: "/scenes/mastclaw-arch3d.webp",
    summary: "Non-destructive installer wiring MCP tools, persistent memory, and routing across Antigravity, OpenCode, Claude Code, and Codex.",
  },
  {
    id: "osint",
    title: "CAI-OSINT Scope-Locked Recon",
    tag: "Fail-Closed Allowlist Guard",
    metric: "100% Authorized Targets",
    src: "/reels/cai-osint.mp4",
    poster: "/media/cai_recon_pipeline_v3.webp",
    summary: "Passive DNS/TLS inspection, security header grading, and automated executive Markdown audit exports.",
  },
];

const PET_EXPRESSIONS = [
  { id: "01_idle_ready", label: "Idle Ready" },
  { id: "02_wave_greeting", label: "Wave Greet" },
  { id: "05_turbo_boost", label: "Turbo Boost" },
  { id: "12_coding_focus", label: "Coding Focus" },
  { id: "13_blueprint_inspect", label: "Blueprint Audit" },
  { id: "03_voice_eq", label: "Voice EQ" },
  { id: "04_dj_music_vibe", label: "DJ Music" },
  { id: "18_overclock_fire", label: "Overclock Fire" },
  { id: "21_ninja_stealth", label: "Ninja Stealth" },
  { id: "22_mindblown_galaxy", label: "Galaxy Brain" },
  { id: "23_deal_with_it_shades", label: "Deal With It" },
  { id: "14_victory_crown", label: "Victory Crown" },
];

export function CinemaReelDeck() {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [exprIdx, setExprIdx] = useState(0);

  const activeReel = REELS[activeReelIdx];
  const activeExpr = PET_EXPRESSIONS[exprIdx];

  return (
    <div className="cinema-grid">
      <div className="cinema-player-card">
        <div className="cinema-head">
          <div>
            <span className="sec-kicker">
              <Film size={12} aria-hidden="true" style={{ display: "inline", marginRight: 6 }} />
              Real Product Film Deck
            </span>
            <h3 className="card-title">{activeReel.title}</h3>
          </div>
          <span className="chip">{activeReel.metric}</span>
        </div>

        <div className="cinema-video-wrap">
          <video
            key={activeReel.src}
            src={activeReel.src}
            poster={activeReel.poster}
            controls
            playsInline
            preload="metadata"
            className="cinema-video"
            onPlay={() => soundEngine.playSfx("whoosh")}
          />
        </div>

        <p className="card-desc" style={{ marginTop: 12 }}>
          {activeReel.summary}
        </p>

        <div className="reel-selector-grid">
          {REELS.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              className={`reel-pill ${idx === activeReelIdx ? "is-active" : ""}`}
              onClick={() => {
                soundEngine.playSfx("swipe");
                setActiveReelIdx(idx);
              }}
            >
              <PlayCircle size={13} aria-hidden="true" />
              <span>{r.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="pet-studio-card">
        <div className="cinema-head">
          <div>
            <span className="sec-kicker">
              <Sparkles size={12} aria-hidden="true" style={{ display: "inline", marginRight: 6 }} />
              Official M4ST Pet Mood Pack
            </span>
            <h3 className="card-title">24-Expression OLED Visor</h3>
          </div>
          <span className="chip">00_M4ST_Pet_Official</span>
        </div>

        <div className="pet-stage-preview">
          <img
            src={`/pets/m4st/expr/${activeExpr.id}.webp`}
            alt={`M4ST Pet expression ${activeExpr.label}`}
            width={220}
            height={220}
            className="pet-expr-hero"
          />
          <div className="pet-expr-badge">{activeExpr.label}</div>
        </div>

        <div className="expr-chip-grid">
          {PET_EXPRESSIONS.map((e, idx) => (
            <button
              key={e.id}
              type="button"
              className={`expr-mini-btn ${idx === exprIdx ? "is-active" : ""}`}
              onClick={() => {
                soundEngine.playSfx("click");
                setExprIdx(idx);
              }}
            >
              {e.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
