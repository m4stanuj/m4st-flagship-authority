import { useEffect, useMemo, useState } from "react";
import { Activity, Cpu, Layers, Pause, Play, Radio, Sparkles, Terminal, Users } from "lucide-react";
import { soundEngine } from "../audio/SoundEngine";
import {
  FIFTY_SIX_AGENTS,
  ORBITAL_BAYS,
  SWARM_MISSIONS,
  type AgentPetNode,
  type OrbitalBayId,
} from "../data/brigade";

type ArenaView = "floor" | "roster" | "panorama";

const PANORAMA_SLIDES = [
  {
    id: "station-work",
    title: "Orbital Command Station — 56 Agents Parallel Ops",
    caption: "M4ST Commander orchestrating robotics, reactor router, observatory, and cargo bays from the holographic Earth nexus.",
    src: "/scenes/orbital-station-work.webp",
  },
  {
    id: "station-lineup",
    title: "Full 56-Pet Orbital Cast & Station Deck",
    caption: "All 43 ANG pixel specialists, Hermes Sanctuary animal engineers, Clawd, Codex, Molty, Kiro, Gemini, and M4ST Commander.",
    src: "/scenes/orbital-station-lineup.webp",
  },
  {
    id: "real-brigade",
    title: "Real Stack Brigade Topology",
    caption: "Docker containers, paper-plane MCP relays, orbital router rings, KairoCut film director, and security vaults working in lockstep.",
    src: "/scenes/real-brigade.webp",
  },
  {
    id: "skycity-world",
    title: "SkyCity & Floating Realms World",
    caption: "Connected islands across M4ST Genesis, M4STCLAW Civilization, KairoCut Creative Dimension, and Router Neural Highway.",
    src: "/scenes/skycity-world.webp",
  },
  {
    id: "cast-lineup",
    title: "Official Relative Scale & Cast Silhouette Lineup",
    caption: "M4ST (1.0x), Codex (0.9x), Clawd (0.55x), Molty (0.95x), Kiro (1.1x), OpenCode (0.5x), Gemini CLI (0.45x), Antigravity (1.8x).",
    src: "/pets/cast-lineup.png",
  },
];

function AgentVisual({ agent, compact = false }: { agent: AgentPetNode; compact?: boolean }) {
  if (agent.kind === "pixel-svg" && agent.svgHtml) {
    return (
      <span
        className={`ang-svg-wrap ${compact ? "is-compact" : ""}`}
        style={
          {
            "--m-px": agent.palette.primary,
            "--m-px2": agent.palette.secondary,
            "--m-dark": agent.palette.dark,
            "--m-face": agent.palette.face,
            "--m-ink": "#0b1020",
            "--m-lite": "#e2e8f0",
          } as React.CSSProperties
        }
        dangerouslySetInnerHTML={{ __html: agent.svgHtml }}
      />
    );
  }
  return (
    <img
      src={agent.src}
      alt={agent.name}
      loading="lazy"
      decoding="async"
      width={compact ? 40 : 64}
      height={compact ? 40 : 64}
      className={`pet-raster-img ${agent.tier === "commander" ? "is-commander" : ""}`}
    />
  );
}

