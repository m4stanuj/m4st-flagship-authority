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

  if (routePath !== "/" && !["/work", "/services", "/blog", "/privacy", "/terms"].includes(routePath) && !BLOG_POSTS.some((p) => `/blog/${p.slug}` === routePath)) {
    return {
      title: "Page Not Found (404) — Mast Anuj",
      description: "The requested route could not be located on mast-anuj.pages.dev.",
      canonical,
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

  if (routePath === "/privacy" || routePath === "/terms") {
    const privacy = routePath === "/privacy";
    return {
      title: privacy ? "Privacy Policy — Mast Anuj" : "Terms of Service — Mast Anuj",
      description: privacy ? "Privacy, local storage and optional telemetry on the Mast Anuj website." : "Terms for using the Mast Anuj website and contacting its author.",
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

export const DEFAULT_ROBOTS = "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";

export function applyRouteMeta(routePath: string) {
  const meta = getRouteMeta(routePath);
  document.title = meta.title;
  const setMeta = (attribute: "name" | "property", key: string, value: string) => {
    let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }
    element.content = value;
  };
  setMeta("name", "description", meta.description);
  setMeta("name", "robots", meta.robots ?? DEFAULT_ROBOTS);
  setMeta("property", "og:title", meta.title);
  setMeta("property", "og:description", meta.description);
  setMeta("property", "og:url", meta.canonical);
  setMeta("name", "twitter:title", meta.title);
  setMeta("name", "twitter:description", meta.description);
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = meta.canonical;
  let schema = document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
  if (!schema) {
    schema = document.createElement("script");
    schema.type = "application/ld+json";
    document.head.appendChild(schema);
  }
  schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": meta.schemaGraph });
}
