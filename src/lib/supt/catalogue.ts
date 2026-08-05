/**
 * SUPT domain catalogue — published measurements, live surrogates, nulls, pending slots.
 * Claim hygiene: paper values are labeled separately from live frozen-probe runs.
 *
 * Science deepen: hemoglobin suite (2HHB per-chain, interface, B-factor; 1HHO oxy R; 1GZX oxy T).
 */

import { ZETA_VACUUM_FLOOR, ZETA_U_MAG, type RegimeId } from "./constants";
import { runProbe, type ProbeBranch, type ProbeResult } from "./probe";
import { RECOMPUTED_ANCHOR } from "./zeta-anchor";
import {
  genClutch,
  genCoherent,
  genGueLike,
  genPrimeLike,
  genRandom,
  genSubFloor,
} from "./sequences";
import {
  collatzStopping,
  hhb1gzxCa,
  hhb1hhoBfactor,
  hhb1hhoCa,
  hhb1hhoChainA,
  hhb1hhoChainB,
  hhb1hhoInterface,
  hhb2Bfactor,
  hhb2ChainA,
  hhb2ChainB,
  hhb2ChainC,
  hhb2ChainD,
  hhb2Interface,
  hhb2Interface8A,
  primes20k,
  primes20kDetrend,
  sha256Chain,
  twoHhbCa,
} from "./series-data";
import type { ClaimKind } from "./claims";

export type { ClaimKind } from "./claims";
export { claimLabel, claimVariant, claimLayer } from "./claims";

export type EntryStatus =
  | "anchor"
  | "measured"
  | "surrogate"
  | "control"
  | "pending"
  | "live";

export type DomainFamily =
  | "number_theory"
  | "random_matrix"
  | "markets"
  | "biology"
  | "crypto_null"
  | "cosmology_null"
  | "synthetic"
  | "recursive_null";

export interface CatalogueEntry {
  id: string;
  name: string;
  family: DomainFamily;
  status: EntryStatus;
  claim: ClaimKind;
  paperDij?: number;
  paperAbsU?: number;
  source: string;
  note: string;
  runnable: boolean;
  expectedRegime?: RegimeId;
  tags: string[];
  generate?: () => number[];
  branch?: ProbeBranch;
}

export interface LiveCatalogueResult {
  result: ProbeResult;
  deltaFromFloor: number;
  displayDij: number;
  displayAbsU: number | null;
  isLive: boolean;
}

/** Precomputed independent recompute results (frozen operator, alternate branch). */
export const SCIENCE_RECOMPUTES = {
  twoHhbCa: {
    dij: 4.1203,
    absU: 0.016239,
    n: 571,
    method: "2HHB all-chain Cα path (skip jumps)",
    source: "https://files.rcsb.org/download/2HHB.pdb",
  },
  hhb2A: { dij: 5.0163, absU: 0.006629, n: 141, method: "2HHB chain A (α) Cα path" },
  hhb2B: { dij: 4.3782, absU: 0.012548, n: 146, method: "2HHB chain B (β) Cα path" },
  hhb2C: { dij: 3.0126, absU: 0.049166, n: 141, method: "2HHB chain C (α) Cα path" },
  hhb2D: { dij: 4.8462, absU: 0.007858, n: 146, method: "2HHB chain D (β) Cα path" },
  hhb2Interface: {
    dij: 2.5061,
    absU: 0.0816,
    n: 575,
    method: "2HHB min cross-chain Cα distance cumulative",
  },
  hhb2Interface8A: {
    dij: 5.2217,
    absU: 0.0054,
    n: 152,
    method: "2HHB cross-chain contacts ≤ 8 Å cumulative",
  },
  hhb2Bfactor: {
    dij: 3.1901,
    absU: 0.0411,
    n: 575,
    method: "2HHB Cα B-factor cumulative (dynamics proxy)",
  },
  hhb1hhoCa: {
    dij: 4.7128,
    absU: 0.0090,
    n: 286,
    method: "1HHO oxy R-state Cα path (αβ ASU)",
    source: "https://files.rcsb.org/download/1HHO.pdb",
  },
  hhb1hhoA: { dij: 2.9352, n: 141, method: "1HHO chain A (α)" },
  hhb1hhoB: { dij: 4.6043, n: 146, method: "1HHO chain B (β)" },
  hhb1hhoInterface: { dij: 5.2985, n: 288, method: "1HHO interface min cumulative" },
  hhb1hhoBfactor: { dij: 3.5875, n: 288, method: "1HHO B-factor cumulative" },
  hhb1gzxCa: {
    dij: 3.3962,
    n: 571,
    method: "1GZX oxy T-state Cα path (all haems O₂)",
    source: "https://files.rcsb.org/download/1GZX.pdb",
  },
  primes20kRaw: {
    dij: 2.9789,
    absU: 0.050848,
    n: 20_000,
    method: "First 20,000 primes as ordered sequence",
  },
  primes20kDetrend: {
    dij: 2.5285,
    absU: 0.079775,
    n: 20_000,
    method: "Primes 20k gaps / rolling mean (w=100) cumulative",
  },
  sha256: {
    dij: 2.3327,
    absU: 0.09703,
    n: 2001,
    method: "SHA-256 hash chain cumulative",
  },
  collatz: {
    dij: 2.0579,
    absU: 0.127727,
    n: 5001,
    method: "Collatz stopping times n=2..5001 cumulative",
  },
} as const;

