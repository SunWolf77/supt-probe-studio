/**
 * Canonical claim taxonomy for SUPT Probe Studio.
 * L1 instrument kinds + L2 literature + L3 framework + meta layer chips.
 */

export type InstrumentClaim =
  | "measurement"
  | "independent_recompute"
  | "paper_report"
  | "synthetic"
  | "null_control"
  | "pending_series";

export type LiteratureClaim = "source_text" | "constant";

export type FrameworkClaim = "framework" | "product_seed";

export type MetaClaim = "layer_l1" | "layer_l2" | "layer_l3";

export type StudioClaim =
  | InstrumentClaim
  | LiteratureClaim
  | FrameworkClaim
  | MetaClaim;

/** Catalogue rows use instrument claims only. */
export type ClaimKind = InstrumentClaim;

export type ClaimLayer = "L1" | "L2" | "L3" | "meta";

export type ClaimBadgeVariant =
  | "default"
  | "primary"
  | "warn"
  | "coherence"
  | "clutch"
  | "subfloor"
  | "vacuum";

export interface ClaimMeta {
  label: string;
  longLabel: string;
  variant: ClaimBadgeVariant;
  layer: ClaimLayer;
  description: string;
}

export const CLAIM_META: Record<StudioClaim, ClaimMeta> = {
  measurement: {
    label: "Measurement",
    longLabel: "Measurement — probe output",
    variant: "primary",
    layer: "L1",
    description: "Frozen probe on named public data (paper’s run).",
  },
  independent_recompute: {
    label: "Independent recompute",
    longLabel: "Independent recompute — this studio’s pipeline",
    variant: "primary",
    layer: "L1",
    description: "Same operator, independent pipeline. Report both floors.",
  },
  paper_report: {
    label: "Paper report",
    longLabel: "Paper report — Zeta Anchor §4 table",
    variant: "default",
    layer: "L1",
    description: "Value from published table; not re-run in this browser.",
  },
  synthetic: {
    label: "Synthetic / live",
    longLabel: "Synthetic / live — browser surrogate",
    variant: "coherence",
    layer: "L1",
    description: "Generator for regime feel — not Odlyzko/OEIS raw data.",
  },
  null_control: {
    label: "Null control",
    longLabel: "Null control — should not invent structure",
    variant: "warn",
    layer: "L1",
    description: "Hits only count if nulls stay nulls.",
  },
  pending_series: {
    label: "Pending series",
    longLabel: "Pending series — no number faked",
    variant: "default",
    layer: "L1",
    description: "Slot reserved until a real series is landed.",
  },
  source_text: {
    label: "Source text",
    longLabel: "Source text — independently established",
    variant: "default",
    layer: "L2",
    description: "Independent literature; not SUPT’s identification claim.",
  },
  constant: {
    label: "Constant",
    longLabel: "Constant — dimensioned medium property",
    variant: "default",
    layer: "L2",
    description: "Physical / mathematical constant from source texts.",
  },
  framework: {
    label: "Framework",
    longLabel: "Framework claim — falsifiable",
    variant: "warn",
    layer: "L3",
    description: "What SUPT asserts; must not be written as bare Catalogue numbers.",
  },
  product_seed: {
    label: "Product seed",
    longLabel: "Product seed — harmonic-ai-supt path",
    variant: "default",
    layer: "L3",
    description: "Agent / scoring roadmap — not a zeta floor measurement.",
  },
  layer_l1: {
    label: "L1 Instrument",
    longLabel: "L1 Instrument — measurement / control",
    variant: "primary",
    layer: "meta",
    description: "Epistemic stack: runnable probe layer.",
  },
  layer_l2: {
    label: "L2 Literature",
    longLabel: "L2 Literature — source texts",
    variant: "default",
    layer: "meta",
    description: "Epistemic stack: independent sources.",
  },
  layer_l3: {
    label: "L3 Framework",
    longLabel: "L3 Framework — falsifiable claims",
    variant: "warn",
    layer: "meta",
    description: "Epistemic stack: SUPT assertions.",
  },
};

export const INSTRUMENT_CLAIMS: InstrumentClaim[] = [
  "measurement",
  "independent_recompute",
  "paper_report",
  "synthetic",
  "null_control",
  "pending_series",
];

export function claimLabel(
  c: StudioClaim,
  form: "short" | "long" = "short",
): string {
  const m = CLAIM_META[c];
  return form === "long" ? m.longLabel : m.label;
}

export function claimVariant(c: StudioClaim): ClaimBadgeVariant {
  return CLAIM_META[c].variant;
}

export function claimLayer(c: StudioClaim): ClaimLayer {
  return CLAIM_META[c].layer;
}

export function claimDescription(c: StudioClaim): string {
  return CLAIM_META[c].description;
}
