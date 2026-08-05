/**
 * Sheppard's Universal Proxy Theory — frozen geometric coherence probe.
 *
 * Parameter-frozen: alpha = 0.01, tail_n = max(50, 0.2N).
 * Fixed 2025-01-20. No free parameters. Same code across every domain.
 *
 * Source: SUPT Zeta-Zero Anchor (Paul T. Sheppard, TXu 2-468-771)
 *
 * Branches:
 * - arithmetic: μ = mean(|C| over tail); d_ij = −ln(μ)  [primary formula in §1]
 * - alternate:  |U| = exp(mean(ln|C| over tail)) = geometric mean;
 *               d_ij = −ln|U| = −mean(ln|C|)
 *   The alternate branch is what the Odlyzko zeta anchor cites (d_ij = 3.6125).
 */

import {
  SUPT_ALPHA,
  SUPT_EPS,
  SUPT_TAIL_FRACTION,
  SUPT_TAIL_MIN,
  ZETA_VACUUM_FLOOR,
  regimeFor,
  type RegimeDef,
} from "./constants";

export type ProbeBranch = "arithmetic" | "alternate";

export interface ProbeResult {
  dij: number;
  /** Tail statistic used for d_ij (arith mean |C| or geometric |U|). */
  mu: number;
  /** Geometric mean of |C| over tail (alternate-branch |U|). */
  absU: number;
  /** Arithmetic mean of |C| over tail. */
  muArith: number;
  /** Signed mean of full C series. */
  meanC: number;
  /** Mean |C| over full series. */
  meanAbs: number;
  n: number;
  tailN: number;
  branch: ProbeBranch;
  regime: RegimeDef;
  deltaFromFloor: number;
  coherenceTrace: number[];
  gaps: number[];
  normalizedGaps: number[];
}

export interface ProbeOptions {
  /** Default "alternate" matches the published zeta anchor. */
  branch?: ProbeBranch;
  alpha?: number;
}

function mean(xs: number[]): number {
  if (xs.length === 0) return 0;
  let s = 0;
  for (const x of xs) s += x;
  return s / xs.length;
}

function std(xs: number[], mu: number): number {
  if (xs.length < 2) return 1;
  let s = 0;
  for (const x of xs) {
    const d = x - mu;
    s += d * d;
  }
  const v = s / (xs.length - 1);
  return Math.sqrt(v) || 1;
}

/**
 * Run the frozen SUPT probe on an ordered positive sequence.
 * Returns geometric address d_ij and full diagnostic package.
 */
export function runProbe(
  sequence: number[],
  options: ProbeOptions = {},
): ProbeResult {
  const branch = options.branch ?? "alternate";
  const alpha = options.alpha ?? SUPT_ALPHA;
  const clean = sequence.filter((x) => Number.isFinite(x));

  if (clean.length < 3) {
    const regime = regimeFor(ZETA_VACUUM_FLOOR);
    return {
      dij: NaN,
      mu: NaN,
      absU: NaN,
      muArith: NaN,
      meanC: NaN,
      meanAbs: NaN,
      n: clean.length,
      tailN: 0,
      branch,
      regime,
      deltaFromFloor: NaN,
      coherenceTrace: [],
      gaps: [],
      normalizedGaps: [],
    };
  }

  const gaps: number[] = [];
  for (let i = 0; i < clean.length - 1; i++) {
    gaps.push(clean[i + 1]! - clean[i]!);
  }

  const muG = mean(gaps);
  const sigmaG = std(gaps, muG);
  const normalizedGaps = gaps.map((g) => (g - muG) / sigmaG);

  const C: number[] = new Array(normalizedGaps.length);
  let cPrev = 0;
  let sumC = 0;
  let sumAbs = 0;
  for (let i = 0; i < normalizedGaps.length; i++) {
    const phase = Math.cos(2 * Math.PI * normalizedGaps[i]!);
    cPrev = alpha * phase + (1 - alpha) * cPrev;
    C[i] = cPrev;
    sumC += cPrev;
    sumAbs += Math.abs(cPrev);
  }

  const N = C.length;
  const tailN = Math.max(SUPT_TAIL_MIN, Math.floor(SUPT_TAIL_FRACTION * N));
  const start = Math.max(0, N - tailN);
  const tail = C.slice(start);

  // Arithmetic branch
  let muArith = 0;
  for (const x of tail) muArith += Math.abs(x);
  muArith /= tail.length;

  // Alternate branch — geometric mean of |C|
  let logSum = 0;
  for (const x of tail) {
    logSum += Math.log(Math.abs(x) + SUPT_EPS);
  }
  const logMean = logSum / tail.length;
  const absU = Math.exp(logMean);

  const mu = branch === "alternate" ? absU : muArith;
  const dij = branch === "alternate" ? -logMean : -Math.log(muArith + SUPT_EPS);

  const meanC = sumC / N;
  const meanAbs = sumAbs / N;

  return {
    dij,
    mu,
    absU,
    muArith,
    meanC,
    meanAbs,
    n: clean.length,
    tailN: Math.min(tailN, N),
    branch,
    regime: regimeFor(dij),
    deltaFromFloor: dij - ZETA_VACUUM_FLOOR,
    coherenceTrace: C,
    gaps,
    normalizedGaps,
  };
}

/** Parse whitespace / comma / newline separated numbers. */
export function parseSequence(raw: string): number[] {
  return raw
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n));
}

/** Downsample a trace for charting (keep shape). */
export function downsample(xs: number[], maxPoints = 400): number[] {
  if (xs.length <= maxPoints) return xs;
  const out: number[] = [];
  const step = xs.length / maxPoints;
  for (let i = 0; i < maxPoints; i++) {
    out.push(xs[Math.floor(i * step)]!);
  }
  return out;
}