function hb(
  partial: Omit<CatalogueEntry, "family" | "claim" | "status" | "branch"> & {
    family?: DomainFamily;
  },
): CatalogueEntry {
  return {
    family: "biology",
    claim: "independent_recompute",
    status: "measured",
    branch: "alternate",
    ...partial,
  };
}

export const CATALOGUE: CatalogueEntry[] = [
  {
    id: "zeta-published",
    name: "Odlyzko zeta zeros (published anchor)",
    family: "number_theory",
    status: "anchor",
    claim: "measurement",
    paperDij: ZETA_VACUUM_FLOOR,
    paperAbsU: ZETA_U_MAG,
    source: "SUPT Zeta Anchor · Odlyzko zeros6 · alt branch",
    note: "Canonical vacuum floor — maximal structured disorder on 2e6 unfolded zeros.",
    runnable: false,
    expectedRegime: "VACUUM",
    tags: ["zeta", "GUE", "floor", "anchor"],
    branch: "alternate",
  },
  {
    id: "zeta-recompute",
    name: "Odlyzko zeta zeros (independent recompute)",
    family: "number_theory",
    status: "anchor",
    claim: "independent_recompute",
    paperDij: Number(RECOMPUTED_ANCHOR.dij.toFixed(4)),
    paperAbsU: Number(RECOMPUTED_ANCHOR.absU.toFixed(6)),
    source: "Studio · Stirling θ unfold · geometric |U|",
    note: "Δ ≈ +0.16% vs published. Same operator, public zeros.",
    runnable: false,
    expectedRegime: "VACUUM",
    tags: ["zeta", "recompute", "floor"],
    branch: "alternate",
  },
  {
    id: "gue-paper",
    name: "GUE eigenvalue spacings",
    family: "random_matrix",
    status: "measured",
    claim: "paper_report",
    paperDij: 3.6125,
    source: "Bohigas–Giannoni–Schmit (paper catalogue)",
    note: "RMT nearest-neighbor law at same vacuum address as zeta.",
    runnable: false,
    expectedRegime: "VACUUM",
    tags: ["GUE", "RMT"],
    branch: "alternate",
  },
  {
    id: "gue-live",
    name: "GUE-like spacings (live Wigner)",
    family: "random_matrix",
    status: "surrogate",
    claim: "synthetic",
    source: "Studio generator · Wigner inverse-CDF",
    note: "Browser surrogate for zeta floor.",
    runnable: true,
    expectedRegime: "VACUUM",
    tags: ["GUE", "live", "surrogate"],
    generate: () => genGueLike(),
    branch: "alternate",
  },
  {
    id: "primes-detrend",
    name: "Detrended prime gaps (1M, OEIS) — paper",
    family: "number_theory",
    status: "measured",
    claim: "paper_report",
    paperDij: 3.3844,
    paperAbsU: 0.0282,
    source: "SUPT Zeta Anchor §4.2",
    note: "Paper: 6.3% below floor after detrend.",
    runnable: false,
    expectedRegime: "SUB_FLOOR",
    tags: ["primes", "paper"],
    branch: "alternate",
  },
  {
    id: "primes-detrend-recompute",
    name: "Detrended primes (20k) — independent recompute",
    family: "number_theory",
    status: "measured",
    claim: "independent_recompute",
    paperDij: SCIENCE_RECOMPUTES.primes20kDetrend.dij,
    paperAbsU: SCIENCE_RECOMPUTES.primes20kDetrend.absU,
    source: "Studio sieve · gap / rolling mean (w=100)",
    note: "d_ij ≈ 2.53 SUB-FLOOR on 20k primes.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["primes", "recompute", "live"],
    generate: () => primes20kDetrend.slice(),
    branch: "alternate",
  },
  {
    id: "primes-live",
    name: "Detrended prime-like walk (synthetic)",
    family: "number_theory",
    status: "surrogate",
    claim: "synthetic",
    source: "Studio generator",
    note: "Synthetic regime feel — not sieve primes.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["primes", "synthetic"],
    generate: () => genPrimeLike(),
    branch: "alternate",
  },
  {
    id: "primes-raw",
    name: "Raw prime gaps (1M) — paper null",
    family: "number_theory",
    status: "control",
    claim: "null_control",
    paperDij: 27.04,
    source: "SUPT Zeta Anchor §4.3",
    note: "Paper null until detrend.",
    runnable: false,
    tags: ["primes", "null", "paper"],
    branch: "alternate",
  },
  {
    id: "primes-raw-recompute",
    name: "Raw primes (20k) — independent recompute",
    family: "number_theory",
    status: "control",
    claim: "independent_recompute",
    paperDij: SCIENCE_RECOMPUTES.primes20kRaw.dij,
    paperAbsU: SCIENCE_RECOMPUTES.primes20kRaw.absU,
    source: "Studio sieve · first 20k primes",
    note: "d_ij ≈ 2.98 on raw prime values.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["primes", "recompute", "live"],
    generate: () => primes20k.slice(),
    branch: "alternate",
  },
  {
    id: "svp",
    name: "Random-lattice SVP baseline",
    family: "number_theory",
    status: "measured",
    claim: "paper_report",
    paperDij: 3.61,
    paperAbsU: 0.027,
    source: "SUPT Zeta Anchor §4.2",
    note: "Cryptographic lattice baseline at the floor.",
    runnable: false,
    expectedRegime: "VACUUM",
    tags: ["lattice", "SVP"],
    branch: "alternate",
  },
  {
    id: "tong-choi",
    name: "Tong–Choi 4-currency MNLP",
    family: "markets",
    status: "measured",
    claim: "paper_report",
    paperDij: 3.61,
    source: "ICML 2019 · SUPT catalogue",
    note: "Independent finance result (paper).",
    runnable: false,
    expectedRegime: "VACUUM",
    tags: ["markets", "paper"],
    branch: "alternate",
  },
  {
    id: "tong-choi-pending",
    name: "4-currency MNLP series",
    family: "markets",
    status: "pending",
    claim: "pending_series",
    source: "Pending · public FX feed blocked",
    note: "Slot open for MNLP-faithful reconstruction.",
    runnable: false,
    tags: ["markets", "pending"],
  },

  // —— Hemoglobin paper baseline ——
  {
    id: "2hhb-paper",
    name: "Normal hemoglobin baseline (2HHB) — paper",
    family: "biology",
    status: "measured",
    claim: "paper_report",
    paperDij: 3.618,
    paperAbsU: 0.027,
    source: "SUPT Zeta Anchor §4.2",
    note: "Paper biological baseline. Compare to structure-derived recomputes below.",
    runnable: false,
    expectedRegime: "VACUUM",
    tags: ["biology", "2HHB", "paper"],
    branch: "alternate",
  },

  // —— 2HHB deoxy T suite ——
  hb({
    id: "2hhb-ca-recompute",
    name: "2HHB full Cα path — deoxy T",
    paperDij: SCIENCE_RECOMPUTES.twoHhbCa.dij,
    paperAbsU: SCIENCE_RECOMPUTES.twoHhbCa.absU,
    source: "RCSB 2HHB · Fermi & Perutz 1.74 Å",
    note: "All-chain Cα path d_ij ≈ 4.12 VACUUM. Independent recompute.",
    runnable: true,
    expectedRegime: "VACUUM",
    tags: ["2HHB", "deoxy", "T-state", "CA", "live"],
    generate: () => twoHhbCa.slice(),
  }),
  hb({
    id: "2hhb-chain-A",
    name: "2HHB chain A (α₁) Cα path",
    paperDij: SCIENCE_RECOMPUTES.hhb2A.dij,
    paperAbsU: SCIENCE_RECOMPUTES.hhb2A.absU,
    source: "RCSB 2HHB chain A",
    note: "d_ij ≈ 5.02 — highest vacuum among chains (α₁).",
    runnable: true,
    expectedRegime: "VACUUM",
    tags: ["2HHB", "per-chain", "alpha", "live"],
    generate: () => hhb2ChainA.slice(),
  }),
  hb({
    id: "2hhb-chain-B",
    name: "2HHB chain B (β₁) Cα path",
    paperDij: SCIENCE_RECOMPUTES.hhb2B.dij,
    paperAbsU: SCIENCE_RECOMPUTES.hhb2B.absU,
    source: "RCSB 2HHB chain B",
    note: "d_ij ≈ 4.38 VACUUM (β₁).",
    runnable: true,
    expectedRegime: "VACUUM",
    tags: ["2HHB", "per-chain", "beta", "live"],
    generate: () => hhb2ChainB.slice(),
  }),
  hb({
    id: "2hhb-chain-C",
    name: "2HHB chain C (α₂) Cα path",
    paperDij: SCIENCE_RECOMPUTES.hhb2C.dij,
    paperAbsU: SCIENCE_RECOMPUTES.hhb2C.absU,
    source: "RCSB 2HHB chain C",
    note: "d_ij ≈ 3.01 SUB-FLOOR — only α chain below vacuum floor.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["2HHB", "per-chain", "alpha", "outlier", "live"],
    generate: () => hhb2ChainC.slice(),
  }),
  hb({
    id: "2hhb-chain-D",
    name: "2HHB chain D (β₂) Cα path",
    paperDij: SCIENCE_RECOMPUTES.hhb2D.dij,
    paperAbsU: SCIENCE_RECOMPUTES.hhb2D.absU,
    source: "RCSB 2HHB chain D",
    note: "d_ij ≈ 4.85 VACUUM (β₂).",
    runnable: true,
    expectedRegime: "VACUUM",
    tags: ["2HHB", "per-chain", "beta", "live"],
    generate: () => hhb2ChainD.slice(),
  }),
  hb({
    id: "2hhb-interface",
    name: "2HHB interface path (min cross-chain)",
    paperDij: SCIENCE_RECOMPUTES.hhb2Interface.dij,
    source: "2HHB · min Cα distance to other chains",
    note: "d_ij ≈ 2.51 SUB-FLOOR — interface geometry more coherent than backbone path.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["2HHB", "interface", "quaternary", "live"],
    generate: () => hhb2Interface.slice(),
  }),
  hb({
    id: "2hhb-interface-8A",
    name: "2HHB contacts ≤ 8 Å",
    paperDij: SCIENCE_RECOMPUTES.hhb2Interface8A.dij,
    source: "2HHB · cross-chain Cα pairs ≤ 8 Å",
    note: "d_ij ≈ 5.22 VACUUM on tight contact subset only.",
    runnable: true,
    expectedRegime: "VACUUM",
    tags: ["2HHB", "interface", "contacts", "live"],
    generate: () => hhb2Interface8A.slice(),
  }),
  hb({
    id: "2hhb-bfactor",
    name: "2HHB B-factor series (dynamics proxy)",
    paperDij: SCIENCE_RECOMPUTES.hhb2Bfactor.dij,
    source: "2HHB Cα temperature factors cumulative",
    note: "d_ij ≈ 3.19 SUB-FLOOR — dynamics proxy, not geometry path.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["2HHB", "B-factor", "dynamics", "live"],
    generate: () => hhb2Bfactor.slice(),
  }),

  // —— 1HHO oxy R ——
  hb({
    id: "1hho-ca",
    name: "1HHO full Cα path — oxy R",
    paperDij: SCIENCE_RECOMPUTES.hhb1hhoCa.dij,
    source: "RCSB 1HHO · Shaanan 2.1 Å oxy Hb (αβ ASU)",
    note: "R-state oxy d_ij ≈ 4.71 VACUUM. Compare to 2HHB deoxy T 4.12.",
    runnable: true,
    expectedRegime: "VACUUM",
    tags: ["1HHO", "oxy", "R-state", "T-vs-R", "live"],
    generate: () => hhb1hhoCa.slice(),
  }),
  hb({
    id: "1hho-chain-A",
    name: "1HHO chain A (α) Cα path",
    paperDij: SCIENCE_RECOMPUTES.hhb1hhoA.dij,
    source: "RCSB 1HHO chain A",
    note: "Oxy α d_ij ≈ 2.94 SUB-FLOOR.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["1HHO", "per-chain", "alpha", "live"],
    generate: () => hhb1hhoChainA.slice(),
  }),
  hb({
    id: "1hho-chain-B",
    name: "1HHO chain B (β) Cα path",
    paperDij: SCIENCE_RECOMPUTES.hhb1hhoB.dij,
    source: "RCSB 1HHO chain B",
    note: "Oxy β d_ij ≈ 4.60 VACUUM.",
    runnable: true,
    expectedRegime: "VACUUM",
    tags: ["1HHO", "per-chain", "beta", "live"],
    generate: () => hhb1hhoChainB.slice(),
  }),
  hb({
    id: "1hho-interface",
    name: "1HHO interface path",
    paperDij: SCIENCE_RECOMPUTES.hhb1hhoInterface.dij,
    source: "1HHO min cross-chain Cα distances",
    note: "Oxy R interface d_ij ≈ 5.30 VACUUM (dimer ASU).",
    runnable: true,
    expectedRegime: "VACUUM",
    tags: ["1HHO", "interface", "live"],
    generate: () => hhb1hhoInterface.slice(),
  }),
  hb({
    id: "1hho-bfactor",
    name: "1HHO B-factor series",
    paperDij: SCIENCE_RECOMPUTES.hhb1hhoBfactor.dij,
    source: "1HHO Cα B-factors cumulative",
    note: "d_ij ≈ 3.59 SUB-FLOOR — near floor from dynamics proxy.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["1HHO", "B-factor", "live"],
    generate: () => hhb1hhoBfactor.slice(),
  }),

  // —— 1GZX oxy T ——
  hb({
    id: "1gzx-ca",
    name: "1GZX full Cα path — oxy T",
    paperDij: SCIENCE_RECOMPUTES.hhb1gzxCa.dij,
    source: "RCSB 1GZX · oxy T-state (O₂ on all four haems)",
    note: "d_ij ≈ 3.40 SUB-FLOOR — oxy but T quaternary; between deoxy T geometry and paper baseline.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["1GZX", "oxy", "T-state", "T-vs-R", "live"],
    generate: () => hhb1gzxCa.slice(),
  }),

  {
    id: "sha256",
    name: "SHA-256 pre-hash bytes — paper null",
    family: "crypto_null",
    status: "control",
    claim: "null_control",
    paperDij: 5.05,
    source: "SUPT Zeta Anchor §4.3",
    note: "Paper: true random overshoots floor.",
    runnable: false,
    tags: ["crypto", "null", "paper"],
    branch: "alternate",
  },
  {
    id: "sha256-recompute",
    name: "SHA-256 hash chain — independent recompute",
    family: "crypto_null",
    status: "control",
    claim: "independent_recompute",
    paperDij: SCIENCE_RECOMPUTES.sha256.dij,
    paperAbsU: SCIENCE_RECOMPUTES.sha256.absU,
    source: "Studio · SHA-256 chain",
    note: "d_ij ≈ 2.33 SUB-FLOOR on this construction.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["crypto", "recompute", "live"],
    generate: () => sha256Chain.slice(),
    branch: "alternate",
  },
  {
    id: "exp-noise-live",
    name: "Exponential noise (live null)",
    family: "crypto_null",
    status: "surrogate",
    claim: "synthetic",
    source: "Studio generator",
    note: "Unstructured null control.",
    runnable: true,
    tags: ["null", "live"],
    generate: () => genRandom(1500, 77),
    branch: "alternate",
  },
  {
    id: "collatz",
    name: "Collatz trajectories — paper null",
    family: "recursive_null",
    status: "control",
    claim: "null_control",
    source: "SUPT Zeta Anchor §4.3",
    note: "Paper: no benchmark separation.",
    runnable: false,
    tags: ["collatz", "paper"],
    branch: "alternate",
  },
  {
    id: "collatz-recompute",
    name: "Collatz stopping times — independent recompute",
    family: "recursive_null",
    status: "control",
    claim: "independent_recompute",
    paperDij: SCIENCE_RECOMPUTES.collatz.dij,
    paperAbsU: SCIENCE_RECOMPUTES.collatz.absU,
    source: "Studio · stopping times n=2..5001",
    note: "d_ij ≈ 2.06 SUB-FLOOR.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["collatz", "recompute", "live"],
    generate: () => collatzStopping.slice(),
    branch: "alternate",
  },
  {
    id: "pantheon",
    name: "Pantheon+SH0ES standalone",
    family: "cosmology_null",
    status: "control",
    claim: "null_control",
    paperDij: 3.89,
    source: "SUPT Zeta Anchor §4.3",
    note: "Passive tracer; pre-specified null.",
    runnable: false,
    tags: ["cosmology", "null"],
    branch: "alternate",
  },
  {
    id: "coherent-live",
    name: "Coherent lattice",
    family: "synthetic",
    status: "live",
    claim: "synthetic",
    source: "Studio generator",
    note: "Exact constant gaps → COHERENCE.",
    runnable: true,
    expectedRegime: "COHERENCE",
    tags: ["live", "coherence"],
    generate: () => genCoherent(),
    branch: "alternate",
  },
  {
    id: "clutch-live",
    name: "Clutch oscillator",
    family: "synthetic",
    status: "live",
    claim: "synthetic",
    source: "Studio generator",
    note: "Regulated phase slip.",
    runnable: true,
    expectedRegime: "CLUTCH",
    tags: ["live", "clutch"],
    generate: () => genClutch(),
    branch: "alternate",
  },
  {
    id: "subfloor-live",
    name: "Residual structure",
    family: "synthetic",
    status: "live",
    claim: "synthetic",
    source: "Studio generator",
    note: "Disordered with residual structure.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["live", "subfloor"],
    generate: () => genSubFloor(),
    branch: "alternate",
  },
  {
    id: "primes-flavor-live",
    name: "Prime-like walk (raw flavor)",
    family: "synthetic",
    status: "live",
    claim: "synthetic",
    source: "Studio generator",
    note: "Primes-flavored walk.",
    runnable: true,
    expectedRegime: "SUB_FLOOR",
    tags: ["live", "primes"],
    generate: () => genPrimeLike(),
    branch: "alternate",
  },
  {
    id: "gaussian-live",
    name: "Gaussian gap noise",
    family: "synthetic",
    status: "live",
    claim: "synthetic",
    source: "Studio generator",
    note: "Disordered control.",
    runnable: true,
    tags: ["live", "noise"],
    generate: () => genRandom(),
    branch: "alternate",
  },
  {
    id: "z0-signature",
    name: "Free-space impedance Z₀ signature",
    family: "synthetic",
    status: "measured",
    claim: "paper_report",
    paperDij: 1.7851,
    source: "Jauncey & Langsdorf · SUPT catalogue",
    note: "377 Ω near clutch-band address.",
    runnable: false,
    expectedRegime: "CLUTCH",
    tags: ["377", "Z0"],
    branch: "alternate",
  },
];

