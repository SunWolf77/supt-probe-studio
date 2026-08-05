import { useMemo, useState } from "react";
import {
  FlaskConical,
  Library,
  Play,
  RefreshCw,
  Filter,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClaimBadge } from "@/components/claims/claim-badge";
import {
  CATALOGUE,
  familyLabel,
  runCatalogueEntry,
  statusLabel,
  type ClaimKind,
  type DomainFamily,
  type EntryStatus,
  type LiveCatalogueResult,
} from "@/lib/supt/catalogue";
import { INSTRUMENT_CLAIMS } from "@/lib/supt/claims";
import { ZETA_VACUUM_FLOOR, type RegimeId } from "@/lib/supt/constants";
import { cn } from "@/lib/utils";

type FamilyFilter = "all" | DomainFamily;
type StatusFilter = "all" | EntryStatus;
type ClaimFilter = "all" | ClaimKind;

const FAMILIES: FamilyFilter[] = [
  "all",
  "number_theory",
  "random_matrix",
  "markets",
  "biology",
  "crypto_null",
  "cosmology_null",
  "recursive_null",
  "synthetic",
];

const STATUSES: StatusFilter[] = [
  "all",
  "anchor",
  "measured",
  "surrogate",
  "control",
  "live",
  "pending",
];

function regimeVariant(
  id?: RegimeId | string | null,
): "coherence" | "clutch" | "subfloor" | "vacuum" | "default" {
  if (id === "COHERENCE") return "coherence";
  if (id === "CLUTCH") return "clutch";
  if (id === "SUB_FLOOR") return "subfloor";
  if (id === "VACUUM") return "vacuum";
  return "default";
}

function formatDij(v: number | null | undefined): string {
  if (v == null || !Number.isFinite(v)) return "—";
  return v.toFixed(4);
}

function formatDelta(v: number | null | undefined): string {
  if (v == null || !Number.isFinite(v)) return "—";
  const sign = v > 0 ? "+" : "";
  return `${sign}${v.toFixed(4)}`;
}

function FloorBar({ dij }: { dij: number | null }) {
  if (dij == null || !Number.isFinite(dij)) {
    return (
      <div className="h-1.5 w-full rounded-full bg-surface-2">
        <div className="h-full w-0 rounded-full bg-border" />
      </div>
    );
  }
  const max = 6;
  const pct = Math.min(100, Math.max(0, (dij / max) * 100));
  const floorPct = (ZETA_VACUUM_FLOOR / max) * 100;
  return (
    <div className="relative h-1.5 w-full rounded-full bg-surface-2">
      <div
        className="absolute top-0 h-full rounded-full bg-primary/80"
        style={{ width: `${pct}%` }}
      />
      <div
        className="absolute top-[-2px] h-2.5 w-px bg-warn"
        style={{ left: `${floorPct}%` }}
        title={`floor ${ZETA_VACUUM_FLOOR}`}
      />
    </div>
  );
}

