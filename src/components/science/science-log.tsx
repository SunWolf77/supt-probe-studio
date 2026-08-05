import { Fragment } from "react";
import { FlaskConical, Microscope } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClaimBadge } from "@/components/claims/claim-badge";
import { Badge } from "@/components/ui/badge";
import { SCIENCE_RECOMPUTES } from "@/lib/supt/catalogue";
import { ZETA_VACUUM_FLOOR } from "@/lib/supt/constants";
import { RECOMPUTED_ANCHOR } from "@/lib/supt/zeta-anchor";

type Row = {
  name: string;
  claim:
    | "measurement"
    | "independent_recompute"
    | "paper_report"
    | "pending_series";
  dij: number | null;
  note: string;
  group?: string;
};

const ROWS: Row[] = [
  {
    group: "Anchors",
    claim: "measurement",
    name: "Odlyzko published floor",
    dij: ZETA_VACUUM_FLOOR,
    note: "Paper anchor — never overwritten",
  },
  {
    claim: "independent_recompute",
    name: "Odlyzko studio recompute",
    dij: Number(RECOMPUTED_ANCHOR.dij.toFixed(4)),
    note: "Stirling θ · geometric |U| · 2e6 zeros",
  },
  {
    group: "Hemoglobin — paper",
    claim: "paper_report",
    name: "2HHB baseline (paper)",
    dij: 3.618,
    note: "Zeta Anchor §4.2 — not structure series",
  },
  {
    group: "2HHB deoxy T",
    claim: "independent_recompute",
    name: "Full Cα path",
    dij: SCIENCE_RECOMPUTES.twoHhbCa.dij,
    note: "All chains · skip jumps",
  },
  {
    claim: "independent_recompute",
    name: "Chain A (α₁)",
    dij: SCIENCE_RECOMPUTES.hhb2A.dij,
    note: "Highest vacuum among chains",
  },
  {
    claim: "independent_recompute",
    name: "Chain B (β₁)",
    dij: SCIENCE_RECOMPUTES.hhb2B.dij,
    note: "β₁ Cα path",
  },
  {
    claim: "independent_recompute",
    name: "Chain C (α₂)",
    dij: SCIENCE_RECOMPUTES.hhb2C.dij,
    note: "Only α below floor (SUB-FLOOR)",
  },
  {
    claim: "independent_recompute",
    name: "Chain D (β₂)",
    dij: SCIENCE_RECOMPUTES.hhb2D.dij,
    note: "β₂ Cα path",
  },
  {
    claim: "independent_recompute",
    name: "Interface (min cross-chain)",
    dij: SCIENCE_RECOMPUTES.hhb2Interface.dij,
    note: "Quaternary geometry → SUB-FLOOR",
  },
  {
    claim: "independent_recompute",
    name: "Contacts ≤ 8 Å",
    dij: SCIENCE_RECOMPUTES.hhb2Interface8A.dij,
    note: "Tight contacts only → VACUUM",
  },
  {
    claim: "independent_recompute",
    name: "B-factor dynamics proxy",
    dij: SCIENCE_RECOMPUTES.hhb2Bfactor.dij,
    note: "Temperature factors cumulative",
  },
  {
    group: "T vs R",
    claim: "independent_recompute",
    name: "1HHO oxy R — full Cα",
    dij: SCIENCE_RECOMPUTES.hhb1hhoCa.dij,
    note: "Shaanan oxy · αβ ASU",
  },
  {
    claim: "independent_recompute",
    name: "1GZX oxy T — full Cα",
    dij: SCIENCE_RECOMPUTES.hhb1gzxCa.dij,
    note: "O₂ on all haems · T quaternary",
  },
  {
    claim: "independent_recompute",
    name: "1HHO interface",
    dij: SCIENCE_RECOMPUTES.hhb1hhoInterface.dij,
    note: "Oxy R interface path",
  },
  {
    claim: "independent_recompute",
    name: "1HHO B-factor",
    dij: SCIENCE_RECOMPUTES.hhb1hhoBfactor.dij,
    note: "Near floor from dynamics",
  },
  {
    group: "Other recomputes",
    claim: "independent_recompute",
    name: "Primes 20k detrended",
    dij: SCIENCE_RECOMPUTES.primes20kDetrend.dij,
    note: SCIENCE_RECOMPUTES.primes20kDetrend.method,
  },
  {
    claim: "independent_recompute",
    name: "SHA-256 / Collatz",
    dij: SCIENCE_RECOMPUTES.sha256.dij,
    note: `SHA ${SCIENCE_RECOMPUTES.sha256.dij} · Collatz ${SCIENCE_RECOMPUTES.collatz.dij}`,
  },
  {
    claim: "pending_series",
    name: "Tong–Choi / 4-currency MNLP",
    dij: null,
    note: "FX feed still pending",
  },
];

