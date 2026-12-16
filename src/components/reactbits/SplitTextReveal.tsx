import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SplitTextRevealProps {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "p";
}

export function SplitTextReveal({ lines, className = "", as: Tag = "h1" }: SplitTextRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".rb-split-word"),
        { yPercent: 115, opacity: 0, rotate: 1.5 },
        {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.95,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="rb-split-mask">
            <span className="rb-split-word">{line}</span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