export function DomainCatalogue() {
  const [family, setFamily] = useState<FamilyFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [claim, setClaim] = useState<ClaimFilter>("all");
  const [runnableOnly, setRunnableOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(CATALOGUE[0]?.id ?? "");
  const [liveCache, setLiveCache] = useState<Record<string, LiveCatalogueResult>>(
    {},
  );
  const [runningId, setRunningId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return CATALOGUE.filter((e) => {
      if (family !== "all" && e.family !== family) return false;
      if (status !== "all" && e.status !== status) return false;
      if (claim !== "all" && e.claim !== claim) return false;
      if (runnableOnly && !e.runnable) return false;
      return true;
    });
  }, [family, status, claim, runnableOnly]);

  const selected =
    CATALOGUE.find((e) => e.id === selectedId) ??
    filtered[0] ??
    CATALOGUE[0]!;

  const liveForSelected = liveCache[selected.id];

  function runEntry(id: string) {
    const entry = CATALOGUE.find((e) => e.id === id);
    if (!entry?.runnable) return;
    setRunningId(id);
    requestAnimationFrame(() => {
      const result = runCatalogueEntry(entry);
      setLiveCache((prev) => ({ ...prev, [id]: result }));
      setRunningId(null);
      setSelectedId(id);
    });
  }

  function runAllLive() {
    const next: Record<string, LiveCatalogueResult> = { ...liveCache };
    for (const e of CATALOGUE) {
      if (e.runnable) next[e.id] = runCatalogueEntry(e);
    }
    setLiveCache(next);
  }

  const displayDij =
    liveForSelected?.displayDij ?? selected.paperDij ?? null;
  const displayU =
    liveForSelected?.displayAbsU ?? selected.paperAbsU ?? null;
  const displayRegime =
    liveForSelected?.result?.regime.id ?? selected.expectedRegime ?? null;
  const displayDelta =
    liveForSelected?.deltaFromFloor ??
    (selected.paperDij != null
      ? selected.paperDij - ZETA_VACUUM_FLOOR
      : null);

  const counts = useMemo(() => {
    const anchors = CATALOGUE.filter((e) => e.status === "anchor").length;
    const measured = CATALOGUE.filter((e) => e.status === "measured").length;
    const controls = CATALOGUE.filter((e) => e.status === "control").length;
    const live = CATALOGUE.filter((e) => e.runnable).length;
    const pending = CATALOGUE.filter((e) => e.status === "pending").length;
    return {
      anchors,
      measured,
      controls,
      live,
      pending,
      total: CATALOGUE.length,
    };
  }, []);

  return (
    <div className="space-y-5 fade-in">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Library className="h-4 w-4 text-primary" />
                Domain catalogue
              </CardTitle>
              <CardDescription className="mt-1 max-w-2xl">
                Floor map of published domains, live surrogates, and nulls. Paper
                runs are labeled separately — claim hygiene from Zeta Anchor §4.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] text-subtle">
              <span>{counts.total} rows</span>
              <span>·</span>
              <span>{counts.anchors} anchors</span>
              <span>·</span>
              <span>{counts.live} live</span>
              <span>·</span>
              <span>{counts.pending} pending</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-subtle" />
            <span className="text-[10px] uppercase tracking-wider text-subtle">
              Family
            </span>
            {FAMILIES.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFamily(f)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                  family === f
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border text-muted hover:border-border-strong",
                )}
              >
                {f === "all" ? "All" : familyLabel(f)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider text-subtle">
              Status
            </span>
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                  status === s
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border text-muted hover:border-border-strong",
                )}
              >
                {s === "all" ? "All" : statusLabel(s)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider text-subtle">
              Claim
            </span>
            <button
              type="button"
              onClick={() => setClaim("all")}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                claim === "all"
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border text-muted hover:border-border-strong",
              )}
            >
              All
            </button>
            {INSTRUMENT_CLAIMS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setClaim(c)}
                className={cn(
                  "rounded-full border px-1 py-0.5 transition-opacity",
                  claim === c ? "opacity-100 ring-1 ring-primary/40" : "opacity-80",
                )}
              >
                <ClaimBadge claim={c} size="sm" />
              </button>
            ))}
            <label className="ml-auto flex items-center gap-2 text-[11px] text-muted">
              <input
                type="checkbox"
                checked={runnableOnly}
                onChange={(e) => setRunnableOnly(e.target.checked)}
                className="rounded border-border"
              />
              Runnable only
            </label>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              className="gap-1.5"
              onClick={runAllLive}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Run all live
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <ClaimBadge claim="measurement" form="short" />
            <ClaimBadge claim="independent_recompute" form="short" />
            <ClaimBadge claim="paper_report" form="short" />
            <ClaimBadge claim="synthetic" form="short" />
            <ClaimBadge claim="null_control" form="short" />
            <ClaimBadge claim="pending_series" form="short" />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border text-[11px] uppercase tracking-wider text-subtle">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Domain</th>
                    <th className="px-2 py-2.5 font-medium">Claim</th>
                    <th className="px-2 py-2.5 font-medium">d_ij</th>
                    <th className="hidden px-2 py-2.5 font-medium sm:table-cell">
                      Δ floor
                    </th>
                    <th className="px-2 py-2.5 font-medium"> </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((e) => {
                    const live = liveCache[e.id];
                    const dij = live?.displayDij ?? e.paperDij ?? null;
                    const delta =
                      live?.deltaFromFloor ??
                      (e.paperDij != null
                        ? e.paperDij - ZETA_VACUUM_FLOOR
                        : null);
                    const selectedRow = e.id === selected.id;
                    return (
                      <tr
                        key={e.id}
                        onClick={() => setSelectedId(e.id)}
                        className={cn(
                          "cursor-pointer border-b border-border/70 last:border-0 transition-colors",
                          selectedRow
                            ? "bg-primary/5"
                            : "hover:bg-bg-elevated/80",
                        )}
                      >
                        <td className="px-4 py-3">
                          <p className="font-medium text-fg">{e.name}</p>
                          <p className="text-[11px] text-subtle">
                            {familyLabel(e.family)} · {statusLabel(e.status)}
                          </p>
                        </td>
                        <td className="px-2 py-3">
                          <ClaimBadge claim={e.claim} size="sm" />
                        </td>
                        <td className="mono px-2 py-3 text-fg">
                          {formatDij(dij)}
                          {live && (
                            <span className="ml-1 text-[10px] text-primary">
                              live
                            </span>
                          )}
                        </td>
                        <td className="mono hidden px-2 py-3 text-muted sm:table-cell">
                          {formatDelta(delta)}
                        </td>
                        <td className="px-2 py-3 text-right">
                          {e.runnable && (
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              className="gap-1"
                              disabled={runningId === e.id}
                              onClick={(ev) => {
                                ev.stopPropagation();
                                runEntry(e.id);
                              }}
                            >
                              <Play className="h-3 w-3" />
                              Run
                            </Button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {filtered.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-8 text-center text-sm text-subtle"
                      >
                        No rows match filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FlaskConical className="h-4 w-4 text-primary" />
              {selected.name}
            </CardTitle>
            <CardDescription className="flex flex-wrap items-center gap-2">
              <ClaimBadge claim={selected.claim} />
              <span className="text-subtle">
                {familyLabel(selected.family)} · {statusLabel(selected.status)}
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col gap-4">
            <p className="text-sm leading-relaxed text-muted">{selected.note}</p>
            <p className="text-xs text-subtle">{selected.source}</p>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-subtle">
                  d_ij
                </p>
                <p className="mono text-lg text-fg">{formatDij(displayDij)}</p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-subtle">
                  |U|
                </p>
                <p className="mono text-lg text-fg">
                  {displayU != null && Number.isFinite(displayU)
                    ? displayU.toFixed(4)
                    : "—"}
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-subtle">
                  Δ floor
                </p>
                <p className="mono text-lg text-fg">
                  {formatDelta(displayDelta)}
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-subtle">
                  Regime
                </p>
                <div className="mt-1">
                  {displayRegime ? (
                    <Badge variant={regimeVariant(displayRegime)}>
                      {displayRegime.replace("_", "-")}
                    </Badge>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </div>
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-[10px] uppercase tracking-wider text-subtle">
                Floor map (0 → 6)
              </p>
              <FloorBar dij={displayDij} />
            </div>

            {selected.runnable && (
              <Button
                type="button"
                className="mt-auto gap-2"
                disabled={runningId === selected.id}
                onClick={() => runEntry(selected.id)}
              >
                <Play className="h-4 w-4" />
                {runningId === selected.id ? "Running…" : "Run frozen probe"}
              </Button>
            )}

            <div className="flex flex-wrap gap-1.5">
              {selected.tags.map((t) => (
                <Badge key={t} className="text-[10px]">
                  {t}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