export function AgentBrigadeArena() {
  const [view, setView] = useState<ArenaView>("floor");
  const [bayFilter, setBayFilter] = useState<OrbitalBayId | "all">("all");
  const [selectedId, setSelectedId] = useState<string>("hero-m4st");
  const [missionId, setMissionId] = useState<string>("mesh");
  const [stepIdx, setStepIdx] = useState(0);
  const [running, setRunning] = useState(true);
  const [panoramaIdx, setPanoramaIdx] = useState(0);
  const [packetTick, setPacketTick] = useState(0);

  const selectedAgent = useMemo(
    () => FIFTY_SIX_AGENTS.find((a) => a.id === selectedId) ?? FIFTY_SIX_AGENTS[0],
    [selectedId]
  );

  const activeMission = useMemo(
    () => SWARM_MISSIONS.find((m) => m.id === missionId) ?? SWARM_MISSIONS[0],
    [missionId]
  );

  const filteredAgents = useMemo(() => {
    if (bayFilter === "all") return FIFTY_SIX_AGENTS;
    return FIFTY_SIX_AGENTS.filter((a) => a.bay === bayFilter);
  }, [bayFilter]);

  useEffect(() => {
    if (!running || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % activeMission.steps.length);
      setPacketTick((p) => p + 1);
    }, 2100);
    return () => window.clearInterval(timer);
  }, [running, activeMission.steps.length]);

  const currentStep = activeMission.steps[stepIdx] ?? activeMission.steps[0];
  const fromAgent = FIFTY_SIX_AGENTS.find((a) => a.id === currentStep.from) ?? FIFTY_SIX_AGENTS[0];
  const toAgent = FIFTY_SIX_AGENTS.find((a) => a.id === currentStep.to) ?? FIFTY_SIX_AGENTS[1];

  const triggerMission = (id: string) => {
    setMissionId(id);
    setStepIdx(0);
    setPacketTick((p) => p + 1);
    setRunning(true);
    soundEngine.playSfx(id === "overclock" ? "turbo" : "missionStart");
    window.setTimeout(() => soundEngine.playSfx("missionDone"), 950);
  };

  const selectAgent = (agent: AgentPetNode) => {
    setSelectedId(agent.id);
    soundEngine.playSfx("click");
  };

  return (
    <div className="brigade-shell" id="brigade-arena">
      <div className="brigade-header">
        <div className="brigade-tabs" role="tablist" aria-label="56-Agent Brigade Views">
          <button
            type="button"
            role="tab"
            aria-selected={view === "floor"}
            className={`brigade-tab ${view === "floor" ? "is-active" : ""}`}
            onClick={() => {
              soundEngine.playSfx("swipe");
              setView("floor");
            }}
          >
            <Activity size={14} aria-hidden="true" />
            <span>Live Command Floor (56 Pets)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "roster"}
            className={`brigade-tab ${view === "roster" ? "is-active" : ""}`}
            onClick={() => {
              soundEngine.playSfx("swipe");
              setView("roster");
            }}
          >
            <Users size={14} aria-hidden="true" />
            <span>56-Agent Roster Grid</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "panorama"}
            className={`brigade-tab ${view === "panorama" ? "is-active" : ""}`}
            onClick={() => {
              soundEngine.playSfx("swipe");
              setView("panorama");
            }}
          >
            <Layers size={14} aria-hidden="true" />
            <span>Orbital Station Worlds</span>
          </button>
        </div>

        <div className="brigade-status-bar">
          <span className="hud-chip is-live">
            <span className="pulse-dot" aria-hidden="true" />
            {FIFTY_SIX_AGENTS.length} AGENTS COORDINATING
          </span>
          <button
            type="button"
            className="marquee-toggle"
            onClick={() => {
              soundEngine.playSfx("click");
              setRunning((v) => !v);
            }}
          >
            {running ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
            <span>{running ? "Pause Swarm" : "Resume Swarm"}</span>
          </button>
        </div>
      </div>

      {/* Mission Dispatch Toolbar */}
      <div className="mission-bar">
        <span className="mission-label">
          <Radio size={13} aria-hidden="true" /> Dispatch Coordinated Run:
        </span>
        <div className="mission-pills">
          {SWARM_MISSIONS.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`mission-pill ${missionId === m.id ? "is-active" : ""}`}
              onClick={() => triggerMission(m.id)}
            >
              <Sparkles size={12} aria-hidden="true" />
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {view === "floor" && (
        <div className="arena-layout">
          <div className="orbital-floor" aria-label="Interactive 56-agent orbital command floor">
            <img
              src="/scenes/orbital-station-work.webp"
              alt=""
              className="orbital-floor-backdrop"
              aria-hidden="true"
            />
            <div className="orbital-floor-scrim" aria-hidden="true" />

            {/* SVG Coordination Conduits & Animated Packet */}
            <svg className="conduit-layer" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <filter id="glow-packet">
                  <feGaussianBlur stdDeviation="0.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {ORBITAL_BAYS.filter((b) => b.id !== "nexus").map((bay) => {
                const isRoute = activeMission.route.includes(bay.id);
                return (
                  <line
                    key={bay.id}
                    x1="50"
                    y1="50"
                    x2={bay.x}
                    y2={bay.y}
                    stroke={isRoute ? bay.accent : "rgba(255,255,255,0.16)"}
                    strokeWidth={isRoute ? "0.45" : "0.2"}
                    strokeDasharray={isRoute ? "1.6 1.1" : "1 2"}
                    className={isRoute && running ? "conduit-flow" : ""}
                  />
                );
              })}

              {/* Active Handoff Beam between fromAgent and toAgent */}
              <line
                x1={fromAgent.x}
                y1={fromAgent.y}
                x2={toAgent.x}
                y2={toAgent.y}
                stroke="#22d3ee"
                strokeWidth="0.6"
                filter="url(#glow-packet)"
              />
              {running && (
                <circle r="1.25" fill="#f5b749" filter="url(#glow-packet)" key={packetTick}>
                  <animateMotion
                    dur="1.4s"
                    repeatCount="indefinite"
                    path={`M ${fromAgent.x} ${fromAgent.y} L ${toAgent.x} ${toAgent.y}`}
                  />
                </circle>
              )}
            </svg>

            {/* 6 Orbital Cluster Zones */}
            {ORBITAL_BAYS.map((bay) => {
              const isHighlighted = activeMission.route.includes(bay.id);
              return (
                <div
                  key={bay.id}
                  className={`bay-zone ${isHighlighted ? "is-lit" : ""}`}
                  style={
                    {
                      left: `${bay.x}%`,
                      top: `${bay.y}%`,
                      width: `${bay.w}%`,
                      height: `${bay.h}%`,
                      "--bay-accent": bay.accent,
                    } as React.CSSProperties
                  }
                >
                  <div className="bay-tag">
                    <span className="bay-dot" />
                    <strong>{bay.title}</strong>
                    <small>{bay.endpoint}</small>
                  </div>
                </div>
              );
            })}

            {/* ALL 56 PETS ACTUALLY WORKING IN THEIR BAYS */}
            {FIFTY_SIX_AGENTS.map((agent, idx) => {
              const isLead = activeMission.leadIds.includes(agent.id);
              const isSelected = selectedAgent.id === agent.id;
              const isSender = currentStep.from === agent.id;
              const isReceiver = currentStep.to === agent.id;

              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => selectAgent(agent)}
                  onMouseEnter={() => soundEngine.playSfx("hover")}
                  title={`${agent.name} — ${agent.role}`}
                  aria-label={`Inspect ${agent.name} (${agent.role})`}
                  className={`pet-actor tier-${agent.tier} ${isLead ? "is-lead" : ""} ${isSelected ? "is-selected" : ""} ${isSender || isReceiver ? "is-active-handoff" : ""} ${running ? "is-animated" : ""}`}
                  style={
                    {
                      left: `${agent.x}%`,
                      top: `${agent.y}%`,
                      "--anim-delay": `${(idx % 9) * -0.35}s`,
                      "--pet-accent": agent.palette.primary,
                    } as React.CSSProperties
                  }
                >
                  <AgentVisual agent={agent} compact={agent.tier === "specialist"} />
                  {(isSelected || isSender || isReceiver || agent.tier === "commander") && (
                    <span className="pet-label">
                      {agent.tier === "commander" ? ">_M4ST" : agent.name.split(" ")[0]}
                    </span>
                  )}
                  {isSender && <span className="pet-bubble">SEND</span>}
                  {isReceiver && <span className="pet-bubble is-rx">EXEC</span>}
                </button>
              );
            })}
          </div>

          {/* Right Live Inspector & Coord Console */}
          <aside className="arena-sidebar" aria-label="Selected Agent and Oracle Coordination Console">
            <div className="inspector-card">
              <div className="inspector-top">
                <div className="inspector-avatar">
                  <AgentVisual agent={selectedAgent} />
                </div>
                <div>
                  <div className="inspector-kicker">
                    UNIT #{String(selectedAgent.index).padStart(2, "0")} / 56 · {selectedAgent.badge}
                  </div>
                  <h3 className="inspector-name">{selectedAgent.name}</h3>
                  <div className="inspector-role">{selectedAgent.role}</div>
                </div>
              </div>
              <p className="inspector-task">{selectedAgent.task}</p>
              <div className="inspector-links">
                <span className="est-label">Coordinates directly with:</span>
                <div className="chips">
                  {selectedAgent.coordinatesWith.map((pid) => {
                    const p = FIFTY_SIX_AGENTS.find((a) => a.id === pid);
                    if (!p) return null;
                    return (
                      <button
                        key={pid}
                        type="button"
                        className="chip chip-btn"
                        onClick={() => selectAgent(p)}
                      >
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="coord-console">
              <div className="terminal-top">
                <span>
                  <Terminal size={12} aria-hidden="true" /> ORACLE COORD TRACE (SIMULATED)
                </span>
                <span className="hud-chip-mini">{activeMission.label}</span>
              </div>
              <div className="coord-steps">
                {activeMission.steps.map((s, i) => {
                  const active = i === stepIdx;
                  const fName = FIFTY_SIX_AGENTS.find((a) => a.id === s.from)?.name ?? s.from;
                  const tName = FIFTY_SIX_AGENTS.find((a) => a.id === s.to)?.name ?? s.to;
                  return (
                    <div key={i} className={`coord-step ${active ? "is-current" : ""}`}>
                      <div className="coord-route">
                        <span>{fName}</span>
                        <span>→</span>
                        <span>{tName}</span>
                      </div>
                      <code>$ {s.cmd}</code>
                      <div className="coord-res">{s.result}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}

      {view === "roster" && (
        <div className="roster-wrap">
          <div className="roster-filters">
            <button
              type="button"
              className={`est-pill ${bayFilter === "all" ? "selected" : ""}`}
              onClick={() => {
                soundEngine.playSfx("click");
                setBayFilter("all");
              }}
            >
              All 56 Pets
            </button>
            {ORBITAL_BAYS.map((b) => (
              <button
                key={b.id}
                type="button"
                className={`est-pill ${bayFilter === b.id ? "selected" : ""}`}
                onClick={() => {
                  soundEngine.playSfx("click");
                  setBayFilter(b.id);
                }}
              >
                {b.title}
              </button>
            ))}
          </div>

          <div className="roster-grid">
            {filteredAgents.map((agent) => (
              <button
                key={agent.id}
                type="button"
                className={`roster-card ${selectedAgent.id === agent.id ? "is-selected" : ""}`}
                onClick={() => {
                  selectAgent(agent);
                  setView("floor");
                }}
              >
                <div className="roster-sprite">
                  <AgentVisual agent={agent} />
                </div>
                <div className="roster-meta">
                  <div className="tag-line">
                    <span>#{String(agent.index).padStart(2, "0")}</span>
                    <span>{agent.bay}</span>
                  </div>
                  <div className="roster-name">{agent.name}</div>
                  <div className="roster-role">{agent.role}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {view === "panorama" && (
        <div className="panorama-wrap">
          <div className="panorama-stage">
            <img
              src={PANORAMA_SLIDES[panoramaIdx].src}
              alt={PANORAMA_SLIDES[panoramaIdx].title}
              width={1600}
              height={900}
              className="panorama-img"
            />
            <div className="panorama-caption">
              <div>
                <span className="sec-kicker">
                  <Cpu size={12} aria-hidden="true" style={{ display: "inline", marginRight: 6 }} />
                  Verified Concept &amp; Cast Artwork
                </span>
                <h3>{PANORAMA_SLIDES[panoramaIdx].title}</h3>
                <p>{PANORAMA_SLIDES[panoramaIdx].caption}</p>
              </div>
              <div className="panorama-thumbs">
                {PANORAMA_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`panorama-btn ${panoramaIdx === idx ? "is-active" : ""}`}
                    onClick={() => {
                      soundEngine.playSfx("swipe");
                      setPanoramaIdx(idx);
                    }}
                  >
                    {idx + 1}. {s.title.split("—")[0].trim()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
