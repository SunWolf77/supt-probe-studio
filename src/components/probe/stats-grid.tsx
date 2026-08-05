import { ZETA_VACUUM_FLOOR } from "@/lib/supt/constants";
import type { ProbeResult } from "@/lib/supt/probe";

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-3">
      <p className="text-[11px] uppercase tracking-[0.12em] text-subtle">
        {label}
      </p>
      <p className="mt-1 mono text-lg tabular text-fg">{value}</p>
      {hint ? <p className="mt-0.5 text-[11px] text-muted">{hint}</p> : null}
    </div>
  );
}

export function StatsGrid({ result }: { result: ProbeResult }) {
  const delta = result.deltaFromFloor;
  const deltaStr = Number.isFinite(delta)
    ? `${delta >= 0 ? "+" : ""}${delta.toFixed(4)}`
    : "—";

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      <Stat
        label="d_ij"
        value={Number.isFinite(result.dij) ? result.dij.toFixed(4) : "—"}
        hint={
          result.branch === "alternate"
            ? "alt branch (−ln|U|)"
            : "arith (−ln μ)"
        }
      />
      <Stat
        label="|U|"
        value={Number.isFinite(result.absU) ? result.absU.toFixed(4) : "—"}
        hint="geom mean |C| tail"
      />
      <Stat
        label="μ arith"
        value={Number.isFinite(result.muArith) ? result.muArith.toFixed(4) : "—"}
        hint="mean |C| tail"
      />
      <Stat
        label="mean |C|"
        value={Number.isFinite(result.meanAbs) ? result.meanAbs.toFixed(4) : "—"}
        hint="full series"
      />
      <Stat label="N" value={String(result.n)} hint="sequence length" />
      <Stat
        label="Δ floor"
        value={deltaStr}
        hint={`vs ${ZETA_VACUUM_FLOOR}`}
      />
    </div>
  );
}
