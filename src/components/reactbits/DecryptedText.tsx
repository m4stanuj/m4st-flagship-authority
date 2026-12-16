import { useEffect, useState } from "react";

interface DecryptedTextProps {
  text: string;
  className?: string;
  speedMs?: number;
}

const CHARS = "ABCDEF0123456789/+-_";

export function DecryptedText({ text, className = "", speedMs = 24 }: DecryptedTextProps) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const total = text.length + 6;
    const timer = window.setInterval(() => {
      frame += 1;
      const resolved = Math.max(0, frame - 3);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < resolved) return ch;
          return CHARS[(idx + frame) % CHARS.length];
        })
        .join("");
      setDisplay(next);
      if (frame >= total) {
        setDisplay(text);
        window.clearInterval(timer);
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [text, speedMs]);

  return <span className={className}>{display}</span>;
}
