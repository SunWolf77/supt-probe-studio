import {
  BookOpen,
  FlaskConical,
  Layers,
  Scale,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ClaimBadge } from "@/components/claims/claim-badge";
import {
  INSTRUMENT_CLAIMS,
  claimDescription,
  type ClaimBadgeVariant,
} from "@/lib/supt/claims";
import { ZETA_VACUUM_FLOOR } from "@/lib/supt/constants";
import { RECOMPUTED_ANCHOR } from "@/lib/supt/zeta-anchor";

const LAYERS = [
  {
    id: "L1",
    title: "Instrument",
    subtitle: "What the frozen probe returns",
    icon: FlaskConical,
    badge: "layer_l1" as const,
    body: "Runnable operator (α = 0.01). Published floor, independent recompute, paper-reported domain numbers, live surrogates, and null controls. Numbers without metaphysics.",
    where: ["Catalogue", "Anchor", "Probe Lab"],
    examples: [
      `Odlyzko published d_ij = ${ZETA_VACUUM_FLOOR}`,
      `Studio recompute d_ij = ${RECOMPUTED_ANCHOR.dij.toFixed(4)}`,
      "SHA / Collatz / raw primes as nulls",
      "Live GUE or coherent lattice demos",
    ],
  },
  {
    id: "L2",
    title: "Literature",
    subtitle: "What source texts establish",
    icon: BookOpen,
    badge: "layer_l2" as const,
    body: "Independently established facts: the medium has dimensioned properties (Jauncey fourth unit, Z₀), scalars have magnitude (Spiegel), Odlyzko tables exist as public data. Not SUPT’s identification claim.",
    where: ["Atlas"],
    examples: [
      "Jauncey & Langsdorf — ohm as fourth unit",
      "Spiegel — scalar as magnitude",
      "Z₀ ≈ 376.73 Ω free-space impedance",
      "Odlyzko zeros6 as input data",
    ],
  },
  {
    id: "L3",
    title: "Framework",
    subtitle: "What SUPT asserts (falsifiable)",
    icon: Sparkles,
    badge: "layer_l3" as const,
    body: "Sheppard’s Universal Proxy Theory: the probe reads a scalar medium; Sheppard’s Equation as collapse model; harmonic agent path. Must not be written as Catalogue numbers without a badge.",
    where: ["Atlas (Framework cards)", "Field Console (scores)"],
    examples: [
      "ψᵢ(Δt, Δφ, Δx) = ∇Φ ∘ R⁻¹(𝒫)",
      "Medium-reading identification",
      "Field scores STF / HFS / PRX / DDI / DMP",
      "ψ-nodes (Notion) — not L1 measurements",
    ],
  },
];

const WRONG_MOVES = [
  {
    bad: "Call live Wigner “Odlyzko zeros”",
    good: "Label Synthetic / live · surrogate",
  },
  {
    bad: "Overwrite published 3.6125 with recompute",
    good: "Show both side-by-side on Anchor",
  },
  {
    bad: "Paste Sheppard Equation as Probe Lab math",
    good: "Keep Equation under Framework (L3)",
  },
  {
    bad: "Hide SHA / Collatz when showing hits",
    good: "Null controls stay visible on the floor map",
  },
  {
    bad: "Claim RH is solved by d_ij",
    good: "d_ij is a spacing statistic on zeros data",
  },
  {
    bad: "Badge ψ-nodes as Measurement",
    good: "Framework interpretation (Notion L3)",
  },
];

const TAB_MAP: {
  tab: string;
  layer: "layer_l1" | "layer_l2" | "layer_l3" | "meta";
  layerLabel: string;
  job: string;
  variant: ClaimBadgeVariant;
}[] = [
  {
    tab: "Catalogue",
    layer: "layer_l1",
    layerLabel: "L1",
    job: "Floor map · full ClaimKind taxonomy",
    variant: "primary",
  },
  {
    tab: "Anchor",
    layer: "layer_l1",
    layerLabel: "L1",
    job: "Published vs independent recompute",
    variant: "primary",
  },
  {
    tab: "Probe Lab",
    layer: "layer_l1",
    layerLabel: "L1",
    job: "Operator only — paste any sequence",
    variant: "primary",
  },
  {
    tab: "Field Console",
    layer: "layer_l3",
    layerLabel: "L3",
    job: "Harmonic prompt scores (product seed)",
    variant: "warn",
  },
  {
    tab: "Atlas",
    layer: "layer_l2",
    layerLabel: "L2+L3",
    job: "Source text vs framework cards",
    variant: "default",
  },
  {
    tab: "Claims",
    layer: "meta",
    layerLabel: "meta",
    job: "This map — epistemic stack",
    variant: "default",
  },
];

