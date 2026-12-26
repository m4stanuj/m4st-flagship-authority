import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileCheck2,
  Moon,
  Send,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { MotionConfig } from "motion/react";
import { BLOG_POSTS, type BlogPost } from "./data/articles";
import { FAQS, OFFERS, PROJECTS, SITE, STACK_MARQUEE } from "./data/site";
import { soundEngine } from "./audio/SoundEngine";
import { AgentBrigadeArena } from "./components/AgentBrigadeArena";
import { AudioDeck } from "./components/AudioDeck";
import { CinemaReelDeck } from "./components/CinemaReelDeck";
import { Hero3DStage } from "./components/Hero3DStage";
import { ContourCanvas } from "./components/reactbits/ContourCanvas";
import { DecryptedText } from "./components/reactbits/DecryptedText";
import { MagneticButton } from "./components/reactbits/MagneticButton";
import { MotionDock } from "./components/reactbits/MotionDock";
import { SplitTextReveal } from "./components/reactbits/SplitTextReveal";
import { SpotlightBento } from "./components/reactbits/SpotlightBento";
import { StackMarquee } from "./components/reactbits/StackMarquee";
import { SystemsWorkbench } from "./components/SystemsWorkbench";
import { VisitorStudio } from "./components/VisitorStudio";
import { NexusNetwork } from "./components/NexusNetwork";
import { applyRouteMeta } from "./route-meta";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AppProps {
  initialPath?: string;
}

const KNOWN_ROUTES = new Set(["/", "/work", "/services", "/blog", "/privacy", "/terms"]);

