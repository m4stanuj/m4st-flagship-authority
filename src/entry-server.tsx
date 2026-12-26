import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { SITE } from "./data/site";
import { DEFAULT_ROBOTS, getRouteMeta } from "./route-meta";
export { getRouteMeta } from "./route-meta";

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={url} />
    </StrictMode>
  );
  const meta = getRouteMeta(url);
  const robots = meta.robots ?? DEFAULT_ROBOTS;
  const head = `
  <title>${meta.title}</title>
  <meta name="description" content="${meta.description.replace(/"/g, "&quot;")}" />
  <link rel="canonical" href="${meta.canonical}" />
  <meta name="robots" content="${robots}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${meta.title}" />
  <meta property="og:description" content="${meta.description.replace(/"/g, "&quot;")}" />
  <meta property="og:url" content="${meta.canonical}" />
  <meta property="og:image" content="${SITE.canonicalUrl}/og-card.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:creator" content="${SITE.handle}" />
  <meta name="twitter:title" content="${meta.title}" />
  <meta name="twitter:description" content="${meta.description.replace(/"/g, "&quot;")}" />
  <meta name="twitter:image" content="${SITE.canonicalUrl}/og-card.png" />
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": meta.schemaGraph })}</script>`;
  return { html, head };
}