export function ClaimLayers() {
  return (
    <div className="space-y-5 fade-in">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" />
                Claim layers
              </CardTitle>
              <CardDescription className="mt-1 max-w-2xl">
                Sheppard’s Universal Proxy Theory keeps numbers, sources, and
                stories on separate badges. Never merge framework wording into
                instrument tables without a claim label.
              </CardDescription>
            </div>
            <Badge variant="primary">SUPT epistemic stack</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-4 py-3 text-sm leading-relaxed text-muted">
            <span className="font-medium text-fg">One rule: </span>
            L1 runs the frozen probe. L2 cites independent texts. L3 states what
            SUPT asserts — and stays falsifiable. Regime bins
            (COHERENCE…VACUUM) are math, not claims.
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <ClaimBadge claim="layer_l1" />
            <ClaimBadge claim="layer_l2" />
            <ClaimBadge claim="layer_l3" />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        {LAYERS.map((layer) => {
          const Icon = layer.icon;
          return (
            <Card key={layer.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-bg-elevated">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="mono text-[11px] tracking-wider text-subtle">
                        {layer.id}
                      </p>
                      <CardTitle className="text-base">{layer.title}</CardTitle>
                    </div>
                  </div>
                  <ClaimBadge claim={layer.badge} />
                </div>
                <CardDescription className="mt-1">{layer.subtitle}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <p className="text-sm leading-relaxed text-muted">{layer.body}</p>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-subtle">
                    Studio tabs
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {layer.where.map((w) => (
                      <span
                        key={w}
                        className="mono rounded-full border border-border px-2 py-0.5 text-[10px] text-subtle"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
                <ul className="mt-auto space-y-1.5 text-xs text-muted">
                  {layer.examples.map((ex) => (
                    <li key={ex} className="flex gap-2">
                      <span className="text-primary">·</span>
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Scale className="h-4 w-4 text-primary" />
              Catalogue ClaimKind (L1)
            </CardTitle>
            <CardDescription>
              Every domain row carries one of these. Status (anchor / pending /
              live) is orthogonal — readiness, not epistemic grade. Badges come
              from the shared ClaimBadge map.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border text-[11px] uppercase tracking-wider text-subtle">
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Claim</th>
                    <th className="px-3 py-2.5 font-medium">Meaning</th>
                  </tr>
                </thead>
                <tbody>
                  {INSTRUMENT_CLAIMS.map((kind) => (
                    <tr
                      key={kind}
                      className="border-b border-border/70 last:border-0"
                    >
                      <td className="px-5 py-3 align-top">
                        <ClaimBadge claim={kind} />
                      </td>
                      <td className="px-3 py-3 text-muted leading-snug">
                        {claimDescription(kind)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldAlert className="h-4 w-4 text-warn" />
              Wrong moves
            </CardTitle>
            <CardDescription>
              Common conflations. Left = error. Right = claim-clean habit.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {WRONG_MOVES.map((m) => (
              <div
                key={m.bad}
                className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2.5 text-xs"
              >
                <p className="text-danger line-through decoration-danger/40">
                  {m.bad}
                </p>
                <p className="mt-1 text-muted">
                  <span className="text-primary">→ </span>
                  {m.good}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Tab map</CardTitle>
          <CardDescription>
            Which studio surface owns which layer.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-[11px] uppercase tracking-wider text-subtle">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Tab</th>
                  <th className="px-3 py-2.5 font-medium">Layer</th>
                  <th className="px-3 py-2.5 font-medium">Job</th>
                </tr>
              </thead>
              <tbody>
                {TAB_MAP.map((row) => (
                  <tr
                    key={row.tab}
                    className="border-b border-border/70 last:border-0"
                  >
                    <td className="px-5 py-3 font-medium text-fg">{row.tab}</td>
                    <td className="px-3 py-3">
                      {row.layer === "meta" ? (
                        <Badge variant="default">meta</Badge>
                      ) : (
                        <ClaimBadge claim={row.layer} />
                      )}
                    </td>
                    <td className="px-3 py-3 text-muted">{row.job}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Same number, different claim</CardTitle>
          <CardDescription>
            Worked examples — identical-looking figures, different badges.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-[11px] uppercase tracking-wider text-subtle">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Fact</th>
                  <th className="px-3 py-2.5 font-medium">Claim</th>
                  <th className="hidden px-3 py-2.5 font-medium sm:table-cell">
                    Do not say
                  </th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    {
                      fact: `d_ij = ${ZETA_VACUUM_FLOOR} on Odlyzko zeros`,
                      claim: "measurement" as const,
                      dont: "RH is solved",
                    },
                    {
                      fact: `d_ij = ${RECOMPUTED_ANCHOR.dij.toFixed(4)} studio recompute`,
                      claim: "independent_recompute" as const,
                      dont: "Overwrite published floor",
                    },
                    {
                      fact: "Tong–Choi markets ≈ 3.61",
                      claim: "paper_report" as const,
                      dont: "Live markets proof without series",
                    },
                    {
                      fact: "Coherent lattice → ~0",
                      claim: "synthetic" as const,
                      dont: "Real lattice vacuum",
                    },
                    {
                      fact: "Z₀ ≈ 377 Ω",
                      claim: "constant" as const,
                      dont: "Probe measured ohms",
                    },
                    {
                      fact: "Sheppard Equation",
                      claim: "framework" as const,
                      dont: "Operational R⁻¹ in probe.ts",
                    },
                  ] as const
                ).map((row) => (
                  <tr
                    key={row.fact}
                    className="border-b border-border/70 last:border-0"
                  >
                    <td className="px-5 py-3 text-fg">{row.fact}</td>
                    <td className="px-3 py-3">
                      <ClaimBadge claim={row.claim} size="sm" />
                    </td>
                    <td className="hidden px-3 py-3 text-subtle sm:table-cell">
                      {row.dont}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-subtle">
        SUPT = Sheppard’s Universal Proxy Theory · Paul T. Sheppard · TXu
        2-468-771 · claim hygiene from Zeta Anchor §4–§5 · ClaimBadge shared map
      </p>
    </div>
  );
}
