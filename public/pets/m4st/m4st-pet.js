/**
 * <m4st-pet> — Zero-dependency Web Component for MAST UNIVERSE Portfolio
 * Usage:
 *   <script type="module" src="./m4st-pet.js"></script>
 *   <m4st-pet state="idle_ready" theme="cyan" size="220" interactive></m4st-pet>
 */
const STATES = [
  "idle_ready", "wave_greeting", "voice_eq", "dj_music_vibe",
  "turbo_boost", "terminal_scan", "thinking_cubes", "processing_loader",
  "centaur_80_20", "alert_warning", "confused_glitch", "coding_focus",
  "blueprint_inspect", "victory_crown", "sleep_zzz", "love_hearts"
];

export class M4stPetElement extends HTMLElement {
  static get observedAttributes() { return ["state", "theme", "size"]; }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._t = 0;
    this._raf = null;
  }
  connectedCallback() {
    this.render();
    if (this.hasAttribute("interactive")) {
      this.style.cursor = "pointer";
      this.title = "Click to switch M4ST Pet expression";
      this.addEventListener("click", () => {
        const cur = this.getAttribute("state") || "idle_ready";
        const idx = (STATES.indexOf(cur) + 1) % STATES.length;
        this.setAttribute("state", STATES[idx]);
      });
    }
    const tick = () => {
      this._t += 0.04;
      const bob = this.shadowRoot?.querySelector("#pet-body");
      if (bob) bob.setAttribute("transform", `translate(0, ${(Math.sin(this._t) * 6).toFixed(2)})`);
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }
  disconnectedCallback() { if (this._raf) cancelAnimationFrame(this._raf); }
  attributeChangedCallback() { this.render(); }
  render() {
    const state = this.getAttribute("state") || "idle_ready";
    const theme = this.getAttribute("theme") || "cyan";
    const size = parseInt(this.getAttribute("size") || "220", 10);
    const led = theme === "gold" ? "#F5B749" : theme === "violet" ? "#A855F7" : "#22D3EE";
    const alt = theme === "gold" ? "#22D3EE" : "#F5B749";

    let eyes = `<circle cx="216" cy="222" r="22" fill="none" stroke="${led}" stroke-width="7"/><circle cx="216" cy="222" r="8" fill="#E0F2FE"/>
                <circle cx="296" cy="222" r="22" fill="none" stroke="${led}" stroke-width="7"/><circle cx="296" cy="222" r="8" fill="#E0F2FE"/>`;
    if (state === "wave_greeting") {
      eyes = `<path d="M196,228 Q216,204 236,228" fill="none" stroke="${led}" stroke-width="8" stroke-linecap="round"/>
              <path d="M276,228 Q296,204 316,228" fill="none" stroke="${led}" stroke-width="8" stroke-linecap="round"/>`;
    } else if (state === "turbo_boost") {
      eyes = `<polyline points="196,204 232,222 196,240" fill="none" stroke="${led}" stroke-width="9" stroke-linecap="round"/>
              <polyline points="316,204 280,222 316,240" fill="none" stroke="${led}" stroke-width="9" stroke-linecap="round"/>`;
    } else if (state === "voice_eq") {
      eyes = [0.5,0.9,0.6,1,0.7,0.95,0.5].map((h, i) =>
        `<rect x="${200+i*16}" y="${222-h*24}" width="8" height="${h*48}" rx="4" fill="${i%2?alt:led}"/>`).join("");
    } else if (state === "love_hearts") {
      eyes = `<text x="216" y="236" text-anchor="middle" font-size="42" fill="#F472B6">♥</text><text x="296" y="236" text-anchor="middle" font-size="42" fill="#F472B6">♥</text>`;
    } else if (state === "victory_crown") {
      eyes = `<text x="216" y="238" text-anchor="middle" font-size="44" fill="#FACC15">✦</text><text x="296" y="238" text-anchor="middle" font-size="44" fill="${led}">✦</text>`;
    } else if (state === "sleep_zzz") {
      eyes = `<path d="M196,220 Q216,238 236,220" fill="none" stroke="#38BDF8" stroke-width="7" stroke-linecap="round"/>
              <path d="M276,220 Q296,238 316,220" fill="none" stroke="#38BDF8" stroke-width="7" stroke-linecap="round"/>`;
    }

    this.shadowRoot.innerHTML = `
      <svg width="${size}" height="${size}" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="256" cy="430" rx="68" ry="13" fill="#2563EB" opacity="0.5"/>
        <g id="pet-body">
          <path d="M96,220 C90,62 422,62 416,220" fill="none" stroke="#111B4D" stroke-width="30" stroke-linecap="round"/>
          <path d="M96,220 C90,62 422,62 416,220" fill="none" stroke="#1E293B" stroke-width="18" stroke-linecap="round"/>
          <rect x="64" y="176" width="44" height="98" rx="22" fill="#1E293B" stroke="#111B4D" stroke-width="7"/>
          <rect x="404" y="176" width="44" height="98" rx="22" fill="#1E293B" stroke="#111B4D" stroke-width="7"/>
          <rect x="73" y="196" width="10" height="58" rx="5" fill="${led}"/><rect x="429" y="196" width="10" height="58" rx="5" fill="${led}"/>
          <g fill="#607EFA" stroke="#111B4D" stroke-width="8">
            <rect x="192" y="346" width="46" height="58" rx="22"/><rect x="274" y="346" width="46" height="58" rx="22"/>
            <ellipse cx="256" cy="336" rx="76" ry="52"/>
          </g>
          <rect x="204" y="314" width="104" height="36" rx="14" fill="#0F172A" stroke="${led}" stroke-width="4"/>
          <text x="256" y="338" text-anchor="middle" font-family="Consolas,monospace" font-size="19" font-weight="bold" fill="${led}">&gt;_M4ST</text>
          <g fill="#607EFA" stroke="#111B4D" stroke-width="8">
            <circle cx="256" cy="144" r="56"/><circle cx="182" cy="174" r="52"/><circle cx="330" cy="174" r="52"/>
            <circle cx="152" cy="232" r="52"/><circle cx="360" cy="232" r="52"/><ellipse cx="256" cy="220" rx="122" ry="86" stroke="none"/>
          </g>
          <rect x="166" y="168" width="180" height="108" rx="30" fill="#090E1A" stroke="#111B4D" stroke-width="7"/>
          ${eyes}
          <path d="M94,256 Q108,296 178,284" fill="none" stroke="#111B4D" stroke-width="10" stroke-linecap="round"/>
          <ellipse cx="182" cy="283" rx="12" ry="8" fill="#0F172A" stroke="${led}" stroke-width="3.5"/>
        </g>
      </svg>`;
  }
}
customElements.define("m4st-pet", M4stPetElement);
