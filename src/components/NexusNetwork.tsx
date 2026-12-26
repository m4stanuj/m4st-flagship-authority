import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    "id": "authority",
    "name": "M4ST Flagship",
    "label": "Engineering & identity",
    "url": "https://mast-anuj.pages.dev/",
    "description": "Anuj's systems, case studies, technical journal and services."
  },
  {
    "id": "workspace",
    "name": "MAST Intelligence",
    "label": "Developer tools",
    "url": "https://mast-workspace.vercel.app/",
    "description": "MCP tooling, configuration review and agent-system projects."
  },
  {
    "id": "universe",
    "name": "M4ST Universe",
    "label": "Interactive worlds",
    "url": "https://m4st-sky-city.vercel.app/",
    "description": "Explore Sky City, studios, missions and the interactive portfolio."
  },
  {
    "id": "gallery",
    "name": "M4ST Design Archive",
    "label": "Visual experiments",
    "url": "https://mast-anuj.vercel.app/",
    "description": "Fourteen historical portfolio designs and interface experiments."
  }
] as const;
const visuals = ["/scenes/mastclaw-hero.webp", "/media/mast_operator_v3.webp", "/scenes/skycity-world.webp", "/media/silicon-architecture.webp"];
export function NexusNetwork() {
  return (
    <section className="section nexus-network" id="m4st-network" aria-labelledby="nexus-title">
      <div className="container">
        <div className="nexus-intro">
          <div><span className="sec-kicker">M4ST / MAST</span><h2 id="nexus-title">One identity.<br/>Four worlds.</h2></div>
          <p>Discover the complete M4ST ecosystem: engineering, developer tools, interactive worlds and visual experiments. The flagship is the home of current project information.</p>
        </div>
        <div className="nexus-destinations">
          {destinations.map((site, index) => (
            <a key={site.id} className="nexus-destination" href={site.url} aria-current={site.id === "authority" ? "page" : undefined}>
              <img src={visuals[index]} alt="" loading="lazy" decoding="async" width={640} height={360} />
              <div className="nexus-destination-copy"><span>{site.label}</span><h3>{site.name}</h3><p>{site.description}</p><div className="nexus-visit">{site.id === "authority" ? "Current site" : "Explore"} <ArrowUpRight size={16} aria-hidden="true"/></div></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