export function runCatalogueEntry(entry: CatalogueEntry): LiveCatalogueResult {
  if (!entry.generate) {
    throw new Error(`Entry ${entry.id} is not runnable`);
  }
  const values = entry.generate();
  const result = runProbe(values, { branch: entry.branch ?? "alternate" });
  const dij = result.dij;
  return {
    result,
    deltaFromFloor: dij - ZETA_VACUUM_FLOOR,
    displayDij: dij,
    displayAbsU: result.absU,
    isLive: true,
  };
}

export function familyLabel(f: DomainFamily): string {
  switch (f) {
    case "number_theory":
      return "Number theory";
    case "random_matrix":
      return "Random matrix";
    case "markets":
      return "Markets";
    case "biology":
      return "Biology";
    case "crypto_null":
      return "Crypto null";
    case "cosmology_null":
      return "Cosmology null";
    case "synthetic":
      return "Synthetic";
    case "recursive_null":
      return "Recursive null";
  }
}

export function statusLabel(s: EntryStatus): string {
  switch (s) {
    case "anchor":
      return "Anchor";
    case "measured":
      return "Measured";
    case "surrogate":
      return "Surrogate";
    case "control":
      return "Control";
    case "pending":
      return "Pending";
    case "live":
      return "Live demo";
  }
}
