import { useEffect, useMemo, useState } from "react";
import { Activity, Play, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { SUPT_ALPHA, ZETA_VACUUM_FLOOR, ZETA_U_MAG } from "@/lib/supt/constants";
import { parseSequence, runProbe, type ProbeBranch } from "@/lib/supt/probe";
import { DEMOS, type DemoId } from "@/lib/supt/sequences";
import { CoherenceChart } from "./coherence-chart";
import { RegimeGauge, RegimeLegend } from "./regime-gauge";
import { StatsGrid } from "./stats-grid";

function formatSequence(xs: number[], max = 48): string {
  const head = xs
    .slice(0, max)
    .map((x) => (Number.isInteger(x) ? String(x) : x.toFixed(4)));
  if (xs.length > max) head.push(`… (+${xs.length - max})`);
  return head.join(" ");
}

export function ProbeLab() {
  const [raw, setRaw] = useState("");
  const [activeDemo, setActiveDemo] = useState<DemoId | null>(null);
  const [booted, setBooted] = useState(false);
  const [branch, setBranch] = useState<ProbeBranch>("alternate");

  useEffect(() => {
    if (booted) return;
    const demo = DEMOS.find((d) => d.id === "gue")!;
    const seq = demo.generate();
    setRaw(seq.map((x) => x.toFixed(6)).join("\n"));
    setActiveDemo("gue");
    setBooted(true);
  }, [booted]);

  const sequence = useMemo(() => parseSequence(raw), [raw]);
  const result = useMemo(
    () => runProbe(sequence, { branch }),
    [sequence, branch],
  );

  function loadDemo(id: DemoId) {
    const demo = DEMOS.find((d) => d.id === id)!;
    const seq = demo.generate();
    setRaw(seq.map((x) => x.toFixed(6)).join("\n"));
    setActiveDemo(id);
  }

  const regimeVariant =
    result.regime.id === "COHERENCE"
      ? "coherence"
      : result.regime.id === "CLUTCH"
        ? "clutch"
        : result.regime.id === "SUB_FLOOR"
          ? "subfloor"
          : "vacuum";

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <CardTitle>Frozen probe</CardTitle>
                <CardDescription className="mt-1 max-w-xl">
                  Zero-parameter geometric coherence probe. α = {SUPT_ALPHA},{" "}
                  tail_n = max(50, 0.2N). Fixed 2025-01-20 — identical operator
                  across every SUPT domain.
                </CardDescription>
              </div>
              <Badge variant="primary">
                {branch === "alternate" ? "d_ij = −ln|U|" : "d_ij = −ln μ"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.12em] text-subtle">
                Normalization branch
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant={branch === "alternate" ? "default" : "secondary"}
                  onClick={() => setBranch("alternate")}
                >
                  Alternate (geometric |U|)
                </Button>
                <Button
                  size="sm"
                  variant={branch === "arithmetic" ? "default" : "secondary"}
                  onClick={() => setBranch("arithmetic")}
                >
                  Arithmetic mean |C|
                </Button>
              </div>
              <p className="mt-2 text-xs text-muted leading-relaxed">
                Zeta vacuum floor uses <span className="text-fg">alternate</span>
                : |U| = exp(mean ln|C|) over the tail. Arithmetic reports mean |C|
                (paper “mean C” ≈ 0.0406 on Odlyzko).
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.12em] text-subtle">
                Demo sequences
              </p>
              <div className="flex flex-wrap gap-2">
                {DEMOS.map((d) => (
                  <Button
                    key={d.id}
                    size="sm"
                    variant={activeDemo === d.id ? "default" : "secondary"}
                    onClick={() => loadDemo(d.id)}
                  >
                    {d.label}
                  </Button>
                ))}
              </div>
              {activeDemo ? (
                <p className="mt-2 text-sm text-muted">
                  {DEMOS.find((d) => d.id === activeDemo)?.blurb}{" "}
                  <span className="text-subtle">
                    Expected: {DEMOS.find((d) => d.id === activeDemo)?.expected}
                  </span>
                </p>
              ) : null}
            </div>

            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.12em] text-subtle">
                Ordered positive sequence
              </label>
              <Textarea
                value={raw}
                onChange={(e) => {
                  setRaw(e.target.value);
                  setActiveDemo(null);
                }}
                placeholder="Paste numbers separated by spaces, commas, or newlines…"
                className="min-h-[140px] text-xs leading-relaxed"
              />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button disabled={sequence.length < 3}>
                  <Play className="h-4 w-4" />
                  Probe live
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setRaw("");
                    setActiveDemo(null);
                  }}
                >
                  Clear
                </Button>
                <span className="ml-auto mono text-xs text-subtle">
                  {sequence.length} points
                  {sequence.length > 0 && sequence.length < 3
                    ? " (need ≥ 3)"
                    : ""}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <CardTitle>Coherence EMA trace</CardTitle>
            </div>
            <CardDescription>
              C_i = α · cos(2π · ĝ_i) + (1 − α) · C_{"{i−1}"} — phase detector
              with exponential memory.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CoherenceChart result={result} />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-5">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Reading</CardTitle>
              {Number.isFinite(result.dij) ? (
                <Badge variant={regimeVariant as "coherence"}>
                  {result.regime.label}
                </Badge>
              ) : (
                <Badge>idle</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <RegimeGauge dij={result.dij} regime={result.regime} />
            <StatsGrid result={result} />
            <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3">
              <p className="text-[11px] uppercase tracking-[0.12em] text-subtle">
                Zeta vacuum floor (published)
              </p>
              <p className="mt-1 mono text-sm text-fg">
                d_ij = {ZETA_VACUUM_FLOOR} · |U| = {ZETA_U_MAG}
              </p>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Odlyzko first 2×10⁶ unfolded zeros, alternate branch. See the{" "}
                <span className="text-fg">Anchor</span> tab for this environment’s
                independent recompute (d_ij ≈ 3.6184).
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Regime map</CardTitle>
            <CardDescription>
              Boundaries follow μ = e^(−n) — consequences of the operator, not
              fitted bins.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegimeLegend
              active={
                Number.isFinite(result.dij) ? result.regime.id : undefined
              }
            />
          </CardContent>
        </Card>

        {sequence.length >= 3 ? (
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Upload className="h-4 w-4 text-muted" />
                <CardTitle className="text-sm">Sequence preview</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mono text-[11px] leading-relaxed text-subtle break-all">
                {formatSequence(sequence)}
              </p>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