function normalizePath(raw: string): string {
  const clean = raw.split("?")[0].split("#")[0].replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

export function App({ initialPath = "/" }: AppProps) {
  const [path, setPath] = useState<string>(() =>
    typeof window !== "undefined" ? normalizePath(window.location.pathname) : normalizePath(initialPath)
  );
  const [lite,setLite]=useState(true);
  useEffect(()=>{try {const saved=localStorage.getItem("m4st_lite");setLite(saved===null ? window.matchMedia("(max-width: 700px), (prefers-reduced-motion: reduce)").matches : saved==="1")}catch{}},[]);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [toast, setToast] = useState<string | null>(null);
  const [cookieChoice, setCookieChoice] = useState<string | null>(null);
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [vitals, setVitals] = useState<{ lcpMs?: number; cls?: number; inpMs?: number }>({});

  // Interactive Scope Estimator state
  const [estTrack, setEstTrack] = useState<"mcp" | "web" | "recon">("mcp");
  const [estUrgency, setEstUrgency] = useState<"standard" | "rush">("standard");
  const [estAddons, setEstAddons] = useState<string[]>(["tests"]);

  // Contact form state with accessible post-interaction validation
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [hp, setHp] = useState("");
  const [lastSubmitTs, setLastSubmitTs] = useState(0);
  const [liveError, setLiveError] = useState("");
  const [invalidFields, setInvalidFields] = useState<Record<string, boolean>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 4200);
  };

  useEffect(() => {
    const isLight = document.documentElement.dataset.theme === "light";
    setTheme(isLight ? "light" : "dark");

    const savedConsent = localStorage.getItem("m4st_cookie_consent");
    if (savedConsent !== "all" && savedConsent !== "essential") {
      setCookieChoice(null);
      const t = window.setTimeout(() => setShowCookieBanner(true), 650);
      return () => window.clearTimeout(t);
    }
    setCookieChoice(savedConsent);
  }, []);

  useEffect(() => { applyRouteMeta(path); }, [path]);

  // Consent-gated Core Web Vitals RUM (Pillar 10 & 13)
  useEffect(() => {
    if (cookieChoice !== "all" || typeof window === "undefined") return;
    let active = true;
    import("web-vitals")
      .then(({ onLCP, onCLS, onINP }) => {
        if (!active) return;
        onLCP((m) => setVitals((prev) => ({ ...prev, lcpMs: Math.round(m.value) })));
        onCLS((m) => setVitals((prev) => ({ ...prev, cls: m.value })));
        onINP((m) => setVitals((prev) => ({ ...prev, inpMs: Math.round(m.value) })));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [cookieChoice]);

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Synchronized Lenis + GSAP ticker (zero jitter)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = gsap.utils.toArray(".gs-reveal");
    if (targets.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    });
    return () => ctx.revert();
  }, [path]);

  const navigate = (next: string) => {
    const clean = normalizePath(next);
    if (clean !== path) {
      soundEngine.playSfx("whoosh");
      window.history.pushState({}, "", clean);
      setPath(clean);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    soundEngine.playSfx("click");
    if (next === "light") {
      document.documentElement.dataset.theme = "light";
    } else {
      delete document.documentElement.dataset.theme;
    }
    localStorage.setItem("m4st_theme", next);
  };

  const basePrices: Record<"mcp" | "web" | "recon", number> = { mcp: 750, web: 950, recon: 1200 };
  const baseDays: Record<"mcp" | "web" | "recon", number> = { mcp: 5, web: 7, recon: 10 };
  const addonCost = (estAddons.includes("oracle") ? 200 : 0) + (estAddons.includes("seo") ? 250 : 0);
  const rushMultiplier = estUrgency === "rush" ? 1.25 : 1;
  const estTotal = Math.round((basePrices[estTrack] + addonCost) * rushMultiplier);
  const estDays = estUrgency === "rush" ? Math.max(3, Math.ceil(baseDays[estTrack] * 0.6)) : baseDays[estTrack];

  const toggleAddon = (id: string) => {
    setEstAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const applyEstimatorToBrief = () => {
    const labelMap = {
      mcp: "Custom MCP & Agent Sprint",
      web: "Anti-Slop Web + SEO Engine",
      recon: "Scoped Recon & Automation Harness",
    };
    setMessage(
      `Track: ${labelMap[estTrack]} | Speed: ${estUrgency} (~${estDays} days) | Extras: ${estAddons.join(", ") || "standard"} | Estimated Budget: $${estTotal}`
    );
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
    notify("Scope estimate loaded into the inquiry form.");
  };

  const syncFieldValidity = (el: HTMLInputElement | HTMLTextAreaElement, announce: boolean) => {
    const valid = el.checkValidity();
    setInvalidFields((prev) => ({ ...prev, [el.id]: !valid }));
    if (!valid && announce) {
      const msg = el.id === "c-name" ? "Your Name: Enter at least 2 characters." : el.id === "c-email" ? "Work Email: Enter a valid email like you@company.com." : "Project Scope: Describe your requirements in 10+ characters.";
      setLiveError(msg);
    } else if (valid) {
      setLiveError("");
    }
  };

  const onFieldBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.currentTarget.value.trim() !== "") {
      syncFieldValidity(e.currentTarget, true);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (hp.trim() !== "") return;
    const now = Date.now();
    if (now - lastSubmitTs < 15000) {
      notify("Wait a few seconds before sending another inquiry.");
      return;
    }

    const validName = name.trim().length >= 2;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const validMessage = message.trim().length >= 10;

    setInvalidFields({
      "c-name": !validName,
      "c-email": !validEmail,
      "c-msg": !validMessage,
    });

    if (!validName || !validEmail || !validMessage) {
      const firstBadId = !validName ? "c-name" : !validEmail ? "c-email" : "c-msg";
      document.getElementById(firstBadId)?.focus();
      setLiveError("Please resolve highlighted form fields before dispatching.");
      notify("Check the highlighted fields before sending.");
      return;
    }

    setLastSubmitTs(now);
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(`Sprint Inquiry — ${name.trim()}`)}&body=${encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`)}`;
    window.location.href = mailto;
    notify(`Inquiry prepared for ${name.trim()}. Opening email client.`);
    setInvalidFields({});
    setLiveError("");
  };

  const copyBriefPacket = async () => {
    const packet = `To: ${SITE.email}\nName: ${name.trim() || "(Your Name)"}\nEmail: ${email.trim() || "(Your Email)"}\nScope:\n${message.trim() || `Interested in sprint (~$${estTotal} / ${estDays} days).`}`;
    try {
      await navigator.clipboard.writeText(packet);
      notify("Full brief copied — paste directly in Gmail or X DM.");
    } catch {
      notify(`Email ${SITE.email} directly.`);
    }
  };

  const saveConsent = (choice: "essential" | "all") => {
    localStorage.setItem("m4st_cookie_consent", choice);
    setCookieChoice(choice);
    setShowCookieBanner(false);
    notify(choice === "all" ? "Web Vitals telemetry enabled." : "Essential storage only enabled.");
  };

  const blogMatch: BlogPost | undefined = path.startsWith("/blog/")
    ? BLOG_POSTS.find((p) => `/blog/${p.slug}` === path)
    : undefined;
  const isKnownRoute = KNOWN_ROUTES.has(path) || Boolean(blogMatch);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {blogMatch && <div className="read-progress" aria-hidden="true" />}

      <header className="topbar">
        <div className="container topbar-inner">
          <a
            href="/"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
          >
            <img src="/avatar.png" alt="Mast Anuj portrait" width={34} height={34} className="brand-avatar" />
            <span>M4ST <small className="brand-alias">/ Mast Anuj</small></span>
          </a>

          <nav className="topnav" aria-label="Primary navigation">
            {[
              { href: "/", label: "Overview" },
              { href: "/work", label: "Systems" },
              { href: "/services", label: "Services" },
              { href: "/blog", label: "Blog" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={path === item.href || (item.href !== "/" && path.startsWith(item.href)) ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={13} style={{ marginLeft: 3 }} aria-hidden="true" />
            </a>
          </nav>

          <div className="top-actions">
            <AudioDeck />
            <button
              type="button"
              className="theme-btn"
              id="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle light or dark theme"
            >
              {theme === "light" ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
              <span>{theme === "light" ? "Dark" : "Light"}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        {path === "/" && (
          <>
            <section className="hero">
              {!lite && <ContourCanvas />}
              <div className="container">
                <div className="eyebrow-row">
                  <DecryptedText text="M4ST / MAST ANUJ // AUTONOMOUS SYSTEMS" />
                  <span className="status-pill">
                    <span className="pulse-dot" aria-hidden="true" />
                    56 Agent Personas · Available for Sprints
                  </span>
                </div>

                <SplitTextReveal
                  lines={["AI tools, video", "workflows and", "playable worlds."]}
                  className="hero-title"
                />

                <div className="hero-grid hero-grid-3d">
                  <div className="hero-copy">
                    <p>
                      I&apos;m <strong>{SITE.author}</strong> (
                      <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                        {SITE.handle}
                      </a>
                      ), an independent AI &amp; systems builder creating M4ST: agent orchestration, MCP toolchains,
                      cloud-routed LLM gateways, creative automation with KairoCut, and interactive 3D worlds.
                    </p>
                    <VisitorStudio lite={lite} toggle={()=>{setLite(!lite);try{localStorage.setItem("m4st_lite",lite?"0":"1")}catch{}}}/>
                    <div className="cta-row" style={{ marginBottom: 24 }}>
                      <a className="btn-solid" href="/work">Review my work</a>
                      <a className="btn-outline" href="#contact-section">Contact Anuj</a>
                    </div>

                    <SpotlightBento className="telemetry-panel gs-reveal">
                      <div className="founder-card">
                        <img src="/avatar.png" alt="Mast Anuj" width={48} height={48} className="founder-img" />
                        <div>
                          <div className="founder-name">Mast Anuj (@m4stanuj)</div>
                          <div className="founder-role">Systems Architect · Bareilly, India</div>
                        </div>
                      </div>
                      <div className="telemetry-head">
                        <span>Architecture Overview</span>
                        <span>M4ST OS v9.2</span>
                      </div>
                      {SITE.telemetry.map((row) => (
                        <div key={row.label} className="telemetry-line">
                          <span>{row.label}</span>
                          <span>{row.value}</span>
                        </div>
                      ))}
                    </SpotlightBento>
                  </div>

                  {lite ? <img src="/scenes/mastclaw-hero.webp" alt="M4STCLAW project illustration" style={{ width:"100%", borderRadius:20, alignSelf:"start" }}/> : <Hero3DStage
                    onJumpToBrigade={() =>
                      document.getElementById("brigade-arena")?.scrollIntoView({ behavior: "smooth" })
                    }
                  />}
                </div>
              </div>
            </section>

            <StackMarquee items={STACK_MARQUEE} />
            <NexusNetwork />

            <section className="section">
              <div className="container">
                <div className="section-head">
                  <div>
                    <span className="sec-kicker">Multi-Agent Coordination Demo</span>
                    <h2 className="sec-title">Explore 56 Illustrated Agent Personas</h2>
                  </div>
                  <p className="sec-sub">
                    Click any mascot or dispatch a swarm run to watch M4ST Commander, Clawd, Codex, Molty, Hermes
                    Sanctuary engineers, and 43 ANG specialists coordinate in a simulation across 6 Orbital Bays.
                  </p>
                </div>
                {lite ? <button className="btn-outline" onClick={()=>setLite(false)}>Load interactive arena and 3D</button> : <AgentBrigadeArena />}
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="section-head">
                  <div>
                    <span className="sec-kicker">02 / Cinema Reels &amp; Pet Studio</span>
                    <h2 className="sec-title">Real Product Films &amp; 24-Mood OLED Mascot</h2>
                  </div>
                  <p className="sec-sub">
                    Watch pre-rendered M4STCLAW, Oracle 24/7, KairoCut, and SkyCity showcase reels alongside the
                    official M4ST Pet expression visor.
                  </p>
                </div>
                {lite ? <a href="/reels/kairocut-director.mp4">Watch the KairoCut reel</a> : <CinemaReelDeck />}
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="section-head">
                  <div>
                    <span className="sec-kicker">Open-Source Project Directory</span>
                    <h2 className="sec-title">Explore the Engineering Systems</h2>
                  </div>
                  <a
                    href="/work"
                    className="link-arrow"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/work");
                    }}
                  >
                    View All {PROJECTS.length} Repositories <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>

                <div className="bento-grid">
                  {PROJECTS.slice(0, 6).map((proj) => (
                    <SpotlightBento key={proj.id} className="gs-reveal">
                      <article className="card-pad">
                        <div>
                          <div className="card-thumb-wrap">
                            <img
                              src={proj.previewMedia}
                              alt={`${proj.name} visual architecture`}
                              loading="lazy"
                              decoding="async"
                              width={640}
                              height={360}
                              className="card-thumb"
                            />
                          </div>
                          <div className="tag-line">
                            <span>{proj.tag}</span>
                            <span>{proj.metric}</span>
                          </div>
                          <h3 className="card-title" style={{ marginTop: 10 }}>
                            {proj.name}
                          </h3>
                          <p className="card-desc" style={{ marginTop: 8 }}>
                            {proj.summary}
                          </p>
                          <div className="chips" style={{ marginTop: 14 }}>
                            {proj.stack.map((s) => (
                              <span key={s} className="chip">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="card-foot">
                          <span>github.com/m4stanuj/{proj.id}</span>
                          <a href={proj.repoUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                            Source <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    </SpotlightBento>
                  ))}
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="section-head">
                  <div>
                    <span className="sec-kicker">04 / Interactive Engineering Lab</span>
                    <h2 className="sec-title">Architecture, Example Traces &amp; Tools</h2>
                  </div>
                  <p className="sec-sub">
                    Inspect real recorded terminal runs, pytest gates, and Oracle + GCP architecture diagrams directly.
                  </p>
                </div>
                <SystemsWorkbench onNotify={notify} vitals={vitals} />
              </div>
            </section>

            <section className="section" id="estimator">
              <div className="container">
                <div className="section-head">
                  <div>
                    <span className="sec-kicker">05 / Commercial Engineering</span>
                    <h2 className="sec-title">Fixed-Scope Sprints That Drive Revenue</h2>
                  </div>
                  <p className="sec-sub">
                    Clear pricing, verified tests, and fast turnaround for founders, agencies, and engineering teams.
                  </p>
                </div>

                <div className="bento-3" style={{ marginBottom: 28 }}>
                  {OFFERS.map((offer) => (
                    <SpotlightBento key={offer.id} className="gs-reveal">
                      <article className="card-pad">
                        <div>
                          <div className="tag-line">
                            <span>{offer.badge}</span>
                            <span>{offer.turnaround}</span>
                          </div>
                          <h3 className="card-title" style={{ marginTop: 10 }}>
                            {offer.name}
                          </h3>
                          <div className="price-num">${offer.priceUsd}</div>
                          <div className="price-sub">{offer.priceInr} · Fixed Scope</div>
                          <p className="card-desc" style={{ marginTop: 12 }}>
                            {offer.summary}
                          </p>
                          <ul className="bullet-list" style={{ marginTop: 14 }}>
                            {offer.deliverables.map((d) => (
                              <li key={d}>{d}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="card-foot">
                          <a
                            href="/services"
                            onClick={(e) => {
                              e.preventDefault();
                              navigate("/services");
                            }}
                            className="link-arrow"
                          >
                            Compare Deliverables <ArrowRight size={13} aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    </SpotlightBento>
                  ))}
                </div>

                <div className="estimator-box gs-reveal">
                  <div className="est-controls">
                    <div>
                      <span className="sec-kicker">Interactive Scope Builder</span>
                      <h3 className="card-title">Estimate Your Sprint Timeline &amp; Investment</h3>
                    </div>

                    <div>
                      <span className="est-label">1. Select Core Deliverable</span>
                      <div className="est-pills">
                        <button
                          type="button"
                          className={`est-pill ${estTrack === "mcp" ? "selected" : ""}`}
                          onClick={() => setEstTrack("mcp")}
                        >
                          MCP / AI Agent ($750)
                        </button>
                        <button
                          type="button"
                          className={`est-pill ${estTrack === "web" ? "selected" : ""}`}
                          onClick={() => setEstTrack("web")}
                        >
                          Anti-Slop Web + SEO ($950)
                        </button>
                        <button
                          type="button"
                          className={`est-pill ${estTrack === "recon" ? "selected" : ""}`}
                          onClick={() => setEstTrack("recon")}
                        >
                          Recon / Automation ($1,200)
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className="est-label">2. Delivery Speed &amp; Add-ons</span>
                      <div className="est-pills">
                        <button
                          type="button"
                          className={`est-pill ${estUrgency === "standard" ? "selected" : ""}`}
                          onClick={() => setEstUrgency("standard")}
                        >
                          Standard Pace
                        </button>
                        <button
                          type="button"
                          className={`est-pill ${estUrgency === "rush" ? "selected" : ""}`}
                          onClick={() => setEstUrgency("rush")}
                        >
                          Priority Express (+25%)
                        </button>
                        <button
                          type="button"
                          className={`est-pill ${estAddons.includes("oracle") ? "selected" : ""}`}
                          onClick={() => toggleAddon("oracle")}
                        >
                          + Docker / Oracle Deploy ($200)
                        </button>
                        <button
                          type="button"
                          className={`est-pill ${estAddons.includes("seo") ? "selected" : ""}`}
                          onClick={() => toggleAddon("seo")}
                        >
                          + 5 Technical SEO Articles ($250)
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="est-summary">
                    <div>
                      <div className="tag-line">
                        <span>Estimated Investment</span>
                        <span>~{estDays} Business Days</span>
                      </div>
                      <div className="price-num" style={{ marginTop: 12 }}>
                        ${estTotal}
                      </div>
                      <p className="card-desc">
                        Includes tested source code, Playwright/pytest verification report, and direct deployment handoff.
                      </p>
                    </div>
                    <MagneticButton onClick={applyEstimatorToBrief} className="btn-solid">
                      Load Into Inquiry Form <ArrowRight size={14} aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="section-head">
                  <div>
                    <span className="sec-kicker">06 / Engineering Journal</span>
                    <h2 className="sec-title">Deep Technical Notes &amp; Benchmarks</h2>
                  </div>
                  <a
                    href="/blog"
                    className="link-arrow"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/blog");
                    }}
                  >
                    Read All 5 Articles <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>

                <div className="bento-grid">
                  {BLOG_POSTS.slice(0, 2).map((post) => (
                    <SpotlightBento key={post.slug} className="gs-reveal">
                      <article className="card-pad">
                        <div>
                          <div className="tag-line">
                            <span>{post.category}</span>
                            <span>{post.readTime}</span>
                          </div>
                          <h3 className="card-title" style={{ marginTop: 10 }}>
                            {post.title}
                          </h3>
                          <p className="card-desc" style={{ marginTop: 8 }}>
                            {post.description}
                          </p>
                        </div>
                        <div className="card-foot">
                          <span>{post.publishedAt}</span>
                          <a
                            href={`/blog/${post.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              navigate(`/blog/${post.slug}`);
                            }}
                            className="link-arrow"
                          >
                            Read Note <ArrowRight size={14} aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    </SpotlightBento>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {path === "/work" && (
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div>
                  <span className="sec-kicker">Open-Source Portfolio</span>
                  <h1 className="sec-title">All {PROJECTS.length} Projects &amp; Repositories</h1>
                </div>
                <p className="sec-sub">
                  Explore the repositories for implementation details, tests and individual licenses.
                </p>
              </div>
              <div className="bento-grid">
                {PROJECTS.map((proj) => (
                  <SpotlightBento key={proj.id} className="gs-reveal">
                    <article className="card-pad">
                      <div>
                        <div className="card-thumb-wrap">
                          <img
                            src={proj.previewMedia}
                            alt={`${proj.name} visual preview`}
                            loading="lazy"
                            decoding="async"
                            width={640}
                            height={360}
                            className="card-thumb"
                          />
                        </div>
                        <div className="tag-line">
                          <span>{proj.tag}</span>
                          <span>{proj.metric}</span>
                        </div>
                        <h2 className="card-title" style={{ marginTop: 10 }}>
                          {proj.name}
                        </h2>
                        <p className="card-desc" style={{ marginTop: 8 }}>
                          {proj.summary}
                        </p>
                        <ul className="bullet-list" style={{ marginTop: 12 }}>
                          {proj.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                        <div className="chips" style={{ marginTop: 14 }}>
                          {proj.stack.map((s) => (
                            <span key={s} className="chip">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="card-foot">
                        <span>MIT License</span>
                        <a href={proj.repoUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                          Inspect Repository <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </SpotlightBento>
                ))}
              </div>
            </div>
          </section>
        )}

        {path === "/services" && (
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div>
                  <span className="sec-kicker">Commercial Sprints</span>
                  <h1 className="sec-title">Hire Mast Anuj for Production Delivery</h1>
                </div>
                <p className="sec-sub">
                  Fixed pricing, fast kickoff, empirical test reports on every deliverable. Email {SITE.email} to start.
                </p>
              </div>

              <div className="bento-3" style={{ marginBottom: 44 }}>
                {OFFERS.map((offer) => (
                  <SpotlightBento key={offer.id} className="gs-reveal">
                    <article className="card-pad">
                      <div>
                        <div className="tag-line">
                          <span>{offer.badge}</span>
                          <span>{offer.turnaround}</span>
                        </div>
                        <h2 className="card-title" style={{ marginTop: 10 }}>
                          {offer.name}
                        </h2>
                        <div className="price-num">${offer.priceUsd}</div>
                        <div className="price-sub">{offer.priceInr}</div>
                        <p className="card-desc" style={{ marginTop: 12 }}>
                          {offer.summary}
                        </p>
                        <ul className="bullet-list" style={{ marginTop: 14 }}>
                          {offer.deliverables.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="card-foot">
                        <a
                          href="#contact-form"
                          onClick={(e) => {
                            e.preventDefault();
                            setMessage(`Interested in ${offer.name} ($${offer.priceUsd}). Let's discuss timeline and scope.`);
                            document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="link-arrow"
                        >
                          Request This Sprint <ArrowRight size={14} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </SpotlightBento>
                ))}
              </div>

              <div className="section-head">
                <h2 className="sec-title">Frequently Asked Questions</h2>
              </div>
              <div className="bento-3">
                {FAQS.map((f) => (
                  <SpotlightBento key={f.q} className="gs-reveal">
                    <div className="card-pad">
                      <h3 className="card-title" style={{ fontSize: 17 }}>
                        {f.q}
                      </h3>
                      <p className="card-desc">{f.a}</p>
                    </div>
                  </SpotlightBento>
                ))}
              </div>
            </div>
          </section>
        )}

        {path === "/blog" && (
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div>
                  <span className="sec-kicker">Engineering Journal</span>
                  <h1 className="sec-title">Architecture Notes, Benchmarks &amp; Guides</h1>
                </div>
                <p className="sec-sub">
                  Pre-rendered static articles indexed with Schema.org TechArticle markup and RSS feeds.
                </p>
              </div>
              <div className="bento-grid">
                {BLOG_POSTS.map((post) => (
                  <SpotlightBento key={post.slug} className="gs-reveal">
                    <article className="card-pad">
                      <div>
                        <div className="tag-line">
                          <span>{post.category}</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h2 className="card-title" style={{ marginTop: 10 }}>
                          {post.title}
                        </h2>
                        <p className="card-desc" style={{ marginTop: 8 }}>
                          {post.description}
                        </p>
                      </div>
                      <div className="card-foot">
                        <span>Published {post.publishedAt}</span>
                        <a
                          href={`/blog/${post.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/blog/${post.slug}`);
                          }}
                          className="link-arrow"
                        >
                          Read Article <ArrowRight size={14} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </SpotlightBento>
                ))}
              </div>
            </div>
          </section>
        )}

        {blogMatch && (
          <section className="section">
            <div className="container article-wrap">
              <div className="eyebrow-row" style={{ marginBottom: 24 }}>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/blog");
                  }}
                >
                  &larr; Back to Journal
                </a>
                <span>
                  {blogMatch.category} · {blogMatch.readTime} · {blogMatch.publishedAt}
                </span>
              </div>
              <h1 className="hero-title" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", marginBottom: 18 }}>
                {blogMatch.title}
              </h1>
              <p className="sec-sub" style={{ maxWidth: "68ch", marginBottom: 32 }}>
                {blogMatch.description}
              </p>
              <div className="article-body">
                {blogMatch.sections.map((sec) => (
                  <section key={sec.heading}>
                    <h2>{sec.heading}</h2>
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {sec.code && (
                      <div className="code-wrap">
                        <button
                          type="button"
                          className="copy-code-btn"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(sec.code ?? "");
                              notify("Snippet copied to clipboard.");
                            } catch {
                              notify("Clipboard unavailable.");
                            }
                          }}
                        >
                          <Copy size={11} aria-hidden="true" />
                          <span>Copy</span>
                        </button>
                        <pre className="code-block">
                          <code>{sec.code}</code>
                        </pre>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              <aside className="author-bio">
                <img src="/avatar.png" alt="Mast Anuj" width={54} height={54} className="founder-img" />
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div className="founder-name">Written by {SITE.author} ({SITE.handle})</div>
                  <p className="card-desc" style={{ marginTop: 4 }}>
                    Architect of M4STCLAW, mast-llm-router, and cai-osint. Building production MCP tooling and high-craft websites.
                  </p>
                </div>
                <MagneticButton href="/services" onClick={() => navigate("/services")} className="btn-outline">
                  Hire for Sprint
                </MagneticButton>
              </aside>
            </div>
          </section>
        )}

        {path === "/privacy" && (
          <section className="section">
            <div className="container article-wrap">
              <h1 className="sec-title" style={{ marginBottom: 12 }}>
                Privacy Policy
              </h1>
              <p className="card-desc" style={{ marginBottom: 24 }}>
                Effective Date: November 25, 2026 · Controller: Mast Anuj ({SITE.email})
              </p>
              <div className="article-body">
                <p>
                  This site self-hosts all fonts locally (zero Google Fonts CDN calls) and stores only your theme selection (
                  <code>m4st_theme</code>), Lite mode (<code>m4st_lite</code>), optional section progress (<code>m4st_passport_v1</code>) and consent status (<code>m4st_cookie_consent</code>) in browser localStorage.
                </p>
                <p>
                  Core Web Vitals measurement activates only when you choose Accept in the consent banner. No third-party ad
                  trackers or data brokers are used.
                </p>
              </div>
            </div>
          </section>
        )}

        {path === "/terms" && (
          <section className="section">
            <div className="container article-wrap">
              <h1 className="sec-title" style={{ marginBottom: 12 }}>
                Terms of Use
              </h1>
              <p className="card-desc" style={{ marginBottom: 24 }}>
                Effective Date: November 25, 2026 · Mast Anuj ({SITE.handle})
              </p>
              <div className="article-body">
                <p>
                  Open-source projects linked here are licensed under MIT terms on GitHub without warranty. Defensive
                  reconnaissance software such as <code>cai-osint</code> must be operated strictly against authorized
                  targets with written permission.
                </p>
              </div>
            </div>
          </section>
        )}

        {!isKnownRoute && (
          <section className="section">
            <div className="container article-wrap">
              <span className="sec-kicker">HTTP 404</span>
              <h1 className="sec-title" style={{ marginBottom: 12 }}>
                Route Not Found
              </h1>
              <p className="card-desc" style={{ marginBottom: 24 }}>
                The requested path does not exist on {SITE.canonicalUrl}. Navigate back to the verified index below.
              </p>
              <div className="cta-row">
                <MagneticButton href="/" onClick={() => navigate("/")} className="btn-solid">
                  Return Home <ArrowRight size={14} aria-hidden="true" />
                </MagneticButton>
                <MagneticButton href="/work" onClick={() => navigate("/work")} className="btn-outline">
                  Browse Systems
                </MagneticButton>
              </div>
            </div>
          </section>
        )}

        {/* Shared Contact & Conversion Section */}
        <section className="section" id="contact-section">
          <div className="container contact-grid">
            <div>
              <span className="sec-kicker">Direct Engagement</span>
              <h2 className="sec-title" style={{ marginBottom: 14 }}>
                Start a Technical Build
              </h2>
              <p className="card-desc" style={{ maxWidth: "46ch", marginBottom: 22 }}>
                Need custom MCP tooling, cloud LLM failover, or a bespoke fast website engineered to convert? Reach out
                directly — responses typically within 4 business hours.
              </p>
              <div className="chips">
                <a href={`mailto:${SITE.email}`} className="chip" style={{ textDecoration: "none" }}>
                  {SITE.email}
                </a>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="chip" style={{ textDecoration: "none" }}>
                  github.com/m4stanuj
                </a>
                <a href={SITE.x} target="_blank" rel="noopener noreferrer" className="chip" style={{ textDecoration: "none" }}>
                  x.com/m4stanuj
                </a>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="chip" style={{ textDecoration: "none" }}>
                  linkedin.com/in/mast-anuj
                </a>
              </div>
            </div>

            <form ref={formRef} className="form-stack" id="contact-form" onSubmit={handleSubmit} noValidate>
              <div aria-live="polite" className="visually-hidden">
                {liveError}
              </div>
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hp-hidden"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
              />
              <div>
                <label htmlFor="c-name" className="est-label">
                  Your Name
                </label>
                <span id="c-name-hint" className="hint-line">Minimum 2 characters</span>
                <input
                  id="c-name"
                  name="name"
                  autoComplete="name"
                  minLength={2}
                  required
                  aria-invalid={invalidFields["c-name"] ? "true" : "false"}
                  aria-describedby={invalidFields["c-name"] ? "c-name-hint c-name-err" : "c-name-hint"}
                  className={`field-input ${invalidFields["c-name"] ? "user-invalid-fallback" : ""}`}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (invalidFields["c-name"]) syncFieldValidity(e.currentTarget, false);
                  }}
                  onBlur={onFieldBlur}
                  placeholder="Alex Rivera"
                />
                <div id="c-name-err" className="error-msg">
                  Error: Enter your name (at least 2 characters).
                </div>
              </div>
              <div>
                <label htmlFor="c-email" className="est-label">
                  Work Email
                </label>
                <span id="c-email-hint" className="hint-line">Format: you@company.com</span>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-invalid={invalidFields["c-email"] ? "true" : "false"}
                  aria-describedby={invalidFields["c-email"] ? "c-email-hint c-email-err" : "c-email-hint"}
                  className={`field-input ${invalidFields["c-email"] ? "user-invalid-fallback" : ""}`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (invalidFields["c-email"]) syncFieldValidity(e.currentTarget, false);
                  }}
                  onBlur={onFieldBlur}
                  placeholder="you@company.com"
                />
                <div id="c-email-err" className="error-msg">
                  Error: Enter a valid email address such as you@company.com.
                </div>
              </div>
              <div>
                <label htmlFor="c-msg" className="est-label">
                  Project Scope / Timeline
                </label>
                <span id="c-msg-hint" className="hint-line">At least 10 characters summarizing deliverable and deadline</span>
                <textarea
                  id="c-msg"
                  name="message"
                  rows={4}
                  minLength={10}
                  required
                  aria-invalid={invalidFields["c-msg"] ? "true" : "false"}
                  aria-describedby={invalidFields["c-msg"] ? "c-msg-hint c-msg-err" : "c-msg-hint"}
                  className={`field-input ${invalidFields["c-msg"] ? "user-invalid-fallback" : ""}`}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (invalidFields["c-msg"]) syncFieldValidity(e.currentTarget, false);
                  }}
                  onBlur={onFieldBlur}
                  placeholder="Tell me what you want built, fixed, or scaled..."
                />
                <div id="c-msg-err" className="error-msg">
                  Error: Enter project details (at least 10 characters).
                </div>
              </div>
              <div className="cta-row">
                <button type="submit" className="rb-magnetic btn-solid">
                  <Send size={14} aria-hidden="true" /> Dispatch Brief
                </button>
                <button type="button" className="rb-magnetic btn-outline" onClick={copyBriefPacket}>
                  <FileCheck2 size={14} aria-hidden="true" /> Copy Scope Packet
                </button>
                <button
                  type="button"
                  className="rb-magnetic btn-outline"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(SITE.email);
                      notify(`Copied ${SITE.email}`);
                    } catch {
                      notify(SITE.email);
                    }
                  }}
                >
                  <Copy size={14} aria-hidden="true" /> Copy Email
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-row">
          <div>
            &copy; 2026 {SITE.author} ({SITE.handle}) · {SITE.location}
          </div>
          <div className="footer-links">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                navigate("/privacy");
              }}
            >
              Privacy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                navigate("/terms");
              }}
            >
              Terms
            </a>
            <a href="https://mast-workspace.vercel.app/">MAST Intelligence</a>
            <a href="https://m4st-sky-city.vercel.app/">M4ST Universe</a>
            <a href="https://mast-anuj.vercel.app/">Design archive</a>
            <a href="/resume/">Résumé</a><a href="/sitemap.xml">Sitemap</a>
            <a href="/rss.xml">RSS</a>
            <a href="/llms.txt">llms.txt</a>
            <button type="button" className="link-btn" onClick={() => setShowCookieBanner(true)}>
              Cookies ({cookieChoice ?? "unset"})
            </button>
          </div>
        </div>
      </footer>

      <MotionDock currentPath={path} onNavigate={navigate} />

      {showCookieBanner && (
        <aside id="cookie-banner" role="dialog" aria-label="Privacy consent">
          <div style={{ fontSize: 13, color: "var(--text-muted)", maxWidth: 460 }}>
            <ShieldCheck size={14} style={{ verticalAlign: "middle", marginRight: 6 }} aria-hidden="true" />
            <strong>Essential &amp; Telemetry:</strong> Local storage remembers theme choice. Client Web Vitals tracking
            runs only on consent.
          </div>
          <div className="cta-row">
            <button type="button" className="est-pill" onClick={() => saveConsent("essential")}>
              Essential Only
            </button>
            <button type="button" className="est-pill selected" onClick={() => saveConsent("all")}>
              <Check size={13} style={{ verticalAlign: "middle", marginRight: 4 }} aria-hidden="true" /> Accept
            </button>
          </div>
        </aside>
      )}

      {toast && (
        <div className="toast-msg" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </MotionConfig>
  );
}
export default App;
