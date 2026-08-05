import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts";
import { downsample, type ProbeResult } from "@/lib/supt/probe";

export function CoherenceChart({ result }: { result: ProbeResult }) {
  const trace = downsample(result.coherenceTrace, 360);
  const data = trace.map((c, i) => ({ i, c: Number(c.toFixed(5)) }));

  if (data.length < 2) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-muted">
        Run a probe to see the coherence EMA trace.
      </div>
    );
  }

  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <XAxis
            dataKey="i"
            tick={{ fill: "var(--color-subtle)", fontSize: 10 }}
            axisLine={{ stroke: "var(--color-border)" }}
            tickLine={false}
            minTickGap={40}
          />
          <YAxis
            domain={[-1, 1]}
            tick={{ fill: "var(--color-subtle)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <ReferenceLine y={0} stroke="var(--color-border)" />
          <Tooltip
            contentStyle={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: 8,
              fontSize: 12,
              fontFamily: "var(--font-mono)",
            }}
            labelStyle={{ color: "var(--color-muted)" }}
            itemStyle={{ color: "var(--color-primary)" }}
            formatter={(v) => [Number(v).toFixed(4), "C"]}
            labelFormatter={(l) => `step ${l}`}
          />
          <Line
            type="monotone"
            dataKey="c"
            stroke="var(--color-primary)"
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
