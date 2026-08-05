/** Frozen probe parameters — fixed 2025-01-20, never modified. */
export const SUPT_ALPHA = 0.01;
export const SUPT_TAIL_FRACTION = 0.2;
export const SUPT_TAIL_MIN = 50;
export const SUPT_EPS = 1e-12;

/** Zeta-zero vacuum floor (Odlyzko first 2e6 unfolded zeros, alt branch). */
export const ZETA_VACUUM_FLOOR = 3.6125;
export const ZETA_U_MAG = 0.0269;
export const ZETA_P_VALUE = 6.765e-6;

/** Free-space characteristic impedance (Jauncey & Langsdorf). */
export const Z0_OHMS = 376.73;
export const Z0_SIGNATURE_DIJ = 1.7851;

export type RegimeId = "COHERENCE" | "CLUTCH" | "SUB_FLOOR" | "VACUUM";

export interface RegimeDef {
  id: RegimeId;
  label: string;
  minDij: number;
  maxDij: number;
  character: string;
  colorVar: string;
}

/** Regime boundaries are mathematical consequences of mu = e^(-n), not fitted bins. */
export const REGIMES: RegimeDef[] = [
  {
    id: "COHERENCE",
    label: "Coherence",
    minDij: 0,
    maxDij: 1.0,
    character: "Phase-locked; near-constant normalized gaps",
    colorVar: "var(--color-coherence)",
  },
  {
    id: "CLUTCH",
    label: "Clutch",
    minDij: 1.0,
    maxDij: 2.0,
    character: "Edge-of-chaos; regulated phase slip",
    colorVar: "var(--color-clutch)",
  },
  {
    id: "SUB_FLOOR",
    label: "Sub-floor",
    minDij: 2.0,
    maxDij: ZETA_VACUUM_FLOOR,
    character: "Disordered with residual structure",
    colorVar: "var(--color-subfloor)",
  },
  {
    id: "VACUUM",
    label: "Vacuum",
    minDij: ZETA_VACUUM_FLOOR,
    maxDij: Infinity,
    character: "Maximal structured disorder; zeta anchor",
    colorVar: "var(--color-vacuum)",
  },
];

export function regimeFor(dij: number): RegimeDef {
  for (const r of REGIMES) {
    if (dij >= r.minDij && dij < r.maxDij) return r;
    if (r.id === "VACUUM" && dij >= r.minDij) return r;
  }
  return REGIMES[3]!;
}
