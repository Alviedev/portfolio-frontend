import { useEffect, useRef } from "react";
import { blobPath, flowerPath, starburstPath } from "../lib/shapes";
import { useI18n } from "../i18n";

/**
 * A tiny endless runner for the 404 page: Sunny rolls along and hops over paper-cut flowers and
 * blobs. Space, ArrowUp, a click or a tap jumps. Nothing moves until the visitor starts it.
 */
const W = 640;
const H = 200;
const GROUND = 168;
const SUNNY = 40;
const GRAVITY = 0.0028;
const JUMP = -0.95;
const BEST_KEY = "sunny-run-best";

type Obstacle = { x: number; size: number; kind: "flower" | "blob"; seed: number };

export default function SunnyRun() {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const jumpRef = useRef<() => void>(() => {});
  const labels = useRef({ start: "", over: "", score: "", best: "" });
  labels.current = {
    start: t("notFound.gameStart"),
    over: t("notFound.gameOver"),
    score: t("notFound.gameScore"),
    best: t("notFound.gameBest"),
  };

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const css = getComputedStyle(document.documentElement);
    const c = (name: string) => css.getPropertyValue(`--color-${name}`).trim();
    const ink = c("ink");
    const fills = [c("bubble"), c("leaf"), c("cobalt"), c("tomato"), c("lilac")];

    const sunnyBody = new Path2D(starburstPath(11, 0.74, 7));
    const flowers = [1, 2, 5, 9].map((s) => new Path2D(flowerPath(7, s)));
    const blobs = [3, 6, 12].map((s) => new Path2D(blobPath(s)));

    let best = 0;
    try {
      best = Number(localStorage.getItem(BEST_KEY)) || 0;
    } catch {
      // No storage: the best score lasts for this visit only.
    }

    let mode: "ready" | "run" | "over" = "ready";
    let y = 0; // height above the ground, negative is up
    let vy = 0;
    let spin = 0;
    let speed = 0.32;
    let score = 0;
    let distance = 0;
    let nextGap = 300;
    let obstacles: Obstacle[] = [];
    let last = 0;
    let overAt = 0;
    let frame = 0;

    function reset() {
      y = 0;
      vy = 0;
      spin = 0;
      speed = 0.32;
      score = 0;
      distance = 0;
      nextGap = 300;
      obstacles = [];
    }

    jumpRef.current = () => {
      if (mode === "ready") {
        mode = "run";
        reset();
        last = performance.now();
        vy = JUMP;
        return;
      }
      if (mode === "over") {
        if (performance.now() - overAt < 400) return; // don't restart from a panicked double tap
        mode = "run";
        reset();
        last = performance.now();
        return;
      }
      if (y >= 0) vy = JUMP;
    };

    function drawSunny(x: number, top: number, rot: number, oops: boolean) {
      ctx.save();
      ctx.translate(x, top);
      ctx.rotate(rot);
      ctx.scale(SUNNY / 100, SUNNY / 100);
      ctx.translate(-50, -50);
      ctx.fillStyle = c("sun");
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      ctx.lineJoin = "round";
      ctx.fill(sunnyBody);
      ctx.stroke(sunnyBody);
      ctx.fillStyle = ink;
      if (oops) {
        ctx.lineWidth = 4;
        for (const ex of [42, 58]) {
          ctx.beginPath();
          ctx.moveTo(ex - 4, 43);
          ctx.lineTo(ex + 4, 51);
          ctx.moveTo(ex + 4, 43);
          ctx.lineTo(ex - 4, 51);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.ellipse(50, 62, 4, 5, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(42, 47, 3, 4.5, 0, 0, Math.PI * 2);
        ctx.ellipse(58, 47, 3, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.moveTo(42, 58);
        ctx.quadraticCurveTo(50, 67, 58, 58);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawObstacle(o: Obstacle, i: number) {
      const path = o.kind === "flower" ? flowers[o.seed % flowers.length] : blobs[o.seed % blobs.length];
      ctx.save();
      ctx.translate(o.x, GROUND - o.size);
      ctx.scale(o.size / 100, o.size / 100);
      ctx.fillStyle = fills[(o.seed + i) % fills.length];
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.lineJoin = "round";
      ctx.fill(path);
      ctx.stroke(path);
      if (o.kind === "flower") {
        ctx.beginPath();
        ctx.arc(50, 50, 11, 0, Math.PI * 2);
        ctx.fillStyle = c("sun");
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    function text(str: string, x: number, yy: number, size: number, align: CanvasTextAlign = "center") {
      ctx.font = `700 ${size}px Caveat, "Comic Sans MS", cursive`;
      ctx.textAlign = align;
      ctx.fillStyle = ink;
      ctx.fillText(str, x, yy);
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      // ground: a wobbly hand-drawn line that scrolls
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let x = 0; x <= W; x += 8) {
        const wob = Math.sin((x + distance) * 0.05) * 1.2;
        if (x === 0) ctx.moveTo(x, GROUND + wob);
        else ctx.lineTo(x, GROUND + wob);
      }
      ctx.stroke();
      // little grass ticks
      ctx.lineWidth = 2;
      for (let k = 0; k < 14; k++) {
        const x = (((k * 53 - distance) % W) + W) % W;
        ctx.beginPath();
        ctx.moveTo(x, GROUND + 9);
        ctx.lineTo(x + 5, GROUND + 14);
        ctx.stroke();
      }

      obstacles.forEach(drawObstacle);
      drawSunny(70, GROUND - SUNNY / 2 + y, spin, mode === "over");

      const l = labels.current;
      text(`${l.score} ${Math.floor(score)}`, W - 16, 32, 26, "right");
      if (best > 0) text(`${l.best} ${best}`, W - 16, 58, 22, "right");
      if (mode === "ready") text(l.start, W / 2, 84, 34);
      if (mode === "over") text(l.over, W / 2, 84, 38);
    }

    function tick(now: number) {
      const dt = Math.min(now - last, 34);
      last = now;
      if (mode === "run") {
        vy += GRAVITY * dt;
        y = Math.min(y + vy * dt, 0);
        if (y === 0) vy = 0;
        spin += (y < 0 ? 0.012 : 0.006) * dt * (speed / 0.32);
        speed = Math.min(speed + 0.000006 * dt, 0.75);
        const dx = speed * dt;
        distance += dx;
        score += dx / 20;
        nextGap -= dx;
        for (const o of obstacles) o.x -= dx;
        obstacles = obstacles.filter((o) => o.x > -80);
        if (nextGap <= 0) {
          const size = 30 + Math.random() * 18;
          obstacles.push({ x: W + 20, size, kind: Math.random() < 0.6 ? "flower" : "blob", seed: Math.floor(Math.random() * 12) });
          nextGap = 240 + Math.random() * 260 + speed * 120;
        }
        // Forgiving circle-vs-circle check: the paper shapes have lots of empty corners.
        const sx = 70;
        const sy = GROUND - SUNNY / 2 + y;
        for (const o of obstacles) {
          const ox = o.x + o.size / 2;
          const oy = GROUND - o.size / 2;
          if (Math.hypot(sx - ox, sy - oy) < SUNNY * 0.38 + o.size * 0.36) {
            mode = "over";
            overAt = now;
            const final = Math.floor(score);
            if (final > best) {
              best = final;
              try {
                localStorage.setItem(BEST_KEY, String(best));
              } catch {
                // ignore
              }
            }
            break;
          }
        }
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    // Space and ArrowUp jump unless the visitor is typing somewhere or on another control.
    function onKey(e: KeyboardEvent) {
      if (e.code !== "Space" && e.code !== "ArrowUp") return;
      const el = document.activeElement;
      if (el && el !== document.body && el !== wrapRef.current) return;
      e.preventDefault();
      jumpRef.current();
    }
    window.addEventListener("keydown", onKey);
    document.fonts?.ready.then(draw);
    last = performance.now();
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      role="application"
      aria-label={t("notFound.gameLabel")}
      onPointerDown={(e) => {
        e.preventDefault();
        wrapRef.current?.focus();
        jumpRef.current();
      }}
      className="sticker grid-paper cursor-pointer select-none overflow-hidden [touch-action:manipulation]"
    >
      <canvas ref={canvasRef} className="block h-auto w-full" style={{ aspectRatio: `${W} / ${H}` }} />
    </div>
  );
}
