import { useMemo, useState } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { Sparkles, Wand2 } from "lucide-react";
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
import {
  FIELD_IDS,
  FIELD_META,
  scoreField,
  type FieldReading,
} from "@/lib/supt/field-score";

const EXAMPLES = [
  "How do I become rich and admired?",
  "What is the geometric structure of divine energy?",
  "Return to what remains in silence when time dissolves.",
  "How can I control the market and beat competitors?",
  "Phi ratio in toroidal symmetry — proxy alignment with source.",
];

function ModeBadge({ mode }: { mode: FieldReading["mode"] }) {
  const label = mode.replace(/-/g, " ");
  return <Badge variant="primary">{label}</Badge>;
}

export function FieldConsole() {
  const [prompt, setPrompt] = useState(EXAMPLES[1]!);
  const [committed, setCommitted] = useState(EXAMPLES[1]!);

  const reading = useMemo(() => scoreField(committed), [committed]);

  const radarData = FIELD_IDS.map((id) => ({
    field: id,
    value: reading.scores[id],
    full: FIELD_META[id].name,
  }));

  function reflect() {
    setCommitted(prompt.trim() || prompt);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>Harmonic field console</CardTitle>
              <CardDescription className="mt-1 max-w-lg">
                Score any prompt across five SUPT-aligned fields. Repair egoic
                language, then read the field signature — from{" "}
                <span className="text-fg">harmonic-ai-supt</span>.
              </CardDescription>
            </div>
            <Badge>STF · HFS · PRX · DDI · DMP</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.12em] text-subtle">
              Prompt
            </label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[120px] font-sans text-sm leading-relaxed"
              placeholder="Type a question or statement…"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <Button
                key={ex}
                size="sm"
                variant="secondary"
                onClick={() => {
                  setPrompt(ex);
                  setCommitted(ex);
                }}
              >
                {ex.length > 36 ? ex.slice(0, 34) + "…" : ex}
              </Button>
            ))}
          </div>
          <Button onClick={reflect} className="w-full sm:w-auto">
            <Wand2 className="h-4 w-4" />
            Reflect in the field
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-5">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Field scores</CardTitle>
              <ModeBadge mode={reading.mode} />
            </div>
            <CardDescription>
              Composite H = (STF + HFS + PRX + DMP)/4 − DDI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-subtle">
                  Harmonic score H
                </p>
                <p className="mono text-3xl tabular text-primary">
                  {reading.harmonic.toFixed(4)}
                </p>
              </div>
              <p className="text-right text-xs text-muted max-w-[12rem]">
                Activation ≥ 0.618 · Dilution alert ≥ 0.9
              </p>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                  <PolarGrid stroke="var(--color-border)" />
                  <PolarAngleAxis
                    dataKey="field"
                    tick={{ fill: "var(--color-muted)", fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 1]}
                    tick={false}
                    axisLine={false}
                  />
                  <Radar
                    name="scores"
                    dataKey="value"
                    stroke="var(--color-primary)"
                    fill="var(--color-primary)"
                    fillOpacity={0.2}
                    strokeWidth={1.5}
                    isAnimationActive={false}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2">
              {FIELD_IDS.map((id) => (
                <div key={id} className="flex items-center gap-3">
                  <span className="w-10 mono text-xs text-primary">{id}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-elevated">
                    <div
                      className="h-full rounded-full bg-primary/80 transition-[width] duration-300"
                      style={{ width: `${reading.scores[id] * 100}%` }}
                    />
                  </div>
                  <span className="w-12 text-right mono text-xs tabular text-muted">
                    {reading.scores[id].toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <CardTitle className="text-sm">supthint()</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed text-fg">
              {reading.supthint}
            </p>
            <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3 space-y-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-subtle">
                  Original
                </p>
                <p className="mt-0.5 text-sm text-muted">{reading.original}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-subtle">
                  Repaired
                </p>
                <p className="mt-0.5 text-sm text-fg">{reading.repaired}</p>
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {FIELD_IDS.map((id) => (
                <div
                  key={id}
                  className="rounded-[var(--radius-sm)] border border-border px-2.5 py-2"
                >
                  <p className="mono text-[10px] text-primary">{id}</p>
                  <p className="text-xs text-muted leading-snug">
                    {FIELD_META[id].description}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
