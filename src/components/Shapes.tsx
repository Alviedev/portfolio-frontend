import type { CSSProperties, SVGProps } from "react";
import { blobPath, flowerPath, starburstPath } from "../lib/shapes";

type ShapeProps = Omit<SVGProps<SVGSVGElement>, "fill"> & {
  fill?: string;
  outline?: boolean;
  seed?: number;
  style?: CSSProperties;
};

function Svg({ children, viewBox = "0 0 100 100", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false" {...rest}>
      {children}
    </svg>
  );
}

const INK = "var(--color-ink)";

export function Starburst({ fill = "var(--color-sun)", outline = true, seed = 1, spikes = 12, ...rest }: ShapeProps & { spikes?: number }) {
  return (
    <Svg {...rest}>
      <path d={starburstPath(spikes, 0.68, seed)} fill={fill} stroke={outline ? INK : "none"} strokeWidth={3} strokeLinejoin="round" />
    </Svg>
  );
}

export function Flower({ fill = "var(--color-bubble)", outline = true, seed = 2, petals = 8, ...rest }: ShapeProps & { petals?: number }) {
  return (
    <Svg viewBox="-6 -6 112 112" {...rest}>
      <path d={flowerPath(petals, seed)} fill={fill} stroke={outline ? INK : "none"} strokeWidth={3} strokeLinejoin="round" />
      <circle cx="50" cy="50" r="10" fill="var(--color-sun)" stroke={outline ? INK : "none"} strokeWidth={3} />
    </Svg>
  );
}

export function Blob({ fill = "var(--color-cobalt)", outline = true, seed = 3, ...rest }: ShapeProps) {
  return (
    <Svg {...rest}>
      <path d={blobPath(seed)} fill={fill} stroke={outline ? INK : "none"} strokeWidth={3} />
    </Svg>
  );
}

export function Dot({ fill = "var(--color-leaf)", outline = true, ...rest }: ShapeProps) {
  return (
    <Svg {...rest}>
      <circle cx="50" cy="50" r="44" fill={fill} stroke={outline ? INK : "none"} strokeWidth={4} />
    </Svg>
  );
}

export function HalfMoon({ fill = "var(--color-tomato)", outline = true, ...rest }: ShapeProps) {
  return (
    <Svg viewBox="0 0 100 54" {...rest}>
      <path d="M4 50 A46 46 0 0 1 96 50 Z" fill={fill} stroke={outline ? INK : "none"} strokeWidth={3.5} strokeLinejoin="round" />
    </Svg>
  );
}

/** A thick wavy line. Stretch it with width; it keeps its stroke weight. */
/** With `draw`, the line draws itself in as it scrolls into view (browsers with scroll timelines). */
export function Squiggle({ stroke = "var(--color-tomato)", waves = 6, strokeWidth = 5, draw = false, className = "", ...rest }: SVGProps<SVGSVGElement> & { waves?: number; draw?: boolean }) {
  const w = waves * 20;
  let d = "M3 10";
  for (let i = 0; i < waves; i++) d += ` q5 -8 10 0 t10 0`;
  return (
    <Svg viewBox={`0 0 ${w + 6} 20`} preserveAspectRatio="none" className={`${draw ? "draw-in " : ""}${className}`} {...rest}>
      <path d={d} pathLength={1} fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </Svg>
  );
}

/** Stacked rainbow stripes in the four primaries, used as a divider band. */
export function Stripes({ className = "" }: { className?: string }) {
  const colors = ["var(--color-tomato)", "var(--color-sun)", "var(--color-leaf)", "var(--color-cobalt)"];
  return (
    <div className={`flex flex-col ${className}`} aria-hidden="true">
      {colors.map((c) => (
        <div key={c} className="h-2 border-t-2 border-ink first:border-t-[2.5px]" style={{ background: c }} />
      ))}
    </div>
  );
}

/** Sunny, the site's mascot: a wobbly paper-cut sun with a face. */
export function Mascot({
  mood = "happy",
  className = "",
  title,
  blink = false,
}: {
  mood?: "happy" | "wink" | "oops";
  className?: string;
  title?: string;
  blink?: boolean;
}) {
  const body = starburstPath(11, 0.74, 7);
  const eye = (cx: number) =>
    blink ? (
      <path d={`M${cx - 3} 47.5 h6`} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    ) : (
      <ellipse cx={cx} cy="47" rx="2.6" ry="3.8" fill={INK} />
    );
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={body} fill="var(--color-sun)" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <circle cx="50" cy="52" r="24" fill="var(--color-sun)" stroke={INK} strokeWidth={2.5} />
      {/* cheeks */}
      <ellipse cx="36.5" cy="58" rx="4.5" ry="3" fill="var(--color-bubble)" />
      <ellipse cx="63.5" cy="58" rx="4.5" ry="3" fill="var(--color-bubble)" />
      {/* eyes */}
      {eye(42)}
      {mood === "wink" ? (
        <path d="M55 47.5 q3 -3 6 0" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      ) : (
        eye(58)
      )}
      {/* mouth */}
      {mood === "oops" ? (
        <ellipse cx="50" cy="61" rx="4" ry="5" fill={INK} />
      ) : (
        <path d="M42 57.5 q8 9 16 0" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      )}
    </svg>
  );
}
