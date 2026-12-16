# m4st-flagship-authority

Flagship engineering authority and portfolio web application for **Mast Anuj (`@m4stanuj`)**, featuring a 56-agent brigade arena, 3D WebGL hero stage, interactive systems workbench, cinema reel deck, and static SSR prerendering.

## Tech Stack

- **Framework:** React 19 + TypeScript 5.7
- **Build & SSR:** Vite 6 (client bundle + SSR build + Node prerender pipeline via `scripts/prerender.mjs`)
- **3D & Motion:** Three.js, GSAP, Motion, Lenis smooth scrolling
- **Audio & UI:** Web Audio (`SoundEngine`), Lucide React, Fontsource (`Instrument Serif`, `Space Grotesk`, `JetBrains Mono`)
- **Telemetry:** `web-vitals`

## Project Highlights

- **Hero 3D Stage (`src/components/Hero3DStage.tsx`):** Interactive Three.js WebGL stage with custom contour canvas and motion dock.
- **Agent Brigade Arena (`src/components/AgentBrigadeArena.tsx`):** Live showcase of 56 parallel agent mascots and task handoffs (`src/data/ang43Agents.json`, `src/data/brigade.ts`).
- **Systems Workbench & Cinema Reel (`src/components/SystemsWorkbench.tsx`, `src/components/CinemaReelDeck.tsx`):** Interactive architecture breakdown, engineering articles, and audio deck.
- **Static Prerendering:** Builds both client (`dist/`) and SSR (`dist-ssr/`) bundles, then prerenders static HTML routes via `scripts/prerender.mjs`.

## Local Development

```bash
npm ci
npm run dev
```

## Typecheck & Production Build

```bash
npx tsc --noEmit
npm run build
npm run preview
```

## License

MIT © 2026 Mast Anuj (`@m4stanuj`)
