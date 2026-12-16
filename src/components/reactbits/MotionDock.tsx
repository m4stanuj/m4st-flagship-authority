import { Briefcase, FileText, FolderGit2, Home, Sparkles } from "lucide-react";
import { soundEngine } from "../../audio/SoundEngine";

interface MotionDockProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const ITEMS = [
  { path: "/", label: "Overview", icon: Home },
  { path: "/work", label: "Systems", icon: FolderGit2 },
  { path: "/services", label: "Hire / Sprints", icon: Briefcase },
  { path: "/blog", label: "Journal", icon: FileText },
];

export function MotionDock({ currentPath, onNavigate }: MotionDockProps) {
  return (
    <nav className="rb-dock" aria-label="Floating quick navigation">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const active =
          item.path === "/"
            ? currentPath === "/"
            : currentPath === item.path || currentPath.startsWith(item.path + "/");
        return (
          <a
            key={item.path}
            href={item.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.path);
            }}
            className={`rb-dock-item ${active ? "is-active" : ""}`}
          >
            <Icon size={15} aria-hidden="true" />
            <span>{item.label}</span>
          </a>
        );
      })}
      <a
        href="/#brigade-arena"
        onClick={(e) => {
          e.preventDefault();
          soundEngine.playSfx("missionStart");
          onNavigate("/");
          window.setTimeout(() => {
            document.getElementById("brigade-arena")?.scrollIntoView({ behavior: "smooth" });
          }, 80);
        }}
        className="rb-dock-item"
      >
        <Sparkles size={14} aria-hidden="true" />
        <span>56 Pets</span>
      </a>
      <a
        href="/#estimator"
        onClick={(e) => {
          e.preventDefault();
          soundEngine.playSfx("click");
          onNavigate("/");
          window.setTimeout(() => {
            document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" });
          }, 80);
        }}
        className="rb-dock-cta"
      >
        <Sparkles size={14} aria-hidden="true" />
        <span>Scope Sprint</span>
      </a>
    </nav>
  );
}
