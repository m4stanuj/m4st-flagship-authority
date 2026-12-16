import { useRef, type MouseEvent, type ReactNode } from "react";

interface SpotlightBentoProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightBento({ children, className = "" }: SpotlightBentoProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div ref={cardRef} onMouseMove={handleMove} className={`rb-spotlight ${className}`}>
      {children}
    </div>
  );
}
