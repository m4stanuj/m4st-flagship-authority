import ang43Raw from "./ang43Agents.json";

export type OrbitalBayId = "nexus" | "robotics" | "router" | "telemetry" | "creative" | "logistics";

export interface OrbitalBay {
  id: OrbitalBayId;
  title: string;
  subtitle: string;
  endpoint: string;
  accent: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface AgentPetNode {
  id: string;
  index: number;
  name: string;
  codename: string;
  role: string;
  bay: OrbitalBayId;
  tier: "commander" | "hero" | "specialist";
  kind: "webp" | "gif" | "svg-img" | "pixel-svg";
  src?: string;
  svgHtml?: string;
  palette: {
    primary: string;
    secondary: string;
    dark: string;
    face: string;
  };
  x: number;
  y: number;
  task: string;
  coordinatesWith: string[];
  badge: string;
}

export interface SwarmMission {
  id: string;
  label: string;
  tagline: string;
  route: OrbitalBayId[];
  leadIds: string[];
  steps: {
    from: string;
    to: string;
    cmd: string;
    result: string;
  }[];
}

export const ORBITAL_BAYS: OrbitalBay[] = [
  {
    id: "nexus",
    title: "Oracle Nexus Core",
    subtitle: "m4st-jarvis · PocketBase (private endpoint) · Coord MCP (private endpoint)",
    endpoint: "example.invalid",
    accent: "#22d3ee",
    x: 50,
    y: 50,
    w: 24,
    h: 26,
  },
  {
    id: "robotics",
    title: "M4STCLAW Build Bay",
    subtitle: "Coder -> Auditor -> Tester Mesh + Atomic Leases",
    endpoint: "m4st_leases (epoch)",
    accent: "#f59e0b",
    x: 19,
    y: 24,
    w: 28,
    h: 28,
  },
  {
    id: "router",
    title: "LLM Router Reactor",
    subtitle: "Groq -> Gemini Flash -> NIM -> DeepSeek -> OpenRouter",
    endpoint: "L1 <12ms + SQLite WAL",
    accent: "#a855f7",
    x: 81,
    y: 24,
    w: 28,
    h: 28,
  },
  {
    id: "telemetry",
    title: "OSINT & Telemetry Dome",
    subtitle: "cai-osint ScopeGuard · BigQuery example_dataset · FTS5",
    endpoint: "100% Allowlist Gated",
    accent: "#10b981",
    x: 19,
    y: 77,
    w: 28,
    h: 28,
  },
  {
    id: "creative",
    title: "KairoCut & 3D Studio",
    subtitle: "FFprobe Beat-Cut · Kdenlive MLT · Three.js GLB",
    endpoint: "libx264 + 48kHz SFX",
    accent: "#fb7185",
    x: 81,
    y: 77,
    w: 28,
    h: 28,
  },
  {
    id: "logistics",
    title: "Edge Cargo & Sync Dock",
    subtitle: "Cloudflare Pages SSG · OpenWork IDE Sync · Telegram",
    endpoint: "mast-anuj.pages.dev",
    accent: "#60a5fa",
    x: 50,
    y: 16,
    w: 26,
    h: 20,
  },
];

const HERO_CREW: AgentPetNode[] = [
  {
    id: "hero-m4st",
    index: 1,
    name: "M4ST Commander",
    codename: ">_M4ST",
    role: "Sovereign Swarm Orchestrator",
    bay: "nexus",
    tier: "commander",
    kind: "webp",
    src: "/pets/m4st/expr/01_idle_ready.webp",
    palette: { primary: "#607efa", secondary: "#22d3ee", dark: "#111b4d", face: "#22d3ee" },
    x: 50,
    y: 49,
    task: "Dispatching atomic epoch leases across 56 parallel workers on Oracle example.invalid",
    coordinatesWith: ["hero-clawd", "hero-codex", "hero-molty", "hero-kitsune"],
    badge: "3D GLB + 24 Moods",
  },
  {
    id: "hero-clawd",
    index: 2,
    name: "Clawd Auditor",
    codename: "CLAUDE-CODE",
    role: "Diff Reviewer & Security Gate",
    bay: "robotics",
    tier: "hero",
    kind: "gif",
    src: "/pets/clawd/clawd-coding.gif",
    palette: { primary: "#d97757", secondary: "#fbbf24", dark: "#451a03", face: "#0f172a" },
    x: 14,
    y: 20,
    task: "Auditing diff + gitleaks secret scan before Coder->Tester handoff",
    coordinatesWith: ["hero-m4st", "hero-codex"],
    badge: "Clawd GIF",
  },
  {
    id: "hero-codex",
    index: 3,
    name: "Codex Builder",
    codename: "OPENAI-CODEX",
    role: "Parallel Code Synthesizer",
    bay: "robotics",
    tier: "hero",
    kind: "svg-img",
    src: "/pets/icons/codex.svg",
    palette: { primary: "#3b82f6", secondary: "#38bdf8", dark: "#172554", face: "#e0f2fe" },
    x: 24,
    y: 23,
    task: "Claiming task lease epoch=2 and shipping verified pytest diffs",
    coordinatesWith: ["hero-clawd", "hero-m4st"],
    badge: "Codex Pet",
  },
  {
    id: "hero-molty",
    index: 4,
    name: "Molty Courier",
    codename: "OPENCLAW",
    role: "Gateway & Webhook Relay",
    bay: "logistics",
    tier: "hero",
    kind: "svg-img",
    src: "/pets/icons/molty.svg",
    palette: { primary: "#ef4444", secondary: "#22d3ee", dark: "#450a0a", face: "#fef2f2" },
    x: 44,
    y: 15,
    task: "Streaming Streamable HTTP MCP packets + Telegram @mastaibot alerts",
    coordinatesWith: ["hero-m4st", "hero-opencode"],
    badge: "OpenClaw SVG",
  },
  {
    id: "hero-castor",
    index: 5,
    name: "Hermes Castor",
    codename: "CASTOR-FORGE",
    role: "Docker Sandbox Carpenter",
    bay: "robotics",
    tier: "hero",
    kind: "webp",
    src: "/pets/hermes/castor-work.webp",
    palette: { primary: "#d97706", secondary: "#f59e0b", dark: "#451a03", face: "#fef3c7" },
    x: 11,
    y: 30,
    task: "Building ephemeral --network=none Docker test sandboxes",
    coordinatesWith: ["hero-codex", "hero-taupe"],
    badge: "Hermes WebP",
  },
  {
    id: "hero-kitsune",
    index: 6,
    name: "OpenCode Router",
    codename: "OPENCODE-FREE",
    role: "Semantic Cache & Failover",
    bay: "router",
    tier: "hero",
    kind: "svg-img",
    src: "/pets/icons/opencode.svg",
    palette: { primary: "#a855f7", secondary: "#f97316", dark: "#3b0764", face: "#fef3c7" },
    x: 78,
    y: 20,
    task: "Routing Groq -> Gemini Flash -> NIM on 429 cooldown with <12ms L1 hit",
    coordinatesWith: ["hero-m4st", "hero-gemini"],
    badge: "OpenCode SVG",
  },
  {
    id: "hero-chouette",
    index: 7,
    name: "Hermes Chouette",
    codename: "CHOUETTE-WATCH",
    role: "Nightly Eval & Log Owl",
    bay: "telemetry",
    tier: "hero",
    kind: "webp",
    src: "/pets/hermes/chouette-read.webp",
    palette: { primary: "#10b981", secondary: "#eab308", dark: "#064e3b", face: "#ecfdf5" },
    x: 14,
    y: 74,
    task: "Scanning SQLite FTS5 traces.jsonl & BigQuery example_dataset telemetry",
    coordinatesWith: ["hero-shiba", "hero-kiro"],
    badge: "Hermes WebP",
  },
  {
    id: "hero-shiba",
    index: 8,
    name: "Hermes Shiba",
    codename: "SHIBA-GUARD",
    role: "ScopeGuard & OSINT Sentinel",
    bay: "telemetry",
    tier: "hero",
    kind: "webp",
    src: "/pets/hermes/shiba-work.webp",
    palette: { primary: "#f59e0b", secondary: "#10b981", dark: "#451a03", face: "#fffbeb" },
    x: 24,
    y: 78,
    task: "Enforcing CAI_AUTHORIZED_TARGETS fail-closed TLS/DNS inspection",
    coordinatesWith: ["hero-chouette", "hero-m4st"],
    badge: "Hermes WebP",
  },
  {
    id: "hero-renard",
    index: 9,
    name: "Hermes Renard",
    codename: "RENARD-CUT",
    role: "KairoCut Beat-Sync Editor",
    bay: "creative",
    tier: "hero",
    kind: "webp",
    src: "/pets/hermes/renard-work.webp",
    palette: { primary: "#fb7185", secondary: "#f97316", dark: "#4c0519", face: "#fff1f2" },
    x: 78,
    y: 74,
    task: "Trimming silences + aligning 48kHz wyzowl SFX sync points",
    coordinatesWith: ["hero-taupe", "hero-m4st"],
    badge: "Hermes WebP",
  },
  {
    id: "hero-taupe",
    index: 10,
    name: "Hermes Taupe",
    codename: "TAUPE-RENDER",
    role: "CPU x264 & GLB Inspector",
    bay: "creative",
    tier: "hero",
    kind: "webp",
    src: "/pets/hermes/taupe-work.webp",
    palette: { primary: "#8b5cf6", secondary: "#fb7185", dark: "#2e1065", face: "#f5f3ff" },
    x: 88,
    y: 78,
    task: "Verifying Sculta watertight GLBs (WT=ok NM=0) + 16-thread x264",
    coordinatesWith: ["hero-renard", "hero-castor"],
    badge: "Hermes WebP",
  },
  {
    id: "hero-kiro",
    index: 11,
    name: "Kiro Ghost",
    codename: "AWS-KIRO",
    role: "Spec & Memory Archivist",
    bay: "telemetry",
    tier: "hero",
    kind: "svg-img",
    src: "/pets/icons/kiro.svg",
    palette: { primary: "#a855f7", secondary: "#e9d5ff", dark: "#2e1065", face: "#ffffff" },
    x: 11,
    y: 84,
    task: "Syncing AGENTS.md specs & memory.jsonl knowledge graph nodes",
    coordinatesWith: ["hero-chouette", "hero-m4st"],
    badge: "Kiro SVG",
  },
  {
    id: "hero-antigravity",
    index: 12,
    name: "Antigravity Manta",
    codename: "AGY-HYDROGEN",
    role: "Primary Swarm Coordinator",
    bay: "nexus",
    tier: "hero",
    kind: "svg-img",
    src: "/pets/icons/antigravity.svg",
    palette: { primary: "#38bdf8", secondary: "#e6c89a", dark: "#0c4a6e", face: "#f0f9ff" },
    x: 56,
    y: 44,
    task: "Coordinating subagent fan-outs & 14-pillar production gates",
    coordinatesWith: ["hero-m4st", "hero-gemini"],
    badge: "AGY SVG",
  },
  {
    id: "hero-gemini",
    index: 13,
    name: "Gemini Twin",
    codename: "GEMINI-2.5",
    role: "24/7 Oracle Jarvis Reasoner",
    bay: "router",
    tier: "hero",
    kind: "svg-img",
    src: "/pets/icons/gemini.svg",
    palette: { primary: "#60a5fa", secondary: "#c084fc", dark: "#1e1b4b", face: "#eff6ff" },
    x: 87,
    y: 21,
    task: "Executing 08:00 Recon + 23:30 Reflect artifacts on m4st-jarvis.service",
    coordinatesWith: ["hero-kitsune", "hero-antigravity"],
    badge: "Gemini SVG",
  },
];

const BAY_CYCLE: OrbitalBayId[] = ["robotics", "router", "telemetry", "creative", "logistics", "nexus"];

const SPECIALIST_ROLES = [
  "Ruff AST Gatekeeper",
  "Ty Static Verifier",
  "Biome Formatter",
  "Gitleaks Scanner",
  "SQLite FTS5 Indexer",
  "Playwright Probe",
  "Patchright Stealth",
  "UIA Tree Driver",
  "Puppeteer CDP",
  "FastMCP Bridge",
  "JSON-RPC Syncer",
  "BigQuery Telemetry",
  "Cloudflare Edge",
  "IndexNow Pinger",
  "Satori OG Renderer",
  "Lenis Smooth Sync",
  "GSAP Timeline",
  "Three.js Shaders",
  "FFprobe Analyzer",
  "Edge-TTS Narrator",
  "WhisperX Aligner",
  "Kdenlive MLT",
  "Sculta GLB Eval",
  "Earshot DSP SFX",
  "TF-IDF Trigram",
  "LRU Cache Evictor",
  "Rate-Limit Breaker",
  "429 Cooldown Guard",
  "DPAPI Vault Guard",
  "TOTP 2FA Signer",
  "SSH Tunnel Watcher",
  "PocketBase Lease",
  "Epoch Heartbeat",
  "Dozzle Log Watcher",
  "Beszel Metrics",
  "Uptime-Kuma Probe",
  "Telegram @mastaibot",
  "Worktree Isolator",
  "Pytest Runner",
  "Hyperfine Bench",
  "Schema.org Graph",
  "Sitemap Builder",
  "WCAG AA Auditor",
];

const SPECIALIST_PALETTES = [
  { primary: "#22d3ee", secondary: "#38bdf8", dark: "#0e7490", face: "#ecfeff" },
  { primary: "#f59e0b", secondary: "#fbbf24", dark: "#92400e", face: "#fffbeb" },
  { primary: "#a855f7", secondary: "#c084fc", dark: "#581c87", face: "#faf5ff" },
  { primary: "#10b981", secondary: "#34d399", dark: "#065f46", face: "#ecfdf5" },
  { primary: "#fb7185", secondary: "#f472b6", dark: "#881337", face: "#fff1f2" },
  { primary: "#60a5fa", secondary: "#818cf8", dark: "#1e3a8a", face: "#eff6ff" },
];

function computeBayPosition(bay: OrbitalBayId, slotIdx: number): { x: number; y: number } {
  const b = ORBITAL_BAYS.find((item) => item.id === bay) ?? ORBITAL_BAYS[0];
  const cols = 4;
  const col = slotIdx % cols;
  const row = Math.floor(slotIdx / cols);
  const dx = (col - 1.5) * 5.4;
  const dy = (row - 0.5) * 5.8 + 2.6;
  return {
    x: Math.max(6, Math.min(94, Number((b.x + dx).toFixed(1)))),
    y: Math.max(10, Math.min(93, Number((b.y + dy).toFixed(1)))),
  };
}

const baySlotCounter: Record<OrbitalBayId, number> = {
  nexus: 1,
  robotics: 2,
  router: 1,
  telemetry: 2,
  creative: 2,
  logistics: 1,
};

const SPECIALISTS: AgentPetNode[] = (ang43Raw as { name: string; svg: string }[]).map((entry, idx) => {
  const bay = BAY_CYCLE[idx % BAY_CYCLE.length];
  const slot = baySlotCounter[bay]++;
  const pos = computeBayPosition(bay, slot);
  const cleanName = entry.name.replace(/^z/, "");
  const pal = SPECIALIST_PALETTES[idx % SPECIALIST_PALETTES.length];
  const partner = HERO_CREW[idx % HERO_CREW.length].id;

  return {
    id: `spec-${idx + 1}`,
    index: 14 + idx,
    name: cleanName,
    codename: entry.name.toUpperCase().replace(/\s+/g, "-"),
    role: SPECIALIST_ROLES[idx % SPECIALIST_ROLES.length],
    bay,
    tier: "specialist",
    kind: "pixel-svg",
    svgHtml: entry.svg,
    palette: pal,
    x: pos.x,
    y: pos.y,
    task: `Executing ${SPECIALIST_ROLES[idx % SPECIALIST_ROLES.length]} check inside ${bay.toUpperCase()} cluster`,
    coordinatesWith: [partner, "hero-m4st"],
    badge: "ANG Pixel SVG",
  };
});

export const FIFTY_SIX_AGENTS: AgentPetNode[] = [...HERO_CREW, ...SPECIALISTS];

export const SWARM_MISSIONS: SwarmMission[] = [
  {
    id: "mesh",
    label: "M4STCLAW Parallel Mesh",
    tagline: "Coder -> Auditor -> Tester atomic lease handoff on Oracle VM",
    route: ["nexus", "robotics", "telemetry", "logistics"],
    leadIds: ["hero-m4st", "hero-codex", "hero-clawd", "hero-castor", "hero-molty"],
    steps: [
      {
        from: "hero-m4st",
        to: "hero-codex",
        cmd: "claim_task(worker='codex-win11', epoch=2)",
        result: "LEASE_GRANTED · 420s TTL",
      },
      {
        from: "hero-codex",
        to: "hero-clawd",
        cmd: "handoff_diff(files=4, ruff='0 errors')",
        result: "AUDIT_PASSED · 0 leaks",
      },
      {
        from: "hero-clawd",
        to: "hero-molty",
        cmd: "submit_evidence(status='LIVE_VERIFIED')",
        result: "CHECKPOINT_SAVED · Telegram alerted",
      },
    ],
  },
  {
    id: "failover",
    label: "429 Router Failover",
    tagline: "Zero-VRAM 5-provider waterfall + L1/L2 semantic cache recovery",
    route: ["nexus", "router", "telemetry"],
    leadIds: ["hero-m4st", "hero-kitsune", "hero-gemini", "hero-antigravity"],
    steps: [
      {
        from: "hero-m4st",
        to: "hero-kitsune",
        cmd: "POST /v1/chat/completions (L1 trigram check)",
        result: "MISS -> Groq primary (HTTP 429)",
      },
      {
        from: "hero-kitsune",
        to: "hero-gemini",
        cmd: "cooldown(groq, 60s) -> failover(gemini-2.5-flash)",
        result: "200 OK · 312 tokens streamed",
      },
      {
        from: "hero-gemini",
        to: "hero-chouette",
        cmd: "write_wal_cache(sha256, ttl=3600)",
        result: "L2 SQLite WAL warm (<12ms next hit)",
      },
    ],
  },
  {
    id: "kairocut",
    label: "KairoCut Beat Pipeline",
    tagline: "FFprobe cue scan -> silence trim -> 48kHz SFX -> GLB asset check",
    route: ["nexus", "creative", "logistics"],
    leadIds: ["hero-m4st", "hero-renard", "hero-taupe", "hero-molty"],
    steps: [
      {
        from: "hero-m4st",
        to: "hero-renard",
        cmd: "detect_silences(db=-36) && detect_beats()",
        result: "14 beat markers locked",
      },
      {
        from: "hero-renard",
        to: "hero-taupe",
        cmd: "render_x264(threads=16, preset='fast')",
        result: "1080p MP4 + SRT burned clean",
      },
      {
        from: "hero-taupe",
        to: "hero-molty",
        cmd: "sculta eval --strict m4st_pet_headset.glb",
        result: "WT=ok NM=0 · asset ready",
      },
    ],
  },
  {
    id: "osint",
    label: "Scope-Locked OSINT",
    tagline: "Allowlist-gated TLS/DNS perimeter audit + BigQuery example_dataset sink",
    route: ["nexus", "telemetry", "logistics"],
    leadIds: ["hero-m4st", "hero-shiba", "hero-chouette", "hero-kiro"],
    steps: [
      {
        from: "hero-m4st",
        to: "hero-shiba",
        cmd: "cai_scope_check(target='mast-anuj.pages.dev')",
        result: "ALLOWLIST_VERIFIED (fail-closed)",
      },
      {
        from: "hero-shiba",
        to: "hero-chouette",
        cmd: "inspect_headers() && check_tls_chain()",
        result: "HSTS + CSP strict · 0 findings",
      },
      {
        from: "hero-chouette",
        to: "hero-kiro",
        cmd: "bq_stream(dataset='example_dataset')",
        result: "Logged to GCP Cloud Logging",
      },
    ],
  },
  {
    id: "overclock",
    label: "All 56 Agents Parallel",
    tagline: "Full Oracle + Workstation synchronized brigade wave",
    route: ["nexus", "robotics", "router", "telemetry", "creative", "logistics"],
    leadIds: ["hero-m4st", "hero-codex", "hero-clawd", "hero-kitsune", "hero-shiba", "hero-renard", "hero-molty", "hero-antigravity"],
    steps: [
      {
        from: "hero-m4st",
        to: "hero-antigravity",
        cmd: "fan_out(workers=56, mode='parallel_coord')",
        result: "56/56 pets online across 6 bays",
      },
      {
        from: "hero-codex",
        to: "hero-kitsune",
        cmd: "sync_mcp_registry(servers=21, skills=128)",
        result: "Zero-VRAM cloud route locked",
      },
      {
        from: "hero-renard",
        to: "hero-molty",
        cmd: "deploy_ssg(target='mast-anuj.pages.dev')",
        result: "HTTP 200 across all routes",
      },
    ],
  },
];
