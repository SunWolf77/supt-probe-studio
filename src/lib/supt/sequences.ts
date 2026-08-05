/**
 * Synthetic ordered-positive sequences for the probe lab demos.
 * Tuned so each lands in a distinct regime under the frozen operator.
 */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cumulative(gaps: number[], start = 1): number[] {
  const out = [start];
  let x = start;
  for (const g of gaps) {
    x += Math.max(g, 1e-12);
    out.push(x);
  }
  return out;
}

/** Exact arithmetic progression → COHERENCE (normalized gaps ≡ 0). */
export function genCoherent(n = 800): number[] {
  return Array.from({ length: n }, (_, i) => 1 + i);
}

/**
 * Slow sinusoidal gap modulation → CLUTCH (~1.5–1.9).
 * Phase-locked with gentle regulated slip.
 */
export function genClutch(n = 800, seed = 11): number[] {
  const rnd = mulberry32(seed);
  const gaps: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    gaps.push(1 + 0.05 * Math.sin(i / 80) + (rnd() - 0.5) * 0.003);
  }
  return cumulative(gaps);
}

/** Residual structure + noise → SUB-FLOOR. */
export function genSubFloor(n = 1000, seed = 19): number[] {
  const rnd = mulberry32(seed);
  const gaps: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const u1 = Math.max(rnd(), 1e-12);
    const u2 = rnd();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const cluster = 0.25 * Math.sin(i / 22);
    gaps.push(Math.max(0.02, 1 + 0.35 * z + cluster));
  }
  return cumulative(gaps);
}

/**
 * Wigner-surmise spacings (exact inverse CDF of GOE/GUE nearest-neighbor law).
 * Lands near the vacuum floor (~3.45–3.55) — surrogate for Odlyzko zeros offline.
 */
export function genGueLike(n = 4000, seed = 42): number[] {
  const rnd = mulberry32(seed);
  const gaps: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    // F(s) = 1 - exp(-π s² / 4)  ⇒  s = sqrt(-4/π ln(1-u))
    const u = Math.min(0.999999, Math.max(1e-12, rnd()));
    const s = Math.sqrt((-4 / Math.PI) * Math.log(1 - u));
    gaps.push(Math.max(0.01, s));
  }
  return cumulative(gaps);
}

/** Heavy-tailed control with residual structure. */
export function genRandom(n = 1500, seed = 99): number[] {
  const rnd = mulberry32(seed);
  const gaps: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const u1 = Math.max(rnd(), 1e-12);
    const u2 = rnd();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    gaps.push(Math.max(0.05, 1 + 0.9 * z));
  }
  return cumulative(gaps);
}

/** Log-growing mean gap with noise — primes flavor. */
export function genPrimeLike(n = 1200, seed = 3): number[] {
  const rnd = mulberry32(seed);
  const out = [2];
  let x = 2;
  for (let i = 1; i < n; i++) {
    const meanGap = Math.log(Math.max(x, 3));
    const noise = (rnd() - 0.45) * meanGap * 0.85;
    x += Math.max(1, meanGap + noise);
    out.push(x);
  }
  return out;
}

export type DemoId =
  | "coherent"
  | "clutch"
  | "subfloor"
  | "gue"
  | "random"
  | "primes";

export interface DemoSpec {
  id: DemoId;
  label: string;
  expected: string;
  blurb: string;
  generate: () => number[];
}

export const DEMOS: DemoSpec[] = [
  {
    id: "coherent",
    label: "Coherent lattice",
    expected: "COHERENCE ≈ 0",
    blurb: "Exact arithmetic progression — normalized gaps vanish; phase-locked.",
    generate: () => genCoherent(),
  },
  {
    id: "clutch",
    label: "Clutch oscillator",
    expected: "CLUTCH ≈ 1.5",
    blurb: "Slow sinusoidal gap modulation — regulated phase slip at the edge of chaos.",
    generate: () => genClutch(),
  },
  {
    id: "subfloor",
    label: "Residual structure",
    expected: "SUB-FLOOR",
    blurb: "Gaussian noise with lingering periodic cluster — disordered but not floor.",
    generate: () => genSubFloor(),
  },
  {
    id: "gue",
    label: "GUE-like spacings",
    expected: "near VACUUM ~3.5",
    blurb: "Wigner-surmise nearest-neighbor law — offline surrogate for the zeta vacuum floor.",
    generate: () => genGueLike(),
  },
  {
    id: "random",
    label: "Gaussian noise",
    expected: "SUB-FLOOR control",
    blurb: "IID Gaussian gaps as a disordered control against structured demos.",
    generate: () => genRandom(),
  },
  {
    id: "primes",
    label: "Prime-like walk",
    expected: "SUB-FLOOR+",
    blurb: "Log-growing mean gap with noise — primes-flavored ordered walk.",
    generate: () => genPrimeLike(),
  },
];
