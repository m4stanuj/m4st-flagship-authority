export interface ProjectItem {
  id: string;
  name: string;
  tag: string;
  summary: string;
  stack: string[];
  metric: string;
  repoUrl: string;
  previewMedia: string;
  schemaDiagram?: string;
  highlights: string[];
}

export interface SprintOffer {
  id: string;
  name: string;
  priceUsd: number;
  priceInr: string;
  turnaround: string;
  badge: string;
  summary: string;
  deliverables: string[];
}

export const SITE = {
  brand: "Mast Anuj",
  author: "Mast Anuj",
  handle: "@m4stanuj",
  email: "m4stanuj@gmail.com",
  location: "Bareilly, India · IST (UTC+5:30)",
  canonicalUrl: "https://mast-anuj.pages.dev",
  oracleMirrorUrl: "http://example.invalid",
  vercelStudioUrl: "https://m4stanujgithubio.vercel.app",
  github: "https://github.com/m4stanuj",
  x: "https://x.com/m4stanuj",
  linkedin: "https://in.linkedin.com/in/mast-anuj",
  headline: "56-Agent Orbital Mesh. Built Solo. Zero GPU Bloat.",
  subhead:
    "Mast Anuj (@m4stanuj) orchestrates 56 parallel AI agent mascots across Oracle Cloud, Model Context Protocol toolchains, zero-VRAM LLM failover routers, and bespoke 3D/WebGL worlds.",
  telemetry: [
    { label: "Agent visualization", value: "56 illustrative personas" },
    { label: "Cloud architecture", value: "Oracle Cloud · private endpoints" },
    { label: "Tool registry", value: "MCP and skill integrations" },
    { label: "Telemetry architecture", value: "BigQuery warehouse integration" },
    { label: "Execution design", value: "Cloud-routed workloads" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "M4STCLAW",
    name: "M4STCLAW",
    tag: "Flagship Operator OS",
    summary:
      "Dual-engine autonomous orchestrator bridging cloud coding runtimes, SQLite FTS5 graph memory, remote operations, and ephemeral Oracle Docker sandboxes.",
    stack: ["Python", "TypeScript", "SQLite FTS5", "MCP"],
    metric: "19 MCPs · 128 Skills",
    repoUrl: "https://github.com/m4stanuj/M4STCLAW",
    previewMedia: "/scenes/mastclaw-hero.webp",
    schemaDiagram: "/scenes/mastclaw-arch3d.webp",
    highlights: [
      "Deterministic 3-tier execution gating (Green/Yellow/Red)",
      "Zero local weight footprint — routes reasoning through cloud endpoints",
      "DPAPI vault storage + Playwright & OS UIA automation bindings",
    ],
  },
  {
    id: "kairocut",
    name: "KairoCut",
    tag: "AI Video & Beat-Cut Studio",
    summary:
      "Agent-accessible video editing pipeline via FastMCP and Python CLI: FFprobe cues, WhisperX word cuts, silence removal, 48kHz wyzowl SFX sync, and 16-thread libx264 rendering.",
    stack: ["Python", "FFmpeg", "WhisperX", "FastMCP"],
    metric: "16-Thread x264 · 48kHz SFX",
    repoUrl: "https://github.com/m4stanuj/kairocut",
    previewMedia: "/scenes/kairocut-creative.webp",
    highlights: [
      "Automated silence & retake removal with contact-sheet QA",
      "Programmatic Remotion & Kdenlive MLT timeline export",
      "Synced editorial SFX kit + portrait vertical reframe",
    ],
  },
  {
    id: "sky-atelier",
    name: "M4ST Sky Atelier",
    tag: "3D WebGL & Rapier3D World",
    summary:
      "Interactive 3D orbital sky-city portfolio powered by Three.js, Rapier3D physics, spatial Web Audio radio stations, and live 3D agent mascot companions.",
    stack: ["Three.js", "Rapier3D", "TypeScript", "GLB"],
    metric: "60fps WebGL · Spatial Audio",
    repoUrl: "https://github.com/m4stanuj/M4STCLAW",
    previewMedia: "/scenes/skycity-world.webp",
    highlights: [
      "Custom 3D M4ST Pet + Claw3D furniture GLBs & dynamic visor",
      "Spatial audio occlusion + 4-station live MP3 radio engine",
      "District-based project navigation replacing static resume grids",
    ],
  },
  {
    id: "mast-llm-router",
    name: "mast-llm-router",
    tag: "Cloud Failover Gateway",
    summary:
      "OpenAI-compatible FastAPI waterfall router chaining Groq, Gemini 2.5 Flash, NVIDIA NIM, DeepSeek, and OpenRouter with 429/503 circuit-breaker cooldowns and <12ms embedded caching.",
    stack: ["FastAPI", "httpx", "SQLite Cache", "Pytest"],
    metric: "<12ms L1 Cache Hit",
    repoUrl: "https://github.com/m4stanuj/mast-llm-router",
    previewMedia: "/media/mast-llm-router-schema.svg",
    schemaDiagram: "/media/mast-llm-router-schema.svg",
    highlights: [
      "Automatic provider failover on HTTP 429/503 without dropping caller loops",
      "Dynamic /v1/models discovery across configured providers",
      "Zero local GPU requirement · 3/3 pytest verified",
    ],
  },
  {
    id: "semantic-cache-engine",
    name: "semantic-cache-engine",
    tag: "Zero-Dependency Vector Cache",
    summary:
      "Drop-in prompt similarity cache pairing optional ChromaDB embeddings with an ultra-fast built-in SQLite + sparse TF-IDF trigram cosine engine that runs cleanly with zero PyTorch overhead.",
    stack: ["Python", "SQLite", "TF-IDF Cosine", "ChromaDB"],
    metric: "8/8 Pytest · 0 MB Weights",
    repoUrl: "https://github.com/m4stanuj/semantic-cache-engine",
    previewMedia: "/media/silicon-architecture.webp",
    highlights: [
      "Paraphrase similarity matching + TTL expiration + LRU eviction",
      "One-line @cache_wrap(cache) Python decorator",
      "SHA-256 deterministic key hashing",
    ],
  },
  {
    id: "cai-osint",
    name: "cai-osint",
    tag: "Defensive Security Harness",
    summary:
      "Scope-enforced OSINT and perimeter auditing MCP server orchestrating DNS, SSL/TLS inspection, service banner probing, and Markdown risk scoring.",
    stack: ["Python", "FastMCP", "SSL/DNS", "ScopeGuard"],
    metric: "100% Allowlist Gated",
    repoUrl: "https://github.com/m4stanuj/cai-osint",
    previewMedia: "/media/cai_recon_pipeline_v3.webp",
    schemaDiagram: "/media/cai-osint-graph.svg",
    highlights: [
      "Mandatory target scope validation before active socket probes",
      "Automated executive Markdown vulnerability & header report export",
      "Designed strictly for authorized blue-team and compliance audits",
    ],
  },
  {
    id: "openwork",
    name: "OpenWork",
    tag: "Universal MCP Control Plane",
    summary:
      "Cross-IDE CLI syncing MCP servers, environment interpolation, and isolated workspaces cleanly across Cursor, Antigravity, OpenCode, and Claude Desktop.",
    stack: ["Node.js", "ESM", "JSON-RPC", "CLI"],
    metric: "Zero-Restart IDE Sync",
    repoUrl: "https://github.com/m4stanuj/openwork",
    previewMedia: "/media/openwork_control_plane_v3.webp",
    highlights: [
      "Env var resolution without leaking credentials into repo files",
      "Portable workspace detection across Windows and Linux",
      "Native node:test integration suite verified",
    ],
  },
  {
    id: "LeadSniper",
    name: "LeadSniper",
    tag: "B2B Intent Pipeline",
    summary:
      "Multi-source prospect discovery and ICP scoring pipeline extracting public technical hiring signals and generating tailored outreach drafts.",
    stack: ["Python", "REST APIs", "ICP Scoring", "Pytest"],
    metric: "6/6 Pytest · Typed",
    repoUrl: "https://github.com/m4stanuj/LeadSniper",
    previewMedia: "/media/leadsniper_intent_engine_v3.webp",
    highlights: [
      "Timeout-hardened GitHub and hiring-board ingestion",
      "Deterministic lead bucket scoring (Hot / Warm / Cold)",
      "Configurable rate-limited outreach engine",
    ],
  },
  {
    id: "MAST",
    name: "MAST v1.0",
    tag: "Autonomous System Terminal",
    summary:
      "Unified terminal operator merging MCP hubs, cloud failover routing, SQLite persistence, and browser automation into one reproducible developer shell.",
    stack: ["Python", "LangGraph", "Playwright", "Cloud OCI"],
    metric: "Unified Operator Core",
    repoUrl: "https://github.com/m4stanuj/MAST",
    previewMedia: "/media/hardware-architecture.webp",
    highlights: [
      "Multi-runtime orchestration across Windows & Ubuntu servers",
      "Automated nightly evaluation & snapshot rollback support",
      "Built for everyday real-world constraints without paid PaaS lock-in",
    ],
  },
  {
    id: "wtf-m4st",
    name: "wtf-m4st",
    tag: "Latency & System Optimizer",
    summary:
      "Low-overhead runtime diagnostics, SQLite FTS5 indexing utilities, and Windows/Linux workstation tuning scripts for responsive developer loops.",
    stack: ["PowerShell", "Python", "SQLite", "Diagnostics"],
    metric: "4.2ms IPC Target",
    repoUrl: "https://github.com/m4stanuj/wtf-m4st",
    previewMedia: "/media/wtf-m4st-architecture.svg",
    schemaDiagram: "/media/wtf-m4st-architecture.svg",
    highlights: [
      "Deterministic standby/process inspection without memory-thrash bugs",
      "Reproducible CLI profiling powered by hyperfine",
      "Zero background bloat when idle",
    ],
  },
];

export const STACK_MARQUEE = [
  "56-Agent Oracle Brigade",
  "Model Context Protocol (21+ Servers)",
  "Three.js + GLB 3D Command",
  "React 19 + Vite SSG",
  "GSAP 3 + Lenis 60fps Sync",
  "FastAPI Waterfall LLM Routing",
  "KairoCut FFmpeg + 48kHz SFX",
  "SQLite FTS5 + BM25 Memory",
  "Cloudflare Pages + Oracle OCI",
  "GCP BigQuery Telemetry",
  "Ruff + Ty + Biome + Playwright",
  "Authorized Defensive OSINT",
];

export const OFFERS: SprintOffer[] = [
  {
    id: "mcp-sprint",
    name: "Custom MCP & AI Agent Sprint",
    priceUsd: 750,
    priceInr: "Rs 62,500",
    turnaround: "5 Business Days",
    badge: "Most Requested",
    summary:
      "Production-grade Model Context Protocol servers, multi-provider failover routing, and automated pytest/CI verification tailored to your internal stack.",
    deliverables: [
      "Up to 3 hardened MCP tools with typed schemas & error recovery",
      "Cloud failover LLM routing (zero single-vendor lock-in)",
      "Dockerized deployment + handoff test suite",
    ],
  },
  {
    id: "web-seo-sprint",
    name: "Anti-Slop Web + SEO Authority Engine",
    priceUsd: 950,
    priceInr: "Rs 79,000",
    turnaround: "7 Business Days",
    badge: "Founder Favorite",
    summary:
      "Custom editorial frontend built with React/GSAP/Lenis choreography, self-hosted fonts, strict security headers, Schema.org knowledge graph, and Cloudflare Pages edge deployment.",
    deliverables: [
      "Pre-rendered multi-page SSG routes + genuine HTTP 404 handling",
      "Full Schema.org JSON-LD + XML Sitemap + llms.txt + IndexNow automation",
      "Sub-1s LCP optimization, WCAG 2.2 AA compliance & GDPR consent",
    ],
  },
  {
    id: "automation-harness",
    name: "Scoped Recon & Workflow Automation",
    priceUsd: 1200,
    priceInr: "Rs 99,500",
    turnaround: "10 Business Days",
    badge: "Enterprise Grade",
    summary:
      "End-to-end automated data extraction, defensive security telemetry, or lead-intelligence pipelines deployed 24/7 on Oracle Cloud or your VPC.",
    deliverables: [
      "Scope-guarded pipelines with audit logging & alerting",
      "SQLite/BigQuery warehouse integration & cron resilience",
      "Automated test suite, health checks & Telegram/Slack alerts",
    ],
  },
];

export const FAQS = [
  {
    q: "How do we start a sprint or retainer with Mast Anuj?",
    a: "Email m4stanuj@gmail.com or generate an instant scope estimate below. Sprints begin within 24 hours with a fixed scope, milestone checkpoints, and empirical verification on every deliverable.",
  },
  {
    q: "Why avoid typical dark-glass AI templates for company websites?",
    a: "Visitors and B2B buyers recognize generic purple-gradient AI templates immediately, hurting brand trust and conversion. Editorial typography, purposeful scroll physics (Lenis + GSAP), self-hosted fonts, and real benchmark proof establish human engineering credibility.",
  },
  {
    q: "Can your websites be hosted on Cloudflare Pages or Oracle Cloud without monthly PaaS bills?",
    a: "Yes. Static pre-rendered React/Vite architectures deploy globally for free on Cloudflare Pages with immutable asset caching and edge TLS, or inside a ~15MB RAM Nginx container on Oracle Cloud.",
  },
];
