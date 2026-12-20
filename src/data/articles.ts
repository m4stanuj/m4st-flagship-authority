export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  category: string;
  keywords: string[];
  sections: { heading: string; paragraphs: string[]; code?: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "mcp-production-latency-architecture",
    title: "Model Context Protocol (MCP) in Production: Orchestrating 19 Servers Without Context Bloat",
    description:
      "Practical engineering lessons from running 19 specialized MCP servers in M4STCLAW: dynamic schema pruning, SQLite FTS5 output compression, and zero-VRAM execution.",
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-25",
    readTime: "6 min read",
    category: "Agent Infrastructure",
    keywords: [
      "Model Context Protocol",
      "MCP production architecture",
      "Mast Anuj",
      "M4STCLAW",
      "context compression",
    ],
    sections: [
      {
        heading: "Why Naive MCP Registrations Fail Past 10 Servers",
        paragraphs: [
          "Connecting three MCP servers in a local IDE feels instantaneous. Connecting nineteen servers — covering filesystem navigation, LSP refactoring, browser automation, Docker sandboxes, database queries, and telemetry — floods the model context window with tens of thousands of tool schema tokens before the user types a single word.",
          "In M4ST OS v9.0, we fixed this by enforcing strict lazy schema loading and indexing verbose tool outputs into an ephemeral SQLite FTS5 sandbox rather than dumping raw stdout straight back into conversation history.",
        ],
      },
      {
        heading: "Tool Registry Tiering & AST Slicing",
        paragraphs: [
          "Instead of reading full 1,400-line source files repeatedly, coding sub-workflows query Tree-sitter symbol maps and ast-grep structural rules first. Read calls target narrow line ranges only after call sites are localized.",
        ],
        code: `# Pattern: Structural localization before file reads
ast-grep --pattern 'export function $NAME($$$ARGS) { $$$BODY }' src/
ruff check --quiet src/ && uv run pytest -q`,
      },
      {
        heading: "3-Tier Deterministic Execution Gates",
        paragraphs: [
          "Every shell or infrastructure mutation passes through Green (silent read-only checks), Yellow (reversible branch edits), and Red (hard stop on deletions, git push, or billing changes). Autonomy scales speed without risking silent destructive edits.",
        ],
      },
    ],
  },
  {
    slug: "zero-vram-multi-provider-llm-router",
    title: "Zero-VRAM Waterfall LLM Routing & <12ms SQLite Semantic Caching",
    description:
      "How mast-llm-router and semantic-cache-engine eliminate single-provider 429 bottlenecks and shrink dependency weight by replacing mandatory GPU embeddings with trigram TF-IDF.",
    publishedAt: "2026-11-21",
    updatedAt: "2026-11-25",
    readTime: "5 min read",
    category: "AI Systems",
    keywords: [
      "LLM router failover",
      "mast-llm-router",
      "semantic-cache-engine",
      "NVIDIA NIM",
      "Groq failover",
    ],
    sections: [
      {
        heading: "Single-API Lock-In Breaks Agent Loops",
        paragraphs: [
          "Autonomous pipelines make bursty tool calls that routinely trigger HTTP 429 rate limits or transient 503 responses. Relying on a single inference endpoint turns minor quota bursts into full workflow crashes.",
          "mast-llm-router maintains per-provider cooldown timers across Groq, Gemini 2.5 Flash, NVIDIA NIM, DeepSeek, and OpenRouter, automatically skipping cooled-down endpoints on the next call.",
        ],
        code: `# Priority waterfall in mast-llm-router
# Groq -> Gemini 2.5 Flash -> NVIDIA NIM -> DeepSeek -> OpenRouter
data, provider, latency_ms = await router.execute_with_fallback(payload, client)`,
      },
      {
        heading: "Why Heavy Embedding Dependencies Hurt Adoption",
        paragraphs: [
          "Many open-source semantic caches force developers to download PyTorch and multi-hundred-megabyte HuggingFace weights just to run unit tests. In semantic-cache-engine v2.0, we preserved ChromaDB support while introducing a zero-dependency SQLite + normalized character-trigram TF-IDF cosine backend that executes in milliseconds.",
        ],
      },
    ],
  },
  {
    slug: "authorized-osint-nmap-nuclei-guardrails",
    title: "Scope-Gated Defensive OSINT: Building Guardrails Into Python Reconnaissance Tools",
    description:
      "How cai-osint enforces target allowlists and loopback constraints before opening sockets, generating structured audit reports safely.",
    publishedAt: "2026-11-22",
    updatedAt: "2026-11-25",
    readTime: "5 min read",
    category: "Security Engineering",
    keywords: [
      "cai-osint",
      "defensive OSINT",
      "authorized perimeter audit",
      "Mast Anuj security",
    ],
    sections: [
      {
        heading: "Policy in Code beats Policy in READMEs",
        paragraphs: [
          "Security tools that rely purely on a disclaimer in README.md are one misconfigured prompt away from touching unauthorized external assets when wired into an autonomous agent.",
          "In cai-osint, every active socket probe checks `is_target_authorized(host, authorized)` against explicit `CAI_AUTHORIZED_TARGETS` allowlists or loopback ranges before touching the network.",
        ],
        code: `ok, reason = is_target_authorized(host, authorized=authorized)
if not ok:
    return json.dumps({"error": "SCOPE_DENIED", "detail": reason})`,
      },
      {
        heading: "Actionable Perimeter Scoring",
        paragraphs: [
          "Once scoped, DNS resolution, TLS certificate expiry validation, exposed service banner checks, and HTTP security headers (HSTS, CSP, X-Frame-Options) aggregate into reproducible Markdown reports ready for client handoff.",
        ],
      },
    ],
  },
  {
    slug: "anti-ai-slop-motion-engineering-gsap-lenis",
    title: "Anti-AI-Slop Web Craft: Synchronizing Lenis, GSAP ScrollTrigger & React Bits at 60fps",
    description:
      "Why default LLM web pages feel interchangeable — and how asymmetrical editorial grids, GSAP ticker synchronization, and pre-rendered HTML routes restore real product authority.",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-25",
    readTime: "7 min read",
    category: "Frontend Craft",
    keywords: [
      "React Bits",
      "MotionSites",
      "GSAP Lenis sync",
      "anti AI slop web design",
      "Cloudflare Pages SEO",
    ],
    sections: [
      {
        heading: "Why Generic Glassmorphism Hurts Trust",
        paragraphs: [
          "Visitors recognize generic AI-generated sites instantly: neon purple-to-cyan gradients, identical three-column icon cards, zero typography hierarchy, and bloated animations that fight native scroll physics.",
          "Inspired by tactile showcases like MotionSites and modular primitives from React Bits, high-craft web engineering treats motion as physical feedback: high-contrast editorial typography paired with understated magnetic buttons, cursor spotlights, and clean hairline dividers.",
        ],
      },
      {
        heading: "The Single-Ticker Lenis + GSAP Rule",
        paragraphs: [
          "Running Lenis's internal requestAnimationFrame alongside GSAP's ticker causes micro-stutter on scroll-triggered reveals. Binding Lenis updates directly into `gsap.ticker.add` keeps every scrubbed transform locked cleanly to one frame clock — and gating animations behind `prefers-reduced-motion` preserves full accessibility.",
        ],
        code: `const lenis = new Lenis({ duration: 1.1 });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);`,
      },
    ],
  },
  {
    slug: "oracle-cloud-gcp-hybrid-agent-stack",
    title: "24/7 Agent Infrastructure on Oracle Cloud + GCP BigQuery Without Burning Budget",
    description:
      "Running isolated Docker sandboxes, Uptime Kuma, PocketBase, and Cloudflare edge frontends alongside GCP BigQuery analytics for repeatable indie engineering.",
    publishedAt: "2026-11-25",
    updatedAt: "2026-11-25",
    readTime: "6 min read",
    category: "Cloud Architecture",
    keywords: [
      "Oracle Cloud Docker",
      "GCP BigQuery telemetry",
      "Cloudflare Pages",
      "Mast Anuj architecture",
    ],
    sections: [
      {
        heading: "Separating Control Plane, Edge Web, and Telemetry",
        paragraphs: [
          "Static authority websites belong on Cloudflare Pages edge nodes where immutable caching delivers sub-second TTFB globally. Stateful background monitors (Uptime Kuma, Beszel, Dozzle, Vaultwarden, PocketBase) live in hardened containers on Oracle Cloud with automated firewall persistence.",
          "Execution events and daily health ledgers stream asynchronously into GCP BigQuery (`example_dataset`), turning every build and cron run into queryable reliability metrics.",
        ],
      },
    ],
  },
];
