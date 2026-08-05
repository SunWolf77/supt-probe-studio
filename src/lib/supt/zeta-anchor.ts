/**
 * Independent recompute of the SUPT vacuum floor from Odlyzko zeros6.
 *
 * Source table: first 2,001,052 non-trivial zeros (imaginary parts),
 * https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros6
 *
 * Pipeline (matches Zeta Anchor paper §1 + alternate-branch):
 * 1. Riemann–Siegel unfold: N(t) = 1 + θ(t)/π  (Stirling θ)
 * 2. Frozen probe α = 0.01, tail_n = max(50, 0.2N), z-score gaps
 * 3. Alternate branch: |U| = geometric mean of |C| over tail
 *    d_ij = −ln|U|
 *
 * Precomputed offline (2e6 zeros) — see scripts/compute-zeta-anchor.py
 */

import { ZETA_VACUUM_FLOOR, ZETA_U_MAG } from "./constants";

/** Published anchor (Sheppard, TXu 2-468-771). */
export const PUBLISHED_ANCHOR = {
  dij: ZETA_VACUUM_FLOOR,
  absU: ZETA_U_MAG,
  meanC: 0.0406,
  n: 2_000_000,
  pValue: 6.765e-6,
  source: "Odlyzko first 2×10⁶ unfolded zeros (alt branch)",
} as const;

/**
 * This environment's independent recompute (2026-08-05).
 * Δd_ij ≈ +0.0059 vs published (0.16%) — Stirling θ + geometric |U|.
 */
export const RECOMPUTED_ANCHOR = {
  dij: 3.61841555,
  absU: 0.02682515,
  muArithTail: 0.04063075,
  meanAbsAll: 0.0403866,
  meanCSigned: -0.00027676,
  n: 2_000_000,
  tailN: 399_999,
  gapMean: 0.99999997,
  gapStd: 0.40751827,
  deltaFromPublished: 0.00591555,
  zerosFile: "Odlyzko zeros6 (first 2,000,000 of 2,001,052)",
  zerosUrl: "https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros6",
  method: [
    "Download Odlyzko zeros6 (imaginary parts, accuracy 4×10⁻⁹)",
    "Unfold with N(t)=1+θ(t)/π, θ via Stirling expansion",
    "Frozen probe α=0.01, sample z-score on consecutive gaps",
    "Alternate branch: |U|=exp(mean ln|C|) over tail 20%",
    "d_ij = −ln|U|",
  ],
  shuffledSurrogates: [3.627083, 3.628835, 3.631139, 3.639883, 3.605143],
  computedAt: "2026-08-05",
} as const;

export function relativeErrorPct(
  computed = RECOMPUTED_ANCHOR.dij,
  published = PUBLISHED_ANCHOR.dij,
): number {
  return (100 * (computed - published)) / published;
}
