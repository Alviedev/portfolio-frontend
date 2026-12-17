import { useEffect, useState, type CSSProperties } from "react";
import { Mascot } from "./Shapes";
import { usePrefersReducedMotion } from "../lib/usePrefersReducedMotion";

/** Sunny, with the odd blink. Purely decorative. */
export function LiveMascot({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const reduced = usePrefersReducedMotion();
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (reduced) return;
    let timer: number;
    const schedule = () => {
      timer = window.setTimeout(() => {
        setBlink(true);
        timer = window.setTimeout(() => {
          setBlink(false);
          schedule();
        }, 140);
      }, 2500 + Math.random() * 3500);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <div className={className} style={style} aria-hidden="true">
      <Mascot blink={blink} className="h-full w-full drop-shadow-[5px_5px_0_var(--color-line)]" />
    </div>
  );
}
