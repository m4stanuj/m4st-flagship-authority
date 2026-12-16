import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { BLOG_POSTS } from "./data/articles";
import { FAQS, PROJECTS, SITE } from "./data/site";

export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  robots?: string;
  schemaGraph: Record<string, unknown>[];
}

export function getRouteMeta(routePath: string): RouteMeta {
  const baseUrl = SITE.canonicalUrl;
  const canonical = routePath === "/" ? `${baseUrl}/` : `${baseUrl}${routePath}`;

  const personNode = {
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: SITE.author,
    alternateName: ["m4stanuj", "Anuj Kumar", "MastAnuj", "M4ST"],
    url: `${baseUrl}/`,
    image: `${baseUrl}/avatar.png`,
    email: `mailto:${SITE.email}`,
    jobTitle: "Independent AI & Systems Architect",
    sameAs: [SITE.github, SITE.x, SITE.linkedin, SITE.vercelStudioUrl],
    knowsAbout: [
      "Model Context Protocol (MCP)",
      "Multi-Provider LLM Failover Routing",
      "Authorized Defensive OSINT",
      "Technical SEO & Edge Web Performance",
    ],
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: `${baseUrl}/`,
    name: "Mast Anuj — Systems & AI Architecture",
    publisher: { "@id": `${baseUrl}/#person` },
  };

  if (routePath === "/404") {
    return {
      title: "Page Not Found (404) — Mast Anuj",
      description: "The requested route could not be located on mast-anuj.pages.dev.",
      canonical: `${baseUrl}/`,
      robots: "noindex, nofollow",
      schemaGraph: [personNode, websiteNode],
    };
  }

  if (routePath === "/work") {
    return {
      title: "Open-Source Systems & Benchmarks — Mast Anuj",
      description:
        "Production open-source software by Mast Anuj: M4STCLAW, KairoCut, M4ST Sky Atelier, mast-llm-router, semantic-cache-engine, cai-osint, OpenWork, LeadSniper, MAST, and wtf-m4st.",
      canonical,
      schemaGraph: [
        personNode,
        websiteNode,
        ...PROJECTS.map((p) => ({
          "@type": "SoftwareApplication",
          name: p.name,
          description: p.summary,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Cross-Platform",
          url: p.repoUrl,
          author: { "@id": `${baseUrl}/#person` },
        })),
      ],
    };
  }

  if (routePath === "/services") {
    return {
      title: "Commercial Engineering Sprints & Hiring — Mast Anuj",
      description:
        "Fixed-scope 5 to 10 day sprints for custom MCP servers, LLM routing gateways, anti-slop websites with SEO recovery, and automation harnesses.",
      canonical,
      schemaGraph: [
        personNode,
        websiteNode,
        {
          "@type": "ProfessionalService",
          name: "Mast Anuj Systems Engineering",
          url: canonical,
          provider: { "@id": `${baseUrl}/#person` },
          areaServed: "Worldwide",
        },
        {
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    };
  }

  if (routePath.startsWith("/blog/")) {
    const post = BLOG_POSTS.find((p) => `/blog/${p.slug}` === routePath);
    if (post) {
      return {
        title: `${post.title} — Mast Anuj`,
        description: post.description,
        canonical,
        schemaGraph: [
          personNode,
          {
            "@type": "TechArticle",
            headline: post.title,
            description: post.description,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            author: { "@id": `${baseUrl}/#person` },
            publisher: { "@id": `${baseUrl}/#person` },
            keywords: post.keywords.join(", "),
            mainEntityOfPage: canonical,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/blog` },
              { "@type": "ListItem", position: 3, name: post.title, item: canonical },
            ],
          },
        ],
      };
    }
  }

  if (routePath === "/blog") {
    return {
      title: "Engineering Journal & Benchmarks — Mast Anuj",
      description:
        "Technical articles by Mast Anuj covering Model Context Protocol production patterns, LLM failover, scope-gated OSINT, and anti-slop GSAP/Lenis web engineering.",
      canonical,
      schemaGraph: [personNode, websiteNode],
    };
  }

  return {
    title: "Mast Anuj — AI Systems Architect, MCP Infrastructure & Edge Web",
    description: SITE.subhead,
    canonical,
    schemaGraph: [personNode, websiteNode],
  };
}

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={url} />
    </StrictMode>
  );
  const meta = getRouteMeta(url);
  const robots = meta.robots ?? "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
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
