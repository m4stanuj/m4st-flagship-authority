import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrEntry = pathToFileURL(path.join(rootDir, "dist-ssr", "entry-server.js")).href;

const { render } = await import(ssrEntry);
const articlesSrc = fs.readFileSync(path.join(rootDir, "src", "data", "articles.ts"), "utf-8");
const slugs = [...articlesSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => `/blog/${m[1]}`);

const routes = ["/", "/work", "/services", "/blog", "/privacy", "/terms", ...slugs];
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

for (const route of routes) {
  const { html, head } = render(route);
  const fullHtml = template.replace("<!--APP_HEAD-->", () => head).replace("<!--APP_HTML-->", () => html);
  const outPath = route === "/" ? path.join(distDir, "index.html") : path.join(distDir, `${route.slice(1)}.html`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, fullHtml, "utf-8");
  console.log(`[SSG] ${route} -> ${path.relative(distDir, outPath)} (${fullHtml.length} bytes)`);
}

// Genuine 404.html for Cloudflare Pages (prevents soft-200 SPA fallback on unknown URLs)
const { html: html404, head: head404 } = render("/404");
const out404 = template.replace("<!--APP_HEAD-->", () => head404).replace("<!--APP_HTML-->", () => html404);
fs.writeFileSync(path.join(distDir, "404.html"), out404, "utf-8");
console.log(`[SSG] /404 -> 404.html (${out404.length} bytes)`);

const baseUrl = "https://mast-anuj.pages.dev";
const today = "2026-12-12";

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${baseUrl}${r === "/" ? "/" : r}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r === "/" || r.startsWith("/blog") ? "weekly" : "monthly"}</changefreq>
    <priority>${r === "/" ? "1.0" : r.startsWith("/blog/") ? "0.85" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf-8");

const titles = [...articlesSrc.matchAll(/title:\s*"([^"]+)"/g)].map((m) => m[1]);
const descs = [...articlesSrc.matchAll(/description:\s*\n?\s*"([^"]+)"/g)].map((m) => m[1]);

const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>Mast Anuj (@m4stanuj) — Engineering Journal</title>
  <link>${baseUrl}/blog</link>
  <description>Technical essays on MCP architecture, multi-provider LLM failover, scope-gated OSINT, and anti-slop web engineering.</description>
  ${slugs
    .map(
      (s, idx) => `<item>
    <title>${(titles[idx] || s).replace(/&/g, "&amp;")}</title>
    <link>${baseUrl}${s}</link>
    <description>${(descs[idx] || "").replace(/&/g, "&amp;")}</description>
  </item>`
    )
    .join("\n  ")}
</channel>
</rss>
`;
fs.writeFileSync(path.join(distDir, "rss.xml"), rss, "utf-8");

const llmsTxt = `# Mast Anuj (@m4stanuj)

> Independent Systems & AI Architect based in India. Creator of M4STCLAW, KairoCut, M4ST Sky Atelier, mast-llm-router, semantic-cache-engine, cai-osint, OpenWork, LeadSniper, MAST, and wtf-m4st. Orchestrating a 56-agent coordinated brigade across Oracle Cloud and local workstations.

## Core Pages
- [Home](${baseUrl}/): Systems overview, interactive architecture workbench, sprint estimator, and direct inquiry
- [Open-Source Systems](${baseUrl}/work): Detailed specs, demos, and links for 8 flagship GitHub repositories
- [Commercial Sprints & Hiring](${baseUrl}/services): Fixed-scope engineering sprints ($750-$1,200+)
- [Engineering Journal](${baseUrl}/blog): Deep architectural articles and latency benchmarks

## Technical Articles
${slugs.map((s, i) => `- [${titles[i] || s}](${baseUrl}${s}): ${descs[i] || ""}`).join("\n")}

## Contact
- Email: m4stanuj@gmail.com
- GitHub: https://github.com/m4stanuj
`;
fs.writeFileSync(path.join(distDir, "llms.txt"), llmsTxt, "utf-8");
fs.writeFileSync(path.join(distDir, "llms-full.txt"), llmsTxt, "utf-8");
fs.rmSync(path.join(rootDir, "dist-ssr"), { recursive: true, force: true });
console.log("[SSG] Generated sitemap.xml, rss.xml, llms.txt, llms-full.txt, 404.html");