export function ScienceLog() {
  return (
    <div className="space-y-5 fade-in">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Microscope className="h-4 w-4 text-primary" />
            Science deepen log
          </CardTitle>
          <CardDescription className="max-w-2xl">
            Hemoglobin suite: per-chain paths, interface geometry, B-factor
            dynamics, and T vs R (2HHB deoxy / 1HHO oxy R / 1GZX oxy T). All
            independent recomputes under frozen α = 0.01 — paper 3.618
            untouched.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted leading-relaxed">
          <div className="flex flex-wrap gap-2">
            <Badge variant="vacuum">2HHB deoxy T</Badge>
            <Badge variant="primary">1HHO oxy R</Badge>
            <Badge variant="subfloor">1GZX oxy T</Badge>
            <Badge>interface · B-factor · per-chain</Badge>
          </div>
          <p>
            <span className="font-medium text-fg">T vs R snapshot: </span>
            deoxy T full path {SCIENCE_RECOMPUTES.twoHhbCa.dij.toFixed(2)} · oxy
            R {SCIENCE_RECOMPUTES.hhb1hhoCa.dij.toFixed(2)} · oxy T{" "}
            {SCIENCE_RECOMPUTES.hhb1gzxCa.dij.toFixed(2)} · paper baseline 3.618
            (different construction).
          </p>
          <p className="text-xs text-subtle">
            Claim badges: Measurement / Independent recompute / Paper report —
            never merge without a label.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FlaskConical className="h-4 w-4 text-primary" />
            Results table
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-[11px] uppercase tracking-wider text-subtle">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Series</th>
                  <th className="px-2 py-2.5 font-medium">Claim</th>
                  <th className="px-2 py-2.5 font-medium">d_ij</th>
                  <th className="hidden px-2 py-2.5 font-medium md:table-cell">
                    Note
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <Fragment key={row.name}>
                    {row.group ? (
                      <tr className="bg-bg-elevated/50">
                        <td
                          colSpan={4}
                          className="px-5 py-2 text-[10px] uppercase tracking-wider text-subtle"
                        >
                          {row.group}
                        </td>
                      </tr>
                    ) : null}
                    <tr className="border-b border-border/70 last:border-0">
                      <td className="px-5 py-2.5 font-medium text-fg">
                        {row.name}
                      </td>
                      <td className="px-2 py-2.5">
                        <ClaimBadge claim={row.claim} size="sm" />
                      </td>
                      <td className="mono px-2 py-2.5 text-fg">
                        {row.dij == null ? "—" : row.dij.toFixed(4)}
                      </td>
                      <td className="hidden max-w-md px-2 py-2.5 text-xs text-muted md:table-cell">
                        {row.note}
                      </td>
                    </tr>
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Scientific takeaways</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted leading-relaxed">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="text-fg">Per-chain dispersion:</span> 2HHB Cα
              addresses span ~3.01–5.02; chain C (α₂) alone is SUB-FLOOR.
            </li>
            <li>
              <span className="text-fg">Interface ≠ backbone:</span> min
              cross-chain path is more coherent (2.51) than covalent backbone
              (4.12); tight ≤8 Å contacts flip to VACUUM (5.22).
            </li>
            <li>
              <span className="text-fg">B-factor:</span> dynamics proxy sits
              SUB-FLOOR (~3.19 deoxy / ~3.59 oxy) — distinct from geometry.
            </li>
            <li>
              <span className="text-fg">T vs R:</span> oxy R (1HHO 4.71)
              {" > "}
              deoxy T (2HHB 4.12)
              {" > "}
              oxy T (1GZX 3.40) on full Cα paths — quaternary state moves the
              address without claiming paper 3.618.
            </li>
            <li>
              Short protein series (n~140–570) use tail_n ≥ 50 — noisier than
              zeta; treat as exploratory structure metrics.
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
