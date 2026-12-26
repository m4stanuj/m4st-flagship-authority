import { useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Check, Copy, Cpu, PlayCircle, Terminal } from "lucide-react";

type WorkbenchTab = "demos" | "terminal" | "topology";

interface SystemsWorkbenchProps {
  onNotify: (msg: string) => void;
  vitals: { lcpMs?: number; cls?: number; inpMs?: number };
}

const DEMO_CARDS = [
  {
    id: "M4STCLAW",
    title: "M4STCLAW Operator Runtime",
    tag: "Dual-Engine Orchestration",
    src: "/media/mast_operator_v3.webp",
    alt: "M4STCLAW animated execution control plane",
    metric: "19 MCPs · 0.0 GB VRAM",
    repoUrl: "https://github.com/m4stanuj/M4STCLAW",
  },
  {
    id: "cai-osint",
    title: "cai-osint Scope Pipeline",
    tag: "Allowlist Perimeter Recon",
    src: "/media/cai_recon_pipeline_v3.webp",
    alt: "cai-osint scope-validated defensive audit demo",
    metric: "100% Allowlist Gated",
    repoUrl: "https://github.com/m4stanuj/cai-osint",
  },
  {
    id: "openwork",
    title: "OpenWork Control Plane",
    tag: "Multi-IDE MCP Sync",
    src: "/media/openwork_control_plane_v3.webp",
    alt: "OpenWork workspace sync demonstration",
    metric: "Zero-Restart IDE Sync",
    repoUrl: "https://github.com/m4stanuj/openwork",
  },
  {
    id: "LeadSniper",
    title: "LeadSniper Intent Engine",
    tag: "B2B Signal Extraction",
    src: "/media/leadsniper_intent_engine_v3.webp",
    alt: "LeadSniper ICP scoring workflow animation",
    metric: "6/6 Pytest Verified",
    repoUrl: "https://github.com/m4stanuj/LeadSniper",
  },
];

const ARCHITECTURE_VIEWS = [
  {
    id: "orbital-56",
    title: "56-Agent Orbital Command Bay",
    src: "/scenes/orbital-station-work.webp",
    caption: "M4ST Commander orchestrating 56 specialist pets across Robotics, LLM Router Reactor, Observatory OSINT, and Cargo Sync bays.",
  },
  {
    id: "oracle-vm",
    title: "Oracle Cloud VM + Docker Stack",
    src: "/scenes/real-brigade.webp",
    caption: "Ubuntu host at example.invalid running PocketBase (private endpoint) atomic leases, Streamable Coord MCP (private endpoint), Uptime Kuma, Beszel & Dozzle.",
  },
  {
    id: "zero-vram",
    title: "Command Room & Silicon Gates",
    src: "/scenes/command-room.webp",
    caption: "Workstation RX 6500M kept at 0.0 GB LLM load; ruff, ty, biome, oxlint, gitleaks & rtk enforce sub-25ms gates.",
  },
  {
    id: "router-schema",
    title: "mast-llm-router Failover Waterfall",
    src: "/media/mast-llm-router-schema.svg",
    caption: "OpenAI-compatible FastAPI gateway rotating Groq -> Gemini 2.5 Flash -> NVIDIA NIM -> DeepSeek -> OpenRouter.",
  },
  {
    id: "mastclaw-topology",
    title: "M4STCLAW 3D Mesh & Memory Schema",
    src: "/scenes/mastclaw-arch3d.webp",
    caption: "SQLite FTS5 BM25 memory + 3-tier execution gate + BigQuery example_dataset warehouse bridge.",
  },
];

const COMMANDS: Record<string, { cmd: string; out: string }> = {
  status: {
    cmd: "mast status --edge --oracle-coord",
    out: `[MAST OS v9.2 RUNTIME — 56-AGENT MESH]
• Edge Authority:   https://mast-anuj.pages.dev (Cloudflare Pages SSG + HTTP 404)
• Oracle VM (OCI):  example.invalid (m4st-jarvis + PocketBase (private endpoint) + Coord MCP (private endpoint))
• Active Brigade:   56 Agent Pets (13 Hero Specialists + 43 ANG Pixel Units)
• BigQuery Sink:    example_project.example_dataset (example configuration)
• Local VRAM Load:  0.0 GB (Zero-Local-Models Boundary Enforced)`,
  },
  router: {
    cmd: "mast-router bench --providers 5",
    out: `[WATERFALL PROVIDER CHAIN]
1. Groq             -> primary ultra-low TTFT
2. Gemini 2.5 Flash -> structured tool-call fallback
3. NVIDIA NIM       -> 83-model high-throughput tier
4. DeepSeek         -> reasoning fallback
5. OpenRouter       -> multi-model escape hatch
L1 Embedded Cache:  <12 ms p95 hit (SQLite + SHA-256) | 3/3 pytest OK`,
  },
  osint: {
    cmd: "cai-osint verify-scope --target 127.0.0.1",
    out: `[CAI-OSINT GUARDRAIL ENGINE]
• Policy Mode:      Fail-closed allowlist (CAI_AUTHORIZED_TARGETS)
• Scope Result:     Example: authorized loopback scope
• Socket Probes:    DNS A/AAAA, TLS cert expiry, HSTS/CSP audit
• Unit Tests:       3/3 pytest PASS | ruff check clean`,
  },
  quality: {
    cmd: "ruff check && uv run pytest -q && node --test",
    out: `[EMPIRICAL VERIFICATION GATE]
• semantic-cache-engine: 8/8 passed (SQLite + TF-IDF trigram cosine)
• mast-llm-router:       3/3 passed (waterfall cooldowns + /v1/models)
• cai-osint:             3/3 passed (clean_host + strict scope block)
• LeadSniper:            6/6 passed (timeouts + deterministic ICP bucket)
• OpenWork:              3/3 assertions passed (ESM + JSON-RPC sync)`,
  },
};

