import { REGIMES, ZETA_VACUUM_FLOOR, type RegimeDef } from "@/lib/supt/constants";
import { cn } from "@/lib/utils";

export function RegimeGauge({
  dij,
  regime,
}: {
  dij: number;
  regime: RegimeDef;
}) {
  // Map d_ij 0..5 onto bar width (vacuum floor marked)
  const maxScale = 5;
  const pct = Number.isFinite(dij)
    ? Math.min(100, Math.max(0, (dij / maxScale) * 100))
    : 0;
  const floorPct = (ZETA_VACUUM_FLOOR / maxScale) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-subtle">
            Geometric address
          </p>
          <p className="mt-1 mono text-3xl font-medium tabular tracking-tight text-fg">
            {Number.isFinite(dij) ? dij.toFixed(4) : "—"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.14em] text-subtle">
            Regime
          </p>
          <p
            className="mt-1 text-lg font-medium"
            style={{ color: regime.colorVar }}
          >
            {regime.label}
          </p>
        </div>
      </div>

      <div className="relative h-3 w-full overflow-hidden rounded-full bg-bg-elevated border border-border">
        {/* regime color bands */}
        <div className="absolute inset-0 flex">
          {REGIMES.map((r) => {
            const start = (r.minDij / maxScale) * 100;
            const end =
              r.maxDij === Infinity
                ? 100
                : Math.min(100, (r.maxDij / maxScale) * 100);
            const width = Math.max(0, end - start);
            return (
              <div
                key={r.id}
                className="h-full opacity-25"
                style={{
                  width: `${width}%`,
                  background: r.colorVar,
                }}
              />
            );
          })}
        </div>
        {/* needle */}
        <div
          className="absolute top-0 h-full w-0.5 bg-fg shadow-[0_0_8px_color-mix(in_oklab,var(--color-fg)_40%,transparent)] transition-[left] duration-300"
          style={{ left: `calc(${pct}% - 1px)` }}
        />
        {/* vacuum floor marker */}
        <div
          className="absolute top-0 h-full w-px bg-warn/80"
          style={{ left: `${floorPct}%` }}
          title={`Vacuum floor ${ZETA_VACUUM_FLOOR}`}
        />
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-subtle mono">
        <span>0</span>
        <span className="text-coherence">1.0 COH</span>
        <span className="text-clutch">2.0 CLU</span>
        <span className="text-warn">3.6125 FLOOR</span>
        <span className="ml-auto">5+</span>
      </div>

      <p className="text-sm text-muted leading-relaxed">{regime.character}</p>
    </div>
  );
}

export function RegimeLegend({ active }: { active?: RegimeDef["id"] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {REGIMES.map((r) => (
        <div
          key={r.id}
          className={cn(
            "rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2.5 transition-colors",
            active === r.id && "border-border-strong bg-surface-2",
          )}
        >
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: r.colorVar }}
            />
            <span className="text-xs font-medium text-fg">{r.label}</span>
          </div>
          <p className="mt-1 mono text-[10px] text-subtle">
            {r.maxDij === Infinity
              ? `≥ ${r.minDij}`
              : `${r.minDij} – ${r.maxDij === 3.6125 ? "3.61" : r.maxDij}`}
          </p>
        </div>
      ))}
    </div>
  );
}
