import { ExternalLink, FlaskConical, ShieldCheck } from "lucide-react";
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
  PUBLISHED_ANCHOR,
  RECOMPUTED_ANCHOR,
  relativeErrorPct,
} from "@/lib/supt/zeta-anchor";

export function ZetaAnchorPanel() {
  const err = relativeErrorPct();
  const shMean =
    RECOMPUTED_ANCHOR.shuffledSurrogates.reduce((a, b) => a + b, 0) /
    RECOMPUTED_ANCHOR.shuffledSurrogates.length;

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle>Odlyzko zeta-zero anchor</CardTitle>
              <CardDescription className="mt-1 max-w-2xl">
                Independent recompute of the SUPT vacuum floor from the public
                Odlyzko zeros6 table (first 2×10⁶ non-trivial zeros), Riemann–Siegel
                unfolded, frozen probe α = 0.01,{" "}
                <strong className="text-fg font-medium">alternate-branch</strong>{" "}
                geometric |U|. Published and recomputed floors both shown — claim
                hygiene, not overwrite.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <ClaimBadge claim="measurement" size="sm" />
              <ClaimBadge claim="independent_recompute" size="sm" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] uppercase tracking-[0.12em] text-subtle">
                  Published floor
                </p>
                <ClaimBadge claim="measurement" size="sm" />
              </div>
              <p className="mt-2 mono text-3xl tabular text-fg">
                {PUBLISHED_ANCHOR.dij.toFixed(4)}
              </p>
              <p className="mt-1 text-xs text-muted">
                |U| = {PUBLISHED_ANCHOR.absU.toFixed(4)} · TXu 2-468-771 ·{" "}
                {PUBLISHED_ANCHOR.n.toLocaleString()} zeros
              </p>
              <p className="mt-2 text-[11px] text-subtle">
                {PUBLISHED_ANCHOR.source}
              </p>
            </div>
            <div className="rounded-[var(--radius-md)] border border-primary/30 bg-[color-mix(in_oklab,var(--color-primary)_8%,transparent)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] uppercase tracking-[0.12em] text-primary">
                  Independent recompute
                </p>
                <ClaimBadge claim="independent_recompute" size="sm" />
              </div>
              <p className="mt-2 mono text-3xl tabular text-primary">
                {RECOMPUTED_ANCHOR.dij.toFixed(4)}
              </p>
              <p className="mt-1 text-xs text-muted">
                |U| = {RECOMPUTED_ANCHOR.absU.toFixed(6)} · Δ ={" "}
                {RECOMPUTED_ANCHOR.deltaFromPublished >= 0 ? "+" : ""}
                {RECOMPUTED_ANCHOR.deltaFromPublished.toFixed(4)} ·{" "}
                {RECOMPUTED_ANCHOR.n.toLocaleString()} zeros
              </p>
              <p className="mt-2 text-[11px] text-subtle">
                Stirling θ · geometric |U| · {RECOMPUTED_ANCHOR.computedAt}
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Metric
              label="Published |U|"
              value={PUBLISHED_ANCHOR.absU.toFixed(4)}
            />
            <Metric
              label="Recomputed |U|"
              value={RECOMPUTED_ANCHOR.absU.toFixed(6)}
              accent
            />
            <Metric
              label="Relative error"
              value={`${err.toFixed(3)}%`}
              hint="vs published floor"
              accent
            />
            <Metric
              label="Mean |C| tail"
              value={RECOMPUTED_ANCHOR.muArithTail.toFixed(4)}
              hint={`paper mean C = ${PUBLISHED_ANCHOR.meanC}`}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 text-primary">
              <ShieldCheck className="h-4 w-4" />
              Both floors retained — do not overwrite 3.6125
            </span>
            <span className="text-subtle">·</span>
            <span className="text-muted">
              Arith branch d_ij ={" "}
              {(-Math.log(RECOMPUTED_ANCHOR.muArithTail)).toFixed(4)} (not the
              published anchor path)
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-primary" />
              <CardTitle className="text-sm">Method</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2 text-sm text-muted leading-relaxed list-decimal pl-4">
              {RECOMPUTED_ANCHOR.method.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="mt-4 rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3 mono text-[11px] text-subtle space-y-1">
              <p>N zeros = {RECOMPUTED_ANCHOR.n.toLocaleString()}</p>
              <p>tail_n = {RECOMPUTED_ANCHOR.tailN.toLocaleString()} (20%)</p>
              <p>
                gap mean = {RECOMPUTED_ANCHOR.gapMean.toFixed(8)} · σ ={" "}
                {RECOMPUTED_ANCHOR.gapStd.toFixed(6)}
              </p>
              <p>computed {RECOMPUTED_ANCHOR.computedAt}</p>
            </div>
            <a
              href={RECOMPUTED_ANCHOR.zerosUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
            >
              Odlyzko zeros6 source
              <ExternalLink className="h-3 w-3" />
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Branch comparison</CardTitle>
            <CardDescription>
              Same C series; only the tail aggregator changes. Anchor uses
              alternate (geometric).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-[var(--radius-md)] border border-border p-3">
              <p className="text-[11px] uppercase tracking-[0.12em] text-subtle">
                Primary (arithmetic)
              </p>
              <p className="mt-1 mono text-sm text-fg">
                μ = mean|C|_tail = {RECOMPUTED_ANCHOR.muArithTail.toFixed(6)}
              </p>
              <p className="mono text-sm text-muted">
                d_ij = −ln μ ={" "}
                {(-Math.log(RECOMPUTED_ANCHOR.muArithTail)).toFixed(4)}
              </p>
            </div>
            <div className="rounded-[var(--radius-md)] border border-primary/30 bg-[color-mix(in_oklab,var(--color-primary)_8%,transparent)] p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] uppercase tracking-[0.12em] text-primary">
                  Alternate (geometric) — zeta anchor
                </p>
                <ClaimBadge claim="independent_recompute" size="sm" />
              </div>
              <p className="mt-1 mono text-sm text-fg">
                |U| = exp(mean ln|C|) = {RECOMPUTED_ANCHOR.absU.toFixed(6)}
              </p>
              <p className="mono text-sm text-fg">
                d_ij = −ln|U| = {RECOMPUTED_ANCHOR.dij.toFixed(4)}
              </p>
            </div>
            <div className="rounded-[var(--radius-md)] border border-border p-3">
              <p className="text-[11px] uppercase tracking-[0.12em] text-subtle">
                Shuffle surrogates (5× gap shuffle)
              </p>
              <p className="mt-1 mono text-xs text-muted break-all">
                {RECOMPUTED_ANCHOR.shuffledSurrogates
                  .map((d) => d.toFixed(4))
                  .join(" · ")}
              </p>
              <p className="mt-1 text-xs text-muted">
                mean shuffle d_ij = {shMean.toFixed(4)} · data ={" "}
                {RECOMPUTED_ANCHOR.dij.toFixed(4)} (GUE-like: shuffle stays near
                floor)
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <Badge variant="primary">α = 0.01 frozen</Badge>
              <Badge>branch: alternate</Badge>
              <Badge variant="warn">nulls stay nulls</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint?: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-3">
      <p className="text-[11px] uppercase tracking-[0.12em] text-subtle">
        {label}
      </p>
      <p
        className={`mt-1 mono text-2xl tabular ${accent ? "text-primary" : "text-fg"}`}
      >
        {value}
      </p>
      {hint ? <p className="mt-0.5 text-[11px] text-muted">{hint}</p> : null}
    </div>
  );
}