export function SystemsWorkbench({ onNotify, vitals }: SystemsWorkbenchProps) {
  const [tab, setTab] = useState<WorkbenchTab>("demos");
  const [cmdKey, setCmdKey] = useState<keyof typeof COMMANDS>("status");
  const [archIdx, setArchIdx] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const tabs: { id: WorkbenchTab; label: string; icon: typeof PlayCircle }[] = [
    { id: "demos", label: "System Demos", icon: PlayCircle },
    { id: "terminal", label: "Illustrative CLI Traces", icon: Terminal },
    { id: "topology", label: "Cloud & Schematics", icon: Cpu },
  ];

  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const order: WorkbenchTab[] = ["demos", "terminal", "topology"];
    const idx = order.indexOf(tab);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setTab(order[(idx + 1) % order.length]);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setTab(order[(idx - 1 + order.length) % order.length]);
    } else if (e.key === "Home") {
      e.preventDefault();
      setTab(order[0]);
    } else if (e.key === "End") {
      e.preventDefault();
      setTab(order[order.length - 1]);
    }
  };

  const activeCmd = COMMANDS[cmdKey];
  const activeArch = ARCHITECTURE_VIEWS[archIdx];

  return (
    <div className="workbench-shell gs-reveal">
      <div className="workbench-bar">
        <div role="tablist" aria-label="Interactive systems workbench" className="wb-tablist" onKeyDown={onTabKeyDown}>
          {tabs.map((t) => {
            const Icon = t.icon;
            const selected = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`wb-tab-${t.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className="wb-tab"
                onClick={() => setTab(t.id)}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="wb-vitals" aria-label="Measured Core Web Vitals">
          <span>LCP: {vitals.lcpMs !== undefined ? `${vitals.lcpMs}ms` : "Consent gated"}</span>
          <span>CLS: {vitals.cls !== undefined ? vitals.cls.toFixed(3) : "0.000"}</span>
        </div>
      </div>

      <div role="tabpanel" aria-labelledby="wb-tab-demos" hidden={tab !== "demos"}>
        <div className="wb-panel-inner">
          <div className="demo-grid">
            {DEMO_CARDS.map((demo) => (
              <div key={demo.id} className="demo-card">
                <div className="demo-media-wrap">
                  <img
                    src={demo.src}
                    alt={demo.alt}
                    loading="lazy"
                    decoding="async"
                    width={640}
                    height={360}
                    className="demo-media"
                  />
                  <span className="demo-badge">{demo.metric}</span>
                </div>
                <div className="demo-meta">
                  <div>
                    <div className="tag-line">
                      <span>{demo.tag}</span>
                    </div>
                    <h3 className="demo-title">{demo.title}</h3>
                  </div>
                  <a href={demo.repoUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Repo <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div role="tabpanel" aria-labelledby="wb-tab-terminal" hidden={tab !== "terminal"}>
        <div className="wb-panel-inner">
          <div className="est-pills" style={{ marginBottom: 16 }}>
            {(Object.keys(COMMANDS) as Array<keyof typeof COMMANDS>).map((k) => (
              <button
                key={k}
                type="button"
                className={`est-pill ${cmdKey === k ? "selected" : ""}`}
                onClick={() => setCmdKey(k)}
              >
                $ {COMMANDS[k].cmd.split(" ").slice(0, 2).join(" ")}
              </button>
            ))}
          </div>

          <p className="muted">Illustrative, sanitized example traces; not live command execution or uptime evidence.</p>
          <div className="terminal-box" aria-live="polite">
            <div className="terminal-top">
              <span>
                <strong style={{ color: "var(--emerald)" }}>anuj@mast</strong>:~$ {activeCmd.cmd}
              </span>
              <button
                type="button"
                className="copy-code-btn"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(`${activeCmd.cmd}\n${activeCmd.out}`);
                    setCopiedCmd(true);
                    onNotify("Copied example trace to clipboard.");
                    window.setTimeout(() => setCopiedCmd(false), 2000);
                  } catch {
                    onNotify("Clipboard unavailable.");
                  }
                }}
              >
                {copiedCmd ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                <span>{copiedCmd ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre className="terminal-pre">{activeCmd.out}</pre>
          </div>
        </div>
      </div>

      <div role="tabpanel" aria-labelledby="wb-tab-topology" hidden={tab !== "topology"}>
        <div className="wb-panel-inner">
          <div className="est-pills" style={{ marginBottom: 16 }}>
            {ARCHITECTURE_VIEWS.map((view, idx) => (
              <button
                key={view.id}
                type="button"
                className={`est-pill ${archIdx === idx ? "selected" : ""}`}
                onClick={() => setArchIdx(idx)}
              >
                {view.title}
              </button>
            ))}
          </div>

          <div className="arch-stage">
            <img
              src={activeArch.src}
              alt={activeArch.title}
              loading="lazy"
              decoding="async"
              className="arch-stage-img"
            />
            <div className="arch-stage-caption">
              <strong>{activeArch.title}</strong>
              <p>{activeArch.caption}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
