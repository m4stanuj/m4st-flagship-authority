import { useState } from "react";
import { Pause, Play } from "lucide-react";

interface StackMarqueeProps {
  items: string[];
}

export function StackMarquee({ items }: StackMarqueeProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee-band" aria-label="Core engineering capabilities">
      <div className="container marquee-head">
        <span className="marquee-label">Production Stack</span>
        <button
          type="button"
          className="marquee-toggle"
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>
      <div className={`marquee-viewport ${paused ? "is-paused" : ""}`}>
        <div className="marquee-track">
          {[...items, ...items].map((label, idx) => (
            <span key={`${label}-${idx}`} className="marquee-item" aria-hidden={idx >= items.length}>
              <span className="marquee-dot" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
