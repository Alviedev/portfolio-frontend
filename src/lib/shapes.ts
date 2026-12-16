// Hand-drawn-looking shapes as SVG paths in a 100×100 box. A seeded random wobble keeps them a
// little uneven (like cut paper) but identical on every render.

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => n.toFixed(2);

export function starburstPath(points = 12, inner = 0.68, seed = 1): string {
  const rand = rng(seed);
  const parts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const base = i % 2 === 0 ? 46 : 46 * inner;
    const r = base + (rand() - 0.5) * 5;
    parts.push(`${i === 0 ? "M" : "L"}${f(50 + r * Math.cos(angle))} ${f(50 + r * Math.sin(angle))}`);
  }
  return parts.join(" ") + " Z";
}

export function flowerPath(petals = 8, seed = 2): string {
  const rand = rng(seed);
  const R = 36;
  const pts = Array.from({ length: petals }, (_, i) => {
    const angle = (2 * Math.PI * i) / petals - Math.PI / 2;
    const r = R + (rand() - 0.5) * 3;
    return [50 + r * Math.cos(angle), 50 + r * Math.sin(angle)];
  });
  const chord = 2 * R * Math.sin(Math.PI / petals);
  const arcR = (chord / 2) * 1.08;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i <= petals; i++) {
    const [x, y] = pts[i % petals];
    d += ` A${f(arcR)} ${f(arcR)} 0 1 1 ${f(x)} ${f(y)}`;
  }
  return d + " Z";
}

export function blobPath(seed = 3, wobble = 0.22, n = 7): string {
  const rand = rng(seed);
  const pts = Array.from({ length: n }, (_, i) => {
    const angle = (2 * Math.PI * i) / n;
    const r = 40 * (1 - wobble / 2 + rand() * wobble);
    return [50 + r * Math.cos(angle), 50 + r * Math.sin(angle)];
  });
  // Catmull-Rom through the points, as cubic Béziers, for a smooth closed outline.
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + " Z";
}
